import {narrationCost,narrationPreflight} from './narration-cost.mjs';
// Internal orchestration only. The caller must authenticate userId and authorize
// the world, enforce input limits, and supply trusted provider/rate configuration.
export async function runBudgetedNarration({userId,requestId,inputTokenUpperBound,maxOutputTokens,rates,generate,reserve,settle}){
 const {estimatedMicros}=narrationPreflight({inputTokenUpperBound,maxOutputTokens,spentMicros:0,reservedMicros:0,limitMicros:Number.MAX_SAFE_INTEGER},rates);
 if(estimatedMicros<=0)throw new Error('positive reservation required');
 const status=await reserve(userId,requestId,estimatedMicros);
 if(status!=='reserved')return {status};
 // Never automatically retry a dispatch: an ambiguous failure may be billable.
 let response;
 try{response=await generate({maxOutputTokens});}
 catch{return {status:'reconciliation_required'};}
 let actualMicros;
 try{actualMicros=narrationCost(response.usage,rates);}
 catch{return {status:'reconciliation_required'};}
 try{
 const result=await settle(userId,requestId,actualMicros);
 if(!['settled','duplicate'].includes(result))return {status:'reconciliation_required'};
 }catch{return {status:'reconciliation_required'};}
 return {status:'generated',text:response.text,actualMicros,estimateExceeded:actualMicros>estimatedMicros};
}
