// Układ grup jak w tabeli Tonestro. W powiększeniu widać również nieużywane klapy.
function fingeringDiagram(grip,thumb,aux){
 const shapes=[]
 const hints=[]
 function key(shape,down,extra=false){
  const color=extra&&down?"#b64c0c":"currentColor"
  shapes.push('<'+shape+' stroke="'+color+'" fill="'+(down?color:"none")+'"/>')
 }
 const rect=(x,y,w,h,down)=>key('rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.8"',down,true)
 shapes.push('<g class="gripContext" fill="none" stroke="#90a5a9" stroke-width=".6"><path d="M17 1L15 79Q15 89 23 89Q31 89 31 79L30 1M15 43H30"/><rect x="4" y="46" width="6" height="8" rx="2"/><rect x="4" y="56" width="6" height="8" rx="2"/></g>')
 if(!thumb)shapes.push('<path class="gripContext" d="M10 3l4 4-4 4-4-4z" stroke="#90a5a9" fill="none"/>')
 if(thumb)key('path d="M10 3l4 4-4 4-4-4z"',true)
 for(let i=0;i<6;i++)key('circle cx="23" cy="'+(7+i*12+(i>=3?13:0))+'" r="4.6"',grip[i]==="1")
 const pinky=["G♯","C♯","H","B"].includes(aux)
 if(!pinky)shapes.push('<g class="gripContext">')
  rect(30,29,14,6,aux==="G♯")
  rect(30,37,6,8,aux==="C♯")
  rect(38,37,6,8,aux==="H")
  rect(30,47,14,6,aux==="B")
 if(!pinky)shapes.push("</g>")
 if(pinky){
  const position={"G♯":"górną","C♯":"zewnętrzną w środkowym rzędzie",H:"wewnętrzną w środkowym rzędzie",B:"dolną"}
  hints.push("Lewym małym palcem naciśnij "+position[aux]+" klapę w grupie czterech.")
 }
 if(aux!=="Bis")shapes.push('<circle class="gripContext" cx="29" cy="13" r="2.8" fill="none" stroke="#90a5a9"/>')
 if(aux==="Bis"){
  key('circle cx="29" cy="13" r="2.8"',true,true)
  hints.push("Lewym wskazującym naciśnij jednocześnie pierwszą klapę i małą klapę Bis.")
 }
 const pressed=aux?.split("+")||[]
 if(!pressed.includes("D"))shapes.push('<g class="gripContext">')
 rect(33,6,5,10,pressed.includes("D"))
 rect(40,9,4,9,pressed.includes("Es"))
 rect(33,20,10,4,pressed.includes("F"))
 rect(4,36,6,8,pressed.includes("E"))
 if(!pressed.includes("D"))shapes.push("</g>")
 else{
  hints.push("Lewą dłonią naciśnij "+["D","Es","F"].filter(k=>pressed.includes(k)).join(", ")+".")
  if(pressed.includes("E"))hints.push("Prawą dłonią dodaj górną klapę boczną E.")
 }
 if(pressed.includes("Fis")){
  rect(4,64,7,5,true)
  hints.push("Dodaj prawą ręką klapę wysokiego Fis, jeśli instrument ją ma.")
 }
 if(aux==="D♯"||grip[6]==="1"){
  rect(4,71,10,7,aux==="D♯")
  hints.push("Prawym małym palcem naciśnij "+(aux==="D♯"?"górną klapę Es.":"dolną klapę C."))
 }
 else shapes.push('<rect class="gripContext" x="4" y="71" width="10" height="7" rx="2" fill="none" stroke="#90a5a9"/>')
 rect(4,80,10,7,grip[6]==="1")
 if(thumb)hints.push("Lewym kciukiem naciśnij klapę oktawową.")
 if(!grip.includes("1")&&!aux)hints.push("Zostaw sześć głównych klap otwartych.")
 return {svg:'<svg viewBox="0 0 46 90" aria-hidden="true" stroke-width="1.35">'+shapes.join("")+'</svg>',hint:hints.join(" ")}
}
