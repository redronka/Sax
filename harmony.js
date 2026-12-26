// Rozdział 10. Wysokości i symbole dotyczą głosu altowego Es.
;(()=>{
 const roots="Bb B C Db D Eb E F Gb G Ab A".split(" ")
 const printed=["B","H","C","C♯","D","E♭","E","F","F♯","G","A♭","A"]
 const spelling={
  root:"_B, B, C ^C D _E E F ^F G _A A",
  third:"D ^D E ^E ^F G ^G A ^A B c ^c",
  minor:"_D D _E E F _G G _A A _B _c c",
  fifth:"F ^F G ^G A _B B c ^c d _e e",
  sixth:"G ^G A ^A B c ^c d ^d e f ^f",
  seventh:"_A A _B B c _d d _e e f _g g",
  ninth:"c ^c d ^d e f ^f g ^g a _b b",
  raised:"^F =G ^G =A ^A =B =c ^c =d ^d =e ^e",
  diminished:"=E F _G G _A A _B =B c ^c d _e"
 }
 const at=(part,i)=>spelling[part].split(" ")[i%12]
 const octave=n=>n.replace(/[A-Ga-g],?/,s=>s.endsWith(",")?s[0]:s===s.toUpperCase()?s.toLowerCase():s+"'")
 const suffix={"":"",6:"6",7:"7",9:"9",m:"m",m6:"m6",m7:"m7",m9:"m9",dim:"dim",aug:"5+"}
 function arpeggio(type,i){
  const n=part=>at(part,i),r=n("root"),m=type.startsWith("m"),dim=type==="dim"
  if(dim&&i===9)return ["G","_B","_d","e","g"]
  if(dim&&i===10)return ["^G","B","d","f","^g"]
  if(dim&&i===11)return ["A","c","_e","^f","a"]
  const notes=[r,n(m||dim?"minor":"third"),n(dim?"diminished":type==="aug"?"raised":"fifth")]
  if(type.endsWith("6")||dim)notes.push(n("sixth"))
  if(/[79]$/.test(type))notes.push(n("seventh"))
  if(type.endsWith("9"))notes.push(n("ninth"))
  else if(dim||notes.length===3)notes.push(octave(r))
  return i>=12?notes.map(octave):notes
 }
 function figure(id,notes){
  const [a,b,c,d,e]=notes
  switch(id){
   case 211:case 213:case 219:case 221:case 229:return "["+a+b+c+d+"]"
   case 212:return "(3["+a+b+c+"](3["+d+c+b+"]"
   case 214:return "(3[("+a+b+c+"](3["+d+c+b+")]"
   case 215:case 223:return "["+a+b+" "+c+d+"]"
   case 216:return "(3[("+a+b+c+")](3[("+d+c+b+")]"
   case 217:case 225:case 227:return "["+a+b+c+d+"]"+e
   case 218:return "{"+a+b+c+d+" "+e+d+c+b+"}"
   case 220:return a+b+c+" "+d+c+b
   case 222:return "["+a+"]{("+b+c+")}["+d+"]{("+c+b+")}"
   case 224:return "(3[."+a+"."+b+"."+c+"](3[("+d+c+b+")]"
   case 226:return "{("+a+b+c+d+") ("+e+d+c+b+")}"
   case 228:{
    const up=[a,b,c,d,...[a,b,c,d].map(octave)]
    // W dwóch ostatnich przebiegach książka zmienia kierunek poniżej G³.
    const down=a==="A"?up.slice().reverse():[a==="G"?e:octave(e),...up.slice(1).reverse()]
    return "{"+up.concat(down).map((n,i)=>i&&i%4===0?" "+n:n).join("")+"}"
   }
   case 230:return "["+a+"]{"+b+c+"}["+d+"]{"+c+b+"}"
  }
 }
 // Zakończenia po ostatnim akordzie. W powtórce gramy je bez sekcji.
 const endings={
  211:"!fermata!f'2",212:"!fermata!f2",213:"!fermata!f'2",214:"!fermata!_a2",
  215:"f'2-|f'z",216:"g2-|gz",217:"e'3-|e'zz",218:"[_ez]_e'|!fermata!_e'2",
  219:"!fermata!f'2",220:"!fermata!f6",221:"!fermata!e'2",222:"[e'e']!fermata!e'",
  223:"f'f'|!fermata!f'2",224:"[e'e'ee]|!fermata!f'2",225:"e'3-|e'2z",
  226:"[_ez]_e-|!fermata!_e2",227:"f'3-|f'2z",228:"!fermata!A4",
  229:"e'2-|e'2",230:"!accent!f!accent!f|!fermata!f'2"
 }
 const meters={217:[3,4],220:[6,8],225:[3,8],227:[3,8],228:[4,4]}
 const emphasis={213:3,215:3,217:4,219:1,221:3,223:3,225:4,229:2}
 // W nr 228 po F następują G i A. W pozostałych wzorach podstawy rosną co półton.
 const diminishedRun=[0,1,2,3,4,5,6,7,9,11]
 const counts=[20,23,22,18,20,23,22,18,20,20]
 function loops(id,type,tip){
  const [meter,unit]=meters[id]||[2,4]
  const page=id===212?95:94+Math.floor((id-211)/2)
  const total=id===228?diminishedRun.length:counts[Math.floor((id-211)/2)]
  const size=id===228?2:5
  const parts=[]
  for(let start=0;start<total;start+=size){
   const bars=[],harmony=[],symbols=[]
   for(let i=start;i<Math.min(total,start+size);i++){
    const index=id===228?diminishedRun[i]:i
    const signs={}
    const bar=figure(id,arpeggio(type,index)).replace(/([_^=])([A-Ga-g][,']?)/g,(token,mark,n)=>{
     if(signs[n]===mark)return n
     signs[n]=mark
     return token
    })
    bars.push(bar)
    harmony.push(roots[index%12]+type)
    symbols.push((type==="dim"&&index===10?"G♯":printed[index%12])+suffix[type])
   }
   const end=start+bars.length
   const title="Ćw. "+id+" · s. "+page+" · takty "+(start+1)+"–"+end
   const high=id===228&&end===10?" Na końcu zagraj Fis³ tylko z odpowiednią klapą. Bez niej pomiń ostatni przebieg.":""
   const last=end===total?" W powtórce połącz grupy wraz z zakończeniem.":""
   parts.push({...task(1,title,120,tip+high+last,expandNotes(bars.join("|"))),
    sourcePage:page,exercise:id,fullStudy:true,ending:expandNotes(endings[id]).split("|"),firstMeasure:start+1,key:"C",meter,unit,group:id===228?1:3,
    harmony,symbols,style:"study",focusNote:emphasis[id]})
  }
  return parts
 }
 function harmonyLesson(id,title,tempo,type,tones,first,second,name,phrase,changes,goal,reply,style="smooth",meter=4){
  const [a,b,c]=tones.split(" "),notation={unit:4,key:"C",meter}
  const music=expandNotes(phrase)
  const melody={...song(name,goal,music,changes,style,300,meter),...notation}
  const fullReply=id===225
  const improv={...jam("Dialog · "+name,reply+" Wybierz „Zagraj sam” i odpowiedz po "+(fullReply?"ośmiu":"dwóch")+" taktach.",
   fullReply?music+"|"+music:music,fullReply?changes+" "+changes:changes,style,"piano",meter),...notation,phraseBars:fullReply?8:2}
  for(const part of [melody,improv]){
   part.symbols=part.harmony.map(s=>s.replace(/^Db/,"C♯").replace(/^Bb/,"B♭").replace(/^B(?!♭)/,"H").replace("b","♭").replace("aug","5+"))
  }
  levels.push({title,tempo,items:[
   {...warm("Brzmienie akordu",180,"Usłysz następny składnik przed atakiem. Trzymaj każdy ton do końca taktu.",[a,b,c].map(n=>n+"4|z4").join("|")),key:"C",unit:4},
   {...warm("Skok i powrót",180,"Połącz dźwięki na jednym wydechu. Powtórz z pamięci po pauzie.","("+a+c+b+"2|"+c+"2"+a+"2)|z4"),key:"C",unit:4},
   ...loops(id,type,first),...loops(id+1,type,second),melody,improv
  ]})
 }
 harmonyLesson(211,"Trójdźwięki durowe",56,"","C E G",
  "Posłuchaj akordu, potem powtórz go kilka razy. Zagraj z pamięci od podstawy do oktawy.",
  "Rozłóż sześć nut na dwie równe triole. Nie zatrzymuj się przy zmianie kierunku.",
  "Trzy kroki","CEGz|FAcz|GBdz|cGEz","C F G C","Zmieniaj akord razem z basem. Oddychaj na czwartą miarę.",
  "Na G odpowiedz trzema składnikami akordu. Na C odwróć ich kolejność.")
 harmonyLesson(213,"Dur z dodaną sekstą",60,"6","C G A",
  "Zaśpiewaj sekstę, zanim ją zagrasz. Kółko wskazuje dźwięk pozostawiony przez fortepian.",
  "Poprowadź obie triole jednym łukiem. Oprzyj początek drugiej na sekście.",
  "Szósty stopień","[CE]GA|[FA]cd|[GB]de|GA2","C6 F6 G6 C6","Na trzy zakończ frazę na A i pozwól mu wybrzmieć.",
  "Na G6 dotknij E, na C6 zatrzymaj A.","waltz",3)
 harmonyLesson(215,"Dur z septymą małą",60,"7","C E _B",
  "Zatrzymaj w pamięci zakreśloną septymę. Powtórz ją po wyciszeniu melodii.",
  "Rozdziel łuki lekkim atakiem na początku drugiej trioli.",
  "Blues o krok","(3[CEG]_B2A|A[Gc]_e2|dB[AG]F|E2Cz","C7 F7 G7 C7","Po septymie F w G7 zejdź półtonem do E w C7.",
  "Znajdź najbliższy składnik kolejnego akordu. Zakończ na E.","blues")
 harmonyLesson(217,"Dur z noną",52,"9","C _B d",
  "Po czterech ósemkach utrzymaj zakreśloną nonę przez pełną miarę.",
  "Zwolnij przed pierwszą próbą. Połącz wznoszące i opadające szesnastki bez przerwy.",
  "Nad miastem","[CEG_B]d2|[FAc_e]g2|[GBdf]a2|d3z","C9 F9 G9 C9","Usłysz górny dźwięk przed wykonaniem skoku.",
  "Odpowiedz długą noną. Na G9 zagraj A, na C9 zagraj D.")
 harmonyLesson(219,"Trójdźwięki molowe",62,"m","C _E G",
  "Zaśpiewaj tercję małą nad basem. Traf w zakreśloną nutę bez podjeżdżania.",
  "Poczuj dwie grupy po trzy ósemki. Przy zejściu zachowaj tę samą barwę tercji.",
  "Zmiana koloru","CEGz|FAcz|C_EGz|F_Acz","C F Cm Fm","Zagraj ten sam rytm w dur i moll.",
  "Zamień E na Es i A na As. Zachowaj rytm pytania.")
 harmonyLesson(221,"Moll z dodaną sekstą",54,"m6","C _E A",
  "Zagraj tercję małą i zapamiętaj brzmienie seksty wielkiej w kółku.",
  "Nie skracaj ósemki przed parą szesnastek. Łącz tylko nuty objęte łukiem.",
  "Dwa zakończenia","[C_E]G3|[F_A]c3|[C_E]A3|[F_A]d3","Cm6 Fm6 Cm6 Fm6","Najpierw zatrzymaj kwintę, przy powtórzeniu sekstę.",
  "Powtórz rytm fortepianu i przesuń końcowe nuty o cały ton w górę.")
 harmonyLesson(223,"Septymy molowe",58,"m7","D F c",
  "Utrzymaj równy puls do zakreślonej septymy. Powtórz ostatnie dwie nuty z pamięci.",
  "Zagraj pierwszą triolę staccato, a drugą na jednym łuku.",
  "Dwa na dwa","(3[DFA]c2A|(3[G_Bd]f2d|(3[Ace]G2E|F2Dz","Dm7 Gm7 Am7 Dm7","Odpowiadaj krótkim atakiem na długi dźwięk.",
  "Odpowiedz pianiście dwiema triolami. Oddychaj dopiero po drugim takcie.")
 harmonyLesson(225,"Nonowe akordy molowe",54,"m9","D c e",
  "Zagraj cztery szesnastki i pełną ósemkę. Posłuchaj, jak nona brzmi nad basem.",
  "Na jednym wydechu połącz dwa łuki. Wróć miękko do tercji.",
  "Osiem okien","[DFAc]e2|[G_Bdf]a2|[Aceg]b2|e3z|[FAce]g2|[G_Bdf]a2|[Aceg]b2|e2Dz",
  "Dm9 Gm9 Am9 Dm9 Fmaj7 Gm9 Am9 Dm9","Zagraj po cztery takty na jednym wydechu. Zostaw oddech w czwartym takcie.",
  "Zbuduj własne osiem taktów nad tym samym basem. Zacznij od jednej długiej nuty na akord.")
 harmonyLesson(227,"Akordy zmniejszone",48,"dim","C _E _G",
  "Utrzymaj równe odległości w czasie. Zatrzymaj ostatnią ósemkę bez akcentu.",
  "Graj cztery grupy po cztery szesnastki. Najpierw ćwicz tylko jeden takt, potem połącz oba.",
  "Przejście","CEG2|^CEG_B|DFA2|G2C2","C Dbdim Dm C","Przejdź chromatycznie od C przez Cis do D.",
  "Zacznij na D. W drugiej pętli poprowadź górny głos przez B do A.")
 harmonyLesson(229,"Akordy zwiększone",56,"aug","C E ^G",
  "Usłysz podwyższoną kwintę przed atakiem. Porównaj zakreśloną nutę z naturalną kwintą.",
  "Zachowaj rytm ósemki i dwóch szesnastek. Nie przyspieszaj zejścia.",
  "Rozwiązanie","CEG2|CE^G2|A2cA|GEC2","C Caug F C","Skieruj Gis do A dokładnie na pierwszą miarę.",
  "Rozwiąż napięcie na A, a potem wróć do C. Powtórz bez spoglądania w nuty.")
 repertoire.push([
  vocalLoop(102,88,"A",76,"Słuchaj zmian basu. Wskaż w melodii wokalu wspólną nutę dwóch kolejnych akordów."),
  {...repertoire[4].at(-1),from:97,tempo:84,focus:"a-moll · E7 i Am7",symbols:pantherChanges.split(" "),
   hint:"Rytm uproszczony. Utrzymaj Gis nad E7 i wróć na A wraz z basem."},
  {...repertoire[1][1],from:95,tempo:70,lessonVersion:{},symbols:["Cmaj7","G6","Dm7","Am7"],
   hint:"Uproszczony rytm refrenu. Zagraj z fortepianem, potem śledź symbole i powtórz z samym podkładem."}
 ])
})()
