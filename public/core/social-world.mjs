/** Exact recorded social state. Membership never implies affection, allegiance,
 * access to a secret, or participation in an action. Threads are not scripts.
 */
const text=v=>typeof v==='string'?v.trim():'';
const valid=(v,n=140)=>typeof v==='string'&&!!v.trim()&&v.length<=n;
const id=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(v);
const states={
 group:new Set(['active','dormant','disbanded','unknown']),
 membership:new Set(['member','candidate','suspended','left','expelled','unknown']),
 thread:new Set(['open','paused','resolved','abandoned'])
};
export function socialRecordError(e){
 if(e.type!=='world'||e.social_record_version===undefined)return null;
 const k=e.social_kind;
 if(e.social_record_version!==1||!Object.hasOwn(states,k)||!id(e.record_id)||e.key!=='social:'+k+':'+e.record_id||!states[k].has(e.status))
  return 'Неверная социальная запись: вид, ID, ключ или состояние.';
 if(k==='group'&&(!valid(e.name)||!valid(e.purpose,600)))return 'У группы нужны название и записанная цель.';
 if(k==='membership'&&(!id(e.group_id)||!valid(e.actor)))return 'Для членства нужны ID группы и имя героя.';
 if(k==='thread'&&(!valid(e.title)||!valid(e.description,600)||!Array.isArray(e.actors)||!e.actors.length||e.actors.length>12||e.actors.some(x=>!valid(x))||new Set(e.actors).size!==e.actors.length))
  return 'Сюжетной линии нужны название, описание и точные имена участников.';
 if(e.role!=null&&!valid(e.role))return 'Неверная роль.';
 if(e.visibility!=null&&!['public','private','unknown'].includes(e.visibility))return 'Неверная видимость записи.';
 return null;
}
export function socialTransitionError(previous,e){
 if(!previous||e.social_record_version!==1)return null;
 if(previous.social_kind!==e.social_kind||previous.record_id!==e.record_id)return 'Нельзя менять личность социальной записи.';
 if(e.social_kind==='membership'&&(previous.actor!==e.actor||previous.group_id!==e.group_id))
  return 'Нельзя переносить ID членства на другого героя или группу.';
 return null;
}
export function socialWorldView(projection={},opts={}){
 const actor=text(opts.actor),group=text(opts.group);
 if(actor.length>140||group.length>140)throw Error('Слишком длинный фильтр.');
 const size=Math.max(1,Math.min(40,Math.floor(Number(opts.limit)||20))),offset=Math.max(0,Math.floor(Number(opts.offset)||0));
 const records=(projection.worldFacts||[]).filter(e=>e.social_record_version===1&&!socialRecordError(e));
 const memberships=records.filter(e=>e.social_kind==='membership'&&(!actor||e.actor===actor));
 const groups=records.filter(e=>e.social_kind==='group'&&(!group||e.record_id===group||e.name===group)&&(!actor||memberships.some(m=>m.group_id===e.record_id)));
 const groupIds=new Set(groups.map(x=>x.record_id));if(group)groupIds.add(group);
 const members=memberships.filter(e=>!group||groupIds.has(e.group_id));
 const threads=records.filter(e=>e.social_kind==='thread'&&(!actor||e.actors.includes(actor))&&(!group||groupIds.has(e.group_id)));
 const page=xs=>xs.slice().reverse().slice(offset,offset+size).map(x=>({id:x.record_id,kind:x.social_kind,name:x.name,title:x.title,actor:x.actor,actors:x.actors,group_id:x.group_id,role:x.role,purpose:x.purpose,description:x.description,status:x.status,visibility:x.visibility||'unknown',source:x.source,evidence:x.evidence.slice(0,600)}));
 return {groups:page(groups),memberships:page(members),threads:page(threads),
  counts:{groups:groups.length,memberships:members.length,threads:threads.length},
  next_offset:[groups,members,threads].some(x=>x.length>offset+size)?offset+size:null,
  memory_complete:opts.complete!==false,policy:'Membership is not loyalty, affection, knowledge or permission. Private threads and groups are narrator memory; do not reveal to characters without evidence. Threads are unresolved narrative situations, not predetermined events.'};
}

