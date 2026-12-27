import {personalityEvolution} from './personality-evolution.mjs';
import {individualMemory} from './individual-memory.mjs';
import {causalMemory} from './causal-memory.mjs';
import {recentRegistryState} from './state-delta.mjs';
import {activeTaskRecall} from './task-tracker.mjs';
import {characterAge} from './character-state.mjs';
import {limitedNarratorMemory} from './narration-budget.mjs';
const text=v=>typeof v==='string'?v.trim():'';
const norm=v=>text(v).toLocaleLowerCase('ru');
function checkedList(values,max,min,limit,name){
 if(values===undefined)return [];
 if(!Array.isArray(values)||values.length>max)throw Error('Invalid '+name+' list');
 const out=[];
 for(const value of values){
  const v=text(value);if(v.length<min||v.length>limit)throw Error('Invalid '+name+' value');
  if(!out.includes(v))out.push(v);
 }
 return out;
}
export function sceneFocusInput({actors,queries}={}){
 const a=checkedList(actors,8,1,140,'actor'),q=checkedList(queries,4,2,140,'query');
 if(!a.length&&!q.length)throw Error('Provide at least one actor or search query');
 return {actors:a,queries:q};
}
function includesText(value,queries){
 return typeof value==='string'&&queries.some(q=>norm(value).includes(norm(q)));
}
const groups=['people','relationships','knowledge','plans','obligations','balances','items','stock','worldFacts','offscreen'];
export function focusedSceneContext(projection,focus,{complete=true,maxChars=18000,worldTime=null,scenes=[]}={}){
 const input=sceneFocusInput(focus);
 const actorSet=new Set(input.actors);
 // Case-sensitive recorded identities: exact actor keys do not merge distinct characters.
 const match=v=>actorSet.has(text(v));
 const selected={};
 const queries=input.queries;
 const queryFields=['key','id','record_id','item_id','plan_id','commitment_id','product_id','topic_id','goal','title','name','fact','description','place','next_step','obstacle','evidence','claim','resource','activity','terms','function','purpose','milestone'];
 const queryScore=entry=>{let score=0;for(const query of queries){const q=norm(query),exact=queryFields.some(k=>norm(entry[k])===q);const hit=queryFields.some(k=>norm(entry[k]).includes(q))||(entry.state_fields||[]).some(x=>norm(x.value).includes(q))||(entry.relationship_fields||[]).some(x=>norm(x.evidence).includes(q));if(exact)score+=12;else if(hit)score+=6;}return score;};
 for(const key of groups){
  const entries=Array.isArray(projection[key])?projection[key]:[];
  selected[key]=entries.filter(entry=>{
   if(!entry)return false;
   if(queryScore(entry))return true;
   // Never include all knowledge merely because another selected actor knows a related phrase.
   // A query may find a fact, but its actual holder and source remain explicit.
   if(key==='people')return match(entry.name)||includesText(entry.name,queries)||includesText(entry.description,queries)||
    (entry.state_fields||[]).some(v=>includesText(v.value,queries));
   if(key==='relationships')return match(entry.a)||match(entry.b)||includesText(entry.evidence,queries)||(entry.relationship_fields||[]).some(x=>includesText(x.value,queries)||includesText(x.evidence,queries));
   if(key==='stock')return match(entry.holder)||includesText(entry.product_id,queries);
   if(key==='items')return match(entry.holder)||match(entry.actor)||match(entry.counterparty)||
    includesText(entry.item_id,queries)||includesText(entry.name,queries)||includesText(entry.evidence,queries);
   return match(entry.actor)||match(entry.counterparty)||match(entry.sender)||match(entry.recipient)||match(entry.teacher)||match(entry.responsible)||match(entry.a)||match(entry.b)||(Array.isArray(entry.actors)&&entry.actors.some(match))||
    includesText(entry.resource,queries)||includesText(entry.function,queries)||includesText(entry.terms,queries)||includesText(entry.claim,queries)||includesText(entry.milestone,queries)||includesText(entry.from_key,queries)||includesText(entry.to_key,queries)||includesText(entry.fact,queries)||includesText(entry.topic_id,queries)||includesText(entry.title,queries)||includesText(entry.purpose,queries)||includesText(entry.group_id,queries)||includesText(entry.goal,queries)||includesText(entry.key,queries)||
    includesText(entry.description,queries)||includesText(entry.name,queries)||includesText(entry.place,queries)||includesText(entry.activity,queries)||includesText(entry.evidence,queries);
  });
 }
 selected.events_replayed=projection.events_replayed;
 selected.validation_warnings=projection.validation_warnings||[];
 return {focus:input,memory_complete:complete,memory:limitedNarratorMemory(selected,{maxChars,maxEntriesPerCategory:20,scenes,rankRecord:queries.length?queryScore:null}),personality_evolution:personalityEvolution(projection,scenes,{actors:input.actors,complete,maxChars:8000}),individual_memory:individualMemory(projection,scenes,{actors:input.actors,queries:input.queries,complete,limit:8,maxChars:10000}),causal_memory:causalMemory(projection,scenes,{actors:input.actors,keys:input.queries,complete,clock:worldTime,limit:8,maxChars:7000}),recent_state:recentRegistryState(projection,scenes,{actors:input.actors,complete}),active_tasks:activeTaskRecall(projection,input.actors,{clock:worldTime,complete,limit:12,maxChars:7000}),
  life_context:input.actors.flatMap(name=>{const age=characterAge((projection.people||[]).find(p=>p.name===name),worldTime);return age?[{actor:name,age}]:[];}),
  matched_actor_names:input.actors.filter(name=>(projection.people||[]).some(p=>p.name===name)),
  identity_policy:'Names are exact recorded labels. Unmatched names and missing fields do not prove that a character or fact is absent. Search the source text for variants.',
  knowledge_policy:'A retrieved fact remains known only to its recorded holder via its recorded channel. The narrator must not give it to other characters automatically.',
  continuity_policy:'This is a focused sample of the active branch, not a full account. No facts from alternate branches, no automatic completion of intentions, no forced reconciliation.'};
}
export function literalFocusHits(query,rows,{maxChars=320}={}){
 const max=Math.max(100,Math.min(600,Number(maxChars)||320));
 return {query,kind:'literal_text_only',hits:(Array.isArray(rows)?rows:[]).slice(0,8).map(r=>({
  scene_id:r.scene_id,world_time:r.world_time??null,
  excerpt:String(r.snippet||'').slice(0,max),
  excerpt_truncated:String(r.snippet||'').length>max
 })),more_may_exist:(rows||[]).length>=8,
 policy:'Literal text hit, not a confirmed event. Read get_story_scene before interpreting.'};
}

