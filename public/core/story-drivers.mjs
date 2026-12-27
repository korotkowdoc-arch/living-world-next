import {extractLocks,pairKey} from './directives.mjs';

const text=value=>typeof value==='string'?value.trim():'';
const negative=new Set(['hostile','hate','hatred','enemies','enemy','rivals','rivalry','open_conflict']);
const resolved=new Set(['done','fulfilled','completed','cancelled','canceled','abandoned','resolved']);
const open=new Set(['active','open','pending','owed','unfulfilled']);

/** Story pressures from existing sources, not simulated actions or coerced plot beats.
 * These candidates are prompts for character choice, NOT new world facts.
 */
export function storyDrivers(projection={},directives=[],{max=16,actors=[]}={}){
 const result=[],locked=new Set();
 const push=entry=>result.push(entry);
 const activeRules=Array.isArray(directives)?directives.filter(d=>d?.active!==false):[];
 const locks=extractLocks(activeRules);
 for(const lock of locks){
  const key=pairKey(lock.a,lock.b);locked.add(key);
  push({kind:'author_relationship_boundary',actors:[lock.a,lock.b],
    forbid_reconciliation:!!lock.forbid_reconciliation,
    forbid_respect:!!lock.forbid_respect,
    certainty:'binding_author_rule',
    guidance:'Не превращать вынужденное сотрудничество или общую опасность в уважение и дружбу.'});
 }
 for(const plan of (Array.isArray(projection.plans)?projection.plans:[])){
  if(!['active','paused'].includes(plan?.status)||!text(plan.actor)||!text(plan.goal))continue;
  push({kind:'npc_intention',actor:plan.actor,goal:plan.goal,status:plan.status,next_step:plan.next_step||null,obstacle:plan.obstacle||null,
    source:plan.source||null,certainty:'recorded_intention_not_performed',
    guidance:plan.status==='paused'
     ?'План отложен: не возобновлять и не завершать без причины и сцены.'
     :'Цель может побудить героя говорить или действовать самостоятельно. Реальный поступок требуется показать и сохранить в сцене.'});
 }
 // Interleave one independent plot thread between plans and obligations where
 // possible; all remaining threads are retrieved by the dedicated MCP.
 for(const thread of (projection.worldFacts||[]).filter(x=>x.social_record_version===1&&x.social_kind==='thread'&&['open','paused'].includes(x.status)).slice(-4).reverse()){
  push({kind:'independent_thread',title:thread.title,actors:thread.actors,description:thread.description,status:thread.status,
   visibility:thread.visibility||'unknown',source:thread.source||null,
   certainty:'recorded_unresolved_situation',
   guidance:'Проверить время, обстоятельства и знания участников. Не завершать автоматически; не раскрывать приватную линию герою без канала знания.'});
 }
 for(const obligation of (Array.isArray(projection.obligations)?projection.obligations:[])){
  const status=text(obligation?.status).toLowerCase();
  if(resolved.has(status))continue;
  if(!text(obligation?.commitment_id))continue;
  push({kind:'recorded_commitment',commitment_id:obligation.commitment_id,
    actor:obligation.actor||null,status:open.has(status)?status:'unknown',
    summary:obligation.description||obligation.evidence||'Обязательство требует проверки первоисточника.',
    source:obligation.source||null,
    certainty:open.has(status)?'recorded_open_obligation':'completion_status_unknown',
    guidance:'Сверить последнюю сцену и актуальное исполнение. Не считать обещание автоматически выполненным.'});
 }
 for(const activity of (projection.worldFacts||[]).filter(x=>x.activity_version===1&&x.activity_kind==='activity'&&['planned','in_progress'].includes(x.status)).slice(-3).reverse()){
  push({kind:'shared_activity',title:activity.name,actors:activity.actors,status:activity.status,source:activity.source,certainty:'recorded_activity_status',guidance:'Участие и итог показывать в сцене; не выводить дружбу из совместной деятельности.'});
 }
 for(const consequence of (projection.worldFacts||[]).filter(x=>x.consequence_version===1&&x.status!=='resolved').slice(-4).reverse()){
  push({kind:'lasting_consequence',actor:consequence.actor,description:consequence.description,status:consequence.status,source:consequence.source,consequence_id:consequence.record_id,cause:consequence.cause??null,source_incident:consequence.source_incident??null,responsible:consequence.responsible??null,certainty:'recorded_consequence',guidance:'Не отменяй последствие без события. Оспаривание не доказывает вину, разрешение не означает прощения.'});
 }
 for(const project of (projection.worldFacts||[]).filter(x=>x.growth_version===1&&x.growth_kind==='project'&&['planned','active','paused'].includes(x.status)).slice(-5).reverse()){
  push({kind:'personal_project',actor:project.actor,title:project.title,status:project.status,next_step:project.next_step||null,obstacle:project.obstacle||null,source:project.source,certainty:'recorded_project_not_completed',guidance:'Проект развивается через реальные попытки, ошибки и достигнутые результаты, не автоматически.'});
 }
 for(const bond of (projection.worldFacts||[]).filter(x=>x.dynamics_version===1&&x.dynamics_kind==='bond'&&['marriage','parenthood','cohabitation','romantic'].includes(x.bond_type)&&['active','strained','estranged'].includes(x.status)).slice(-4).reverse()){
  push({kind:'personal_life',actors:[bond.actor,bond.counterparty],bond_type:bond.bond_type,status:bond.status,source:bond.source,certainty:'recorded_social_bond',guidance:'Учитывай самостоятельные семейные обязанности и личные цели NPC. Связь не доказывает чувства или согласие.'});
 }
 for(const relationship of (Array.isArray(projection.relationships)?projection.relationships:[])){
  if(!text(relationship?.a)||!text(relationship?.b))continue;
  const remembered=(relationship.relationship_fields||[]).filter(x=>['hatred','resentful','distrusted','disrespected'].includes(x.value));
  if(!negative.has(text(relationship.stance).toLowerCase())&&!remembered.length)continue;
  if(locked.has(pairKey(relationship.a,relationship.b)))continue;
  push({kind:'established_antagonism',actors:[relationship.a,relationship.b],
    stance:relationship.stance||remembered.map(x=>x.value).join(', '),source:relationship.stance_source||relationship.source||null,relationship_fields:remembered.map(x=>({field:x.field,value:x.value,source:x.source})),
    certainty:'last_recorded_directional_relationship',
    guidance:'Вражда может продолжаться. Не навязывать уважение или компромисс; возможны односторонние и разные реакции.'});
 }
 // Binding rules first; round-robin remaining kinds to avoid many plans starving conflicts.
 const cap=Math.max(1,Math.min(50,Math.floor(Number(max)||16)));
 const focus=new Set(Array.isArray(actors)?actors:[]);
 const relevant=x=>focus.has(x.actor)||(x.actors||[]).some(a=>focus.has(a));
 const rules=result.filter(x=>x.kind==='author_relationship_boundary'),out=rules.slice(0,cap),groups=new Map();
 for(const x of result)if(x.kind!=='author_relationship_boundary'){if(!groups.has(x.kind))groups.set(x.kind,[]);groups.get(x.kind).push(x);}
 if(focus.size){for(const group of groups.values())group.sort((a,b)=>Number(relevant(b))-Number(relevant(a)));}
 for(let i=0;out.length<cap;i++){let added=false;for(const group of groups.values()){if(group[i]){out.push(group[i]);added=true;if(out.length===cap)break;}}if(!added)break;}
 return out;
}
export function storyDriverPrompt(drivers=[]){
 if(!drivers.length)return 'Персонажи не обязаны ждать действий главного героя. Из-за отсутствия разметки нельзя заключать, что у них нет целей: показывай инициативу в рамках реально написанных сцен и правил.';
 const lines=drivers.map((d)=>{
  if(d.kind==='author_relationship_boundary')
   return '• Запрет игрока: '+d.actors.join(' ↔ ')+'; без примирения: '+d.forbid_reconciliation+'; без уважения: '+d.forbid_respect+'.';
  if(d.kind==='npc_intention')
   return '• '+d.actor+' намерен: '+d.goal+' ('+d.status+'), источник '+(d.source?.scene_id||'не указан')+'. '+(d.next_step?'Возможный шаг: '+d.next_step+'. ':'')+(d.obstacle?'Препятствие: '+d.obstacle+'. ':'')+'Это ещё НЕ действие.';
  if(d.kind==='independent_thread')return '• Независимая линия: '+d.title+' ('+d.status+'); участники: '+d.actors.join(', ')+'; '+d.visibility+'. Не раскрывай без причины, не завершай автоматически.';
  if(d.kind==='shared_activity')return '• Совместное занятие: '+d.title+' ('+d.status+'); участники: '+d.actors.join(', ')+'. Не считать выполненным заранее.';
  if(d.kind==='lasting_consequence')return '• Последствие для '+d.actor+': '+d.description+' ('+d.status+'). Не стирай без записанного изменения.';
  if(d.kind==='personal_life')return '• Личная жизнь: '+d.actors.join(' ↔ ')+'; '+d.bond_type+' ('+d.status+'). Учитывай самостоятельные цели и обязанности, не выводи чувства автоматически.';
  if(d.kind==='personal_project')return '• Личный проект '+d.actor+': '+d.title+' ('+d.status+'). '+(d.next_step?'Возможный шаг: '+d.next_step+'. ':'')+(d.obstacle?'Препятствие: '+d.obstacle+'. ':'')+'Не считать завершённым заранее.';
  if(d.kind==='recorded_commitment')
   return '• Обязательство '+d.commitment_id+'; состояние '+d.status+'; источник '+(d.source?.scene_id||'не указан')+'. Уточни перед признанием исполненным.';
  return '• Направленный конфликт: '+d.actors.join(' → ')+', '+d.stance+'. Не переосмысливай без событий.';
 });
 return 'ПРОВЕРЕННЫЕ НЕРЕШЁННЫЕ МОТИВЫ И ГРАНИЦЫ (не сценарий с обязательными событиями):\n'+
 lines.join('\n')+'\nГерои могут первыми высказывать желания, отвергать предложения, настаивать и действовать. Не заставляй их спрашивать разрешение на каждую реплику и не форсируй компромисс. Не выводи из намерения совершившийся факт.';
}

