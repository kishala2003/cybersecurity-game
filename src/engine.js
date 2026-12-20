(function(root){
"use strict";
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function newRun(mode="training"){return {mode,index:0,health:100,score:0,results:[],finished:false};}
function evaluate(mission,marked,action,usedHint=false,timedOut=false){
 const chosen=new Set(marked);
 const truePositive=mission.evidence.reduce((n,e,i)=>n+(e[3]&&chosen.has(i)?1:0),0);
 const falsePositive=mission.evidence.reduce((n,e,i)=>n+(!e[3]&&chosen.has(i)?1:0),0);
 const total=mission.evidence.filter(e=>e[3]).length;
 const correct=!timedOut&&Boolean(mission.actions[action]?.[1]);
 const evidencePoints=Math.max(0,truePositive*20-falsePositive*15);
 return {correct,truePositive,falsePositive,total,evidencePoints,points:timedOut?0:Math.max(0,evidencePoints+(correct?100:0)-(usedHint?15:0)),damage:timedOut?25:correct?Math.min(12,Math.max(0,(total-truePositive+falsePositive)*3)):25,usedHint,timedOut};
}
function apply(run,mission,result){
 if(run.finished) return run;
 const health=clamp(run.health-result.damage,0,100);
 return {...run,index:run.index+1,health,score:run.score+result.points,results:[...run.results,{id:mission.id,title:mission.title,...result}]};
}
function rank(score){return score>=850?"Elite responder":score>=600?"Incident specialist":score>=320?"SOC analyst":"Junior analyst";}
function duration(run){return run.results.length&&(!run.results.at(-1).correct||run.results.at(-1).truePositive<2)?90:60;}
const api={newRun,evaluate,apply,rank,duration};
if(typeof module!=="undefined")module.exports=api;else root.CyberEngine=api;
})(typeof window!=="undefined"?window:globalThis);
