// Tests the UI controller with a tiny DOM fixture, not a real browser.
const vm=require("node:vm");
const fs=require("node:fs");
const path=require("node:path");
const assert=require("node:assert/strict");
const elements={main:{innerHTML:""},toast:{classList:{add(){},remove(){}}},clock:{textContent:""}};
const storage={};
let intervalId=0;
const listeners={};
const context=vm.createContext({window:{},document:{
 getElementById:id=>elements[id]||{},
 querySelectorAll:()=>[],
 querySelector:()=>({focus(){}}),
 addEventListener:(name,cb)=>listeners[name]=cb,
 hidden:false
},localStorage:{getItem:key=>storage[key],setItem:(key,v)=>storage[key]=v},setInterval:()=>++intervalId,clearInterval(){},setTimeout:()=>0,clearTimeout(){},confirm:()=>true,console});
for(const file of ["missions.js","engine.js","game.js"]){
 let code=fs.readFileSync(path.join(__dirname,"..","src",file),"utf8");
 if(file==="engine.js")code+="\nvar CyberEngine=window.CyberEngine;";
 vm.runInContext(code,context);
}
const exec=code=>vm.runInContext(code,context);
assert.match(elements.main.innerHTML,/Defend the/);
exec('begin("training")');
for(let i=0;i<6;i++){
 exec('marked=new Set(MISSIONS[run.index].evidence.flatMap((e,i)=>e[3]?[i]:[]));chosen=MISSIONS[run.index].actions.findIndex(a=>a[1]);submit()');
 assert.match(elements.main.innerHTML,/Threat contained/);
 exec('advance()');
}
assert.match(elements.main.innerHTML,/Mission complete/);
assert.equal(exec('run.score'),960);
assert.equal(exec('history.length'),1);
assert.equal(JSON.parse(storage["cd-records-v1"])[0].score,960);
exec('navigate("records")');assert.match(elements.main.innerHTML,/960 XP/);
exec('begin("challenge")');assert.equal(exec('remaining'),60);
exec('paused=true;render();clock()');assert.match(elements.main.innerHTML,/Operation paused/);
exec('paused=false;render();clock();submit(true)');assert.match(elements.main.innerHTML,/Time expired/);
exec('advance()');assert.equal(exec('remaining'),90);
for(let i=0;i<3;i++)exec('submit(true);advance()');
assert.equal(exec('run.finished'),true);
assert.equal(exec('run.health'),0);
assert.match(elements.main.innerHTML,/Network overwhelmed/);
console.log("Game controller tests passed: perfect run, saved record, pause, timeout, adaptive time, loss state.");
