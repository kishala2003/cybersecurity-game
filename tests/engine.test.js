const assert = require("node:assert/strict");
const E = require("../src/engine.js");
const missions = require("../src/missions.js");
assert.equal(missions.length,6);
let run=E.newRun();
for(const m of missions){
 const flags=m.evidence.flatMap((e,i)=>e[3]?[i]:[]);
 const answer=m.actions.findIndex(a=>a[1]);
 const good=E.evaluate(m,flags,answer);
 assert.equal(good.correct,true);assert.equal(good.points,160);assert.equal(good.damage,0);
 const bad=E.evaluate(m,[],m.actions.findIndex(a=>!a[1]));
 assert.equal(bad.correct,false);assert.equal(bad.damage,25);
 assert.equal(E.evaluate(m,flags,answer,true).points,145);
 assert.equal(E.evaluate(m,flags,answer,false,true).points,0);
 assert.equal(E.evaluate(m,flags,answer,false,true).damage,25);
 assert.equal(E.evaluate(m,[],answer).damage,9);
 run=E.apply(run,m,good);
}
assert.equal(run.health,100);assert.equal(run.score,960);assert.equal(run.index,6);
assert.equal(E.rank(run.score),"Elite responder");
assert.equal(E.duration(run),60);
const bad=E.apply(E.newRun("challenge"),missions[0],E.evaluate(missions[0],[],missions[0].actions.findIndex(a=>!a[1])));
assert.equal(E.duration(bad),90);
console.log("All engine tests passed (6 missions, scoring, hints, timeout, adaptive timing, rank).");
