// Znormalizowana autokorelacja. Wybieramy pierwszy silny szczyt,
// aby ograniczyć odczyty o oktawę poniżej tonu podstawowego.
function estimate(data,rate){
 const n=data.length>>1
 let energy=0
 for(let i=0;i<n;i++)energy+=data[i]*data[i]
 if(energy/n<0.000025)return null
 const first=Math.floor(rate/900),last=Math.min(n-1,Math.ceil(rate/110))
 const score=new Float32Array(last+1)
 let best=0
 for(let lag=first;lag<=last;lag++){
  let product=0,power=0
  for(let i=0;i<n;i++){
   const x=data[i+lag]
   product+=data[i]*x
   power+=x*x
  }
  score[lag]=2*product/(energy+power)
  best=Math.max(score[lag],best)
 }
 if(best<.8)return null
 for(let i=first+1;i<last;i++){
  const a=score[i-1],b=score[i],c=score[i+1]
  if(b>=best*.94 && b>a && b>=c)return rate/(i+.5*(a-c)/(a-2*b+c))
 }
 return null
}
// MIDI jest koncertowe. Alt Es czyta o dziewięć półtonów wyżej.
function detectedPitch(f){
 if(!f)return null
 const n=Math.round(69+12*Math.log2(f/440))
 const written=n+9
 const name=["C","Cis","D","Es","E","F","Fis","G","Gis","A","B","H"][written%12]
 const octave=Math.floor(written/12)-4
 return {n,label:name+(octave<0?"⁻¹":"⁰¹²³⁴"[octave])}
}
function tuningGoal(mode,f,event){
 if(mode&&mode!=="free")return {n:mode,label:noteLabel(mode)}
 if(mode!=="free"&&event&&event.n!=="z"){
  return {n:event.n,label:event.grip?.[1]||noteLabel(event.n)}
 }
 return detectedPitch(f)
}
const graph=$("trace")
let stream,analyzer,samples,historyPoints=[],timer,request=0
const target=$("target")
target.innerHTML='<option value="">Auto · nuty podczas gry</option><option value="free">Rozpoznawaj zawsze</option>'+names.map((n,i)=>'<option value="'+notes[i]+'">'+n+'</option>').join("")
let lastTarget
function paint(){
 const now=performance.now()
 historyPoints=historyPoints.filter(p=>now-p.t<=8000)
 let path="",pen=false,x,y
 for(const p of historyPoints){
  if(p.cents===null){pen=false;continue}
  x=794-(now-p.t)*.098
  y=55-Math.max(-50,Math.min(50,p.cents))
  path+=(pen?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)
  if(!pen)path+="h0.1"
  pen=true
 }
 graph.setAttribute("d",path)
 const cents=historyPoints.at(-1)?.cents??null
 const color=cents===null?"#708583":Math.abs(cents)<=10?"#00705a":"#ba5618"
 for(const gauge of [$("dial"),$("miniDial")]){
  gauge.style.setProperty("--pos",Math.min(100,Math.max(0,50+(cents??0)))+"%")
  gauge.style.setProperty("--needle",color)
 }
 $("point").setAttribute("visibility",pen?"visible":"hidden")
 if(pen){
  $("point").setAttribute("cx",x)
  $("point").setAttribute("cy",y)
  $("point").setAttribute("fill",color)
 }
}
function measure(){
 analyzer.getFloatTimeDomainData(samples)
 const f=estimate(samples,context.sampleRate)
 const e=playing&&beatIndex>=0?atBeat(beatIndex%track.length):null
 const result=tuningGoal(target.value,f,e)
 if(result&&result.n!==lastTarget)historyPoints=[]
 if(result)lastTarget=result.n
 const goal=result?pitchOf(result.n):null
 const cents=f&&goal?1200*Math.log2(f/goal):null
 historyPoints.push({t:performance.now(),cents})
 paint()
 const recent=historyPoints.slice(-25).map(p=>p.cents).filter(v=>v!==null)
 const span=Math.round(Math.max(...recent)-Math.min(...recent))
 const lastLabel=result?.label||"Słucham"
 const label=goal?lastLabel+" · "+goal.toFixed(1)+" Hz":"Rozpoznawanie"
 const value=f?(Math.round(cents)>0?"+":"")+Math.round(cents)+" ct":"…"
 $("miniText").textContent=lastLabel+"  "+value
 $("miniText").style.color=$("miniDial").style.getPropertyValue("--needle")
 $("reading").textContent=label+"  /  "+(f?
 value+" · "+(Math.abs(cents)<=10?"w stroju":cents<0?"za nisko":"za wysoko")+
 (recent.length>=10?" · rozpiętość z ostatnich 2 s: "+span+" ct":""):
 "Czekam na równy dźwięk…")
 $("mini").title=$("reading").textContent
}
function miniState(on,text){
 $("miniMic").classList.toggle("on",on)
 $("miniMic").setAttribute("aria-pressed",on)
 $("miniMic").setAttribute("aria-label",on?"Wyłącz mikrofon tunera":"Włącz mikrofon tunera")
 $("miniText").style.color=""
 $("miniText").textContent=text
 $("mini").title=text
}
function shut(){
 request++
 clearInterval(timer)
 stream?.getTracks().forEach(t=>t.stop())
 stream=null;historyPoints=[];paint()
 miniState(false,"Wyłączony")
 $("mic").textContent="Włącz mikrofon"
 $("reading").textContent="Użyj słuchawek, aby mikrofon słyszał tylko saksofon."
}
$("tune").onclick=()=>{
 $("pitch").hidden=!$("pitch").hidden
 $("tune").classList.toggle("on",!$("pitch").hidden)
 if($("pitch").hidden)shut()
 else paint()
}
$("closePitch").onclick=$("tune").onclick
$("miniMic").onclick=()=>{
 $("pitch").hidden=false
 $("tune").classList.add("on")
 $("mic").click()
}
$("mic").onclick=async()=>{
 if(stream)return shut()
 const id=++request
 miniState(false,"Zgoda…")
 $("mic").textContent="Czekam na zgodę…"
 try{
  await unlock()
  const input=await navigator.mediaDevices.getUserMedia({audio:{autoGainControl:false,echoCancellation:false,noiseSuppression:false}})
  if(request!==id){input.getTracks().forEach(t=>t.stop());return}
  stream=input
  analyzer=context.createAnalyser()
  analyzer.fftSize=4096
  samples=new Float32Array(analyzer.fftSize)
  context.createMediaStreamSource(stream).connect(analyzer)
  $("mic").textContent="Wyłącz mikrofon"
  miniState(true,"Słucham…")
  input.getAudioTracks()[0].onended=()=>{if(stream===input)shut()}
  timer=setInterval(measure,80)
 }catch{
  if(request!==id)return
  shut()
  miniState(false,"Brak dostępu")
  $("reading").textContent="Brak dostępu do mikrofonu. Sprawdź uprawnienia, urządzenie i połączenie HTTPS lub localhost."
  $("mini").title=$("reading").textContent
 }
}
miniState(false,"Wyłączony")
window.addEventListener("pagehide",shut)
