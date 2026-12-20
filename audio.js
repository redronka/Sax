// Wysokości koncertowe dla zapisu altu Es.
const midi = [51,53,55,56,58,60,62,63]
const hz = n => 440 * 2 ** ((n-69)/12)
const pitchOf = n => hz(midi[notes.indexOf(n)])
let context,master,bus,clickBus
function unlock(){
 if(!context){
  context=new AudioContext()
  master=context.createGain()
  master.connect(context.destination)
 }
 master.gain.value=$("volume").value/100
 return context.resume()
}
function clearSound(){
 if(bus) bus.disconnect()
 bus=context.createGain()
 bus.connect(master)
 clickBus=context.createGain()
 clickBus.gain.value=Number($("metronome").checked)
 clickBus.connect(bus)
}
function tone(t,f,d,v,type="sine",decay=false,swell=false,output=bus){
 const o=context.createOscillator(), g=context.createGain()
 o.type=type
 o.frequency.value=f
 g.gain.setValueAtTime(0,t)
 g.gain.linearRampToValueAtTime(swell?v*.25:v,t+Math.min(.018,d*.2))
 if(swell)g.gain.linearRampToValueAtTime(v,t+d*.5)
 g.gain.exponentialRampToValueAtTime(decay ? .0001 : v*(swell ? .25 : .85),t+d*.92)
 g.gain.linearRampToValueAtTime(0,t+d)
 o.connect(g).connect(output)
 o.start(t)
 o.stop(t+d+.01)
}
function piano(t,n,d,v){
 tone(t,hz(n),d,v,"sine",true)
 tone(t,hz(n+12),d*.65,v*.35,"sine",true)
 tone(t,hz(n+19),d*.4,v*.08,"sine",true)
}
// Akordy w stroju koncertowym, po jednym na takt.
const chords=[
 [[58,62,65,69],[60,63,67,70],[58,62,65,69],[58,62,65,72]],
 [[58,62,65,69],[55,58,62,65],[60,63,67,70],[58,62,65,69],[56,60,63,67],[51,55,58,62],[53,56,60,63],[56,60,63,67]],
 [[51,55,58,62],[55,58,62,65],[53,56,60,63],[51,55,58,62],[58,62,65,69],[55,58,62,65],[53,57,60,63],[51,55,58,62]]
]
function backing(t,d,bar,beat){
 let seq=chords[level]
 if(item.section===3)seq=[ [chords[0][0]], [chords[1][0],chords[1][1]], [seq[4],seq[2],seq[2],seq[0]] ][level]
 const chord=seq[bar%seq.length]
 if(!beat || beat===2)chord.forEach((n,j)=>piano(t+j*.012,n,2.4*d,beat ? .055 : .10))
 if(level && beat%2===0) tone(t,hz(chord[0]-12+(beat?7:0)),d*1.6,.18,"triangle",true)
 if(level===2){
  tone(t,6500,.09,.04,"square",true)
  if(beat%2)tone(t+d*.66,7400,.06,.025,"square",true)
  else tone(t,70,.36,.15,"sine",true)
 }
}
function timeline(){
 const events=[]
 let beat=0,index=0
 item.bars.forEach((bar,b)=>{
  const raw=bar.replace(/![^!]*!/g,"")
  let pos=0
  for(const [,n,num,tie] of raw.matchAll(/([A-Gcz])(\d?)(-?)/g)){
   const duration=Number(num)||1
   const ev={n,index:n==="z"?-1:index++,bar:b,start:beat,duration,pos,tie}
   events.push(ev)
   beat+=duration
   pos+=duration
  }
  if(pos!==item.meter)throw Error("Niepełny takt "+(b+1)+" w "+item.title)
  if([1,7].includes(item.i)){
   events.at(-1).duration+=2
   beat+=2
   events.push({n:"z",index:-1,bar:b,start:beat,duration:4,pos:6})
   beat+=4
  }
 })
 for(let j=0;j<events.length;j++){
  const e=events[j]
  e.sound=e.duration
  if(e.tie){e.sound+=events[j+1].duration;events[j+1].joined=true}
 }
 return {events,length:beat}
}
function atBeat(b){return track.events.find(e=>e.start<=b && b<e.start+e.duration)}
function schedule(k,t){
 const mode=$("mode").selectedIndex
 const d=60/bpm
 if(k<0){tone(t,k===-item.meter?1100:800,.09,.24,"sine",true,false,clickBus);return}
 const b=k%track.length,e=atBeat(b),pos=e.pos+b-e.start
 tone(t,pos===0?1050:720,.08,.23,"sine",true,false,clickBus)
 if(mode===3)return
 if(item.section>=2)backing(t,d,e.bar,pos)
 const question=item.section===3&&level===1&&e.bar<2
 if(e.start===b && e.n!=="z" && !e.joined && (mode<2||question&&mode===2)){
  const gain=(mode===0||question ? .27 : .105)*(item.i===2?1.18:1)
  const length=d*e.sound*.96
  const swell=item.bars[e.bar].includes("!<(!")
  tone(t,pitchOf(e.n),length,gain,"triangle",false,swell)
  tone(t,pitchOf(e.n)*2,length,gain*.18,"sine",false,swell)
 }
}
