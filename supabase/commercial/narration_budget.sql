-- Opt-in commercial alpha. Apply only to a separate test database first.
create table if not exists public.nw_narration_budget (
 user_id uuid primary key references auth.users(id) on delete cascade,
 limit_micros bigint not null check(limit_micros between 0 and 9007199254740991),
 spent_micros bigint not null default 0 check(spent_micros >= 0),
 reserved_micros bigint not null default 0 check(reserved_micros >= 0)
);
create table if not exists public.nw_narration_reservation (
 user_id uuid not null references public.nw_narration_budget(user_id) on delete cascade,
 request_id uuid not null,
 estimate_micros bigint not null check(estimate_micros > 0),
 actual_micros bigint check(actual_micros >= 0),
 created_at timestamptz not null default now(),
 primary key(user_id,request_id)
);
alter table public.nw_narration_budget enable row level security;
alter table public.nw_narration_reservation enable row level security;
revoke all on public.nw_narration_budget,public.nw_narration_reservation from public,anon,authenticated;
create or replace function public.nw_reserve_narration(p_user uuid,p_request uuid,p_estimate bigint)
returns text language plpgsql security invoker set search_path = '' as $$
declare b public.nw_narration_budget%rowtype; r public.nw_narration_reservation%rowtype;
begin
 if p_estimate is null or p_estimate <= 0 or p_estimate > 9007199254740991 or p_request is null then raise exception 'invalid reservation'; end if;
 select * into b from public.nw_narration_budget where user_id=p_user for update;
 if not found then return 'not_enabled'; end if;
 select * into r from public.nw_narration_reservation where user_id=p_user and request_id=p_request;
 if found then
 if r.estimate_micros <> p_estimate then raise exception 'request mismatch'; end if;
 return 'duplicate';
 end if;
 if b.spent_micros::numeric+b.reserved_micros+p_estimate>b.limit_micros then return 'budget_exceeded'; end if;
 insert into public.nw_narration_reservation(user_id,request_id,estimate_micros) values(p_user,p_request,p_estimate);
 update public.nw_narration_budget set reserved_micros=reserved_micros+p_estimate where user_id=p_user;
 return 'reserved';
end $$;
create or replace function public.nw_settle_narration(p_user uuid,p_request uuid,p_actual bigint)
returns text language plpgsql security invoker set search_path = '' as $$
declare r public.nw_narration_reservation%rowtype;
begin
 if p_actual is null or p_actual<0 or p_actual>9007199254740991 then raise exception 'invalid actual'; end if;
 perform 1 from public.nw_narration_budget where user_id=p_user for update;
 if not found then return 'not_enabled'; end if;
 select * into r from public.nw_narration_reservation where user_id=p_user and request_id=p_request;
 if not found then return 'not_found'; end if;
 if r.actual_micros is not null then
 if r.actual_micros<>p_actual then raise exception 'settlement mismatch'; end if;
 return 'duplicate';
 end if;
 update public.nw_narration_budget set reserved_micros=reserved_micros-r.estimate_micros,spent_micros=spent_micros+p_actual where user_id=p_user;
 update public.nw_narration_reservation set actual_micros=p_actual where user_id=p_user and request_id=p_request;
 return 'settled';
end $$;
revoke all on function public.nw_reserve_narration(uuid,uuid,bigint),public.nw_settle_narration(uuid,uuid,bigint) from public,anon,authenticated;
grant execute on function public.nw_reserve_narration(uuid,uuid,bigint),public.nw_settle_narration(uuid,uuid,bigint) to service_role;
grant select,insert,update on public.nw_narration_budget,public.nw_narration_reservation to service_role;
