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
 const firstBar=first-1
 const beats=bar=>info.shortBars?.includes(bar)?2:meter
 let begin=0,end=0
 const meterChanges={}
 for(let bar=1;bar<=last;bar++){
  if(bar===first)begin=end
  if(bar>first&&beats(bar)!==beats(bar-1))meterChanges[bar-first]=beats(bar)
  end+=beats(bar)*192
 }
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
  hint:"Zagraj sam wycisza alt. "+(info.useGuitar?"Gitara":"Fortepian")+", bas i perkusja grają według MIDI. Rytm nut na ekranie jest zaokrąglony.",
  bars,midiSteps,firstBar,totalBars:score.length,meter:beats(first),meterChanges:info.shortBars?meterChanges:undefined,unit:4,group:2}
}
function playMidi(t,d,b,mode){
 for(const {ch,n,v,delay,duration} of item.midiSteps.get(Math.round(b*ticksPerBeat))||[]){
  const at=t+delay*d,len=duration*d
  if(ch===3){
   if(mode<2)tone(at,hz(n),len,v*(mode===0?.34:.14),"triangle")
  }else if(ch===2)(item.useGuitar?guitar:piano)(at,n,len,v*.17)
  else if(ch===1)tone(at,hz(n),len,v*.29,"triangle",true)
  else if(n===35||n===36||n===33)tone(at,62,.13,v*.24,"sine",true)
  else if([41,43,45,47,48].includes(n))tone(at,hz(n+12),.19,v*.19,"triangle",true)
  else if(n===37)tone(at,930,.045,v*.13,"triangle",true)
  else brush(at,n===44?.07:n===40?.15:.35,v*(n===40?.22:.12),n!==40)
 }
}

const londonMidi={backing:streetsBackingNotes,key:"C",tempo:93,useGuitar:true,shortBars:[5,15,25,34,55,65,74]}
const midiEditions={
 london:{...londonMidi,bars:londonBars,lead:londonLeadNotes,vocal:true,
  intro:"Wokal wchodzi w takcie 7. W taktach 2/4 licz tylko do dwóch."},
 oboe:{...londonMidi,bars:oboeBars,lead:oboeLeadNotes,songId:"london",
  intro:"Partia oboju na alt Es. Zacznij od taktu 2. Po długich pauzach wróć do melodii."},
 "take-five":{bars:fiveBars,meter:5,part:fivePart,intro:"Alt wchodzi w takcie 12."},
 father:{vocal:true,bars:fatherBars,part:fatherPart,intro:"Melodia wchodzi na czwartą miarę taktu 6."},
 candle:{bars:candleBars,lead:candleLeadNotes,backing:candleBackingNotes,key:"C",tempo:64,vocal:true,
  intro:"Wokal wchodzi w takcie 4. Weź oddech przed refrenem pod koniec taktu 11."},
 panther:{bars:pantherBars,lead:pantherLeadNotes,backing:pantherBackingNotes,key:"C#m",tempo:125,
  intro:"Wstęp od taktu 1, temat od końca taktu 9. Graj ósemki swingowo."},
 house:{bars:houseBars,lead:houseLeadNotes,backing:houseBackingNotes,key:"C",tempo:122,vocal:true,
  intro:"Wokal wchodzi w takcie 15. Odpowiedzi saksofonu znajdziesz w partii instrumentalnej."},
 tenor:{songId:"house",bars:tenorBars,lead:tenorLeadNotes,backing:houseBackingNotes,key:"C",tempo:122,
  intro:"Partia tenoru przeniesiona na alt Es. Pierwsze wejście w takcie 8."},
 someday:{bars:somedayBars,lead:somedayLeadNotes,backing:somedayBackingNotes,key:"G",tempo:79,vocal:true,
  intro:"Wejdź na trzecią miarę taktu 4. Weź oddech w pauzach między frazami."},
 hercules:{bars:herculesBars,lead:herculesLeadNotes,backing:herculesBackingNotes,key:"D",tempo:65,vocal:true,
  intro:"Od końca taktu 6 graj górny głos fortepianu. To przybliżenie wokalu z MIDI."}
}
function midiEditionId(id,vocal){
 if(id==="london"&&!vocal)return "oboe"
 if(id==="house"&&!vocal)return "tenor"
 const edition=midiEditions[id]
 return edition&&!!edition.vocal===vocal?id:null
}
function editionPart(id,first,last,channels){
 const edition=midiEditions[id]
 if(edition.part)return edition.part(first,last,channels)
 const {bars,lead,backing,key,tempo,vocal,intro,shortBars,useGuitar}=edition
 const {title,artist}=catalog.find(s=>s.id===(edition.songId||id))
 const part=midiPart(bars,[...lead,...backing],4,first,last,channels,{title,artist,key,tempo,vocal,shortBars,useGuitar})
 part.hint=intro+" "+part.hint
 return part
}