/** Merge bounded server-side literal search results without downloading ancestry bodies.
 * Only returned scene IDs in the pinned ancestry are usable; excerpts are not facts. */
export function indexedHistoricalSources(batches,scenes,{complete=true,limit=8,maxChars=5000,pageSize=8}={}){
 const positions=new Map(scenes.map((s,i)=>[s.id,i])),groups=new Map();
 let failed=0,excluded=0,possiblyTruncated=0;
 for(const {query,rows} of batches){
  if(!Array.isArray(rows)){failed++;continue;}
  if(rows.length>=pageSize)possiblyTruncated++;
  for(const r of rows){
   if(!positions.has(r.scene_id)||typeof r.snippet!=='string'){excluded++;continue;}
   if(!groups.has(r.scene_id))groups.set(r.scene_id,{scene_id:r.scene_id,world_time:r.world_time??null,matched_terms:[],excerpt:r.snippet.slice(0,400),excerpt_truncated:r.snippet.length>400,kind:'indexed_literal_source_hint'});
   const g=groups.get(r.scene_id);if(!g.matched_terms.includes(query))g.matched_terms.push(query);
  }
 }
 const ranked=[...groups.values()].sort((a,b)=>b.matched_terms.length-a.matched_terms.length||positions.get(b.scene_id)-positions.get(a.scene_id));
 const records=[];
 for(const r of ranked){if(records.length>=limit)break;records.push(r);if(JSON.stringify(records).length>maxChars)records.pop();}
 return {canonical:false,status:!batches.length?'not_requested':failed===batches.length?'unavailable':!complete||failed||excluded?'partial':'indexed_search',queries_requested:batches.length,queries_failed:failed,excluded_hits:excluded,possibly_truncated_queries:possiblyTruncated,total_matching:ranked.length,records,omitted:ranked.length-records.length,more_may_exist:possiblyTruncated>0||!complete||failed>0||excluded>0,policy:'Bounded server-side literal search in the pinned active ancestry. Counts are returned matches, not a full text scan. Snippets are retrieval hints; open get_story_scene to verify exact context. No automatic knowledge or canonical changes.'};
}