/** Director-only continuity of explicitly recorded interpersonal conflicts.
 * No inferred hostility, guilt, escalation, alliance or reconciliation. */
export function conflictContinuity(projection={},scenes=[],directives=[],{actors=[],complete=true,limit=8}={}){
 const policy='Recorded conflict context only. Author boundaries, directional attitudes, actual episodes, contests and attributed consequences are distinct. No automatic escalation, retaliation, reconciliation, guilt or player action.';
 if(!complete)return {status:'incomplete_history',records:[],total:0,omitted:0,policy};
 const positions=new Map(scenes.map((s,i)=>[s.id,i])),valid=s=>positions.has(s?.scene_id),focus=new Set(actors),pairs=new Map();
 const ensure=(a,b)=>{
  if(!text(a)||!text(b)||a===b)return null;
  const k=pairKey(a,b);
  if(!pairs.has(k))pairs.set(k,{actors:[a,b].sort(),boundaries:[],attitudes:[],episodes:[],episode_count:0,contests:[],consequences:[],last:-1});
  return pairs.get(k);
 };
 const stamp=(p,s)=>{p.last=Math.max(p.last,positions.get(s?.scene_id)??-1);};
 for(const lock of extractLocks(directives.filter(d=>d?.active!==false))){
  const p=ensure(lock.a,lock.b);if(p)p.boundaries.push({forbid_reconciliation:!!lock.forbid_reconciliation,forbid_respect:!!lock.forbid_respect});
 }
 for(const r of projection.relationships||[]){
  if(!valid(r.source))continue;
  const fields=(r.relationship_fields||[]).filter(f=>valid(f.source));
  const stance=valid(r.stance_source??r.source)?r.stance??null:null;
  if(!negative.has(text(stance).toLowerCase())&&!fields.some(f=>['hatred','resentful','distrusted','disrespected'].includes(f.value)))continue;
  ensure(r.a,r.b);
 }
 const rows=(projection.worldFacts||[]).filter(r=>valid(r.source));
 for(const r of rows){
  if(r.dynamics_version===1&&r.dynamics_kind==='bond'&&r.bond_type==='rivalry'&&['active','strained','estranged'].includes(r.status))ensure(r.actor,r.counterparty);
  if(r.dynamics_version===1&&r.dynamics_kind==='contest'&&['open','negotiating'].includes(r.status)&&r.actors?.length===2)ensure(...r.actors);
 }
 const accepted=new Set((projection.relationship_history||[]).filter(r=>valid(r.source)).map(r=>JSON.stringify([r.source.scene_id,r.source.event_id])));
 for(const s of scenes)for(const e of s.events||[]){
  if(e.type!=='world'||e.interaction_version!==1||!accepted.has(JSON.stringify([s.id,e.id]))||e.actors?.length!==2||!['conflict','betrayal','competition','cooperation','support'].includes(e.interaction_kind))continue;
  const p=['conflict','betrayal','competition'].includes(e.interaction_kind)?ensure(...e.actors):pairs.get(pairKey(...e.actors));
  if(!p)continue;
  const source={scene_id:s.id,event_id:e.id,world_time:s.world_time??null};
  p.episode_count++;p.episodes.push({kind:e.interaction_kind,description:text(e.description).slice(0,240),outcome:text(e.outcome).slice(0,240)||null,source});
  if(p.episodes.length>6)p.episodes.shift();stamp(p,source);
 }
 for(const r of projection.relationships||[]){
  const p=pairs.get(pairKey(r.a,r.b));if(!p||!valid(r.source))continue;
  p.attitudes.push({from:r.a,to:r.b,stance:valid(r.stance_source??r.source)?r.stance??null:null,fields:(r.relationship_fields||[]).filter(f=>valid(f.source)).slice(0,10).map(f=>({field:f.field,value:f.value,source:f.source})),source:r.source});stamp(p,r.source);
 }
 for(const r of rows){
  const pair=r.dynamics_version===1&&r.dynamics_kind==='contest'&&r.actors?.length===2?r.actors:r.consequence_version===1&&r.actor&&r.responsible?[r.actor,r.responsible]:r.dynamics_version===1&&r.dynamics_kind==='bond'&&r.bond_type==='rivalry'?[r.actor,r.counterparty]:null;
  if(!pair)continue;
  const p=pairs.get(pairKey(...pair));if(!p)continue;
  const item={id:r.record_id,key:r.key,status:r.status,title:text(r.title??r.description).slice(0,240),source:r.source};
  if(r.consequence_version===1)p.consequences.push({...item,affected:r.actor,recorded_responsible:r.responsible,certainty:'recorded_attribution_not_proof_of_guilt'});
  else p.contests.push({...item,kind:r.dynamics_kind});
  stamp(p,r.source);
 }
 const ranked=[...pairs.values()].filter(p=>!focus.size||p.actors.some(a=>focus.has(a))).sort((a,b)=>Number(b.boundaries.length>0)-Number(a.boundaries.length>0)||b.last-a.last||a.actors.join().localeCompare(b.actors.join()));
 const cap=Math.max(1,Math.min(16,Math.floor(Number(limit)||8)));
 return {status:'review_only',records:ranked.slice(0,cap).map(({last,...p})=>({...p,episodes:p.episodes.reverse(),omitted_episodes:p.episode_count-p.episodes.length,contest_count:p.contests.length,consequence_count:p.consequences.length,contests:p.contests.slice(0,6),consequences:p.consequences.slice(0,6)})),total:ranked.length,omitted:Math.max(0,ranked.length-cap),policy};
}
