const $=id=>document.getElementById(id)
const icons={play:"M6 4L20 12 6 20Z",pause:"M8 5V19M16 5V19",wave:"M2 12H5L8 4 12 20 16 7 19 12H22",left:"M15 5L8 12 15 19",right:"M9 5L16 12 9 19",reset:"M3 4V10H9M3 10A9 9 0 1 1 5 18",sound:"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19"}
function icon(n){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="'+(n==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[n]+'"/></svg>'}
document.querySelectorAll("i").forEach(i=>i.innerHTML=icon(i.dataset.icon))
$("drawing").innerHTML=Array.from({length:5},(_,i)=>'<path d="M-20 '+(90+i*13)+' C110 '+(240+i*11)+' 167 '+(26+i*7)+' 302 '+(60+i*15)+'" fill="none" stroke="#487075"/>').join("")+
'<g stroke="#efbc72" fill="#efbc72" transform="rotate(-20 140 120)"><ellipse cx="93" cy="146" rx="12" ry="8"/><ellipse cx="165" cy="120" rx="12" ry="8"/><path d="M104 146V79L176 55V120" stroke-width="4" fill="none"/><path d="M104 79L176 55V68L104 92Z"/></g><path fill="#efbc72" d="M215 121l3 10 10 3-10 3-3 10-3-10-10-3 10-3zM58 48l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>'
const sections=["Rozgrzewka","Technika","Melodia","Improwizacja"]
let level,lesson,idx,item,track,page,end,bpm,playing=false,elapsed=0,origin,offset=0,nextBeat,beatIndex,groups=[]
const prefs={}
try{Object.assign(prefs,JSON.parse(localStorage.getItem("sax.practice.v1")))}catch{}
prefs.rating=levels.map((_,i)=>prefs.rating?.[i]??0)
function save(){
 try{localStorage.setItem("sax.practice.v1",JSON.stringify(prefs))}
 catch{$("save").textContent="Przeglądarka zablokowała zapis. Wynik jest tymczasowy."}
}
const number=n=>String(n).padStart(2,"0")
let panel=null,manualURL=null
function progress(from,to){
 const sum=prefs.rating.slice(from,to).reduce((a,b)=>a+(b||0),0)
 return Math.round(sum/(to-from)*10)/10
}
function nav(){
 const menu=$("levels")
 const opened=Array.from(menu.querySelectorAll("details"),d=>d.open)
 $("overall").textContent=progress(0,chapters.at(-1)[0]).toLocaleString("pl-PL")+"%"
 const scales=bluesScales.map((x,i)=>`<button data-scale="${i}" class="musicLink">${x.title}</button>`).join("")
 menu.innerHTML=`<details ${opened[0]?"open":""}><summary><span>Ćwiczenia · skale bluesowe</span><b>${bluesScales.length}</b></summary><div class="choices">${scales}</div></details>`+chapters.map(([end,title],c)=>{
  const first=c?chapters[c-1][0]:0
  const open=opened[c+1]??(level>=first && level<end)
  const score=progress(first,end).toLocaleString("pl-PL")
  const buttons=levels.slice(first,end).map((lesson,j)=>{
   const i=first+j, rating=prefs.rating[i]??0
   return `<button data-index="${i}" ${level===i?'class="active" aria-current="step"':""}><span>Poziom ${number(i+1)}<b>${rating}%</b></span>${lesson.title}<em><u style="width:${rating}%"></u></em></button>`
  }).join("")
  const start=Math.max(first,levels.length)+1
  const planned=start<=end?`<small>W planie · poziomy ${start}–${end}</small>`:""
  const repeat=`<button data-repeat="${c}" class="musicLink ${panel==="revision"&&lesson.chapter===c?"active":""}">Powtórka · bez limitu</button>`
  const music=repertoire[c]?`<button data-panel="${c}" class="musicLink ${panel===c?"active":""}">♫ Zagraj coś dla siebie <b>${repertoire[c].length}</b></button>`:""
  return `<details ${open?"open":""}><summary><span>${number(c+1)}. ${title}</span><b>${score}%</b></summary><div class="choices">${buttons}${repeat}${music}${planned}</div></details>`
 }).join("")
}
$("levels").onclick=e=>{
 const scale=e.target.closest("[data-scale]")
 if(scale){
  closeFinale()
  panel="blues"
  level=-1
  lesson={items:bluesScales}
  document.body.classList.add("freePlay")
  $("songs").hidden=$("encore").hidden=true
  $("heading").textContent="Skale bluesowe"
  $("subtitle").textContent="Ćwiczenia · 12 tonacji · graj w pętli bez limitu czasu"
  nav()
  return loadItem(+scale.dataset.scale)
 }
 const button=e.target.closest("button[data-index]")
 if(button)loadLevel(Number(button.dataset.index))
 const repeat=e.target.closest("[data-repeat]")
 if(repeat)openRevision(+repeat.dataset.repeat)
 const music=e.target.closest("[data-panel]")
 if(music)openPanel(Number(music.dataset.panel))
}
function openPanel(c){
 closeFinale()
 panel=c
 level=-1
 lesson={items:repertoire[c]}
 document.body.classList.add("freePlay")
 $("encore").hidden=true
 $("songs").hidden=false
 $("heading").textContent="Zagraj coś dla siebie"
 $("subtitle").textContent="Po rozdziale "+number(c+1)+" · graj w pętli bez limitu czasu"
 $("songs").innerHTML=lesson.items.map((s,i)=>`<button data-song="${i}"><small>${s.artist} · ${s.bars.length} ${s.bars.length<5?"takty":"taktów"}</small><strong>${s.title}</strong><small>${s.vocal?"Wokal":"Instrument"} · ${s.focus}</small></button>`).join("")
 $("songs").onclick=e=>{
  const card=e.target.closest("[data-song]")
  if(card)loadItem(Number(card.dataset.song))
 }
 nav()
 $("songs").scrollTop=0
 loadItem(0)
}
function loadLevel(i){
 if(!$("finale").hidden)closeFinale()
 stop()
 item=null
 panel=null
 document.body.classList.remove("freePlay")
 $("songs").hidden=$("encore").hidden=true
 level=i;lesson=levels[i];bpm=lesson.tempo
 $("tempo").value=bpm
 $("heading").textContent=lesson.title
 $("subtitle").textContent="Ćwiczenia na dziś  /  Poziom "+number(i+1)+"  ·  "+lesson.items.reduce((s,x)=>s+x.seconds,0)/60+" min"
 $("slider").value=prefs.rating[i]??0
 $("rating").textContent="Opanowanie poziomu "+(i+1)
 $("percent").textContent=(prefs.rating[i]??0)+"%"
 nav();showWarmups()
}
$("slider").oninput=()=>{
 prefs.rating[level]=+$("slider").value
 $("percent").textContent=prefs.rating[level]+"%"
 nav();save()
}
$("warmBack").onclick=()=>showWarmups()
async function showWarmups(){
 if(studio.classList.contains("expanded"))await collapse()
 loadItem(0,null,true)
 const daily=lesson.items.filter(x=>x.section===0),library=toneLibrary(level)
 const box=$("warmups")
 box.innerHTML=`<button id="today">
  <span><small>NA DZIŚ · ${daily.reduce((s,x)=>s+x.seconds,0)/60} MIN</small>
  <strong>${daily.map(x=>x.title).join("  ·  ")}</strong></span>
  <b>Otwórz rozgrzewkę ${icon("right")}</b></button>
  <h2>Aksamitne brzmienie</h2>
  <p>Wybierz ćwiczenie do powtórki. Każdy wariant zachowuje nuty i tempo ze swojej lekcji.</p>
  <div class="toneGrid">${[...library].map(([kind,variants])=>{
   const [name,goal]=toneGuides[kind]
   return `<section><button class="toneOpen" data-kind="${kind}">
    <small>Od poziomu ${number(variants[0].from)}</small><strong>${name}</strong>
    <span>${goal}</span></button>
    <div class="between"><button data-kind="${kind}">Warianty (${variants.length})</button>
    <button data-kind="${kind}" data-guide aria-label="Jak ćwiczyć – ${name}">Jak ćwiczyć?</button></div></section>`
  }).join("")}</div>`
 box.onclick=e=>{
  if(e.target.closest("#today"))return loadItem(0)
  const button=e.target.closest("[data-kind]")
  if(button)openTone(button.dataset.kind,library.get(button.dataset.kind).slice().sort((a,b)=>b.from-a.from),button.hasAttribute("data-guide"))
 }
}
function openTone(kind,variants,guide){
 const dialog=$("warmChoice"),content=$("warmContent")
 const [name,goal,page,...steps]=toneGuides[kind]
 $("warmName").textContent=name
 if(guide){
  content.innerHTML=`<p>${goal}</p><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol>
   <p>„Aksamitne brzmienie saksofonu altowego”, s. ${page}</p><button class="on">Wybierz wariant</button>`
  content.querySelector("button").onclick=()=>openTone(kind,variants,false)
 }else{
  content.innerHTML='<p>Wybierz poziom i dźwięki. Po powtórce wrócisz do rozgrzewek.</p>'
  if(variants.length>6){
   const search=document.createElement("input"),empty=document.createElement("p")
   search.type="search"
   search.placeholder="Poziom lub nuty, np. 12 albo G A H"
   search.setAttribute("aria-label","Filtruj według poziomu lub nut")
   empty.textContent="Brak pasujących wariantów."
   empty.hidden=true
   search.oninput=()=>{
    const terms=search.value.trim().toLowerCase().split(/[\s,·]+/).filter(Boolean)
    let matches=0
    variants.forEach(({from,notes},i)=>{
     const pitches=notes.toLowerCase().normalize("NFKC").split(" · ")
     const match=terms.every(t=>/^\d+$/.test(t)?Number(t)===from:
      pitches.some(n=>n===t.normalize("NFKC")||n.slice(0,-1)===t))
     buttons[i].hidden=!match
     if(match)matches++
    })
    empty.hidden=matches>0
   }
   content.append(search,empty)
  }
  const buttons=[]
  for(const {exercise,tempo,from,notes} of variants){
   const button=document.createElement("button")
   button.className="toneVersion"
   button.innerHTML=`<small>Poziom ${number(from)} · ${tempo} BPM</small><strong>${exercise.title}</strong><span>${notes}</span>`
   button.onclick=()=>{
    dialog.close()
    const returnTempo=bpm
    $("tempo").value=bpm=tempo
    loadItem(0,{...exercise,review:from,returnTempo})
   }
   buttons.push(button)
   content.append(button)
  }
 }
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function loadItem(i,alternative=null,menu=false){
 $("theory").hidden=panel!==null&&panel!=="revision"
 $("warmups").hidden=!menu
 studio.hidden=menu
 $("warmBack").hidden=panel!==null||lesson.items[i].section!==0
 stop()
 if(panel===null&&item?.returnTempo){
  bpm=item.returnTempo
  $("tempo").value=bpm
 }
 if(panel===null&&!alternative&&(lesson.items[i].tempo||item?.tempo&&!item.returnTempo)){
  bpm=lesson.items[i].tempo||lesson.tempo
  $("tempo").value=bpm
 }
 idx=i;item=alternative||lesson.items[i];track=timeline()
 $("variant").hidden=true
 $("meter").textContent=item.vocalTrack?"6/8":item.signature||item.meter+"/"+(item.unit||4)
 $("voiceTools").hidden=!item.vocalTrack
 $("tempo").max=item.vocalTrack||item.midiSteps?240:140
 for(const control of $("voiceTools").children)control.hidden=panel!=="maryi"&&control.id!=="voiceMix"
 if(panel==="maryi"){
  $("voiceKey").value=item.keySignature
  $("barFrom").value=item.firstBar+1
  $("barTo").value=item.firstBar+item.bars.length
  $("barFrom").max=$("barTo").max=item.totalBars
 }
 if(panel!==null){
  bpm=lesson.tempo=item.tempo
  $("tempo").value=bpm
  Array.from($("songs").children).forEach((el,j)=>el.setAttribute("aria-pressed",i===j))
  if(panel==="finalSong")$("subtitle").textContent="Finał kursu · "+item.focus
  if(Number.isInteger(panel)||panel==="revision"){
   const list=$("songs"),card=list.children[i]
   if(card.offsetTop<list.scrollTop)list.scrollTop=card.offsetTop
   if(card.offsetTop+card.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=card.offsetTop+card.offsetHeight-list.clientHeight
  }
  $("part").textContent=item.artist
  if(item.url){
   const link=document.createElement("a")
   link.href=item.url;link.target="_blank";link.rel="noopener"
   link.textContent="Nagranie ↗"
   $("part").append(" · ",link)
  }
  $("previous").disabled=i===0
  $("next").textContent=panel==="maryi"||panel==="finalSong"?"Wróć do finału":i===lesson.items.length-1?"Wróć do lekcji":"Następny utwór"
  if(panel==="revision")$("next").textContent=i===lesson.items.length-1?"Wróć do lekcji":"Następne ćwiczenie"
  if(panel==="blues"){
   $("next").textContent=i===lesson.items.length-1?"Pierwsza skala":"Następna skala"
   $("levels").querySelectorAll("[data-scale]").forEach((button,j)=>{
    button.classList.toggle("active",i===j)
    button.setAttribute("aria-pressed",i===j)
   })
  }
 }else{
 $("encore").hidden=true
 if(item.section===2){
  const options=alternative?[null]:songVersions.filter(s=>s.from===level+1)
  if(!alternative&&level+1===rhythmPractice.from)options.push(rhythmPractice)
  $("variant").hidden=!options.length
  $("variant").replaceChildren(...options.map(option=>{
   const button=document.createElement("button")
   button.textContent=option?"Zagraj zamiast melodii · "+option.title:"Wróć do melodii lekcji"
   button.onclick=()=>{
    const returnTempo=bpm
    bpm=option?option.tempo:item.returnTempo
    $("tempo").value=bpm
    loadItem(i,option?{...option,...option.lessonVersion,returnTempo,seconds:item.seconds}:null)
   }
   return button
  }))
 }
 $("steps").innerHTML=sections.map((s,j)=>{
 const seconds=lesson.items.filter(x=>x.section===j).reduce((a,x)=>a+x.seconds,0)
 return '<button class="'+(item.section===j?"on":"")+'"><b>'+(j+1)+'</b><span>'+s+'<small>'+seconds/60+' min</small></span></button>'
 }).join("")
 Array.from($("steps").children).forEach((el,j)=>el.onclick=()=>j===0?showWarmups():loadItem(lesson.items.findIndex(x=>x.section===j)))
 $("part").textContent="Ćwiczenie "+(i+1)+" z "+lesson.items.length+(item.author?" · Ćwiczenie autorskie":item.section===1?" · T. Hejda":"")
 $("previous").disabled=!idx
 if(item.review)$("part").textContent="Powtórka · poziom "+item.review
 $("next").innerHTML=(item.review?"Wróć":idx===lesson.items.length-1?"Zakończ":"Dalej")+icon("right")
 }
 $("title").textContent=item.title
 $("hint").textContent=item.hint
 if(item.section===1&&panel!=="blues")studyActions()
 $("mode").selectedIndex=item.section===1&&(panel==="revision"||panel==="blues"||item.checkedScore)?0:item.section>=2||item.harmony?1:3
 reset()
}
function reset(){
 stop();elapsed=0;offset=0;beatIndex=-1;countMeter=fullMeterAt(0)
 render();display()
}
$("previous").onclick=()=>loadItem(idx-1)
async function advance(automatic){
 stop()
 if(item.review)return showWarmups()
 if(idx+1<lesson.items.length){
  const endOfSource=item.exercise===256&&lesson.items[idx+1].author
  loadItem(idx+1)
  if(automatic&&!endOfSource)start()
 }else{
  if(panel==="blues")return loadItem(0)
  if(studio.classList.contains("expanded"))await collapse()
  if(panel==="maryi"||panel==="finalSong")return $("finalLink").click()
  if(panel==="revision")return returnToStudy()
  if(panel!==null)return loadLevel(chapters[panel][0]-1)
  const c=chapters.findIndex(([end])=>end===level+1)
  if(repertoire[c]){
   $("encore").hidden=false
   $("encore").innerHTML='<button class="on">♫ Zagraj coś dla siebie</button>'+(levels[level+1]?'<button>Kolejny rozdział</button>':"")
   const repeat=document.createElement("button")
   repeat.textContent="Powtórka bez limitu"
   repeat.onclick=()=>openRevision(c)
   $("encore").firstChild.onclick=()=>openPanel(c)
   if(levels[level+1])$("encore").lastChild.onclick=()=>loadLevel(level+1)
   $("encore").prepend(repeat)
  }
  if(level+1===chapters.at(-1)[0]){
   const finale=document.createElement("button")
   finale.textContent="♫ Repertuar finałowy"
   finale.onclick=()=>$("finalLink").click()
   $("encore").append(finale)
  }
  $("cue").textContent="Koniec sesji · oceń poziom poniżej"
  $("slider").focus()
  $("slider").scrollIntoView({block:"center"})
 }
}
$("next").onclick=()=>advance(false)
$("reset").onclick=reset
const studio=$("studio"),paper=$("paper")
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)")
let rows=[],activeRow=-1,visibleRows=0
if(![2,3,4].includes(prefs.lines))prefs.lines=2
const lineButtons=$("lines").querySelectorAll("button")
function markLines(){
 for(const button of lineButtons)button.setAttribute("aria-pressed",Number(button.textContent)===prefs.lines)
}
markLines()
for(const button of lineButtons)button.onclick=()=>{
 prefs.lines=Number(button.textContent)
 markLines()
 save()
 if(studio.classList.contains("expanded"))render()
}
const settings=$("settings")
$("openSettings").onclick=()=>settings.showModal()
$("closeSettings").onclick=()=>settings.close()
settings.onclick=e=>{
 if(e.target!==settings)return
 const box=settings.getBoundingClientRect()
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)settings.close()
}
// Zachowaj te same kontrolki, ich zdarzenia i pozycje w widoku lekcji.
const fullControls=[
 [document.querySelector("#practice .tools"),document.querySelector(".studyHead")],
 [$("exerciseNav"),$("navSlot")],
 [$("noteOptions"),$("notationOptions")],[$("lines"),$("notationOptions")],
 [$("tempoOptions"),$("tempoSlot")],[$("mode"),$("modeSlot")],
 [$("metronome").parentElement,$("playbackOptions")],[$("auto").parentElement,$("playbackOptions")],
 [$("voiceTools"),settings],[$("keyHelp"),$("notationOptions")],
 [$("cue"),document.querySelector("#practice .player")],
 [$("volume").parentElement,document.querySelector("#practice .player")]
].map(([control,destination])=>{
 const position=document.createComment(control.id)
 control.before(position)
 return {control,destination,position}
})
function fullView(on){
 if(!on&&settings.open)settings.close()
 for(const {control,destination,position} of fullControls){
  if(on)destination.append(control)
  else position.after(control)
 }
 $("expand").title=on?"Zwiń ekran":"Pełny ekran"
 $("expand").setAttribute("aria-label",$("expand").title)
 studio.classList.toggle("expanded",on)
 $("expand").setAttribute("aria-pressed",on)
 $("expand").querySelector("span").textContent=$("expand").title
 render()
}
async function collapse(){
 if(document.fullscreenElement===studio)await document.exitFullscreen()
 else fullView(false)
}
$("expand").onclick=async()=>{
 if(studio.classList.contains("expanded"))return collapse()
 // Na iPadzie systemowy wybór z listy potrafi zamknąć natywny pełny ekran.
 if(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1))return fullView(true)
 try{await studio.requestFullscreen()}
 catch{fullView(true)}
}
document.addEventListener("fullscreenchange",()=>fullView(document.fullscreenElement===studio))
document.addEventListener("keydown",e=>{
 if(e.key==="Escape" && !settings.open && !gripDetail.hasAttribute("open") && !document.fullscreenElement && studio.classList.contains("expanded"))collapse()
})
const gripDetail=$("gripDetail")
paper.addEventListener("click",event=>{
 const button=event.target.closest(".grip")
 if(!button)return
 $("gripName").textContent=button.dataset.name
 $("gripHint").textContent=button.dataset.hint
 const image=$("gripImage")
 image.replaceChildren(button.querySelector("svg").cloneNode(true))
 const note=groups.find(g=>g.mark.contains(button))?.event
 const grace=note?.trill?[note.grip,note.trill]:note?.graces
 image.classList.toggle("ornament",!!grace)
 if(grace){
  const names=[],hints=[]
  const pictures=grace.map(([pitch,name,grip,aux])=>{
   const diagram=fingeringDiagram(grip,pitch>=65,aux)
   const part=document.createElement("div")
   part.innerHTML=diagram.svg
   names.push(name)
   hints.push(name+" · "+diagram.hint)
   return part.firstElementChild
  })
  image.prepend(...pictures)
  $("gripName").textContent=[...names,button.dataset.name].join(" → ")
  $("gripHint").textContent=[...hints,button.dataset.name+" · "+button.dataset.hint].join("\n")
 }
 if(gripDetail.showModal)gripDetail.showModal()
 else gripDetail.setAttribute("open","")
})
$("gripClose").onclick=()=>gripDetail.close?gripDetail.close():gripDetail.removeAttribute("open")
gripDetail.onclick=e=>{if(e.target===gripDetail)$("gripClose").click()}
function pages(printing=false){
 const max=item.group??(item.bars.length===5 && !studio.classList.contains("expanded")?5:4)
 const count=printing?(item.midiSteps?3:Math.min(max,4)):Math.min(max,Math.max(2,Math.floor(paper.clientWidth/150)))
 const starts=[]
 let depth=0
 const connected=item.bars.map(s=>{
  for(const c of s.replace(/![^!]*!|"[^"]*"|\((?:3|[56]:4)/g,""))depth+=c==="("?1:c===")"?-1:0
  return depth>0||s.endsWith("-")
 })
 for(let i=0;i<item.bars.length;){
  starts.push(i)
  let next=Math.min(i+count,item.bars.length)
  for(let j=i+1;j<next;j++)if(item.meterChanges?.[j])next=j
  // Nie zostawiaj samotnego taktu pauzy po dwóch długich dźwiękach.
  if(i===0 && next===4 && item.bars.length===5 && item.bars[4]==="z4")next=2
  const limit=next
  while(next>i && next<item.bars.length && connected[next-1])next--
  // Długi łuk może przejść na kolejny system. Nie rozcinaj wiązania tej samej nuty.
  if(next===i){
   next=limit
   while(next>i&&item.bars[next-1].endsWith("-"))next--
   if(next===i)do{next++}while(item.bars[next-1]?.endsWith("-"))
  }
  i=next
 }
 return starts
}
const restDials=new Map()
let activeDial,currentRest
function addRestDials(score,band,events,centers,slot){
 const entries=events.flatMap((e,j)=>restDials.has(e)?[{event:e,x:centers[j]}]:[])
 if(!entries.length)return
 const strip=document.createElement("div")
 strip.className="restStrip"
 strip.setAttribute("aria-hidden","true")
 const spacing=entries.slice(1).map(({x},i)=>x-entries[i].x)
 const size=Math.min(slot?Math.max(30,slot*.2):36,38,...spacing.map(gap=>Math.max(1,gap-2)))
 strip.style.setProperty("--dial-size",size+"px")
 band.style.top=size+3+"px"
 for(const {event,x} of entries){
  const dial=$("restTemplate").content.firstElementChild.cloneNode(true)
  dial.style.left=x+"px"
  strip.append(dial)
  restDials.set(event,dial)
 }
 score.before(strip)
}
function renderStaff(score,start,limit,staffwidth){
 const music=item.bars.slice(start,limit).map((s,j)=>{
 if(item.vocalTrack)return s+"|"
 const n=start+j+1
 const breath=item.hold||item.i===18?true:item.i===16?[4,12,20].includes(n):item.i===24?[2,4,10,12].includes(n):n%breaths[item.i]===0 && n<book[item.i]?.split("|").length && (item.i!==15||n===4) && (item.i!==10||n!==12)
 const symbol=item.symbols?'"'+item.symbols[start+j]+'"':""
 return symbol+s.replaceAll("M","!wedge!").replaceAll("k","c'")+(breath?' "^V"':"")+"|"
 }).join("")
 const header=item.unit?"M:"+(item.signature||meterAt(item,start)+"/"+item.unit)+"\nL:1/"+item.unit+"\n%%stretchlast true\nK:"+item.key+"\n":item.vocalTrack?vocalHeader(item.keySignature):"M:"+item.meter+"/4\nL:1/4\n%%stretchlast true\nK:C\n"
 ABCJS.renderAbc(score,"X:1\n"+header+music+(limit===item.bars.length?"|":""),{
 staffwidth,add_classes:true,paddingtop:music.includes("(")?10:2,paddingbottom:4,paddingright:10,paddingleft:10,responsive:"resize"})
 const svg=score.querySelector("svg")
 // Długie łuki mogą wystawać poza wysokość obliczoną przez abcjs.
 const bounds=svg.getBBox(),view=svg.viewBox.baseVal
 const top=Math.min(0,bounds.y-3)
 const bottom=Math.max(view.height,bounds.y+bounds.height+3)
 svg.setAttribute("viewBox",[0,top,view.width,bottom-top].join(" "))
 return svg
}
$("printScore").onclick=()=>{
 stop()
 window.print()
}
window.addEventListener("beforeprint",()=>{
 if(studio.hidden||!$("finale").hidden||!item?.bars?.length)return
 $("printedMusic")?.remove()
 const sheet=document.createElement("article")
 sheet.id="printedMusic"
 const title=document.createElement("h1"),info=document.createElement("p")
 title.textContent=item.title
 info.textContent=[item.artist,item.focus?.replace(/^Alt Es · /,""),"Saksofon altowy Es",bpm+" BPM"].filter(Boolean).join(" · ")
 sheet.append(title,info)
 document.body.append(sheet)
 const starts=pages(true)
 starts.forEach((start,i)=>{
  const limit=starts[i+1]??item.bars.length
  const row=document.createElement("div"),number=document.createElement("span"),score=document.createElement("div")
  number.textContent=(item.firstBar??0)+start+1
  row.append(number,score)
  sheet.append(row)
  renderStaff(score,start,limit,Math.max(740,130+track.events.filter(e=>e.bar>=start&&e.bar<limit&&e.index>=0).length*21))
 })
})
window.addEventListener("afterprint",()=>$("printedMusic")?.remove())
function staff(start,limit,slot){
 const row=document.createElement("div")
 row.className="staff"
 row.innerHTML='<div class="notation"><div class="band"></div><div class="score"></div><div class="marks"></div></div>'
 paper.append(row)
 const notation=row.firstChild
 const [band,score,marks]=notation.children
 const events=track.events.filter(e=>e.bar>=start&&e.bar<limit&&e.index>=0)
 const labels=$("labels").checked, keys=$("keys").checked
 const markHeight=(keys?93:0)+(labels?22:0)
 const factor=slot?Math.min(1.7,(slot-6)/(markHeight+110)):1
 const scale=slot?1.45*factor:1.6
 const staffwidth=Math.max(row.clientWidth/scale,130+events.length*32,300)
 const svg=renderStaff(score,start,limit,staffwidth)
 const left=svg.getBoundingClientRect().left
 marks.style.height=markHeight*factor+"px"
 const elements=Array.from(svg.querySelectorAll(".abcjs-note"))
 if(item.focusNote!==undefined){
  let previousBar=-1,position=0
  elements.forEach((g,j)=>{
   if(events[j].bar!==previousBar){previousBar=events[j].bar;position=0}
   if(events[j].bar>=item.endingStart||position++!==item.focusNote)return
   const box=g.querySelector(".abcjs-notehead").getBBox()
   const ring=document.createElementNS(svg.namespaceURI,"circle")
   ring.setAttribute("cx",box.x+box.width/2)
   ring.setAttribute("cy",box.y+box.height/2)
   ring.setAttribute("r",9)
   ring.setAttribute("fill","none")
   ring.setAttribute("stroke","#b64c0c")
   g.append(ring)
  })
 }
 const centers=elements.map(g=>{
  const r=(g.querySelector(".abcjs-notehead")||g).getBoundingClientRect()
  return r.left+r.width/2-left
 })
 addRestDials(score,band,events,centers,slot)
 const spacing=Math.min(...centers.slice(1).map((x,i)=>x-centers[i]))
 marks.style.setProperty("--factor",Math.min(factor,row.clientWidth/staffwidth*.82,spacing/44))
 const boundaries=[0,...Array.from(svg.querySelectorAll(".abcjs-bar"),bar=>bar.getBoundingClientRect().left-left)]
 for(let bar=start;bar<limit;bar++){
  const j=bar-start
  const jump=document.createElement("button")
  jump.className="barJump"
  jump.title="Przejdź do taktu "+((item.firstBar||0)+bar+1)
  jump.setAttribute("aria-label",jump.title)
  jump.style.left=boundaries[j]+"px"
  jump.style.width=(boundaries[j+1]-boundaries[j])+"px"
  jump.onclick=()=>seek(bar,true)
  score.append(jump)
 }
 marks.innerHTML=elements.map((g,j)=>{
 const x=centers[j]
 const note=events[j].n,n=notes.indexOf(note)
 const special=events[j].grip||(typeof note==="number"?vocalPitch[note]:null)
 const grip=special?special[2]:fingers[n]
 const thumb=special?note>=65:n>=8
 const aux=special?.[3]
 const name=special?.[1]||noteLabel(note)
 const diagram=keys?fingeringDiagram(grip,thumb,aux):null
 const description=events[j].trill?"Tryl "+name+" i "+events[j].trill[1]:events[j].graces?"Przednutki i chwyt "+name:"Powiększ chwyt "+name
 const button=keys?'<button class="grip" aria-label="'+description+'" data-name="'+name+'" data-hint="'+diagram.hint+'">'+diagram.svg+'</button>':""
 return '<div style="left:'+x+'px">'+(labels?name:"")+button+"</div>"
 }).join("")
 elements.forEach((g,j)=>groups.push({g,mark:marks.children[j],event:events[j]}))
 if(slot){
  row.style.height=slot+"px"
  const fit=Math.min(1,(slot-4)/notation.getBoundingClientRect().height)
  notation.style.transform="scale("+fit+")"
 }
 return {row,start,limit,band,boundaries}
}
function render(){
 if(studio.hidden)return
 if(!$("finale").hidden)return
 paper.replaceChildren()
 activeDial=null
 restDials.clear()
 // Po końcowej pauzie wracamy do pierwszej nuty pętli.
 if(item.section!==3){
  let previous=track.events.at(-1)
  for(const event of track.events){
   if(previous.n==="z"&&event.n!=="z")restDials.set(event,null)
   previous=event
  }
 }
 groups=[]
 const starts=pages()
 const slot=studio.classList.contains("expanded")?paper.clientHeight/Math.min(prefs.lines,starts.length):0
 rows=starts.map((start,i)=>staff(start,starts[i+1]??item.bars.length,slot))
 if(!slot){
  const height=Math.ceil(Math.max(...rows.map(r=>r.row.getBoundingClientRect().height)))
  rows.forEach(r=>r.row.style.height=height+"px")
  paper.style.setProperty("--staff-height",height+"px")
 }
 $("keyHelp").style.visibility=$("keys").checked?"visible":"hidden"
 for(const r of rows)r.notes=groups.filter(g=>g.event.bar>=r.start&&g.event.bar<r.limit)
 activeRow=-1
 highlight()
 updateRestGuide(currentRest)
}
function highlight(){
 const e=beatIndex<0?null:atBeat(beatIndex%track.length)
 const bar=e?.bar??atBeat(offset%track.length).bar
 const focus=currentRest?.entry.bar??bar
 const current=rows.findIndex(r=>focus<r.limit)
 const {row,start,limit,band,boundaries}=rows[current]
 const visible=studio.classList.contains("expanded")?prefs.lines:1
 if(current!==activeRow || visible!==visibleRows){
  if(activeRow>=0)for(const {g,mark} of rows[activeRow].notes){
   g.classList.remove("in-bar","current")
   mark.classList.remove("in-bar","current")
  }
  const animate=activeRow>=0 && !reducedMotion.matches
  const wrap=current===0 && activeRow>1
  activeRow=current
  page=start;end=limit
  const base=item.firstBar||0
  $("range").textContent="Takty "+(base+page+1)+"–"+(base+end)+" z "+(item.totalBars??(item.firstBar!=null?book[item.i].split("|").length:item.bars.length))
  $("back").disabled=page===0;$("forward").disabled=end===item.bars.length
  rows.forEach(r=>r.row.classList.toggle("active",r.row===row))
  visibleRows=visible
  const first=Math.min(current,Math.max(0,rows.length-visible))
  paper.scrollTo({top:rows[first].row.offsetTop,behavior:animate&&!wrap?"smooth":"instant"})
  if(animate && wrap)row.animate([{opacity:.55},{opacity:1}],{duration:220})
 }
 const j=bar-start
 band.hidden=bar<start||bar>=limit
 if(!band.hidden){
  band.style.left=boundaries[j]+"px"
  band.style.width=(boundaries[j+1]-boundaries[j])+"px"
 }
 rows[current].notes.forEach(({g,mark,event})=>{
  const on=event.index===e?.index
  const inBar=event.bar===bar||event===currentRest?.entry
  g.classList.toggle("in-bar",inBar)
  g.classList.toggle("current",on)
  mark.classList.toggle("in-bar",inBar)
  mark.classList.toggle("current",on)
 })
}
function seek(b,resume=playing){
 stop()
 if(elapsed>=duration())elapsed=0
 offset=beatIndex=track.events.find(e=>e.bar===b).start
 highlight();display()
 if(resume)start()
}
$("back").onclick=()=>seek(rows[activeRow-1].start)
$("forward").onclick=()=>seek(end)
for(const id of ["labels","keys","auto"]){
 $(id).checked=prefs[id]??$(id).checked
 $(id).onchange=()=>{prefs[id]=$(id).checked;save();if(id!=="auto")render()}
}
$("volume").oninput=()=>{if(master)master.gain.value=$("volume").value/100}
$("metronome").checked=prefs.metronome??false
$("metronome").onchange=()=>{
 prefs.metronome=$("metronome").checked
 if(clickBus)clickBus.gain.setTargetAtTime(Number(prefs.metronome),context.currentTime,.003)
 save()
}
function changeTempo(v){
 const resume=playing;stop()
 bpm=Math.min(item.vocalTrack||item.midiSteps?240:140,Math.max(35,Math.round(v)||lesson.tempo))
 $("tempo").value=bpm
 display()
 if(resume)start(false)
}
$("slower").onclick=()=>changeTempo(bpm-5)
$("faster").onclick=()=>changeTempo(bpm+5)
$("tempo").onchange=e=>changeTempo(+e.target.value)
$("mode").onchange=()=>{if(playing){stop();start(false)}}
let startTime,countMeter,remainingBeats,nextClick
function start(prepare=true){
 if(elapsed>=duration())reset()
 unlock();clearSound();playing=true
 if(prepare){
  countMeter=fullMeterAt(atBeat(offset%track.length).bar)
  remainingBeats=2*countMeter
 }
 nextClick=Math.floor(remainingBeats/pulseLength())*pulseLength()
 startTime=context.currentTime+.06+remainingBeats*60/bpm
 origin=startTime-offset*60/bpm
 const ticks=item.ticks||ticksPerBeat
 nextBeat=Math.ceil(offset*ticks)/ticks
 $("play").innerHTML=icon("pause")+"Pauza"
 tick()
}
function stop(){
 if(!playing)return
 const now=context.currentTime
 remainingBeats=Math.min(remainingBeats,Math.max(0,(startTime-now)*bpm/60))
 elapsed+=Math.max(0,now-startTime)
 offset=Math.max(offset,(now-origin)*bpm/60)
 playing=false;clearSound()
 currentRest=null
 updateRestGuide(null)
 display()
 $("play").innerHTML=icon("play")+"Start"
}
$("play").onclick=()=>playing?stop():start()
function duration(){
 if(panel!==null)return Infinity
 return Math.max(item.seconds,Math.ceil(track.length*60/bpm))
}
function updateRestGuide(rest){
 const dial=restDials.get(rest?.entry)
 if(activeDial!==dial){
  if(activeDial){
   activeDial.classList.remove("counting","lastPulse")
   activeDial.querySelector("b").textContent=""
  }
  activeDial=dial
  dial?.classList.add("counting")
 }
 if(!dial)return
 dial.classList.toggle("lastPulse",rest.count===1)
 const count=dial.querySelector("b")
 if(count.textContent!==String(rest.count))count.textContent=rest.count
 const fraction=reducedMotion.matches?1:rest.fraction
 dial.querySelector(".restArc").setAttribute("stroke-dashoffset",-2*Math.PI*24*(1-fraction))
}
function showPulse(b,finished){
 const strip=$("beatStrip")
 const event=beatIndex<0?null:atBeat(b)
 const meter=event?fullMeterAt(event.bar):countMeter
 const count=meter/pulseLength()
 if(strip.childElementCount!==count){
  strip.replaceChildren(...Array.from({length:count},()=>document.createElement("span")))
 }
 // Wydłużone dźwięki i pauzy oddechowe mogą trwać dłużej niż zapisany takt.
 const pos=event?event.pos+b-event.start:(beatIndex%meter+meter)%meter
 const index=Math.floor(Math.round(pos*ticksPerBeat)/(pulseLength()*ticksPerBeat))%count
 const next=finished||(!playing&&beatIndex<0)?null:strip.children[index]
 const previous=strip.querySelector(".pulse")
 if(previous!==next){
  previous?.classList.remove("pulse")
  next?.classList.add("pulse")
 }
}
function display(t=elapsed){
 const left=Math.max(0,Math.ceil(duration()-t))
 $("clock").textContent=panel!==null?"↻ Pętla":String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0")
 $("elapsed").value=Math.min(1,t/duration())
 const b=beatIndex%track.length
 showPulse(b,!left)
 if(item.meterChanges)$("meter").textContent=(beatIndex<0?countMeter:meterAt(item,atBeat(b).bar))+"/"+item.unit
 $("cue").textContent=!left?"Czas minął":beatIndex<0?(playing?"Przygotuj się · "+Math.ceil(-beatIndex/pulseLength()):""):
 item.finalForm?["Temat","Twoje solo","Powrót"][Math.floor(atBeat(b).bar/16)]+" · takt "+(atBeat(b).bar%16+1)+"/16":
 item.soloEnd!==undefined&&atBeat(b).bar>=item.soloEnd?"Razem z sekcją":
 item.section===3&&(item.voice||level===1)?(questionAt(atBeat(b).bar)?"Słuchaj":"Twoja odpowiedź"):
 item.section===3?"Improwizuj":atBeat(b).n==="z"?"Odpocznij":"Graj · "+(atBeat(b).grip?.[1]||noteLabel(atBeat(b).n))
}
function tick(){
 if(!playing)return
 const now=context.currentTime,t=elapsed+Math.max(0,now-startTime)
 if(t>=duration()){
  stop();elapsed=duration();display()
  if($("auto").checked)advance(true)
  return
 }
 // Odliczanie ma osobny zegar, aby skok do taktu nie odtwarzał poprzednich nut.
 while(nextClick>0&&startTime-nextClick*60/bpm<now+.15){
  const time=startTime-nextClick*60/bpm
  if(time>=now)preparationClick(time,nextClick,countMeter)
  nextClick-=pulseLength()
 }
 const position=remainingBeats>0&&now<startTime?-Math.min(remainingBeats,(startTime-now)*bpm/60):Math.max(offset,(now-origin)*bpm/60)
 const ticks=item.ticks||ticksPerBeat
 const k=Math.floor(position*ticks)/ticks
 nextBeat=Math.max(k,nextBeat)
 while(origin+nextBeat*60/bpm<now+.15){
  schedule(nextBeat,Math.max(now,origin+nextBeat*60/bpm),nextBeat===offset)
  nextBeat=(Math.round(nextBeat*ticks)+1)/ticks
 }
 const rest=item.section===3||position<0||atBeat(position%track.length)?.n!=="z"?null:restCountdown(track,position,pulseLength())
 const previousEntry=currentRest?.entry
 currentRest=rest&&rest.remaining*60/bpm<duration()-t?rest:null
 if(k!==beatIndex||previousEntry!==currentRest?.entry){
  beatIndex=k
  highlight()
 }
 updateRestGuide(currentRest)
 display(t)
}
setupGuide()
loadLevel(0)
let paperWidth=paper.clientWidth,paperHeight=paper.clientHeight
new ResizeObserver(()=>{
 if($("finale").hidden===false)return
 if(paper.clientWidth!==paperWidth || (studio.classList.contains("expanded") && paper.clientHeight!==paperHeight)){
  paperWidth=paper.clientWidth
  paperHeight=paper.clientHeight
  render()
 }
}).observe(paper)
setInterval(tick,35)
