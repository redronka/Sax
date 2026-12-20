const $=id=>document.getElementById(id)
const icons={play:"M6 4L20 12 6 20Z",pause:"M8 5V19M16 5V19",wave:"M2 12H5L8 4 12 20 16 7 19 12H22",book:"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",left:"M15 5L8 12 15 19",right:"M9 5L16 12 9 19",reset:"M3 4V10H9M3 10A9 9 0 1 1 5 18",sound:"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19"}
function icon(n){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="'+(n==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[n]+'"/></svg>'}
document.querySelectorAll("i").forEach(i=>i.innerHTML=icon(i.dataset.icon))
$("drawing").innerHTML=Array.from({length:5},(_,i)=>'<path d="M-20 '+(90+i*13)+' C110 '+(240+i*11)+' 167 '+(26+i*7)+' 302 '+(60+i*15)+'" fill="none" stroke="#487075"/>').join("")+
'<g stroke="#efbc72" fill="#efbc72" transform="rotate(-20 140 120)"><ellipse cx="93" cy="146" rx="12" ry="8"/><ellipse cx="165" cy="120" rx="12" ry="8"/><path d="M104 146V79L176 55V120" stroke-width="4" fill="none"/><path d="M104 79L176 55V68L104 92Z"/></g><path fill="#efbc72" d="M215 121l3 10 10 3-10 3-3 10-3-10-10-3 10-3zM58 48l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>'
const sections=["Rozgrzewka","Technika","Melodia","Improwizacja"]
let level,lesson,idx,item,track,page,end,bpm,playing=false,elapsed=0,origin,offset=0,nextBeat,beatIndex,groups=[]
const prefs={rating:[0,0,0]}
try{Object.assign(prefs,JSON.parse(localStorage.getItem("sax.practice.v1")))}catch{}
function save(){
 try{localStorage.setItem("sax.practice.v1",JSON.stringify(prefs))}
 catch{$("save").textContent="Przeglądarka zablokowała zapis. Wynik jest tymczasowy."}
}
function nav(){
 $("levels").innerHTML=levels.map((l,i)=>'<button class="'+(level===i?"active":"")+'"><span>Poziom 0'+(i+1)+'<b>'+prefs.rating[i]+'%</b></span>'+l.title+'<em><u style="width:'+prefs.rating[i]+'%"></u></em></button>').join("")
 Array.from($("levels").children).forEach((el,i)=>el.onclick=()=>loadLevel(i))
}
function loadLevel(i){
 level=i;lesson=levels[i];bpm=lesson.tempo
 $("tempo").value=bpm
 $("heading").textContent=lesson.title
 $("subtitle").textContent="Ćwiczenia na dziś  /  Poziom 0"+(i+1)+"  ·  "+lesson.items.reduce((s,x)=>s+x.seconds,0)/60+" min"
 $("slider").value=prefs.rating[i]
 $("rating").textContent="Opanowanie poziomu "+(i+1)
 $("percent").textContent=prefs.rating[i]+"%"
 nav();loadItem(0)
}
$("slider").oninput=()=>{
 prefs.rating[level]=+$("slider").value
 $("percent").textContent=prefs.rating[level]+"%"
 nav();save()
}
$("info").onclick=()=>{
 $("theoryLevel").textContent="Poziom "+(level+1)
 $("theoryBody").innerHTML=lesson.theory.map(s=>"<p>"+s+"</p>").join("")
 $("theory").showModal()
}
function loadItem(i){
 stop()
 idx=i;item=lesson.items[i];track=timeline()
 $("steps").innerHTML=sections.map((s,j)=>{
 const seconds=lesson.items.filter(x=>x.section===j).reduce((a,x)=>a+x.seconds,0)
 return '<button class="'+(item.section===j?"on":"")+'"><b>'+(j+1)+'</b><span>'+s+'<small>'+seconds/60+' min</small></span></button>'
 }).join("")
 Array.from($("steps").children).forEach((el,j)=>el.onclick=()=>loadItem(lesson.items.findIndex(x=>x.section===j)))
 $("part").textContent="Ćwiczenie "+(i+1)+" z "+lesson.items.length+(item.i?" · T. Hejda":"")
 $("title").textContent=item.title
 $("hint").textContent=item.hint
 $("previous").disabled=!idx
 $("next").innerHTML=(idx===lesson.items.length-1?"Zakończ":"Dalej")+icon("right")
 $("mode").selectedIndex=item.section>=2?1:3
 reset()
}
function reset(){
 stop();elapsed=0;offset=-item.meter;beatIndex=offset
 render();display()
}
$("previous").onclick=()=>loadItem(idx-1)
async function advance(automatic){
 stop()
 if(idx+1<lesson.items.length){
  loadItem(idx+1)
  if(automatic)start()
 }else{
  if(studio.classList.contains("expanded"))await collapse()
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
$("lines").value=[2,3,4].includes(prefs.lines)?prefs.lines:2
$("lines").onchange=()=>{
 prefs.lines=Number($("lines").value)
 save()
 render()
}
function fullView(on){
 studio.classList.toggle("expanded",on)
 $("expand").setAttribute("aria-pressed",on)
 $("expand").querySelector("span").textContent=on?"Zwiń ekran":"Pełny ekran"
 render()
}
async function collapse(){
 if(document.fullscreenElement===studio)await document.exitFullscreen()
 else fullView(false)
}
$("expand").onclick=async()=>{
 if(studio.classList.contains("expanded"))return collapse()
 try{await studio.requestFullscreen()}
 catch{fullView(true)}
}
document.addEventListener("fullscreenchange",()=>fullView(document.fullscreenElement===studio))
document.addEventListener("keydown",e=>{
 if(e.key==="Escape" && !document.fullscreenElement && studio.classList.contains("expanded"))collapse()
})
function pages(){
 const max=item.bars.length===5 && !studio.classList.contains("expanded")?5:4
 const count=Math.max(2,Math.min(max,Math.floor(paper.clientWidth/150)))
 const starts=[]
 for(let i=0;i<item.bars.length;){
  starts.push(i)
  let next=Math.min(i+count,item.bars.length)
  // Nie zostawiaj samotnego taktu pauzy po dwóch długich dźwiękach.
  if(i===0 && next===4 && item.bars.length===5 && item.bars[4]==="z4")next=2
  if(next>i+1 && item.bars[next-1].endsWith("-"))next--
  i=next
 }
 return starts
}
function staff(start,limit,slot){
 const row=document.createElement("div")
 row.className="staff"
 row.innerHTML='<div class="notation"><div class="band"></div><div class="score"></div><div class="marks"></div></div>'
 paper.append(row)
 const notation=row.firstChild
 const [band,score,marks]=notation.children
 const music=item.bars.slice(start,limit).map((s,j)=>{
 const n=start+j+1
 const breath=n%breaths[item.i]===0 && n<book[item.i]?.split("|").length && (item.i!==15||n===4) && (item.i!==10||n!==12)
 return s+(breath?' "^V"':"")+"|"
 }).join("")
 const events=track.events.filter(e=>e.bar>=start&&e.bar<limit&&e.index>=0)
 const labels=$("labels").checked, keys=$("keys").checked
 const markHeight=(keys?93:0)+(labels?22:0)
 const factor=slot?Math.min(1.7,(slot-6)/(markHeight+110)):1
 const scale=slot?1.45*factor:1.6
 const staffwidth=Math.max(row.clientWidth/scale,130+events.length*32,300)
 ABCJS.renderAbc(score,"X:1\nM:"+item.meter+"/4\nL:1/4\n%%stretchlast true\nK:C\n"+music+(limit===item.bars.length?"|":""),{
 staffwidth,add_classes:true,paddingtop:0,paddingbottom:0,paddingright:10,paddingleft:10,responsive:"resize"})
 const svg=score.querySelector("svg"),left=svg.getBoundingClientRect().left
 marks.style.height=markHeight*factor+"px"
 marks.style.setProperty("--factor",factor)
 const boundaries=[0,...Array.from(svg.querySelectorAll(".abcjs-bar"),bar=>bar.getBoundingClientRect().left-left)]
 const elements=Array.from(svg.querySelectorAll(".abcjs-note"))
 marks.innerHTML=elements.map((g,j)=>{
 const r=(g.querySelector(".abcjs-notehead")||g).getBoundingClientRect()
 const x=r.left+r.width/2-left
 const n=notes.indexOf(events[j].n)
 return '<div style="left:'+x+'px">'+(labels?names[n]:"")+(keys?[...fingers[n]].map(v=>'<span class="dot '+(+v?"fill":"")+'"></span>').join(""):"")+"</div>"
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
 paper.replaceChildren()
 groups=[]
 const starts=pages()
 const slot=studio.classList.contains("expanded")?paper.clientHeight/Number($("lines").value):0
 rows=starts.map((start,i)=>staff(start,starts[i+1]??item.bars.length,slot))
 if(!slot){
  const height=Math.ceil(Math.max(...rows.map(r=>r.row.getBoundingClientRect().height)))
  rows.forEach(r=>r.row.style.height=height+"px")
  paper.style.setProperty("--staff-height",height+"px")
 }
 $("keyHelp").style.visibility=$("keys").checked?"visible":"hidden"
 activeRow=-1
 highlight()
}
function highlight(){
 const e=beatIndex<0?null:atBeat(beatIndex%track.length)
 const bar=e?.bar??0
 const current=rows.findIndex(r=>bar<r.limit)
 const {row,start,limit,band,boundaries}=rows[current]
 const visible=studio.classList.contains("expanded")?Number($("lines").value):1
 if(current!==activeRow || visible!==visibleRows){
  const animate=activeRow>=0 && !reducedMotion.matches
  const wrap=current===0 && activeRow>1
  activeRow=current
  page=start;end=limit
  $("range").textContent="Takty "+(page+1)+"–"+end+" z "+item.bars.length
  $("back").disabled=page===0;$("forward").disabled=end===item.bars.length
  rows.forEach(r=>r.row.classList.toggle("active",r.row===row))
  visibleRows=visible
  const first=Math.min(current,Math.max(0,rows.length-visible))
  paper.scrollTo({top:rows[first].row.offsetTop,behavior:animate&&!wrap?"smooth":"instant"})
  if(animate && wrap)row.animate([{opacity:.55},{opacity:1}],{duration:220})
 }
 const j=bar-start
 band.style.left=boundaries[j]+"px"
 band.style.width=(boundaries[j+1]-boundaries[j])+"px"
 groups.forEach(({g,mark,event})=>{
  const on=event.index===e?.index
  g.classList.toggle("in-bar",event.bar===bar)
  g.classList.toggle("current",on)
  mark.classList.toggle("in-bar",event.bar===bar)
  mark.classList.toggle("current",on)
 })
}
function seek(b){
 const resume=playing;stop()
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
 bpm=Math.min(140,Math.max(35,Math.round(v)||lesson.tempo))
 $("tempo").value=bpm
 display()
 if(resume)start()
}
$("slower").onclick=()=>changeTempo(bpm-5)
$("faster").onclick=()=>changeTempo(bpm+5)
$("tempo").onchange=e=>changeTempo(+e.target.value)
$("mode").onchange=()=>{if(playing){stop();start()}}
let startTime
function start(){
 if(elapsed>=duration())reset()
 unlock();clearSound();playing=true
 startTime=context.currentTime+.06
 origin=startTime-offset*60/bpm
 nextBeat=Math.ceil(offset)
 $("play").innerHTML=icon("pause")+"Pauza"
 tick()
}
function stop(){
 if(!playing)return
 const now=context.currentTime
 elapsed+=Math.max(0,now-startTime)
 offset=Math.max(-item.meter,(now-origin)*bpm/60)
 playing=false;clearSound()
 $("play").innerHTML=icon("play")+"Start"
}
$("play").onclick=()=>playing?stop():start()
function duration(){
 return Math.max(item.seconds,Math.ceil((track.length+item.meter)*60/bpm))
}
function display(t=elapsed){
 const left=Math.max(0,Math.ceil(duration()-t))
 $("clock").textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0")
 $("elapsed").value=Math.min(1,t/duration())
 const b=beatIndex%track.length
 $("cue").textContent=!left?"Czas minął":beatIndex<0?(playing?"Przygotuj się · "+(-beatIndex):""):
 item.section===3&&level===1?(b<8?"Słuchaj":"Twoja odpowiedź"):
 item.section===3?"Improwizuj":atBeat(b).n==="z"?"Odpocznij":"Graj · "+names[notes.indexOf(atBeat(b).n)]
}
function tick(){
 if(!playing)return
 const now=context.currentTime,t=elapsed+Math.max(0,now-startTime)
 if(t>=duration()){
  stop();elapsed=duration();display()
  if($("auto").checked)advance(true)
  return
 }
 const k=Math.max(-item.meter,Math.floor((now-origin)*bpm/60))
 nextBeat=Math.max(k,nextBeat)
 while(origin+nextBeat*60/bpm<now+.15){
  schedule(nextBeat,Math.max(now,origin+nextBeat*60/bpm));nextBeat++
 }
 if(k!==beatIndex){
  beatIndex=k
  highlight()
 }
 display(t)
}
loadLevel(0)
let paperWidth=paper.clientWidth,paperHeight=paper.clientHeight
new ResizeObserver(()=>{
 if(paper.clientWidth!==paperWidth || (studio.classList.contains("expanded") && paper.clientHeight!==paperHeight)){
  paperWidth=paper.clientWidth
  paperHeight=paper.clientHeight
  render()
 }
}).observe(paper)
setInterval(tick,35)
