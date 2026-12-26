// Rozdział 11. W metrum 6/8 jednostką zapisu jest ósemka.
;(()=>{
 const abc=s=>expandNotes(s).replaceAll("~","!accent!").replace(/<([_^=A-Ga-g',]+)>/g,"{$1}")
 function loop(page,label,key,meter,music,hint,unit=4,tempo){
  const count=music.split("|").length
  const range=count===1?"takt 1":"takty 1–"+count
  return {fullStudy:page<=106||page===112,...task(1,label+" · s. "+page+" · "+range,0,hint,abc(music)),key,meter,unit,sourcePage:page,tempo,group:2}
 }
 function stage(title,tempo,key,low,high,parts,name,notes,chords,aim,answer,style="smooth",meter=4,voice="piano"){
  const sound={key,unit:4},score={...sound,meter},music=abc(notes)
  const minutes=Math.ceil(13/parts.length)
  for(const p of parts)p.seconds=parts.length===12?65:minutes*60
  const long=music.split("|").length===8
  const prompt=long?"Po ośmiu taktach zagraj własną wariację. ":"Posłuchaj dwóch taktów i odpowiedz w kolejnych dwóch. "
  levels.push({title,tempo,items:[
   {...warm("Dwa końce skoku",180,"Zagraj każdą nutę osobno. Na pauzie usłysz następny dźwięk przed atakiem.",low+"4|z4|"+high+"4|z4"),...sound},
   {...warm("Ciche połączenie",180,"Połącz skok na jednym wydechu. Powtórz od góry, pozostawiając luźną żuchwę.","!p!("+low+"2"+high+"2)|z4|("+high+"2"+low+"2)|z4"),...sound},
   ...parts,
   {...song(name,aim,music,chords,style,300,meter),...score},
   {...jam("Dialog · "+name,prompt+answer+" Wybierz „Zagraj sam”.",long?music+"|"+music:music,long?chords+" "+chords:chords,style,voice,meter),...score,phraseBars:long?8:2}
  ]})
 }
 const C="C6 F6 G7 C6",F="F6 Bb6 C7 F6",D="D6 G6 A7 D6"
 const jumps=(key,base,first,style,label)=>{
  const scale="C D E F G A B c d e f g a b c' d' e' f'".split(" ")
  const top=scale.slice(scale.indexOf(first),scale.indexOf(first)+8)
  const pairs=[...top.map(n=>[n,base]),...top.slice(1).reverse().map(n=>[base,n])]
  const bars=[]
  for(let j=0;j<pairs.length;j+=2){
   const pair=i=>{
    const [a,b]=pairs[i]
    if(style==="accent")return "~("+a+b+")"
    if(style==="short")return "."+a+"."+b
    if(style==="wedge")return "M"+a+"M"+b
    if(style==="pairs")return "("+a+b+")"
    if(style==="span")return (i===0||i===8?"(":"")+a+b+(i===7?")":"")
    if(style==="offbeat")return i<8?a+(i?")":"")+"("+b:i===8?a+")"+b:a+"("+b+")"
    if(style==="mixed")return i===14?"."+a+b:i%2?a+")."+b:"."+a+"("+b
    return a+b
   }
   bars.push("["+pair(j)+(j===14?"":pair(j+1))+"]"+(j===14?"!fermata!"+first+(style==="span"?")":""):""))
  }
  return loop(104,"Ćw. 231 · "+label,key,2,bars.join("|"),"Trzymaj stały strumień powietrza. Po czterech taktach zamień kolejność dźwięków w parach. Zakończ na fermacie.")
 }
 stage("Duże skoki · pewny atak",58,"C","G","g",[
  jumps("C","G","c","accent","C-dur"),
  jumps("Db","A","d","accent","Des-dur"),
  jumps("D","A","d","short","D-dur · staccato"),
  jumps("Eb","B","e","short","Es-dur · staccato"),
  jumps("B","B","e","wedge","H-dur · krótki atak"),
  jumps("F","c","f","pairs","F-dur · pary"),
  jumps("F#","F","B","offbeat","Fis-dur · przesunięte łuki"),
  jumps("Bb","F","B","span","B-dur · długi łuk"),
  jumps("A","E","A","span","A-dur · długi łuk"),
  jumps("Ab","E","A","span","As-dur · długi łuk"),
  jumps("G","D","G","mixed","G-dur · zmiana artykulacji"),
  jumps("F#","C","F","","Fis-dur · od niskiego Cis")
 ],"Odpowiedź z góry","C2G2|F2c2|G2d2|C2c2",C,"Zagraj niską nutę z basem. Wejdź miękko na górną.","Pozwól basowi zagrać dół. Odpowiadaj dopiero na trzecią miarę.","smooth",4,"bass")
 stage("Zmiany tempa i Fine",64,"Ab","E","e",[
  loop(105,"Ćw. 232 · Allegro","Ab",3,[
   "!mf![(Ec)(cF)(Fe)]|[(eG)(Ge)(cF)]|[(Ec)(cF)(Fe)]|[(eG)(Gc)(cF)]",
   "[(Ed)(dF)(Fe)]|[(eG)(Gc)(cE)]|[(Ac)(cA)(FA)]|[(AC)(CF)(FE)]",
   "[(Ec)(cF)(Fe)]|[(eG)(Gc)(cF)]"
  ].join("|"),"Zapamiętaj powtarzany rytm i połącz ósemki parami.",4,64),
  loop(105,"Ćw. 232 · più mosso","Ab",3,[
   "[(Ec)(cF)(Fe)]|[(eG)(GA)(ce)]|[(Ge)(ec)(cg)]|[(B=d)(d=B)(Bg)]|[(cg)(ge)(ec')]|czz",
   "!mf![(Ec)(c_G)(Ge)]|[(eA)(A_g)(gc)]|[(ed)(cd)(fA)]|[(cd)(GA)(FD)]",
   "[(=Dc)(cB)(Bg)]|[(gf)(fc')(c'b)]|[(e'=d')(_d'b)(gf)]|[(ed)(BG)(FE)]",
   "[(Ec)(cA)(Ae)]|[(ce)(ec)(ca)]|[(Ad)(dA)(Aa)]|[(da)(a=e)(ed')]",
   "[(_ec')(c'a)(ae')]|[(eb)(bg)(ge')]|[(ae')(c'a)(ec)]|Azz"
  ].join("|"),"Zachowaj lekkość po przyspieszeniu. Przy powrocie zakończ na Fine.",4,76),
  loop(105,"Ćw. 232 · meno mosso","Eb",3,[
   "!p!B3|[.B,.C.D.E.F.G]|[(BA)(=EF)(GA)]|[(cf)(ga)(c'f')]",
   "[(f'e')(e'f')(e'd')]|[(d'c')(c'a)(ag)]|(f2e)|[(^fg)(gc')(c'e')]",
   "[.c'.e'.e'.=a.a.c']|[.c'.^f.f.=a.a.e]|[(bc')(c'g)(gb)]|[(be)(ef)(fc)]",
   "[(Bc)(cG)(GB)]|[(BF)(FB)(BB,)]|[(EB)(Be)(eb)]|f'zz"
  ].join("|"),"Zwolnij i przygotuj powrót do początku Allegro.",4,56),
  loop(105,"Ćw. 232 · D.C. al Fine","Ab",3,[
   "!mf![(Ec)(cF)(Fe)]|[(eG)(Ge)(cF)]|[(Ec)(cF)(Fe)]|[(eG)(Gc)(cF)]",
   "[(Ed)(dF)(Fe)]|[(eG)(Gc)(cE)]|[(Ac)(cA)(FA)]|[(AC)(CF)(FE)]",
   "[(Ec)(cF)(Fe)]|[(eG)(Gc)(cF)]",
   "[(Ec)(cF)(Fe)]|[(eG)(GA)(ce)]|[(Ge)(ec)(cg)]|[(B=d)(d=B)(Bg)]|[(cg)(ge)(ec')]|czz",
   "!mf![(Ec)(c_G)(Ge)]|[(eA)(A_g)(gc)]|[(ed)(cd)(fA)]|[(cd)(GA)(FD)]",
   "[(=Dc)(cB)(Bg)]|[(gf)(fc')(c'b)]|[(e'=d')(_d'b)(gf)]|[(ed)(BG)(FE)]",
   "[(Ec)(cA)(Ae)]|[(ce)(ec)(ca)]|[(Ad)(dA)(Aa)]|[(da)(a=e)(ed')]",
   "[(_ec')(c'a)(ae')]|[(eb)(bg)(ge')]|[(ae')(c'a)(ec)]|Azz"
  ].join("|"),"Powrót do początku aż do Fine.",4,64)
 ],"Dwa kroki","(Ece)|(fce)|(dBG)|A3","Ab6 Db6 Eb7 Ab6","Powtórz tę samą linię przy 64 i 76 BPM.","Zachowaj kierunek ruchu przy zmianie tempa.","waltz",3)
 stage("Szesnastki i skoki",48,"D","D","d",[
  loop(106,"Ćw. 233","D",2,[
   "({EDCD GF^EF}|{BA^GA edcd}|{gf^ef ba^ga}|[d')]{z(^g af dA)}",
   "({FE^DE AGFG}|{dc^Bc fe^de}|{agfg d'c'^bc'}|[e')]{z(^b c'gec)}",
   "({GF^EF cded}|{BA^GA ^efgf}|{=edcd ^gaba}|[f)]{z(c d^GAF}",
   "{A=GFG ^defe}|{=dc^Bc fgag}|{fe^de ^bc'd'c'}|[g)]{z(^d e^B cG)}",
   "({FCDB A^EFd}|{=c^GA=g fBcb}|{b^efB =c^GA^E}|[F)z]{z(^GAF)}",
   "({=GCD=c BFGe}|{d^AB=b g^cd=c'}|{bfg^c d^ABF}|[G)z]{z(=AB^G)}",
   "({AB,CD F^CDF}|{B^FGd gcdf}|{bgd'b gedF}|[D)z]{z(F^EG}",
   "{F^B,CF A^EFA}|{e^Bc e g^deg}|{bc'agecAG}|{BGED CDEF)}|Dz|[.d'.d.Dz]"
  ].join("|"),"Przytrzymaj strumień powietrza przez trzy takty. Weź oddech po szczycie frazy.",4,48),
  loop(106,"Ćw. 234","G",2,[
   "!mf!({DBGd Bgdb}|{c'fad}[f)z]|({CAFd Afda}|{bdgB}[d)z]",
   "({gBeG BEGB}|{cFAC}[E)z]|({eAcF ADFA}|{eBdG}[B)z]",
   "({DBGd Bgdb}|{c'fad}[f)z]|({CAFd Afda}|{bdgB}[d)z]",
   "({gBeG BEGB})|({eAcE ACEA})|({BdgB dGAD}|{GdBD}[G)z]"
  ].join("|"),"Podnieś tempo o 4 BPM po trzech równych próbach.",4,48)
 ],"Między nutami","D3z|{GABd}B2z|A3z|{dcBA}D2z",D,"Odetchnij po długim tonie i wejdź krótką grupą.","Zagraj jedną grupę czterech szesnastek pomiędzy długimi nutami.")
 stage("Etiuda · tryl i dynamika",80,"C","G","g",[
  loop(107,"Ćw. 235 · Allegro non troppo","C",6,"!p!([gecA GAc e .g.c'.a.g])|[(fd)]!accent!d2\"^tr\"B2[AE]","Na początku rozszerzaj łuk. W drugiej części porównaj tryl z rozpisanym wzorem.",8),
  loop(107,"Ćw. 235 · drugi takt z rozwiniętym trylem","C",6,"[(fd)]!accent!d2{BcBc BcBc}[AE]","Zachowaj czas H przy szybkim ruchu palców. Dokończ stronę, pilnując zmian głośności.",8)
 ],"Jeden błysk","!p!CEG2|A2c2|!mf!{dede}d2B|c3z",C,"Wzmocnij linię tylko do początku trzeciego taktu.","W całej czterotaktowej frazie ozdób jedną nutę.")
 stage("Etiuda · wspólne zakończenie",72,"C","D","d",[
  loop(108,"Ćw. 235 · ciąg dalszy","C",6,"[(=GDG_BGB).A.^F].D2|[(Acd^da).g ^fd]A=d","Zagraj przejście od ostatniego wiersza s. 107 do początku s. 108. Połącz z dalszym ciągiem.",8,72),
  loop(108,"Ćw. 235 · meno mosso","C",6,"=BA3/2[^F ^DE]!tenuto!FB,","Zwolnij na rit. i zatrzymaj fermatę. Zagraj w PDF più vivo do końca etiudy.",8,58)
 ],"Wspólny znak","(CEGc)|f2c2|[GBdf]d2|!accent!c2zz",C,"Zakończ razem z fortepianem. Powtórz pętlę odrobinę szybciej.","Podnieś tempo między pętlami. Zostaw dwie miary ciszy na końcu.")
 const theme="!mf!z3z2c'|d'2c'b2a|(!tenuto!ba2)zab|c'2=bd'2c'|b3-bzc'"
 stage("Karnawał wenecki · temat i wariacja I",84,"F","c","c'",[
  loop(108,"Ćw. 236 · temat","F",6,theme,"Po pięciu ósemkach ciszy zagraj przedtakt. Kontynuuj temat do poco animato.",8),
  loop(108,"Ćw. 236 · wariacja I","F",6,"!mf![(d'c') .=b.c'.d'.c' (_ba).^g.a.c'.b]|.gz[.c'.b].g z[.g.a]","Przy powrocie do tematu usłysz mocne punkty pod drobnymi nutami. Dokończ na s. 109 przed wariacją II.",8)
 ],"Kanały","c2A|B2d|e2c|f3",F,"Zaśpiewaj początek każdej miary.","Zmień podział rytmiczny, zachowując pierwszą nutę każdego taktu.","waltz",3)
 stage("Karnawał wenecki · wariacja II",56,"F","A","a",[
  loop(109,"Ćw. 236 · wariacja II","F",6,"({dcBA})({agfe dcBA})({BAGF})({agfe dcBA})","Każda czwórka trzydziestodwójek mieści się w jednej ósemce. Zacznij bardzo wolno.",8),
  loop(109,"Ćw. 236 · wariacja II · kolejna figura","F",6,"({GABc d cBA GFED})({C B,CD})({ED EF})({G^FG A})","Zagraj drugi takt bez przyspieszania na dole skali. Dokończ wariację do fermaty.",8)
 ],"Odpowiedź w ruchu","A3|B3|{cdef}ec|f3",F,"Porównaj długie nuty z drobną odpowiedzią.","Wprowadź krótki przebieg na pierwszej mierze.","waltz",3)
 stage("Karnawał wenecki · wariacja III",56,"F","c","a",[
  loop(110,"Ćw. 236 · wariacja III","F",3,"<ga>({g^fg c'})e({e^de g})|{(ce).g.a (gf).e.f}d'3/4{c'}","Zagraj przednutki lekko. Na kolejnym powrocie utrzymaj rytm tematu i dokończ do wariacji IV.")
 ],"Powrót ozdoby","<GB>A2c|d2B|<de>c2G|F3",F,"Zagraj raz bez przednutek, raz z nimi.","Ozdób powrót motywu jednym sąsiednim dźwiękiem.","waltz",3)
 stage("Karnawał wenecki · wariacja IV",52,"F","E","e",[
  loop(110,"Ćw. 236 · wariacja IV","F",3,"(a3/4{g})({ecGE Gceg})|(f3/4{e})({dBGE DGBd})","Zachowaj proporcję rytmu punktowanego. Zagraj do końca s. 110."),
  loop(111,"Ćw. 236 · ciąg dalszy wariacji IV","F",3,"({gecG EGce})!tenuto!f","Zacznij od górnej nuty. Połącz ostatni system poprzedniej strony z finałem na s. 111.")
 ],"Osiem taktów","Acf|d2B|Gce|f3|[Ac]fa|[gf]dB|cBG|F3",F+" "+F,"Zapamiętaj pierwsze cztery takty i ich przekształcenie.","Na początku kolejnej pętli wróć do tematu razem z pianistą.","waltz",3)
 const slide=(a,b)=>'("^gliss."'+a+b+')'
 const targets=["e","f","^f","g","^g","a","^a","b","c'","^c'"]
 stage("Glissando · płynne przejścia",48,"F","C","c",[
  loop(111,"Obniżanie i podwyższanie · pierwszy przykład","C",4,'"^w dół"^c\'d\'ba|"^w górę"c\'bag',"Wartości ćwiczeniowe. Zacznij od małego ugięcia tonu ustami. Powtórz pozostałe przykłady ze s. 111."),
  ...[false,true].map(down=>loop(112,"Ćw. 237 · "+(down?"w dół":"w górę"),"C",2,targets.map(n=>down?slide(n,"d"):slide("d",n)).join("|"),"Zacznij od małej odległości. Przesuwaj palce powoli i prowadź dźwięk bez nowego ataku.")),
  loop(112,"Ćw. 237 · półnuty","C",4,[["d","f"],["a","e"],["f","c'"],["c'","d"],["d","c'"]].map(([a,b])=>slide(a+"2",b+"2")).join("|"),"Rozłóż przejście na długiej nucie. Posłuchaj kierunku ślizgu."),
  loop(112,"Ćw. 238 · bardzo wolno","F",4,'z3"^gliss."C|c\'zb a|("^gliss."gd)z[d"^gliss."d]|bzA"^gliss."G|c2z[cA]|fz_e"^gliss."d|a2z[ef]|"^gliss."gc\'"^gliss."d\'d|e2z2',"Dopełnij przedtakt trzema miarami ciszy. Zagraj resztę z PDF. W ostatnim takcie pozwól dźwiękowi opaść.")
 ],"Ślizg w bluesie",'C2EG|A3z|("^gliss."Gd)BG|C3z',"C7 F7 G7 C7","Wykonaj tylko jeden ślizg. Traf w D na drugą miarę.","Odpowiedz na G7 jednym glissandem. Wróć do C.","blues")
 const examples=[
  [113,"A",4,"a3/2[g efg e]|ff3|g3/2[f efg e]|[fc]f3|z[cdecBA]|dd3|e3/2[f g feg]|B4","A-dur"],
  [113,"C",4,"[zGce g f e f]|e[df]-f2|[z g a b a g f e]|g4|[zGce gfef]|e[d a]-a2|zged|c4","C-dur"],
  [113,"G",3,"g3/2[a b a]|c'3/2[b f g]|a3-|a2z|f3/2[gag]|b3/2[aef]|g3-|g2z|[BcdBed]|[gfag]c'3/4{g}|f3","G-dur"],
  [114,"E",4,"b3g|f2f2-|f3/4{e}[f]g/2b3/4{g}f3/4{e}|=d4-|=d3[z=d]|=c2c2-|=c3/4{=c}=d3/4{e}=g3/4{e}d3/4{c}|B4-|B2z2","E-dur"],
  [114,"D",3,"z2A|d3/2[a f d]|c2=c|B3/2[B a g]|_B2g|fa[zA]|ea[zA]|dd2","D-dur"],
  [114,"Em",4,"E2G2|[B^A]B2E|cAAc|B2B2|A2c2|[eB]B2B|AGFG|E2E2","e-moll"]
 ]
 stage("Transpozycja · sześć melodii",62,"Em","E","B",examples.map(([page,key,meter,notes,label],i)=>
  loop(page,"Przykład "+(i+1)+" · alt Es · "+label,key,meter,notes,"Posłuchaj początku. W PDF graj drugi głos oznaczony „saksofon Es” do końca przykładu. Porównaj z pierwszym głosem.")),
  "Jednym głosem","E2G2|ABc2|B^dfe|BGE2","Em7 Am7 B7 Em7","Powtórz linię fortepianu w tej samej wysokości koncertowej.","Zagraj E–G w odpowiedzi na koncertowe G–B. Zakończ na E.")
})()
