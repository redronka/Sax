// Osobna biblioteka. Zmiany w repertuarze nie wpływają na numery lekcji i oceny.
const librarySongs=new Map(catalog.map(song=>[song.id,song]))
let selectedSong=catalog[0].id, pdfUrl, libraryDB
const partChoice=new Map()
const vocalSelected=s=>!!s.vocal&&(partChoice.get(s.id)??(!s.pdf||!!s.vocalPdf))
const hasPdf=s=>s.pdf||s.vocalPdf
const vocalGoals={
 maryi:"Przejmij na alcie melodię wokalistki od pierwszej zwrotki. Powtórz pierwsze zdanie razem z głosem, potem z samym podkładem. Zachowaj rytm słów, pauzy i oddechy. W kolejnych zwrotkach stopniowo zwiększaj dynamikę.",
 dorado:"Po wstępie trąbki przejmij głos Eltona Johna. Połącz zwrotkę z refrenem i oddaj końcówkę instrumentom.",
 father:"Zagraj obie partie wokalne. Rozróżnij głosy ojca i syna za pomocą barwy i rejestru.",
 world:"Najpierw zagraj osobno każdą partię duetu. We wspólnych fragmentach prowadź jeden głos, a drugi zostaw w podkładzie."
}
function choosePart(vocal){
 partChoice.set(selectedSong,vocal)
 showSong(librarySongs.get(selectedSong))
}
$("vocalPart").onclick=()=>choosePart(true)
$("instrumentPart").onclick=()=>choosePart(false)
function isAlto(song){return song.id==="maryi"|| /alt|saksofon/i.test(song.format)||!!song.score}
function updateCount(){
 $("finalCount").textContent=librarySongs.size
 $("finalStage").textContent="Po poziomie "+chapters.at(-1)[0]+" · saksofon altowy Es"
}
function openFinale(){
 stop()
 if(!$("pitch").hidden)$("closePitch").click()
 document.querySelector("main").hidden=true
 $("finale").hidden=false
 $("finalLink").setAttribute("aria-pressed","true")
 drawLibrary()
 $("finale").scrollIntoView()
}
function clearScore(){
 $("scoreFrame").removeAttribute("src")
 $("openScore").removeAttribute("href")
 if(pdfUrl)URL.revokeObjectURL(pdfUrl)
 pdfUrl=null
}
// Podgląd ma osobny <base> dla zasobów. Zmieniamy wyłącznie fragment bieżącego pliku.
function setFinaleHash(hash){
 const url=new URL(location.href)
 url.hash=hash
 try{history.replaceState(history.state,"",url.href)}
 catch{location.hash=hash}
}
function closeFinale(){
 if($("finale").hidden)return
 clearScore()
 $("finale").hidden=true
 $("finalLink").setAttribute("aria-pressed","false")
 document.querySelector("main").hidden=false
 if(location.hash==="#final")setFinaleHash("")
 requestAnimationFrame(()=>{
  if(!$("finale").hidden)return
  if(!paper.clientWidth||!paper.querySelector("svg"))render()
  document.querySelector("main").scrollIntoView()
 })
}
function normalizeSong(text){
 return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ł","l")
}
function drawLibrary(){
 updateCount()
 const filter=$("filterSong").value,term=normalizeSong($("findSong").value.trim())
 const songs=[...librarySongs.values()].filter(s=>{
  if(filter==="alto"&&!isAlto(s)||filter==="pdf"&&!hasPdf(s))return false
  return normalizeSong([s.title,s.artist,s.version].join(" ")).includes(term)
 })
 const list=$("songList")
 list.replaceChildren()
 $("songDetail").hidden=!songs.length
 if(!songs.length){
  list.textContent="Brak pasujących utworów. Zmień filtr lub wyszukiwane słowa."
  clearScore()
  return
 }
 if(!songs.some(s=>s.id===selectedSong))selectedSong=songs[0].id
 for(const s of songs){
  const button=document.createElement("button")
  button.dataset.songId=s.id
  const label=document.createElement("strong"),sub=document.createElement("small")
  label.textContent=s.title
  sub.textContent=s.artist+(versionsBySong.has(s.id)?" · Zagraj":"")+(hasPdf(s)?" · PDF":isAlto(s)?" · alt Es":"")
  button.append(label,sub)
  button.onclick=()=>{showSong(s);if(innerWidth<701)$("songDetail").scrollIntoView()}
  list.append(button)
 }
 showSong(librarySongs.get(selectedSong))
}
function addSongLink(url,label){
 const a=document.createElement("a")
 a.target="_blank";a.rel="noopener";a.href=url;a.textContent=label+" ↗"
 $("external").append(a)
}
const fiveEntry=versionsBySong.get("take-five").at(-1)
function setFiveChords(value){
 const changes=readFiveChords(value)
 fiveEntry.changes=changes
 fiveEntry.symbols=changes?.map(bar=>bar.map(x=>x.symbol).join("  "))
}
try{
 const value=localStorage.getItem("sax.takeFive.chords")||""
 setFiveChords(value)
 $("fiveChords").value=value
}catch{$("fiveStatus").textContent="Nie udało się odczytać zapisu akordów."}
$("fiveForm").onsubmit=e=>{
 e.preventDefault()
 const value=$("fiveChords").value
 try{setFiveChords(value)}catch(err){$("fiveStatus").textContent=err.message;return}
 $("fiveStatus").textContent=""
 try{localStorage.setItem("sax.takeFive.chords",value)}
 catch{$("fiveStatus").textContent="Akordy są dostępne do zamknięcia strony."}
 openArrangement(fiveEntry)
}
$("fiveMidi").onsubmit=e=>{
 e.preventDefault()
 const a=+$("fiveFrom").value,b=+$("fiveTo").value
 const editionId=$("fiveMidi").dataset.song
 openArrangement(editionPart(editionId,Math.min(a,b),Math.max(a,b),{
  1:$("fiveBass").checked,2:$("fivePiano").checked,9:$("fiveDrums").checked
 }))
}
function showSong(s){
 const editionId=midiEditionId(s.id,vocalSelected(s))
 const edition=midiEditions[editionId]
 $("fiveMidi").hidden=!edition
 if(edition&&$("fiveMidi").dataset.song!==editionId){
  $("fiveMidi").dataset.song=editionId
  const length=edition.bars.length
  $("midiHarmony").textContent=edition.useGuitar?"Gitara":"Fortepian"
  $("midiHeading").textContent="Całe MIDI · "+length+" t. w "+(edition.shortBars?"4/4 i 2/4":(edition.meter||4)+"/4")
  $("midiIntro").textContent=edition.intro+" Wybierz „Zagraj sam”, aby grać z "+(edition.useGuitar?"gitarą":"fortepianem")+", basem i perkusją."
  $("fiveFrom").max=$("fiveTo").max=$("fiveTo").value=length
  $("fiveFrom").value=1
 }
 $("fiveForm").hidden=s.id!=="take-five"
 selectedSong=s.id
 const vocal=vocalSelected(s)
 $("maryi").hidden=!(vocal&&s.id==="maryi")
 if(!$("maryi").hidden)previewMaryi()
 const score=vocal?s.vocalScore:s.score
 const plan=$("scorePlan")
 plan.hidden=!!(!$("fiveMidi").hidden||s.textbook||s.custom||score||!$("maryi").hidden)
 if(!plan.hidden){
  const parts=vocal?["Zwrotki","Refren","Połączenie części w kolejności nagrania"]:
   s.vocal?["Motywy instrumentalne","Połączenie z melodią wokalu"]:
   ["Pełny temat","Motywy poboczne","Powrót tematu i zakończenie"]
  $("plannedParts").textContent="Do opracowania · "+(s.plannedParts?.[vocal?"vocal":"instrument"]||parts).join(" · ")
 }
 $("parts").hidden=!s.vocal
 $("vocalPart").setAttribute("aria-pressed",vocal)
 $("instrumentPart").setAttribute("aria-pressed",!vocal)
 $("scoreLabel").textContent=vocal?"Melodia wokalu na alt Es":"Partia instrumentalna na alt Es"
 for(const button of $("songList").children)button.setAttribute("aria-pressed",button.dataset.songId===s.id)
 $("artist").textContent=s.artist
 $("songTitle").textContent=s.title
 $("version").textContent=vocal&&vocalRecordings[s.id]?"Wersja śpiewana":s.version
 $("goal").textContent=vocal?(vocalGoals[s.id]||"Zagraj na alcie głos prowadzący ze zwrotek i refrenu. Powtórz rytm sylab, oddechy i zakończenia fraz. Następnie zagraj z podkładem bez głównego wokalu."):s.goal
 $("external").replaceChildren()
 const recording=vocal?s.vocalVideo||s.video:s.video
 if(recording)addSongLink(recording.startsWith("https://")?recording:"https://www.youtube.com/watch?v="+recording,vocal?"Posłuchaj wokalu":"Posłuchaj")
 if(vocal&&s.id==="maryi"){
  addSongLink("https://ising.pl/sklep/podklady/tgd-koleda-maryi","Podkład z linią lub bez")
  addSongLink("https://www.strefamuzyka.pl/produkt/koleda-maryi-tgd/","Melodia i akordy · keyboard")
 }
 if(s.source&&!vocal)addSongLink(s.source,s.format)
 if(!vocal&&s.id==="dorado")addSongLink("https://www.eltonchords.com/chords/el-dorado/el-dorado","Wstęp trąbki i akordy")
 if(s.id==="love")addSongLink("https://www.eltonchords.com/_chords/eltons-cafe/without-question.pdf","Fortepian PDF")
 if(s.id==="someday")addSongLink("https://www.eltonchords.com/_chords/eltons-cafe/someday-out-of-the-blue-live.pdf","Fortepian na żywo PDF")
 $("related").replaceChildren()
 if(s.from){
  const heading=document.createElement("h3")
  heading.textContent="Przygotowanie od poziomu "+s.from
  $("related").append(heading)
  const versions=versionsBySong.get(s.id)||[]
  if(vocal&&s.id==="maryi"){
   const full=document.createElement("button")
   full.textContent="Zagraj całość · "+maryiBars.length+" takty ›"
   full.onclick=()=>openMaryi(1,maryiBars.length)
   $("related").append(full)
  }
  for(const entry of versions.slice().reverse()){
   const button=document.createElement("button")
   const best=s.id!=="maryi"&&entry===versions.at(-1)
   button.textContent=(best?"Zagraj · ":"")+"Poziom "+entry.from+" · "+(s.vocal?(entry.vocal?"Wokal · ":"Instrument · "):"")+entry.focus+(entry.vocalTrack?" · "+entry.bars.length+" t.":"")+" ›"
   button.onclick=()=>openArrangement(entry)
   $("related").append(button)
  }
  if(!$("related").querySelector("button"))$("related").append("Fragment do ćwiczeń jest w planie kursu.")
 }
 clearScore()
 $("deleteSong").hidden=!s.custom
 const pdf=vocal?s.vocalPdf:s.pdf
 $("chooseScore").textContent=pdf?"Zmień PDF":"Dodaj PDF"
 $("deleteScore").hidden=!pdf
 $("scoreFrame").hidden=$("openScore").hidden=!(pdf||score)
 $("scoreStatus").textContent=pdf?pdf.name:!$("fiveMidi").hidden?"Pełny zapis MIDI znajdziesz powyżej.":!$("maryi").hidden?"Pełny zapis interaktywny znajdziesz powyżej. Możesz też dodać własny PDF.":score?"Pełna partia na saksofon altowy Es":!plan.hidden?"Możesz dołączyć własny PDF.":"Brak pełnej partii w aplikacji. Możesz dołączyć własne nuty."
 if(pdf||score){
  if(pdf)pdfUrl=URL.createObjectURL(pdf)
  $("openScore").href=pdfUrl||score
  $("scoreFrame").src=pdfUrl||score
 }
}
function initLibrary(){
 updateCount()
 try{
  const request=indexedDB.open("sax.repertoire",1)
  request.onupgradeneeded=()=>request.result.createObjectStore("scores",{keyPath:"id"})
  request.onerror=storageWarning
  request.onsuccess=()=>{
   libraryDB=request.result
   const saved=libraryDB.transaction("scores").objectStore("scores").getAll()
   saved.onerror=storageWarning
   saved.onsuccess=()=>{
    for(const entry of saved.result){
     if(entry.custom)librarySongs.set(entry.id,entry)
     else if(librarySongs.has(entry.id))Object.assign(librarySongs.get(entry.id),{pdf:entry.pdf,vocalPdf:entry.vocalPdf})
    }
    updateCount()
    if(!$("finale").hidden)drawLibrary()
   }
  }
 }catch{storageWarning()}
}
function storageWarning(){
 $("libraryNotice").textContent="Przeglądarka nie zapisała zmian. Są dostępne tylko w tej karcie."
}
function saveSong(s,remove=false){
 if(remove)librarySongs.delete(s.id)
 else librarySongs.set(s.id,s)
 try{
  const tx=libraryDB.transaction("scores","readwrite")
  tx.onabort=storageWarning
  const store=tx.objectStore("scores")
  if(remove||!s.custom&&!hasPdf(s))store.delete(s.id)
  else store.put(s.custom?s:{id:s.id,pdf:s.pdf,vocalPdf:s.vocalPdf})
 }catch{storageWarning()}
 drawLibrary()
}
$("findSong").oninput=drawLibrary
$("filterSong").onchange=drawLibrary
$("finalLink").onclick=()=>{
 if(location.hash!=="#final")setFinaleHash("final")
 openFinale()
}
$("backLesson").onclick=closeFinale
$("addSong").onclick=()=>{$("newSong").hidden=false;$("newTitle").focus()}
$("cancelSong").onclick=()=>{$("newSong").hidden=true}
$("newSong").onsubmit=e=>{
 e.preventDefault()
 const title=$("newTitle").value.trim(),artist=$("newArtist").value.trim()
 if(!title||!artist)return
 selectedSong="local-"+Date.now()
 $("filterSong").value=$("findSong").value=""
 saveSong({id:selectedSong,title,artist,video:$("newVideo").value,vocal:$("newVocal").checked,custom:true,version:"Własny utwór",format:"",goal:"Zagraj całość w docelowym tempie, z zaplanowanymi oddechami."})
 e.target.reset()
 e.target.hidden=true
 $("songList").lastChild.scrollIntoView({block:"nearest"})
}
$("chooseScore").onclick=()=>$("scoreFile").click()
$("scoreFile").onchange=async e=>{
 const file=e.target.files[0],s=librarySongs.get(selectedSong)
 const field=vocalSelected(s)?"vocalPdf":"pdf"
 e.target.value=""
 if(!file)return
 if(!(await file.slice(0,5).text()).startsWith("%PDF-")){
  $("libraryNotice").textContent="Wybierz prawidłowy plik PDF."
  return
 }
 $("libraryNotice").textContent=""
 saveSong({...librarySongs.get(s.id),[field]:new File([file],file.name,{type:"application/pdf"})})
}
$("deleteScore").onclick=()=>{
 const s=librarySongs.get(selectedSong)
 if(confirm("Odłączyć lokalną kopię nut od tej partii?"))saveSong({...s,[vocalSelected(s)?"vocalPdf":"pdf"]:null})
}
$("deleteSong").onclick=()=>{
 const s=librarySongs.get(selectedSong)
 if(s.custom&&confirm("Usunąć ten utwór i jego lokalną kopię nut?"))saveSong(s,true)
}
function previewMaryi(){
 const part=maryiPart(1,4,$("previewKey").value)
 ABCJS.renderAbc($("voicePreview"),"X:1\n"+vocalHeader(part.keySignature)+part.bars.join("|")+"|",
  {staffwidth:510,responsive:"resize",paddingtop:4,paddingbottom:4,paddingleft:3,paddingright:3})
}
$("previewKey").onchange=previewMaryi
$("voiceKey").onchange=()=>{
 $("previewKey").value=$("voiceKey").value
 openMaryi(item.firstBar+1,item.firstBar+item.bars.length,true)
}
function openArrangement(entry){
 closeFinale()
 level=-1
 panel="finalSong"
 lesson={items:[entry]}
 document.body.classList.add("freePlay")
 $("songs").hidden=$("encore").hidden=true
 $("heading").textContent=entry.title
 nav()
 loadItem(0)
}
function openMaryi(first,last,keep=false){
 const part=maryiPart(first,last,$("previewKey").value)
 const resume=keep&&playing
 const mode=$("mode").selectedIndex
 if(keep)part.tempo=bpm
 closeFinale()
 level=-1
 panel="maryi"
 lesson={items:[part]}
 document.body.classList.add("freePlay")
 $("songs").hidden=$("encore").hidden=true
 $("subtitle").textContent="Finał kursu · melodia wokalu na saksofon altowy Es"
 $("heading").textContent="Kolęda Maryi"
 nav()
 loadItem(0)
 $("title").textContent="Melodia wokalu · 6/8"
 $("mode").selectedIndex=keep?mode:2
 if(resume)start()
}
$("playMaryi").onclick=()=>openMaryi(1,maryiBars.length)
$("tryMaryi").onclick=()=>openMaryi(1,8)
$("barLoop").onclick=()=>{
 const low=$("barFrom"),high=$("barTo")
 if(!low.value||!high.value||!low.reportValidity()||!high.reportValidity())return
 if(+low.value>+high.value){$("cue").textContent="Koniec przed początkiem";return}
 openMaryi(+low.value,+high.value,true)
}
$("allBars").onclick=()=>openMaryi(1,maryiBars.length,true)
$("voiceMix").onchange=()=>{if(playing){stop();start(false)}}
initLibrary()
if(location.hash==="#final")openFinale()
if(location.hash==="#maryi")openMaryi(1,maryiBars.length)
window.addEventListener("hashchange",()=>location.hash==="#final"?openFinale():closeFinale())
