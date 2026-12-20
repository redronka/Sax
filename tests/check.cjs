// Uruchamianie z katalogu repozytorium: node tests/check.cjs
const fs = require("node:fs")
const vm = require("node:vm")
const assert = require("node:assert/strict")
const source = name => fs.readFileSync(name+".js","utf8")
const scope = vm.createContext({assert})
vm.runInContext(source("lessons")+source("audio")+source("tuner").split("const graph=")[0],scope)
vm.runInContext(`
let item
for (const [i,level] of levels.entries()){
 assert.equal(level.items.reduce((s,x)=>s+x.seconds,0),[900,1800,1500][i])
 for(item of level.items){
  const t=timeline()
  assert.ok((t.length+item.meter)*60/level.tempo <= item.seconds, item.title)
  for(const [j,e] of t.events.entries()){
   assert.ok(e.n==="z" || notes.includes(e.n))
   if(e.tie)assert.equal(t.events[j+1].n,e.n)
  }
 }
}
assert.deepEqual(levels[0].items[1].bars,book[1].split("|").slice(0,8))
assert.deepEqual(levels[0].items[2].bars,book[7].split("|").slice(0,6))
assert.ok(Math.abs(pitchOf("G")-233.082)<.001)
for(const rate of [44100,48000]){
 assert.equal(estimate(new Float32Array(4096),rate),null)
 for(const n of notes)for(const shift of [0,-15,25]){
  const f=pitchOf(n)*2**(shift/1200)
  const wave=Float32Array.from({length:4096},(_,i)=>{
   const phase=2*Math.PI*f*i/rate
   return .33*Math.sin(phase)+.4*Math.sin(phase*2)
  })
  assert.ok(Math.abs(1200*Math.log2(estimate(wave,rate)/f))<1)
 }
}
`,scope)
console.log("OK · takty, łuki, czas, wybór ćwiczeń, transpozycja i tuner")
