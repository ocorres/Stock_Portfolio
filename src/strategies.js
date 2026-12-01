import {portfolioVolatility} from './analytics.js';
export function cappedInverseWeights(vols){const raw=vols.map(v=>1/Math.max(v,1e-6));const weights=vols.map(()=>0);let active=raw.map((_,i)=>i),remaining=1;while(active.length){const total=active.reduce((s,i)=>s+raw[i],0);const capped=active.filter(i=>remaining*raw[i]/total>0.4);if(!capped.length){active.forEach(i=>weights[i]=remaining*raw[i]/total);break;}capped.forEach(i=>{weights[i]=0.4;remaining-=0.4;});active=active.filter(i=>!capped.includes(i));}return weights;}
export const profiles={
 conservative:{label:'Conservative',risk:'Low',description:'Lowest historical portfolio volatility among eligible combinations, using inverse-volatility allocations capped at 40%.',weights:s=>cappedInverseWeights(s.map(x=>x.volatility))},
 balanced:{label:'Balanced',risk:'Medium',description:'Equal balance of return rank and low-volatility rank across eligible combinations. Each holding receives 25%.',weights:()=>[.25,.25,.25,.25]},
 growth:{label:'Growth',risk:'High',description:'Highest weighted historical return among eligible combinations. Higher-return stocks receive 40%, 30%, 20% and 10%.',weights:s=>{const order=s.map((_,i)=>i).sort((a,b)=>s[b].return-s[a].return||s[a].ticker.localeCompare(s[b].ticker));return s.map((_,i)=>[.4,.3,.2,.1][order.indexOf(i)]);}}
};
function rank(candidates,field,descending){const sorted=[...candidates].sort((a,b)=>(a[field]-b[field])*(descending?-1:1));let i=0;while(i<sorted.length){let end=i+1;while(end<sorted.length&&sorted[end][field]===sorted[i][field])end++;const rank=(i+1+end)/2;for(let j=i;j<end;j++)sorted[j][field+'Rank']=rank;i=end;}}
export function suggest(analysis,profile){const strategy=profiles[profile];if(!strategy)throw Error('Choose a valid risk profile.');const n=analysis.stocks.length,candidates=[];
 for(let a=0;a<n-3;a++)for(let b=a+1;b<n-2;b++)for(let c=b+1;c<n-1;c++)for(let d=c+1;d<n;d++){const indices=[a,b,c,d],stocks=indices.map(i=>analysis.stocks[i]);if(new Set(stocks.map(s=>s.sector.trim().toLowerCase())).size<3)continue;const weights=strategy.weights(stocks);candidates.push({indices,weights,return:stocks.reduce((sum,s,i)=>sum+s.return*weights[i],0),volatility:portfolioVolatility(indices,weights,analysis.cov),key:stocks.map(s=>s.ticker).join(',')});}
 if(!candidates.length)throw Error('No four-stock combination covers at least three sectors.');
 if(profile==='balanced'){rank(candidates,'return',true);rank(candidates,'volatility',false);candidates.forEach(c=>c.score=(c.returnRank+c.volatilityRank)/2);}
 candidates.sort((a,b)=>(profile==='conservative'?a.volatility-b.volatility:profile==='growth'?b.return-a.return:a.score-b.score)||a.volatility-b.volatility||a.key.localeCompare(b.key));
 const best=candidates[0];return {...best,profile,candidateCount:candidates.length,holdings:best.indices.map((idx,i)=>({...analysis.stocks[idx],weight:best.weights[i]}))};
}
