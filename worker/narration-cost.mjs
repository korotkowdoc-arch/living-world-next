// Provider-independent, server-side accounting primitives. No API calls or persistence.
function integer(value,name){if(!Number.isSafeInteger(value)||value<0)throw new RangeError(name);return BigInt(value);}
function safe(value){if(value>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError('cost overflow');return Number(value);}
const MILLION=1000000n;
// Rates: integer USD microdollars per million tokens. Round up once per request.
export function narrationCost({inputTokens,outputTokens,cachedInputTokens=0},rates){
 const input=integer(inputTokens,'inputTokens'),output=integer(outputTokens,'outputTokens'),cached=integer(cachedInputTokens,'cachedInputTokens');
 if(cached>input)throw new RangeError('cached exceeds input');
 const i=integer(rates.input,'input rate'),o=integer(rates.output,'output rate'),c=integer(rates.cachedInput??rates.input,'cached rate');
 const total=(input-cached)*i+cached*c+output*o;
 return safe((total+MILLION-1n)/MILLION);
}
// Pure preflight only: caller must reserve atomically in durable storage before dispatch.
export function narrationPreflight({inputTokenUpperBound,maxOutputTokens,spentMicros,reservedMicros,limitMicros},rates){
 const estimatedMicros=narrationCost({inputTokens:inputTokenUpperBound,outputTokens:maxOutputTokens}, {...rates,input:Math.max(rates.input,rates.cachedInput??rates.input)});
 const used=integer(spentMicros,'spent')+integer(reservedMicros,'reserved');
 const limit=integer(limitMicros,'limit');
 if(integer(maxOutputTokens,'maxOutputTokens')===0n)throw new RangeError('zero output cap');
 return {allowed:used+BigInt(estimatedMicros)<=limit,estimatedMicros,remainingMicros:safe(used>=limit?0n:limit-used)};
}