/** Director-only social network review. Shared membership is a contact
 * opportunity, not friendship, acquaintance, access, attendance or knowledge. */
export function socialNetworkReview(projection={},scenes=[],{actors=[],complete=true,limit=12}={}){
 const policy='Director-only source hints. Directional attitudes remain separate; shared groups never establish acquaintance, affection, loyalty, knowledge or actual contact. No automatic social events.';
 if(!complete)return {status:'incomplete_history',circles:[],total:0,omitted:0,policy};
 const ancestry=new Set(scenes.map(s=>s.id)),validSource=s=>ancestry.has(s?.scene_id),rows=(projection.worldFacts||[]).filter(r=>validSource(r.source));
 const groups=new Map(rows.filter(r=>r.social_record_version===1&&r.social_kind==='group'&&r.status==='active').map(r=>[r.record_id,r]));
 const memberships=new Map(),byActor=new Map(),attitudes=new Map();
 const push=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
 for(const r of rows){
  if(r.social_record_version!==1||r.social_kind!=='membership'||!groups.has(r.group_id)||!r.actor)continue;
  const k=JSON.stringify([r.group_id,r.actor]);push(memberships,k,r);
 }
 const byGroup=new Map();
 for(const ms of memberships.values()){
  // Conflicting duplicate memberships are not silently resolved.
  if(ms.length!==1||ms[0].status!=='member')continue;
  const m=ms[0];push(byActor,m.actor,m);push(byGroup,m.group_id,m);
 }
 for(const r of projection.relationships||[]){
  if(!r.a||!r.b||r.a===r.b||!validSource(r.source))continue;
  const k=JSON.stringify([r.a,r.b]);push(attitudes,k,r);
 }
 const direction=(a,b)=>{
  const rs=attitudes.get(JSON.stringify([a,b]))||[];
  if(rs.length!==1)return null;
  const r=rs[0];return {stance:validSource(r.stance_source??r.source)?r.stance??null:null,fields:(r.relationship_fields||[]).filter(f=>validSource(f.source)).slice(0,8).map(f=>({field:f.field,value:f.value,source:f.source})),source:r.source,stance_source:validSource(r.stance_source??r.source)?r.stance_source??r.source:null};
 };
 const focus=[...new Set(actors.filter(a=>typeof a==='string'&&a.trim()))];
 const names=focus.length?focus:[...byActor.keys()].sort();
 const cap=Math.max(1,Math.min(24,Math.floor(Number(limit)||12)));
 const circles=[];
 for(const actor of names.slice(0,cap)){
  const own=byActor.get(actor)||[],contacts=new Map();
  // Bound returned context, but count all unique shared contacts.
  for(const m of own){
   const g=groups.get(m.group_id);
   for(const other of byGroup.get(m.group_id)||[]){
    if(other.actor===actor)continue;
    if(!contacts.has(other.actor))contacts.set(other.actor,{name:other.actor,shared_group_count:0,shared_groups:[]});
    const c=contacts.get(other.actor);c.shared_group_count++;
    if(c.shared_groups.length<4)c.shared_groups.push({id:g.record_id,name:g.name,visibility:g.visibility??'unknown',group_source:g.source,own_membership_source:m.source,other_membership_source:other.source});
   }
  }
  const peers=[...contacts.values()].map(c=>({...c,own_attitude:direction(actor,c.name),incoming_attitude:direction(c.name,actor),certainty:'shared_membership_not_contact'}));
  peers.sort((a,b)=>Number(!!b.own_attitude||!!b.incoming_attitude)-Number(!!a.own_attitude||!!a.incoming_attitude)||b.shared_group_count-a.shared_group_count||a.name.localeCompare(b.name));
  circles.push({actor,groups:own.slice(0,8).map(m=>({id:m.group_id,name:groups.get(m.group_id).name,role:m.role??null,source:m.source})),group_count:own.length,contacts:peers.slice(0,8),contact_count:peers.length,omitted_contacts:Math.max(0,peers.length-8)});
 }
 return {status:'review_only',circles,total:names.length,omitted:Math.max(0,names.length-cap),policy};
}
