import {literaryReview} from './literary-review.mjs';
import {personalitySaveReview} from './personality-evolution.mjs';
import {individualSaveReview} from './individual-memory.mjs';
import {causalSaveReview} from './causal-memory.mjs';
import {compareRegistryState,identityReview} from './state-delta.mjs';
import {taskSaveReview} from './task-tracker.mjs';
import {sceneSaveAudit,isSceneMemory} from './scene-memory-routing.mjs';
import {replay,replayWithCheckpoint,validateScene,needsStatePreflight,validateProjectedAppend} from './continuity.mjs';
import {draftEvidenceCoverage} from './annotation-passages.mjs';
import {parseStoryDate} from './world-time.mjs';
/** Advisory text diagnostics: never infer an event or reject a scene from a phrase. */
export function narrativeDraftReview(body,scenes=[]){
 const text=typeof body==='string'?body:'';
 const lines=text.split(/\r?\n/);
 const normalize=s=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('ru');
 const findings=[];
 const add=(code,excerpt,extra={})=>{if(findings.length<20)findings.push({code,excerpt:excerpt.slice(0,240),...extra});};
 let lastHeading=null;
 for(let i=0;i<lines.length;i++){
  const line=lines[i].trim();if(!line)continue;
  if(/^#{1,6}\s+/.test(line)){
   if(lastHeading&&normalize(line)===normalize(lastHeading.text))add('duplicate_heading',line,{line:i+1,previous_line:lastHeading.line});
   lastHeading={text:line,line:i+1};
  }else lastHeading=null;
 }
 const tail=text.trim().split(/\n+/).at(-1)?.trim()||'';
 if(tail.length>=20&&tail.length<=500){
  const key=normalize(tail);
  for(const s of scenes.slice(-5)){
   const old=typeof s.body==='string'?s.body.trim().split(/\n+/).at(-1)?.trim():'';
   if(old&&normalize(old)===key)add('repeated_recent_ending',tail,{source_scene_id:s.id});
  }
 }
 const review=literaryReview([{id:'__draft_preview__',body:text}],{maxSamples:8});
 for(const row of review.repeated)add('repeated_literary_marker',row.kind,{count:row.count});
 return {findings,marker_counts:review.counts,policy:'Advisory lexical signals only. Verify context; do not infer consent, psychology, canon or player decisions. Never auto-rewrite or reject from these findings.'};
}
export function reviewSceneDraft(memory,{body,events=[],directives=[],world_time=null}={}){
 const checked=validateScene({body,events,directives,worldTime:world_time});
 const result={ok:checked.ok,errors:[...checked.errors],warnings:[],changes:[],omitted_changes:0,saved:false,canonical:false};
 if(!checked.ok)return result;
 result.narrative_review=narrativeDraftReview(body,memory?.scenes||[]);
 result.evidence_coverage=draftEvidenceCoverage(body,events);
 result.extraction_routing=sceneSaveAudit(body,events);
 if(!memory?.complete&&needsStatePreflight(events)){result.ok=false;result.errors.push('Для проверки переходов нужна полная память.');return result;}
 const scenes=memory?.scenes||[],id='__draft_preview__';
 const before=memory?.projection??replay(scenes,[],{evidencePrevalidated:true});
 result.task_review=taskSaveReview(before,events,body);result.identity_review=identityReview(before,events);result.causal_review=causalSaveReview(before,events,body);result.individual_review=individualSaveReview(before,events);result.personality_review=personalitySaveReview(before,events);
 const history=[...scenes,{id,body,events,world_time}];
 const after=memory?.checkpoint?replayWithCheckpoint(history,{evidencePrevalidated:true,checkpoint:memory.checkpoint}).projection:replay(history,[],{evidencePrevalidated:true});
 const rejected=validateProjectedAppend(history,after,id,events);
 if(!rejected.ok){result.ok=false;result.errors.push(...rejected.errors);return result;}
 result.state_delta=compareRegistryState(before,after,{sceneId:id});
 const clock=parseStoryDate(scenes.at(-1)?.world_time),next=parseStoryDate(world_time);
 if(world_time&&!next)result.warnings.push('Время не имеет точного формата; длительность не установлена.');
 if(clock&&next&&next.order<clock.order&&(clock.precision===next.precision||clock.day!==next.day))result.warnings.push('Дата раньше последней сцены: проверь флешбэк или выбери альтернативную ветку.');
 if(!memory?.complete)result.warnings.push('Неполная история: показана только проверка доступной памяти.');
 const changes=[];
 for(const kind of ['people','relationships','knowledge','balances','items','stock','obligations','worldFacts','plans','offscreen','effective_outfits']){
  for(const record of after[kind]||[]){
   if(record.source?.scene_id!==id)continue;
   changes.push({category:kind,key:record.key||record.record_id||record.product_id||record.item_id||record.plan_id||record.commitment_id||record.topic_id||record.name||record.actor||record.id||null,
    actor:record.actor||record.name||record.a||null,status:record.status||record.stance||null,source_event_id:record.source.event_id,certainty:'draft_only_not_committed'});
  }
 }
 // Keyless interactions are intentionally absent from worldFacts but still
 // accepted history. Preview them separately without changing canon.
 const acceptedInteractions=new Set(after.relationship_history.filter(x=>x.source.scene_id===id).map(x=>x.source.event_id));
 for(const e of events){
  if(e.type!=='world'||e.interaction_version!==1||!acceptedInteractions.has(e.id))continue;
  if(changes.some(x=>x.source_event_id===e.id))continue;
  changes.push({category:'interaction',key:e.id,actors:e.actors,kind:e.interaction_kind,source_event_id:e.id,certainty:'draft_only_not_committed'});
 }
 result.changes=changes.slice(0,40);result.omitted_changes=Math.max(0,changes.length-40);result.events_accepted=after.events_replayed-before.events_replayed;result.interpretive_memory_count=events.filter(isSceneMemory).length;return result;
}
