// Wysokości brzmiące z MuseScore i odpowiadający im zapis w K:A na alt Es.
const altVoice={
 c:[64,"Cis²","0000000"],d:[65,"D²","1111110"],e:[67,"E²","1111100"],
 f:[69,"Fis²","1110100"],g:[71,"Gis²","1110000","G♯"],a:[72,"A²","1100000"],
 b:[74,"H²","1000000"],"c'":[76,"Cis³","0000000"],"d'":[77,"D³","0000000","D"]
}
const vocalPitch=Object.fromEntries(Object.values(altVoice).map(v=>[v[0],v]))
const concertLabel=n=>vocalPitch[n][1]
const vocalHeader=key=>"M:6/8\nL:1/8\n%%stretchlast true\nK:"+key+"\n"
// Ta sama melodia zapisana w niższym rejestrze bez znaków przykluczowych.
const easyNotes={c:"E",d:"F",e:"G",f:"A",g:"B",a:"c",b:"d","c'":"e","d'":"f"}
function maryiPart(first=1,last=maryiBars.length,keySignature="A"){
 if(!Number.isInteger(first)||!Number.isInteger(last)||first<1||last>maryiBars.length||last<first)throw Error("Nieprawidłowy zakres taktów")
 const easy=keySignature==="C"
 const shift=easy?-9:0
 const slice=maryiBars.slice(first-1,last)
 const bars=slice.map(([abc],i)=>{
  const music=easy?abc.replace(/[a-g]'?/g,s=>easyNotes[s]):abc
  return i===slice.length-1?music.replace(/-$/,""):music
 })
 const events=[],chords=[]
 const active=new Map()
 let index=0,heldNote=null
 bars.forEach((bar,b)=>{
  let pos=0
  for(const [,name,value,tie] of bar.matchAll(/([A-Ga-gz]'?)(\/2|[236]?)(-?)/g)){
   const n=name==="z"||easy?name:altVoice[name][0]
   const duration=value==="/2"?.25:(+value||1)/2
   const e={n,index:n==="z"?-1:index++,start:b*3+pos,bar:b,pos,duration,sound:duration,gain:1,joined:!!heldNote}
   if(heldNote){
    if(heldNote.n!==n)throw Error("Niezgodny łuk w takcie "+(first+b))
    heldNote.sound+=duration
   }
   heldNote=tie?(heldNote||e):null
   events.push(e)
   pos+=duration
  }
  if(pos!==3)throw Error("Niepełny takt "+(first+b))
  chords.push([])
  for(const note of slice[b][1]){
   const key=Math.abs(note)+shift
   let bass=active.get(key)
   if(!bass){
    bass={key,beats:0}
    chords[b].push(bass)
   }
   bass.beats+=3
   if(note<0)active.set(key,bass)
   else active.delete(key)
  }
 })
 return {title:"Kolęda Maryi",artist:"TGD · wokal na alt Es",section:2,tempo:76,meter:3,group:4,keySignature,
  hint:easy?"E¹–F² · Zagraj melodię nad sekcją rytmiczną. W kolejnej pętli zmień zakończenie frazy. Wybierz „Posłuchaj”, żeby usłyszeć melodię.":
   "Cis²–D³ · Dotknij schematu, żeby sprawdzić klapy dla Gis i wysokiego D. Wybierz „Posłuchaj”, żeby usłyszeć melodię.",
  firstBar:first-1,totalBars:maryiBars.length,bars,vocalTrack:{events,length:bars.length*3,chords,shift}}
}
function vocalBacking(t,d,bar,pos){
 const mix=$("voiceMix").value
 if(mix==="solo")return
 const absolute=item.firstBar+bar
 const bass=mix==="rhythm"&&maryiBars[absolute][1].length?Math.abs(maryiBars[absolute][1][0])+track.shift:null
 const eighth=pos*2
 const loud=absolute>=75&&absolute<204?1:.72
 if(eighth===0||eighth===3){
  if(bass!==null){
   const key=bass>=47?bass-12:bass
   tone(t,hz(key),d*(eighth?1.05:1.42),loud*(eighth?.12:.17),"triangle",true)
  }
  if(!eighth){
   tone(t,65,.32,.13*loud,"sine",true)
   tone(t,101,.075,.08*loud,"sine",true)
  }else{
   brush(t,.28,.13*loud)
   tone(t,188,.15,.035*loud,"triangle",true)
  }
 }
 brush(t,.11,[.05,.018,.028,.045,.02,.034][eighth]*loud,true)
 if(eighth===5&&[54,74,106,138,169,202].includes(absolute)){
  brush(t,.14,.12)
  brush(t+d*.25,.12,.08)
 }
}
