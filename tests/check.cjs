// Uruchamianie z katalogu repozytorium: node tests/check.cjs
const fs = require("node:fs")
const vm = require("node:vm")
const assert = require("node:assert/strict")
const source = name => fs.readFileSync(name+".js","utf8")
const scope = vm.createContext({assert})
vm.runInContext(source("lessons")+source("course")+source("audio")+source("tuner").split("const graph=")[0],scope)
vm.runInContext(`
let item
assert.equal(levels.length,14)
assert.equal(book.length,33)
assert.equal(fingers.length,notes.length)
assert.equal(names.length,notes.length)
assert.deepEqual(book.slice(16).map(s=>s.split("|").length),
 [24,18,14,16,8,8,18,16,48,50,112,96,74,66,62,108,48])
assert.equal(pitchOf("k"),pitchOf("c")*2)
assert.equal(pitchOf("d"),pitchOf("D")*2)
assert.equal(book[28].split("|").at(-3),"EA")
assert.equal(book[32].split("|").at(-1),"CcCz")
for(let i=1;i<=32;i++){
 const bars=levels.slice(1).flatMap(l=>l.items.filter(x=>x.i===i).flatMap(x=>x.bars))
 assert.equal(bars.join("|"),book[i])
}
for (const [i,level] of levels.entries()){
 assert.equal(level.items.reduce((s,x)=>s+x.seconds,0),[900,1800,1500][i]??1800)
 for(item of level.items){
  const t=timeline()
  if(item.harmony){
   assert.equal(item.harmony.length,item.bars.length)
   for(const s of item.harmony)assert.ok(voicings[s.slice(1)])
  }
  assert.ok((t.length+item.meter)*60/level.tempo <= item.seconds, item.title)
  for(const [j,e] of t.events.entries()){
   assert.ok(e.n==="z" || notes.includes(e.n))
   assert.ok(Number.isInteger(e.start*2))
   if(e.n!=="z")assert.ok(e.gain>0 && e.gain<=1)
   if(e.tie)assert.equal(t.events[j+1].n,e.n)
  }
 }
}
item=levels[9].items[2]
assert.deepEqual(timeline().events.slice(2,6).map(e=>e.start),[2,2.5,3,3.5])
item=levels[13].items[2]
assert.deepEqual(timeline().events.slice(0,3).map(e=>e.duration),[2,1.5,.5])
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
