// Uruchamianie z katalogu repozytorium: node tests/check.cjs
const fs = require("node:fs")
const vm = require("node:vm")
const assert = require("node:assert/strict")
const source = name => fs.readFileSync(name+".js","utf8")
const scope = vm.createContext({assert,abc:require("../vendor/abcjs-basic-min.js")})
vm.runInContext(["lessons","course","practice","fingerings","maryi","vocal","repertoire","catalog","audio","five-data","father-data","repertoire-data","five","advanced","harmony","leaps","dance","collection","warmups","guide"].map(source).join("\n")+source("tuner").split("const graph=")[0],scope)
vm.runInContext(`
let item
const bluesRoots=[60,67,62,69,64,71,66,61,68,63,70,65]
assert.equal(bluesScales.length,bluesRoots.length)
for(const [i,scale] of bluesScales.entries()){
 item=scale
 const playback=timeline()
 assert.equal(playback.length,16)
 assert.deepEqual(playback.events.map(e=>e.start),[0,1,2,3,4,5,6,8,9,10,11,12,13,14])
 assert.deepEqual(playback.events.map(e=>e.grip[0]+9-bluesRoots[i]),[0,3,5,6,7,10,12,12,10,7,6,5,3,0],scale.title)
}
assert.equal(concepts.length,levels.length)
assert.equal(new Set(concepts).size,133)
const revisions=chapters.flatMap((_,c)=>revisionItems(c))
const numbers=new Set(revisions.map(studyNumber))
assert.deepEqual(Array.from({length:264},(_,i)=>i+1).filter(n=>!numbers.has(n)),[207,208,257,258,259,260,261,262,263,264])
assert.equal(revisions.find(x=>studyNumber(x)===38).bars.length,32)
assert.deepEqual([...new Set(revisions.filter(x=>x.complete).map(studyNumber))],Array.from({length:255},(_,i)=>i+1).filter(n=>n<206||n>208))
assert.equal(revisions.filter(x=>x.style==="study").length,20)
for(const x of revisions){
 item=x
 assert.ok(!x.bars.some(bar=>!bar.trim()||bar.includes("undefined")),x.title)
 const playback=timeline()
 const expected=x.bars.reduce((sum,_,bar)=>sum+meterAt(x,bar),0)
 assert.ok(playback.length>=expected,x.title)
 if(x.style==="study")assert.equal(playback.length,x.bars.length*x.meter)
 if(x.author)assert.equal(printedPage(x),null)
 else assert.ok(printedPage(x)>0&&pdfNumber(printedPage(x))<=140,x.title)
 if(x.harmony)assert.equal(x.harmony.length,x.bars.length)
 if(x.symbols)assert.equal(x.symbols.length,x.bars.length)
}
const mixed=revisions.find(x=>studyNumber(x)===74)
assert.deepEqual([0,7,8,23].map(i=>meterAt(mixed,i)),[3,3,2,2])
item=mixed
assert.equal(timeline().length,56)
assert.deepEqual([1,84,89,132].map(pdfNumber),[13,96,97,140])
assert.deepEqual([...toneLibrary(0).keys()],["long"])
assert.equal(toneLibrary(2).size,4)
const library=toneLibrary(levels.length-1)
assert.equal(library.size,12)
assert.equal(library.get("long")[0].notes,"G¹")
assert.equal(library.get("response")[0].notes,"G¹ · B¹ · C²")
assert.equal([...library.values()].flat().length,levels.flatMap(l=>l.items.filter(x=>x.section===0)).length)
for(const token of ["^G","^g"]){
 const [,name,grip,aux]=altoGrip(token,"C",{})
 const diagram=fingeringDiagram(grip,token==="^g",aux)
 assert.equal(grip,"1110000")
 assert.ok(diagram.svg.includes('x="30" y="29" width="14" height="6" rx="1.8" stroke="#b64c0c" fill="#b64c0c"'),name)
 assert.ok(diagram.hint.includes("Lewym małym palcem"))
}
item=maryiPart()
const vocal=timeline()
const beginner=maryiPart(1,224,"C")
assert.equal(beginner.bars[0],"z2E-EF2")
assert.equal(beginner.vocalTrack.events.length,vocal.events.length)
for(const [i,e] of beginner.vocalTrack.events.entries()){
 const ref=vocal.events[i]
 assert.equal(e.start,ref.start)
 assert.equal(e.sound,ref.sound)
 assert.equal(e.joined,ref.joined)
 if(ref.n==="z")assert.equal(e.n,"z")
 else {
  assert.equal(midi[notes.indexOf(e.n)],ref.n-9)
  assert.ok(fingers[notes.indexOf(e.n)])
 }
}
assert.equal(beginner.vocalTrack.shift,-9)
assert.equal(vocal.length,224*3)
assert.equal(vocal.events.filter(e=>e.n!=="z").length,625)
assert.equal(vocal.events.filter(e=>e.joined).length,214)
assert.equal(vocal.chords.flat().length,631-284)
assert.equal(vocal.chords.flat().reduce((sum,n)=>sum+n.beats,0),631*3)
assert.equal(vocal.events.filter(e=>e.duration===.25).length,4)
assert.equal(noteLabel(64),"Cis²")
assert.equal(noteLabel(77),"D³")
assert.equal(pitchOf(69),440)
assert.equal(maryiPart(78,81).vocalTrack.length,12)
assert.throws(()=>maryiPart(3,2))
for(let i=1;i<=224;i++){
 const bar=maryiPart(i,i).vocalTrack
 assert.ok(!bar.events[0].joined)
 for(const e of bar.events)assert.ok(e.start+e.sound<=3)
}
assert.ok(catalog.some(s=>s.id==="panther"&&!s.vocal&&s.video==="VyZiIuMufTA"))
assert.equal(new Set(catalog.map(s=>s.id)).size,catalog.length)
for(const s of catalog)assert.ok(s.id && s.artist && s.title && (s.video||versionsBySong.has(s.id)) && s.goal)
assert.ok(catalog.find(s=>s.id==="maryi").vocalVideo)
for(const s of catalog.filter(s=>s.vocal))assert.ok(s.vocalVideo)
for(const s of repertoire.flat())assert.ok(catalog.some(c=>c.title===s.title && c.artist===s.artist))
assert.deepEqual(repertoire.map(list=>list.length),[4,11,14,17,19,20,22,24,25,26,27,27,27])
for(const [i,list] of repertoire.entries()){
 const ids=new Set(list.map(s=>s.songId))
 assert.equal(ids.size,list.length)
 for(const previous of repertoire[i-1]||[])assert.ok(ids.has(previous.songId),previous.title)
 for(const song of list){
  assert.ok(song.from<=chapters[i][0])
  assert.equal(song,versionsBySong.get(song.songId).filter(v=>v.from<=chapters[i][0]).at(-1))
 }
}
for(const [id,versions] of versionsBySong){
 const first=versions[0].from
 assert.ok(!repertoireThrough(first-1).some(s=>s.songId===id))
 assert.ok(repertoireThrough(first).some(s=>s.songId===id))
 assert.ok(repertoire.at(-1).includes(versions.at(-1)))
}
for(const [i,list] of repertoire.slice(0,2).entries()){
 const part=list.find(s=>s.songId==="maryi"),last=i===0?3:6
 assert.equal(part.totalBars,last)
 assert.deepEqual(part.bars,beginner.bars.slice(0,last).map((b,j)=>j===last-1?b.replace(/-$/,""):b))
 assert.deepEqual(part.vocalTrack,maryiPart(1,last,"C").vocalTrack)
 assert.deepEqual(list.filter(s=>s.vocal).map(s=>s.artist).sort(),i?["Cat Stevens","Elton John","Herkules","Ralph McTell","Richard Marx","TGD"]:["Ralph McTell","Richard Marx","TGD"])
}
for(const s of [...songVersions,rhythmPractice]){
 for(item of s.lessonVersion?[s,{...s,...s.lessonVersion}]:[s]){
  if(!item.vocalTrack&&!item.midiSteps){
   if(item.style==="fivePractice"){
    assert.equal(item.meter,5)
    assert.equal(timeline().length,item.bars.length*5)
    continue
   }
   assert.equal(item.bars.length,item.harmony.length)
   for(const chord of item.harmony)assert.ok(voicings[chord.replace(/^[A-G]b?/,"")])
  }
  assert.equal(timeline().length,item.bars.reduce((sum,_,i)=>sum+meterAt(item,i),0))
 }
}
assert.equal(midiEditionId("london",false),"oboe")
item=editionPart("london",1,86)
assert.equal(timeline().length,330)
item=editionPart("london",15,16)
assert.equal(timeline().length,6)
assert.equal(meterAt(item,1),4)
assert.equal(midiEditionId("candle",true),"candle")
assert.equal(midiEditionId("candle",false),null)
item=versionsBySong.get("candle").find(s=>!s.vocal)
assert.deepEqual(timeline().events.filter(e=>e.n!=="z"&&!e.joined).map(e=>e.n),candleGuitarLeadNotes.map(n=>n[2]))
assert.equal(midiEditionId("house",false),"tenor")
assert.equal(midiEditionId("father",false),null)
for(const [id,count,size] of [["london",86,406],["oboe",86,71],["candle",60,376],["house",104,376],["tenor",104,265],["someday",98,432],["panther",91,341],["hercules",73,387]]){
 const edition=midiEditions[id]
 assert.equal(edition.bars.length,count)
 item=editionPart(id,1,count,{})
 const melody=timeline().events.filter(e=>e.n!=="z"&&!e.joined)
 assert.equal(melody.length,size,id)
 assert.deepEqual(melody.map(e=>e.n),edition.lead.map(n=>n[2]),id)
 assert.equal([...item.midiSteps.values()].flat().length,size)
 for(let bar=1;bar<=count;bar++){
  item=editionPart(id,bar,bar)
  const length=edition.shortBars?.includes(bar)?2:4
  assert.equal(timeline().length,length)
  for(const [k,notes] of item.midiSteps)for(const e of notes){
   assert.ok(e.duration>0&&k/24+e.delay+e.duration<=length+.00001,id)
  }
 }
}
item=fatherPart(1,52)
assert.equal(timeline().length,208)
const lead=timeline().events.filter(e=>e.n!=="z"&&!e.joined)
assert.equal(lead.length,284)
for(const [i,n] of fatherNotes.filter(x=>x[1]===3).entries()){
 assert.equal(lead[i].n,n[2])
 assert.ok(Math.abs(lead[i].start-n[0]/192)<=.125)
}
assert.throws(()=>fatherPart(1,53))
assert.equal(fatherPart(6,6).bars[0],"z3 e/2f/2")
item=fivePart(1,184)
assert.equal(timeline().length,920)
assert.deepEqual(timeline().events.filter(e=>e.n!=="z"&&!e.joined).map(e=>e.n),fiveNotes.filter(x=>x[1]===3).map(x=>x[2]))
assert.equal([...item.midiSteps.values()].flat().length,4966)
const fiveScore=abc.parseOnly("X:1\\nM:5/4\\nL:1/4\\nK:Cm\\n"+item.bars.join("|")+"||")[0]
assert.ok(!fiveScore.warnings)
const midiAlto=fiveNotes.filter(n=>n[1]===3)
const scoreAlto=fiveScore.setUpAudio().tracks[0].filter(n=>n.cmd==="note")
assert.equal(scoreAlto.length,466)
for(const [i,n] of scoreAlto.entries()){
 assert.equal(n.pitch-9,midiAlto[i][2])
 assert.ok(Math.abs(n.start*4-midiAlto[i][0]/192)<=.125)
}
for(let i=1;i<=184;i++){
 item=fivePart(i,i)
 assert.equal(timeline().length,5)
 for(const [k,notes] of item.midiSteps)for(const e of notes)assert.ok(k/24+e.delay+e.duration<=5.00001)
}
const five=versionsBySong.get("take-five")
assert.equal(catalog.find(s=>s.id==="take-five").vocal,false)
const tones=[58,63,66,68,69,70,69,68,66,58,61,63,61,58,56,58,65,63,61,63]
for(const [i,expected] of [tones.slice(0,9),tones.slice(9),tones].entries()){
 item=five[i]
 assert.deepEqual(timeline().events.filter(e=>e.n!=="z").map(e=>e.grip[0]),expected)
 assert.ok(item.url.endsWith("DQLkR0pzsRc"))
}
assert.equal(readFiveChords(""),null)
assert.throws(()=>readFiveChords("C|C|C"))
assert.throws(()=>readFiveChords("C|H|C|C"))
assert.deepEqual(readFiveChords("C|C|C|C F#m7")[3][1].tones,[54,57,61,64])
const march=versionsBySong.get("imperial")
assert.deepEqual(march.map(v=>[v.from,v.bars.length,v.tempo]),[[6,4,56],[14,2,64],[48,4,76]])
assert.equal(catalog.find(s=>s.id==="imperial").vocal,false)
assert.deepEqual(catalog.filter(s=>s.textbook).map(s=>s.id),
 ["saints","sole","paloma","brahms","karlik","adele","leaves","summertime","czardas","venice"])
for(const song of catalog){
 const versions=versionsBySong.get(song.id)
 if(versions)assert.equal(versions[0].from,song.from,song.title)
}
for(const l of levels)assert.deepEqual([...new Set(l.items.map(x=>x.section))],[0,1,2,3])
assert.equal(levels.length,133)
const technicalParts=n=>levels[n-1].items.filter(x=>x.section===1)
assert.equal(levels.length,chapters.at(-1)[0])
assert.deepEqual([116,117,118].map(n=>technicalParts(n).length),[5,6,6])
const lastStudies=levels.slice(115).flatMap(l=>l.items.filter(x=>x.section===1))
assert.deepEqual([...new Set(lastStudies.filter(x=>!x.author).map(x=>x.exercise))],
 Array.from({length:18},(_,i)=>239+i))
const studyParts=n=>lastStudies.filter(x=>x.exercise===n)
for(const [n,part,from,to,after] of [[246,1,1,14,32],[248,1,5,34,36],[251,0,1,16,16],[253,0,1,11,12],[255,0,1,10,20]]){
 const bars=studyParts(n)[part].bars
 assert.deepEqual(bars.slice(after,after+to-from+1),bars.slice(from-1,to))
}
assert.deepEqual(studyParts(254).map(x=>x.key),["E","E","F"])
assert.equal(studyParts(256)[0].pickup,1.5)
assert.equal(levels[126].items.at(-1).bars.length,24)
assert.deepEqual([...new Set(technicalParts(129).slice(0,-1).map(x=>x.sourcePage))],[130,131,132])
assert.deepEqual([129,130,131,132,133].map(n=>technicalParts(n).filter(x=>x.author).map(x=>x.bars.length)),
 [[12],[16],[12,12],[8,8,8],[16,16]])
assert.deepEqual(levels.slice(128).map(l=>l.tempo),[84,88,92,80,86])
for(const l of levels.slice(115))assert.equal(l.items.reduce((s,x)=>s+x.seconds,0),1800)
item=levels.at(-1).items.at(-1)
assert.equal(item.bars.length,48)
assert.deepEqual(item.bars.slice(0,16),item.bars.slice(32))
assert.deepEqual(item.harmony.slice(0,16),item.harmony.slice(16,32))
item=technicalParts(120)[0]
assert.equal(timeline().events.find(e=>e.tie).sound,5)
assert.deepEqual(technicalParts(115).map(s=>s.key),["A","C","G","E","D","Em"])
for(const [direction,part] of technicalParts(114).slice(1,3).entries()){
 item=part
 const slides=timeline().events.filter(e=>e.slide)
 assert.equal(slides.length,10)
 for(const [i,slide] of slides.entries())assert.equal(slide.glideTo-slide.n,(direction?-1:1)*(i+2))
}
assert.equal(technicalParts(63).length,12)
assert.equal(technicalParts(90)[0].bars.length,9)
assert.deepEqual(technicalParts(90).slice(1).map(x=>[x.author,x.tempo,x.meter,x.bars.length]),[[true,60,4,8],[true,84,2,8]])
assert.equal(technicalParts(91).flatMap(x=>x.bars).length,24)
assert.equal(technicalParts(92).flatMap(x=>x.bars).length,12)
assert.equal(technicalParts(94).length,24)
const exercises=new Set()
for(let levelNumber=95;levelNumber<=104;levelNumber++){
 for(item of technicalParts(levelNumber)){
  exercises.add(item.exercise)
  assert.equal(item.symbols.length,item.bars.length)
  const sequence=timeline()
  for(const [bar,symbol] of item.harmony.entries()){
   const root=midi[notes.indexOf(symbol[0])]-(symbol[1]==="b"?1:0)
   const chord=[0,...voicings[symbol.replace(/^[A-G]b?/,"")]]
   const pitches=sequence.events.filter(e=>e.bar===bar).map(e=>e.n)
   const id=item.title+" "+symbol+" "+item.bars[bar]
   const measure=item.firstMeasure+bar
   assert.equal(pitches[0],48+measure+(item.exercise===228&&measure>=9?measure-8:0),id)
   for(const pitch of pitches)assert.ok(chord.some(i=>(pitch-root-i)%12===0),id)
   if(item.focusNote!==undefined)assert.equal(pitches[item.focusNote]-pitches[0],chord[item.focusNote],id)
  }
 }
}
assert.deepEqual([...exercises],Array.from({length:20},(_,i)=>211+i))
assert.equal(altoGrip("^^f","G#m",{})[0],altoGrip("g","C",{})[0])
assert.ok(fingeringDiagram("0000000",true,altoGrip("f'","F#m",{})[3]).hint.includes("wysokiego Fis"))
for(const n of [67,72,73,74,75,76,77,78,79,80]){
 const parts=technicalParts(n).filter(x=>x.title.includes("harmoniczna")||x.title.includes("melodyczna"))
 for(const part of parts){
  item=part
  const pitches=timeline().events.filter(e=>e.n!=="z").map(e=>e.n)
  assert.equal(pitches[0],pitches.at(-1),part.title)
  const peak=Math.max(...pitches)
  assert.equal(pitches[pitches.indexOf(peak)-1],peak-1,part.title)
  assert.equal(pitches[pitches.lastIndexOf(peak)+1],peak-(part.title.includes("melodyczna")?2:1),part.title)
 }
}
assert.deepEqual(levels.slice(14).flatMap(l=>l.items.filter(x=>x.i).map(x=>x.i)),Array.from({length:104},(_,i)=>i+33))
for(const [i,l] of levels.slice(14).entries()){
 const times=[0,1,2,3].map(section=>l.items.filter(x=>x.section===section).reduce((s,x)=>s+x.seconds,0))
 assert.ok(times[1]>=780)
 assert.deepEqual([times[0],times[2],times[3]],[360,300,360])
 assert.ok(l.items.filter(x=>x.section===1).every(x=>i>=101?x.author?i>=114:x.sourcePage>=116&&x.sourcePage<=132:i>=90?x.sourcePage>=104&&x.sourcePage<=114:i>=80?x.sourcePage>=94&&x.sourcePage<=103:i<39?x.sourcePage>=14&&x.sourcePage<=51:x.author?[90,91,92].includes(i+15):x.sourcePage>=52&&x.sourcePage<=92))
}
for(item of [...levels.slice(14).flatMap(l=>l.items),...songVersions].filter(x=>x.unit)){
 const tune=abc.parseOnly("X:1\\nM:"+(item.signature||item.meter+"/"+item.unit)+"\\nL:1/"+item.unit+"\\nK:"+item.key+"\\n"+item.bars.join("|").replaceAll("M","!wedge!")+"||")[0]
 const id=item.title+" "+item.bars[0]
 assert.ok(!tune.warnings,id+" "+tune.warnings)
 const audioNotes=[],graces=[]
 for(const n of tune.setUpAudio().tracks[0].filter(x=>x.cmd==="note")){
  if(n.style==="grace")graces.push(n)
  else audioNotes.push({...n,start:graces[0]?.start??n.start,ornaments:graces.splice(0).map(g=>g.pitch-9)})
 }
 const events=timeline().events.filter(e=>e.n!=="z"&&!e.joined)
 assert.equal(events.length,audioNotes.length,id)
 for(const [i,n] of audioNotes.entries()){
  assert.equal(String(events[i].graces?.map(g=>g[0])||[]),String(n.ornaments),id)
  assert.equal(events[i].n,n.pitch-9,id+" nuta "+i)
  assert.ok(Math.abs(events[i].start-n.start*item.unit)<.001,id+" rytm "+i)
 }
}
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
 if(i<14)assert.equal(level.items.reduce((s,x)=>s+x.seconds,0),[900,1800,1500][i]??1800)
 for(item of level.items){
  const t=timeline()
  if(item.harmony){
   assert.equal(item.harmony.length,item.bars.length)
   for(const s of item.harmony)assert.ok(voicings[s.replace(/^[A-G]b?/,"")])
  }
  assert.ok((t.length+item.meter)*60/level.tempo <= item.seconds, item.title)
  for(const [j,e] of t.events.entries()){
   assert.ok(e.n==="z" || (item.unit?Number.isInteger(e.n)&&e.grip[2].length===7:notes.includes(e.n)))
   const tick=e.start*(item.unit?item.ticks||ticksPerBeat:2)
   assert.ok(Math.abs(tick-Math.round(tick))<1e-9,item.title)
   if(e.n!=="z")assert.ok(e.gain>0 && e.gain<=1)
   if(e.tie)assert.equal(t.events[j+1].n,e.n,item.title)
  }
 }
}
// Uruchom harmonogram wirtualnie, także dla kolejnej pętli triol.
let level=14,track,bpm=60,played=0
let testMode=0
const $=()=>({selectedIndex:testMode,value:"rhythm"})
tone=(time,f,d,v)=>{
 assert.ok([time,f,d,v].every(Number.isFinite)&&d>0,item.title)
 if(f>100&&f!==1050&&f!==720)played++
}
brush=()=>{}
// Ustawienia podkładu nie mogą przywracać wyciszonej partii ucznia.
const originalTone=tone,originalBrush=brush
const checked=revisions.filter(x=>[235,236].includes(studyNumber(x)))
assert.deepEqual(checked.map(x=>x.bars.length),[39,1,9,11,17,16,8,8,32,16,8,18])
assert.deepEqual(checked.slice(8).map(x=>x.key),["C","C","C","F"])
const trills=[],secondBar=[]
// Dźwięki koncertowe altu Es i ich chwyty w obu rejestrach.
const referenceGrips=new Map([
 [49,["1111111","B"]],[50,["1111111","H"]],[57,["1110100",undefined]],
 [61,["1000000","Bis"]],[62,["1000000",undefined]],[65,["1111110",undefined]],
 [73,["1000000","Bis"]],[74,["1000000",undefined]],[80,["0000000","D+Es+E+F"]]
])
const seenGrips=new Set()
for(item of [...checked,...lastStudies]){
 if(item.harmony)item={...item,harmony:null}
 track=timeline()
 const ticks=item.ticks||ticksPerBeat
 const heard=[]
 tone=(t,f,d,v,type)=>{
  if(type==="triangle")heard.push([Math.round(t*bpm/60*ticks),Math.round(69+12*Math.log2(f/440))])
 }
 const expected=[]
 for(const e of track.events){
  assert.equal(atBeat(e.start),e,item.title)
  if(e.n==="z")continue
  for(const [pitch,name,grip,aux] of [e.grip,...(e.graces||[]),...(e.trill?[e.trill]:[])]){
   assert.match(grip,/^[01]{7}$/,name)
   if(referenceGrips.has(pitch)){
    assert.deepEqual([grip,aux],referenceGrips.get(pitch),name)
    seenGrips.add(pitch)
   }
   const diagram=fingeringDiagram(grip,pitch>=65,aux)
   assert.equal(diagram.hint.includes("oktawową"),pitch>=65,name)
  }
  if(e.joined)continue
  if(e.trill&&checked.includes(item))trills.push([e.n,e.trill[0]])
  const notes=e.trill?Array.from({length:4*e.sound},(_,i)=>i%2?e.trill[0]:e.n):[...(e.graces||[]).map(g=>g[0]),e.n]
  expected.push(...notes)
  if(item===checked[0]&&e.bar===1)secondBar.push(...notes)
 }
 if(item===checked[1])assert.deepEqual(expected,secondBar)
 if(item===checked[3]){
  const finale=track.events.filter(e=>e.bar===9)
  assert.deepEqual(finale.slice(16,21).map(e=>e.duration),Array(5).fill(1/5))
  assert.deepEqual(finale.slice(21).map(e=>e.duration),Array(6).fill(1/6))
 }
 if(item===checked[4]){
  assert.equal(track.length,97)
  assert.deepEqual(track.events.slice(0,2).map(e=>[e.start,e.pos,e.n]),[[0,5,75],[1,0,77]])
 }
 for(let k=0;k<track.length*2*ticks;k++)schedule(k/ticks,k/ticks*60/bpm)
 assert.deepEqual(heard.map(n=>n[1]),expected.concat(expected),item.title)
 for(const e of track.events.filter(e=>e.n!=="z"&&!e.joined)){
  assert.ok(heard.some(([tick])=>tick===Math.round((e.start+(swingPulse(e.bar)&&e.start%1===.5?1/6:0))*ticks)),item.title+" takt "+(e.bar+1))
 }
}
assert.deepEqual(seenGrips,new Set(referenceGrips.keys()))
assert.deepEqual(trills,[[60,62],[60,62],[67,68],[58,59],[67,68],[57,58],[64,65]])
item=studyParts(256)[0]
track=timeline()
const clicks=[]
tone=(t,f)=>{if(f>=720)clicks.push([t,f])}
assert.equal(fullMeterAt(0),4)
for(let k=8;k>0;k--)preparationClick(-k,k,fullMeterAt(0))
for(let k=0;k<3;k+=.5)schedule(k,k)
assert.deepEqual(clicks,[[-8,1100],[-7,800],[-6,800],[-5,800],[-4,1100],[-3,800],[-2,800],[-1,800],[.5,720],[1.5,1050],[2.5,720]])
tone=originalTone
function fiveMix(mode,channels){
 item=fivePart(12,16,channels)
 track=timeline()
 testMode=mode
 const count={bass:0,alto:0,piano:0,drums:0}
 tone=(t,f,d,v,type)=>{
  assert.ok([t,f,d,v].every(Number.isFinite)&&d>0)
  if(type==="triangle")count[f<hz(50)?"bass":"alto"]++
  if(type==="sine"&&f!==720&&f!==1050&&f!==62)count.piano++
 }
 brush=()=>count.drums++
 for(let i=0;i<track.length*ticksPerBeat;i++)schedule(i/ticksPerBeat,i/ticksPerBeat)
 return count
}
const mix=fiveMix(0)
assert.ok(mix.bass&&mix.alto&&mix.piano&&mix.drums)
assert.deepEqual(fiveMix(2),{...mix,alto:0})
assert.deepEqual(fiveMix(2,{1:true}),{bass:mix.bass,alto:0,piano:0,drums:0})
assert.deepEqual(fiveMix(3),{bass:0,alto:0,piano:0,drums:0})
tone=originalTone
brush=originalBrush
testMode=0
const originalPiano=piano
for(item of levels.slice(94).flatMap(l=>l.items).filter(x=>x.focusNote!==undefined)){
 const events=timeline().events
 for(let bar=0;bar<item.bars.length;bar++){
  const target=events.filter(e=>e.bar===bar)[item.focusNote].n
  const keys=[]
  piano=(t,n)=>keys.push(n)
  arrangement(0,1,bar,0)
  assert.ok(keys.length>0&&keys.every(n=>(n-target)%12!==0),item.title)
 }
}
piano=originalPiano
for(item of [...levels.slice(14).flatMap(l=>l.items),...songVersions.filter(s=>s.unit||s.vocalTrack)]){
 track=timeline()
 played=0
 const ticks=item.ticks||ticksPerBeat
 for(let k=0;k<track.length*2*ticks;k++)schedule(k/ticks,k/ticks)
 assert.ok(played>0,item.title)
}
// W finale po wyciszeniu altu sekcja zostaje, a w grze razem alt wraca po solówce.
item=levels.at(-1).items.at(-1)
track=timeline()
function voicesAt(mode,bar){
 testMode=mode
 played=0
 schedule(bar*4,0)
 return played
}
assert.ok(voicesAt(2,0)>0)
assert.ok(voicesAt(1,0)>voicesAt(2,0))
assert.equal(voicesAt(1,16),voicesAt(2,16))
assert.ok(voicesAt(1,32)>voicesAt(2,32))
assert.equal(voicesAt(3,0),0)
testMode=0
// Pierwsza rozgrzewka ma jeden odpoczynek rozdzielony między dwa wiersze.
item=levels[0].items[0]
track=timeline()
assert.equal(restCountdown(track,-1),null)
assert.equal(restCountdown(track,5.99),null)
assert.deepEqual([6,7,8,9,10].map(b=>restCountdown(track,b)?.count),[4,3,2,1,undefined])
assert.equal(restCountdown(track,8).fraction,.5)
assert.equal(restCountdown(track,19).entry.n,"G")
assert.equal(restCountdown(track,20),null)
item=levels[0].items[1]
track=timeline()
assert.equal(restCountdown(track,6).count,4)
assert.equal(restCountdown(track,9.5).fraction,.125)
item=task(0,"Pętla",60,"","zG3|A2zz")
track=timeline()
assert.equal(restCountdown(track,0).count,1)
assert.equal(restCountdown(track,6).count,3)
assert.equal(restCountdown(track,8).fraction,1/3)
assert.equal(restCountdown(track,6,1.5).count,2)
assert.equal(restCountdown(track,8.5).entry.n,"G")
item=task(0,"Pauza",60,"","z4")
assert.equal(restCountdown(timeline(),0),null)
item=levels[9].items[2]
assert.deepEqual(timeline().events.slice(2,6).map(e=>e.start),[2,2.5,3,3.5])
item=levels[13].items[2]
assert.deepEqual(timeline().events.slice(0,3).map(e=>e.duration),[2,1.5,.5])
assert.deepEqual(levels[0].items[1].bars,book[1].split("|").slice(0,8))
assert.deepEqual(levels[0].items[2].bars,book[7].split("|").slice(0,6))
assert.ok(Math.abs(pitchOf("G")-233.082)<.001)
assert.equal(tuningGoal("",null,null),null)
assert.equal(tuningGoal("",440,null).label,"Fis²")
assert.equal(tuningGoal("",hz(51),{n:"z"}).label,"C¹")
assert.equal(tuningGoal("",440,{n:"G"}).label,"G¹")
assert.equal(tuningGoal("free",440,{n:"G"}).label,"Fis²")
assert.equal(tuningGoal("E",440,null).label,"E¹")
item=repertoire[4].find(s=>s.title==="Różowa Pantera")
track=timeline()
assert.equal(item.from,39)
assert.equal(track.length,48)
assert.equal(track.events.find(e=>e.n!=="z").start,3.5)
assert.equal(track.events.filter(e=>e.n!=="z").length,33)
for(const rate of [44100,48000]){
 for(let pitch=49;pitch<=80;pitch++){
  const wave=Float32Array.from({length:4096},(_,i)=>.3*Math.sin(2*Math.PI*hz(pitch)*i/rate))
  assert.equal(detectedPitch(estimate(wave,rate)).n,pitch)
 }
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
