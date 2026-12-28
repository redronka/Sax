// Wysokości koncertowe dla zapisu altu Es.
const midi = [51,53,55,56,58,60,62,63,65,67,68,70,72,74,75]
const hz = n => 440 * 2 ** ((n-69)/12)
const pitchOf = n => hz(typeof n==="number"?n:midi[notes.indexOf(n)])
const noteLabel = n => typeof n==="number"?concertLabel(n):names[notes.indexOf(n)]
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
function tone(t,f,d,v,type="sine",decay=false,swell=false,output=bus,glideTo){
 const o=context.createOscillator(), g=context.createGain()
 o.type=type
 o.frequency.value=f
 if(glideTo){
  o.frequency.setValueAtTime(f,t+d*.18)
  o.frequency.exponentialRampToValueAtTime(glideTo,t+d*.98)
 }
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
const voicings={"":[4,7],m:[3,7],m6:[3,7,9],9:[4,7,10,14],dim:[3,6,9],aug:[4,8],"6":[4,7,9],maj7:[4,7,11],"7":[4,7,10],m7:[3,7,10],m9:[3,7,10,14]}
function guitar(t,n,d,v){
 tone(t,hz(n),d,v,"triangle",true)
 tone(t,hz(n+19),d*.32,v*.28,"sine",true)
}
let noise
function brush(t,d,v,high=false){
 if(!noise){
  noise=context.createBuffer(1,context.sampleRate,context.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 }
 const src=context.createBufferSource(),filter=context.createBiquadFilter(),g=context.createGain()
 src.buffer=noise
 filter.type="highpass"
 filter.frequency.value=high?6500:1800
 g.gain.setValueAtTime(v,t)
 g.gain.exponentialRampToValueAtTime(.0001,t+d)
 src.connect(filter).connect(g).connect(bus)
 src.start(t);src.stop(t+d)
}
function questionAt(bar){
 if(item.soloEnd!==undefined&&bar>=item.soloEnd)return false
 const size=item.phraseBars||2
 return item.section===3 && (item.voice||level===1) && bar%(size*2)<size
}
function pantherBacking(t,d,bar,beat,root,chord){
 // Bas i szczotki. Na końcu każdego zdania bas podchodzi do dominanty.
 const step=bar%6
 const walk=[[0,7,10,4],[0,7,10,11],[0,7,3,7],[0,7,3,0],[0,7,3,7],[0,3,5,6]]
 const bass=root-12+walk[step][beat]
 tone(t,hz(bass),d*.9,.2,"triangle",true)
 tone(t,hz(bass+12),d*.32,.045,"sine",true)
 brush(t,.16,beat%2?.085:.036)
 if(beat%2)brush(t+d*2/3,.07,.045,true)
 if(beat===1||beat===3&&step!==0){
  const at=t+(beat===1?2*d/3:0)
  chord.forEach((n,j)=>piano(at+.009*j,n,d*.58,.052))
 }
 if(step===5&&beat===3)brush(t+d/3,.22,.07)
}
function pulseStyle(bar){
 return item.alternate&&bar>=4?item.alternate:item.style
}
function swingPulse(bar){
 return item.danceBand&&["swing","bop","boogie"].includes(pulseStyle(bar))
}
function horn(t,n,d,gain,brass=false){
 tone(t,hz(n),d,gain,"triangle")
 tone(t,hz(n+12),d,gain*(brass?.45:.17),"sine")
 if(brass)tone(t,hz(n+19),d,gain*.16,"sine")
}
function danceBacking(t,d,bar,beat,root,chord){
 const style=pulseStyle(bar),band=item.band
 const off=swingPulse(bar)?2/3:.5
 const boogie=style==="boogie",rock=style==="rock",latin=style==="latin",cool=style==="cool"
 const bass=boogie?[0,chord[0]-root,7,9]:rock?[0,0,7,7]:[0,chord[0]-root,7,chord[2]-root]
 if(!cool&&!latin||beat%2===0)tone(t,hz(root-12+bass[beat]),d*(cool?1.8:.94),.17,"triangle",true)
 if(boogie||rock)tone(t+off*d,hz(root-12+bass[beat]+(rock?12:7)),d*.32,.09,"triangle",true)
 if(latin&&beat%2)tone(t+d*.5,hz(root-12),d*.48,.12,"triangle",true)
 if(!beat||beat===2&&!cool){
  const at=t+(beat===2&&!rock?off*d:0)
  chord.forEach((n,j)=>piano(at+.006*j,n,d*(cool?2.6:.8),.05))
 }
 if(rock||latin||boogie||item.rhythmGuitar){
  if(rock||beat%2)chord.forEach(n=>guitar(t+off*d,n,d*.32,.036))
 }
 if(beat%2)brush(t,cool?.32:.12,rock?.115:.065)
 else if(!cool)tone(t,68,.22,.11,"sine",true)
 if(!cool){
  brush(t,style==="bop"?.21:.07,.036,true)
  if(beat%2||rock||latin)brush(t+d*off,.08,.04,true)
 }
 if(item.finalForm&&bar===31&&beat===3)
  for(let i=0;i<4;i++)brush(t+i*d/4,.09,.05+i*.02)
 if(!band||item.breaks&&!questionAt(bar))return
 if(band==="brass"){
  const call=bar>=4&&bar<8
  if(call&&beat%2===0)horn(t,chord[0]-12,d*.84,.08)
  if(!call&&beat!==3){
   horn(t,chord[1]+12,d*.62,.038,true)
   horn(t,chord[0]-12,d*.62,.058)
  }
 }else if(band==="saxes"){
  const tenorLeads=bar>=8||item.section===2
  if(!beat||beat===2){
   // Drugi alt, drugi tenor i baryton. Pierwszy tenor przejmuje melodię.
   horn(t,chord[1],1.6*d,.036)
   horn(t,chord[0]-12,1.6*d,.042)
   horn(t,root-24,1.7*d,.055)
  }
  if(!item.voice&&(tenorLeads||!beat))
   horn(t,chord[(bar+beat)%chord.length]+(tenorLeads?0:-12),d*(tenorLeads?.88:2.4),tenorLeads?.088:.04)
 }
}
function arrangement(t,d,bar,beat){
 if(bar>=item.endingStart)return
 const {voice,harmony,meter}=item,style=pulseStyle(bar)
 const symbol=harmony[bar],root=midi[notes.indexOf(symbol[0])]-(symbol[1]==="b"?1:0)
 const chord=voicings[symbol.replace(/^[A-G]b?/,"")].map(i=>root+i)
 if(item.danceBand&&style!=="samba")return danceBacking(t,d,bar,beat,root,chord)
 if(style==="study"){
  if(beat)return
  tone(t,hz(root-12),d*meter*.92,.14,"triangle",true)
  chord.forEach((n,j)=>{
   if(j+1!==item.focusNote)piano(t,n,d*meter*.9,.055)
  })
  return
 }
 if(symbol.endsWith("m9"))chord.splice(1,1) // W aranżacji sekcji pomijamy kwintę.
 if(style==="panther")return pantherBacking(t,d,bar,beat,root,chord)
 const last=beat===meter-1,blues=style==="blues",waltz=style==="waltz"
 const gain=style==="rise"?[.45,.65,.82,1,.84,.7,.55,.42][bar]:1
 const bass=style==="pedal"?midi[4]:root
 if(blues||!beat||beat===2&&meter===4&&!(style==="rise"&&bar>=4)){
  const fifth=symbol.endsWith("dim")?6:symbol.endsWith("aug")?8:7
  const step=blues?[0,4,7,9][beat]:beat&&style!=="pedal"?fifth:0
  tone(t,hz(bass-12+step),d*(blues?1.25:meter===3?2.7:2),.18*gain,"triangle",true)
 }
 if(style==="samba"){
  if(beat%2===0)tone(t+d*.75,hz(root-12),.22*d,.11,"triangle",true)
  if(beat===0||beat===2)chord.forEach(n=>guitar(t+d*.5,n,d*.38,.065))
  brush(t+d*.5,.07,.045,true)
  if(beat%2)brush(t,.12,.08)
  return
 }
 if(style==="tango"){
  if(beat===0||beat===2)chord.forEach(n=>piano(t,n,d*.7,.067))
  if(beat===1||last)chord.forEach(n=>piano(t+d*.5,n,d*.35,.05))
  brush(t,.1,beat%2?.04:.08)
  return
 }
 if(style==="chamber"){
  if(!beat)chord.forEach(n=>piano(t,n,d*meter,.063))
  return
 }
 if(style==="duo")return
 if(waltz){
  if(beat&&!voice)chord.forEach(n=>piano(t,n,d,.067))
  if(bar>=4&&!voice&&last)guitar(t+d*.5,chord[1],d,.075)
  brush(t,.28,beat?.042:.07)
  return
 }
 if(blues){
  if(beat%2)chord.forEach(n=>guitar(t,n,.68*d,.07))
  if(last)piano(t+d*.66,chord[bar%chord.length],d,.09)
 }else{
  if(!beat)chord.forEach((n,j)=>{
   tone(t+j*.012,hz(n),meter*d,.041*gain)
   piano(t+j*.012,n,2*d,.045*gain)
  })
  if(item.author&&style==="smooth"&&beat%2)guitar(t+d*.5,chord[beat%chord.length],d*.65,.06)
 if(!voice && (style==="guitar"||style==="rise"&&bar<4||bar===3&&last))
   guitar(t+d*.5,chord[beat%chord.length],d,.085*gain)
 }
 if(beat%2)brush(t,.23,.09*gain)
 else tone(t,68,.32,.14*gain,"sine",true)
 if(bar>=4||blues)brush(t+d*(blues?.66:.5),.09,.043*gain,true)
 if(last && bar===harmony.length-1)brush(t+d*.75,.14,.08)
}
// Akordy opcjonalne, wyłącznie z wpisu użytkownika w stroju koncertowym.
function readFiveChords(input){
 if(!input.trim())return null
 const bars=input.trim().replaceAll("♭","b").replaceAll("♯","#").split("|")
 if(bars.length!==4)throw Error("Oddziel cztery takty trzema kreskami |.")
 return bars.map((bar,i)=>{
  const symbols=bar.trim().split(/\s+/)
  if(symbols.length>2||!bar.trim())throw Error("W takcie "+(i+1)+" wpisz jeden lub dwa akordy.")
  return symbols.map(symbol=>{
   const match=/^([A-G])([b#]?)(.*)$/.exec(symbol)
   if(!match||!Object.hasOwn(voicings,match[3]))throw Error("Sprawdź akord „"+symbol+"” w takcie "+(i+1)+".")
   const root=48+({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[match[1]]+({b:-1,"#":1,"":0})[match[2]]
   return {symbol,tones:[root,...voicings[match[3]].map(v=>root+v)]}
  })
 })
}
function fivePulse(t,d,bar,beat){
 const changes=item.changes?.[bar]
 const chord=beat===0?changes?.[0]:beat===3?changes?.[1]:null
 if(chord){
  const length=(changes.length===1?5:beat===0?3:2)*d
  chord.tones.forEach(n=>piano(t,n,length*.9,.065))
 }
 brush(t,.07,beat===0||beat===3?.085:.035,true)
}
function backing(t,d,bar,beat){
 if(item.style==="fivePractice")return fivePulse(t,d,bar,beat)
 if(item.harmony)return arrangement(t,d,bar,beat)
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
function meterAt(exercise,bar){
 if(exercise.last&&bar===exercise.bars.length-1)return exercise.last
 if(bar===0&&exercise.pickup)return exercise.pickup
 let value=exercise.meter
 for(const start in exercise.meterChanges){
  if(+start>bar)break
  value=exercise.meterChanges[start]
 }
 return value
}
// Standardowy podział miary. W etiudzie z kwintolą używamy 120 impulsów.
const ticksPerBeat=24
function timeline(){
 if(item.vocalTrack)return item.vocalTrack
 const ticks=item.ticks||ticksPerBeat
 const events=[]
 let beat=0,index=0,slur=false,levelGain=1,ramp=null
 item.bars.forEach((bar,b)=>{
  const raw=bar.replaceAll("!tenuto!","").replace(/"\^tr(♭?)"/g,"!tr$1!").replaceAll('"^gliss."',"!slide!").replace(/"[^"]*"/g,"").replace(/!accent!/g,">")
  let pos=0,remaining=0,factor=1,graces=[],slide=false,trill=null
  const changes={}
  for(const [,mark,ornament,tuplet,open,accent,art,token,num,div,tie,close] of raw.matchAll(/!([^!]+)!|\{([^}]+)\}|(\((?:3|[56]:4))?(\(?)(>?)([.M]?)([\^_=]{0,2}[A-Ga-gkz][,']?)(\d?)(?:\/([248]))?(-?)(\)?)/g)){
   if(mark){
    if(mark==="slide")slide=true
    if(mark==="tr"||mark==="tr♭")trill=mark
    if(mark==="pp")levelGain=.3
    if(mark==="mp")levelGain=.6
    if(mark==="ff")levelGain=1
    if(mark==="p")levelGain=.42
    if(mark==="mf")levelGain=.78
    if(mark==="f")levelGain=1
    if(mark==="<("||mark===">(")ramp={first:events.length,start:beat,up:mark==="<("}
    if(ramp&&(mark==="<)"||mark===">)")){
     const {first,start,up}=ramp
     for(const e of events.slice(first)){
      const fraction=(e.start-start)/Math.max(1,beat-start)
      e.gain=up?.42+.58*fraction:1-.58*fraction
     }
     levelGain=up?1:.42
     ramp=null
    }
    continue
   }
   if(ornament){
    graces=ornament.match(/[\^_=]{0,2}[A-Ga-g][,']?/g).map(n=>altoGrip(n,item.key,changes))
    continue
   }
   if(tuplet){
    remaining=Number(tuplet[1])
    factor=(remaining===3?2:4)/remaining
   }
   const duration=(Number(num)||1)/(Number(div)||1)*(remaining?factor:1)
   if(remaining)remaining--
   const grip=item.unit&&token!=="z"?altoGrip(token,item.key,changes):null
   const n=grip?grip[0]:token
   if(open)slur=true
   const pulsePos=b===0&&item.pickup?item.meter-item.pickup+pos:pos
   const ev={n,grip,art,index:n==="z"?-1:index++,bar:b,start:beat,duration,pos:pulsePos,tie,accent,gain:levelGain,legato:slur&&!close}
   if(close)slur=false
   if(trill){
    const scale=["B,","C","D","E","F","G","A","B","c","d","e","f","g","a","b","c'","d'","e'","f'"]
    const next=scale[scale.indexOf(token.replace(/^[_^=]+/,""))+1]
    ev.trill=altoGrip((trill==="tr♭"?"_":"")+next,item.key,{...changes})
    trill=null
   }
   if(slide){ev.slide=true;slide=false}
   if(graces.length){ev.graces=graces;graces=[]}
   events.push(ev)
   beat=Math.round((beat+duration)*ticks)/ticks
   pos=Math.round((pos+duration)*ticks)/ticks
  }
  if(pos!==meterAt(item,b))throw Error("Niepełny takt "+(b+1)+" w "+item.title)
  if(item.hold||[1,7,18].includes(item.i)||item.i===22&&bar.includes("H")){
   events.at(-1).duration+=2
   beat+=2
   events.push({n:"z",index:-1,bar:b,start:beat,duration:4,pos:6})
   beat+=4
  }
 })
 for(let j=events.length-1;j>=0;j--){
  const e=events[j]
  if(e.slide)e.glideTo=events[j+1].n
  e.sound=e.duration
  if(e.tie){e.sound+=events[j+1].sound;events[j+1].joined=true}
 }
 return {events,length:beat}
}
// Porównuj zapisane początki. Suma start + 1/3 może nachodzić na kolejną nutę.
function eventIndex(sequence,beat){
 if(beat<0||beat>=sequence.length)return -1
 let low=0,high=sequence.events.length
 while(low<high){
  const mid=(low+high)>>>1
  if(sequence.events[mid].start<=beat)low=mid+1
  else high=mid
 }
 return low-1
}
function atBeat(b){return track.events[eventIndex(track,b)]}
// Łącz pauzy przez kreski taktowe, zmianę pięciolinii i powrót na początek pętli.
function restCountdown(sequence,position,pulse=1){
 if(position<0)return null
 const {events,length}=sequence
 const beat=position%length
 const i=eventIndex(sequence,beat)
 if(i<0||events[i].n!=="z")return null
 let next=(i+1)%events.length
 while(events[next].n==="z"){
  if(next===i)return null
  next=(next+1)%events.length
 }
 const until=events[next].start+(next<=i?length:0)
 let start=events[i].start
 for(let j=(i+events.length-1)%events.length;events[j].n==="z";j=(j+events.length-1)%events.length){
  start-=events[j].duration
 }
 if(position<length)start=Math.max(0,start)
 const remaining=until-beat
 return {remaining,count:Math.ceil(remaining/pulse),fraction:remaining/(until-start),entry:events[next]}
}
function pulseLength(){return item.vocalTrack?1.5:1}
function schedule(k,t,starting=false){
 const mode=$("mode").selectedIndex
 const d=60/bpm
 const pulse=pulseLength()
 if(k<0){
  if((k-(item.pickup||0))%pulse===0)tone(t,(k-(item.pickup||0))%item.meter===0?1100:800,.09,.24,"sine",true,false,clickBus)
  if(item.countBars>1&&mode!==3&&Number.isInteger(k))backing(t,d,0,(k+item.meter*item.countBars)%item.meter)
  return
 }
 const ticks=item.ticks||ticksPerBeat
 const b=Math.round((k%track.length)*ticks)/ticks,e=atBeat(b),pos=Math.round((e.pos+b-e.start)*ticks)/ticks
 if(pos%pulse===0)tone(t,pos===0?1050:720,.08,.23,"sine",true,false,clickBus)
 if(mode===3)return
 if(item.midiSteps)return playMidi(t,d,b,mode)
 if(item.vocalTrack){
  if(pos%.5===0)vocalBacking(t,d,e.bar,pos)
 }else if((item.section>=2||item.harmony)&&Number.isInteger(k))backing(t,d,e.bar,pos)
 const question=questionAt(e.bar)
 const solo=item.finalForm&&e.bar>=16&&e.bar<32
 if(e.start===b && e.n!=="z" && (!e.joined||starting) && (mode===0||mode===1&&!solo||question&&mode===2)){
  const swell=!!e.tie&&item.bars[e.bar].includes("!<(!")
  const gain=(mode===0||question ? .27 : .105)*(e.accent?1.18:swell?1:e.gain)
  let beats=e.sound
  // Po skoku zagraj pozostałą część nuty związanej z poprzednim taktem.
  if(e.joined){
   let i=track.events.indexOf(e)
   while(i>0&&track.events[i].joined)i--
   const first=track.events[i]
   beats=first.start+first.sound-e.start
  }
  if(swingPulse(e.bar)){
   const delay=beat=>beat%1===.5?1/6:0
   t+=d*delay(b)
   beats+=delay(b+beats)-delay(b)
  }
  let length=d*beats*(e.art==="."?(e.legato?.78:.48):e.art==="M"?.28:e.legato?1.02:e.accent?.81:.96)
  if(e.graces){
   const step=Math.min(.075,length/(2*e.graces.length))
   for(const [pitch] of e.graces){
    tone(t,hz(pitch),step,gain*.8,"triangle")
    t+=step
    length-=step
   }
  }
  if(e.trill){
   const count=2*Math.max(1,Math.round(beats*2))
   for(let i=0;i<count;i++){
    const f=hz(i%2?e.trill[0]:e.n)
    tone(t+i*d*beats/count,f,length/count,gain,"triangle")
    tone(t+i*d*beats/count,2*f,length/count,gain*.18,"sine")
   }
   return
  }
  if(question&&item.voice){
   const n=typeof e.n==="number"?e.n:midi[notes.indexOf(e.n)]
   if(item.voice==="tenor")horn(t,n-12,length,gain*.8)
   else if(item.voice==="drums")brush(t,length*.55,gain*.55)
   else if(item.voice==="bass")tone(t,hz(n-12),length,gain,"triangle",true)
   else (item.voice==="guitar"?guitar:piano)(t,n,length,gain)
   return
  }
  const glide=e.slide?pitchOf(e.glideTo):undefined
  tone(t,pitchOf(e.n),length,gain,"triangle",false,swell,bus,glide)
  tone(t,pitchOf(e.n)*2,length,gain*.18,"sine",false,swell,bus,glide&&glide*2)
 }
}
