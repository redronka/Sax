// Zdarzenia z pliku użytkownika mają 192 impulsy na ćwierćnutę.
// Zachowujemy przesunięcie wewnątrz kroku zegara aplikacji (1/24).
function fivePart(first,last,channels){
 return midiPart(fiveBars,fiveNotes,5,first,last,channels,{
  title:"Take Five · MIDI",artist:"Paul Desmond",key:"Cm",tempo:167})
}
function fatherPart(first,last,channels){
 return midiPart(fatherBars,fatherNotes,4,first,last,channels,{
  title:"Father and Son",artist:"Cat Stevens",key:"C",tempo:75,vocal:true})
}
function midiPart(score,notes,meter,first,last,channels={1:true,2:true,9:true},info){
 if(!Number.isInteger(first)||!Number.isInteger(last)||first<1||last>score.length||first>last)throw RangeError("Zakres taktów MIDI")
 const firstBar=first-1,barTicks=meter*192,begin=firstBar*barTicks,end=last*barTicks
 const midiSteps=new Map()
 for(const [tick,ch,n,v,length] of notes){
  if(ch!==3&&!channels[ch])continue
  if(tick>=end||tick+length<=begin||tick<begin&&ch===9)continue
  const start=Math.max(begin,tick),step=Math.floor((start-begin)/8)
  if(!midiSteps.has(step))midiSteps.set(step,[])
  midiSteps.get(step).push({ch,n,v:v/127,delay:(start-begin)%8/192,duration:(Math.min(end,tick+length)-start)/192})
 }
 const bars=score.slice(firstBar,last)
 bars[bars.length-1]=bars.at(-1).replace(/-$/,"")
 return {section:2,...info,focus:"Alt Es · takty "+first+"–"+last,
  hint:"Zagraj sam wycisza alt. Fortepian, bas i perkusja grają według MIDI. Rytm nut na ekranie jest zaokrąglony.",
  bars,midiSteps,firstBar,totalBars:score.length,meter,unit:4,group:2}
}
function playMidi(t,d,b,mode){
 for(const {ch,n,v,delay,duration} of item.midiSteps.get(Math.round(b*ticksPerBeat))||[]){
  const at=t+delay*d,len=duration*d
  if(ch===3){
   if(mode<2)tone(at,hz(n),len,v*(mode===0?.34:.14),"triangle")
  }else if(ch===2)piano(at,n,len,v*.17)
  else if(ch===1)tone(at,hz(n),len,v*.29,"triangle",true)
  else if(n===35||n===33)tone(at,62,.13,v*.24,"sine",true)
  else if([41,43,45,47,48].includes(n))tone(at,hz(n+12),.19,v*.19,"triangle",true)
  else if(n===37)tone(at,930,.045,v*.13,"triangle",true)
  else brush(at,n===44?.07:n===40?.15:.35,v*(n===40?.22:.12),n!==40)
 }
}
