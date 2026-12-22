// Rozdziały 07–09. Nawiasy <...> oznaczają przednutki w zapisie ABC.
;(()=>{
 const abc=s=>expandNotes(s).replace(/<([^<>!]+)>/g,"{$1}")
 function bookPart(page,id,key,meter,notes,tip,unit=4){
  const bars=notes.split("|").length
  const label=typeof id==="number"?"Ćw. "+id:id
  const range=bars===1?"takt 1":"takty 1–"+bars
  return {...task(1,label+" · s. "+page+" · "+range,0,tip,abc(notes)),sourcePage:page,key,meter,unit,group:meter<=3?4:2}
 }
 function ex(...args){
  const part=bookPart(...args)
  part.hint+=" Następnie zagraj całość z PDF, zachowując powtórzenia."
  return part
 }
 function lesson(title,tempo,key,tones,parts,name,notes,chords,tip,answer,style="smooth",meter=4,voice="piano"){
  const [a,b,c]=tones.split(" "),music=abc(notes)
  const notation={key,unit:4}
  const minutes=Math.max(2,Math.ceil(13/parts.length))
  for(const p of parts)p.seconds ||= minutes*60
  const phraseBars=music.split("|").length===8?4:2
  const prompt=phraseBars===4?"Posłuchaj czterech taktów. ":"Posłuchaj pierwszych dwóch taktów. "
  const range=phraseBars===4?"5–8":"3 i 4"
  levels.push({title,tempo,items:[
   {...warm("Długi ton · "+title,180,"Utrzymaj wysokość przy ściszaniu. Odpocznij przez cały takt.",[a,b,c].map(n=>n+"4|z4").join("|")),...notation},
   {...warm("Łuk na jednym oddechu",180,"Połącz dźwięki bez kolejnego ataku. Przy powtórce zagraj w odwrotnej dynamice.","("+a+b+c+"2|"+b+"2"+a+"2)|z4"),...notation},
   ...parts,
   {...song(name,tip,music,chords,style,300,meter),...notation},
   {...jam("Dialog · "+name,prompt+answer+" Wybierz „Zagraj sam”, żeby odpowiedzieć w taktach "+range+".",music,chords,style,voice,meter),phraseBars,...notation}
  ]})
 }
 const letters="B, C D E F G A B c d e f g a b c' d' e' f'".split(" ")
 const degree=(root,i)=>letters[letters.indexOf(root)+i]
 const namesPL={B:"H",Bb:"B","C#":"Cis","F#":"Fis",Eb:"Es",Ab:"As","G#":"Gis"}
 const scaleTip="Graj legato. Wzmacniaj ton w górę i wyciszaj przy zejściu."
 function major(page,key,root,octaves=2){
  const n=i=>degree(root,i),top=7*octaves
  const run=Array.from({length:top*2+1},(_,i)=>n(top-Math.abs(top-i))+(i%7===0?"2": "")+(i%7===2||i%7===6?"|":"")).join("")
  const triad=key==="F#"?[0,2,4,"|",7,9,11,"|",9,7,4,"|",2,0,-3,"|",0]:octaves===2?[0,2,4,"|",7,9,11,"|",14,11,9,"|",7,4,2,"|",0]:[0,2,4,"|",7,4,2,"|",0]
  const suffix=" "+(namesPL[key]||key)+"-dur"
  // Przy zmianie wiersza rozpoczynamy kolejny łuk, żeby nie zmniejszać całej gamy.
  const legato=s=>s.split("|").map((bar,i,bars)=>(i%2?"":"(")+bar+(i%2||i===bars.length-1?")":"")).join("|")
  return [bookPart(page,"Gama"+suffix,key,4,legato(run)+"z2",scaleTip),
   bookPart(page,"Trójdźwięk"+suffix,key,3,legato(triad.map(i=>i==="|"?i:n(i)).join("")+"2")+"z",scaleTip)]
 }
 const E="Emaj7 Amaj7 B7 E6",H="Bmaj7 Emaj7 Gb7 B6",Fis="Gbmaj7 Bmaj7 Db7 Gb6"
 lesson("E-dur · cztery krzyżyki",64,"E","E G B",[
  ...major(52,"E","E"),
  ex(52,137,"E",3,"[(EB,).B,.E(GE)]|[.E.G(BG).G.B]","Po łuku powtórz dolny dźwięk krótko."),
  ex(52,138,"E",3,"[EB,GEBG]|[eBge bg]","Powtórz figurę legato i staccato."),
  ex(52,139,"E",4,"[.E.E.F.F .G.G.A.A]|[.B.B.c.c .d.d.e.e]","Drugi atak każdej pary zagraj równie lekko."),
  ex(52,140,"E",2,"{EGFA GBAc}|{Bdce dfeg}","Ćwicz po cztery szesnastki, potem połącz grupy.")
 ],"Bursztyn","(EGB2)|[cB]A2z|.F.A.B.d|e3z",E,"Zagraj początek na jednym wydechu i skróć odpowiedź.","Powtórz kontur E–Gis–H krótkim atakiem.")
 lesson("Tańce dworskie · introdukcja",72,"E","B c d",[
  ex(53,141,"E",2,"!p!(3[.B.c.d](3[.e.e.e]|(3[.e.f.g](3[.g.g.g]|(3[.g.a.g](3!accent![f.g.f]|(3[.e.f.e]B|!<(!(3[Bcd](3[eee]|(3[efg](3[ggg]!<)!|!f!(3[g^^fg](3[b^af]|gz","Graj triole staccato. W takcie 7 zagraj Fisis jak G. Zwolnij przy rall. i wróć do pulsu przy a tempo.")
 ],"Za kurtyną","(3[Bcd]e2B|z4|(3[ABc]B2A|G2E2",E,"Policz cały takt pauzy. Wejdź na raz triolą.","Zacznij od pauzy, potem zagraj własną triolę.")
 lesson("H-dur · skoki i łuki",60,"B","B, D F",[
  ...major(53,"B","B,"),
  ex(54,142,"B",3,"(B,D).B,|(DF).D","Skróć trzecią ósemkę.",8),
  ex(54,143,"B",2,"[B,FDB]|[FdBf]","Powtórz skoki na jednym strumieniu powietrza."),
  ex(54,144,"B",4,"(3[(B,CD](3[EDC)][.B,.B,]!accent!D","Oddziel powtórzenia H i zaakcentuj D."),
  ex(54,145,"B",4,"(B,3/2[C)][.D.E.F.G]","Nie skracaj pierwszej nuty z kropką.")
 ],"Niski riff","B,2[DF]B|[GE]F2z|[FA]B2c|dBF2",H,"Utrzymaj ten sam puls po skoku z niskiego H.","Zmień dwa ostatnie dźwięki. Wróć do H.")
 lesson("Aria Adeli · lekki atak",84,"B","B c d",[
  ex(55,146,"B",3,"!p!([Bc]d).F|.dzz|([cd]e).F|.ezz","Zachowaj lekkość po łuku. W PDF porównaj piano i forte, wróć do tempa po fermacie.",8)
 ],"Pytanie Adeli","[Bc]d.F|.Gzz|[cd]e.A|.Bzz",H,"Skróć ostatnią nutę pod łukiem oddechowym.","Odpowiedz fortepianowi trzema nutami i pauzą.","waltz",3)
 lesson("Fis-dur · powtarzane figury",58,"F#","F A c",[
  ...major(55,"F#","F",1),
  ex(55,147,"F#",4,"[(FC)(CF) (AF)(FA)]","Drugą parę zacznij bez podbijania tonu."),
  ex(56,148,"F#",2,"[F]C[A]|[F]c[A]|[f]c[a]|[f]c'[a]|[c']f[a]|[c]f[A]|[c]F[A]|[C]F[A]|F2","Trzymaj ćwierćnutę między ósemkami przez całą miarę."),
  ex(56,149,"F#",4,"(F3/4{G}A3/4{B}c3/4{d}e3/4{f})","Graj crescendo, zachowując proporcję trzy do jednego.")
 ],"Sześć świateł","F2[Ac]f|[dB]c2z|[ce]f2g|afc2",Fis,"Odtwórz rytm riffu z H-dur.","Przenieś rytm na Fis–Ais–Cis.")
 lesson("Mazur i Furman · akcent",76,"F#","c d e",[
  ex(56,150,"F#",3,"!mf!!accent![fa]c'c'|!accent![c'g]ba","Zagraj pierwsze dwie szesnastki jednym gestem.",8),
  ex(56,151,"F#",2,"!mf![.c]{.d.c}[.B.G]","Graj staccato. Zostaw równy odstęp między atakami.")
 ],"Trzy i dwa","!accent!fac|d!accent!Bc|!accent!e[dc]z|!accent!cFz",Fis,"W pierwszej parze policz do trzech. W drugiej graj przez dwie miary.","Zmieść dwie nuty w trzech miarach i odpocznij na trzecią.","waltz",3)
 lesson("Cis-dur · siedem krzyżyków",54,"C#","C E G",[
  ...major(57,"C#","C"),
  ex(57,152,"C#",2,"[CCEE]|[GGcc]","Każdą parę zacznij cicho."),
  ex(57,153,"C#",3,"(CGE)|(cGe)","Oprzyj łuk na pierwszej nucie."),
  ex(57,154,"C#",4,"!mf!(C3/4{D}E3/4{C}D3/4{E}F3/4{D})","Utrzymaj precyzję palców w crescendo.")
 ],"Łuk światła","!p!!<(!CEG2|ABc2!<)!|!>(!dB[AG]F|E2C2!>)!","Dbmaj7 Gbmaj7 Ab7 Db6","Wzmacniaj do początku trzeciego taktu i wycisz zakończenie.","Zejdź od Dis do Cis, stopniowo ściszając ton.")
 lesson("Wspomnienie · swoboda tempa",60,"A","E A c",[
  ex(58,155,"A",3,"z!p!(3[(EAc)]e3/4{f}","Zacznij po pauzie. W całości wydłuż fermaty i zakończ powrót na Fine.")
 ],"Fotografia","z(3[EAc]e|d2c|z(3[BAG]E|A3","Amaj7 Dmaj7 E7 A6","Oddychaj przed triolami. Pozwól wybrzmieć ostatniej nucie.","Zachowaj rytm, obróć kierunek trioli.","waltz",3)
 lesson("Marsz florencki · powroty",64,"D","d e f",[
  ex(59,156,"D",2,"!mf!{.f.f.f.f .f.f.f.f}|[fd e^e]","Wyrównaj osiem ataków. W PDF zaznacz drogę od znaku do zakończenia.")
 ],"Sygnał","[.d.d]fA2|!accent!B2zz|[.A.A]e2c|d3z","D6 G6 A7 D6","Wyrównaj ataki po ciszy.","Powtórz rytm sygnału na trzech stopniach D-dur.")
 const cycle=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"]
 lesson("Dwanaście gam durowych",56,"C","C E G",cycle.map(key=>{
  const n=i=>degree(key[0],i)
  const run=Array.from({length:16},(_,i)=>n(8-Math.abs(8-i))).join("")
  return bookPart(60,"Ćw. 157 · "+(namesPL[key]||key)+"-dur",key,4,"({"+run+"}|["+n(0)+")."+n(2)+"."+n(4)+"."+n(2)+"]."+n(0)+"z","Połącz gamę z trójdźwiękiem. Skróć ostatnie cztery dźwięki.")
 }),"Schodki","CEGz|_DF_Az|D^FAz|_EG_Bz","C6 Db6 D6 Eb6","Przenieś trójdźwięk co takt o półton.","Przesuń motyw wraz z basem, zaczynając od D.")
 lesson("Chromatyka · w górę",52,"C","F ^F G",[
  bookPart(61,"Ćw. 158 · skala w górę","C",4,"_B,=B,C^C|D_E=EF|^FG^GA|_B=Bc^c|d_e=ef|^fg^ga|_b=bc'^c'|d'_e'=e'f'","Graj po cztery dźwięki na pulsie. Zatrzymaj górne F na fermacie w pełnym przebiegu."),
  bookPart(61,"Ćw. 158 · skala w dół","C",4,"f'e'_e'd'|_d'c'b_b|a_ag_g|fe_ed|_dcB_B|A_AG_G|FE_ED|_DCB,_B,","Zejdź do niskiego B. Powtórz staccato."),
  ex(61,"Ćw. 158 · figury wznoszące","C",4,"({_B,=B,C^C D_E=EF ^FG^GA}[_B)._B,]|({=B,C^CD _E=EF^F G^GA_B}[=B).=B,]","Powtórz legato i staccato, potem dokończ figury ze s. 61.")
 ],"Pół kroku","[^FG]B2z|[^cd]F2z|[^de]G2z|[^FG]c3","G6 D7 Em7 C6","Podejdź z dołu i zatrzymaj się na dłuższej nucie.","Poprzedź E i G dolnym półtonem.")
 lesson("Chromatyka · w dół",52,"C","G _G F",[
  ex(62,"Ćw. 158 · zejścia","C",4,"({f'e'_e'd' _d'c'b_b a_ag_g}[f).f']","Zejdź legato i wróć oktawę w górę. Dokończ s. 62."),
  ex(62,159,"C",2,"({C^CD^D ED=DC}|{D^DE^E ^FE=ED})","Utrzymaj równy ruch przy kasownikach. Kontynuuj do s. 63.")
 ],"Powrót","{g_gf_e}d2z|{d_dcB}A2z|{B_BA_A}G2z|C3z","G7 Dm7 G7 C6","Zacznij powoli. Trafiaj na drugą miarę.","Zakończ zejście na pierwszą miarę ostatniego taktu.")
 lesson("Etiuda chromatyczna",54,"C","C ^C D",[
  ex(63,160,"C",3,"({CDCB, C^CD^D EF^FG})","Zmianę kierunku zagraj bez przerwania łuku.")
 ],"Niebieska tercja","[C^C][D^D]E2|F[EF]A2|[G^G][A_B]B2|c3z","C7 F7 G7 C7","Utrzymaj puls sekcji podczas chromatycznych podejść.","Połącz G i H półtonami i rozwiąż na C.","blues")


 // Stopnie 0–9 i a–e obejmują dwie oktawy. Znak + podnosi stopień względem tonacji.
 function minor(page,key,root){
  const label=(namesPL[key.slice(0,-1)]||root).toLowerCase()+"-moll"
  const short=page===64||key==="G#m",fast=page===71||page===72
  const note=(i,raise=false)=>{
   const n=degree(root,i),altered=keySigns[key].includes(n[0].toUpperCase())
   return (raise?(altered?(keySigns[key].startsWith("F")?"^^":"="):"^"):"")+n
  }
  function scale(melodic){
   let pattern=short?"0[12][345+6]|7[+65][4321]|0@z@":"0[12][345+6]|7[89][abc+d]|e[+dc][ba98]|7[+65][4321]|0Tz"
   if(page===70)pattern="0@13/2[2]|33/2[4]53/2[+6]|7@+63/2[5]|43/2[3]21|0$"
   if(fast)pattern="[0123]|[45+67]|[89ab]|[c+de+d]|[cba9]|[87+65]|[4321]|0@"
   if(page===73)pattern="0@12|345+6|7@89|abc+d|e@+dc|ba98|7@+65|4321|0$"
   if(page===74)pattern="03/4{1}23/4{3}43/4{5}+63/4{7}|83/4{9}a3/4{b}c3/4{+d}e|e3/4{+d}c3/4{b}a3/4{9}83/4{7}|+63/4{5}43/4{3}23/4{1}0"
   const top=short||page===70?7:14
   let down=false
   const music=pattern.replace(/\+?([0-9a-e])(3\/[24])?/g,(token,index,duration)=>{
    const i=parseInt(index,16)
    if(i===top)down=true
    const raised=melodic?!down&&i%7>=5:token.startsWith("+")
    const cancel=melodic&&fast&&i===13&&down?(key==="Cm"?"_":"="):""
    return (fast&&!melodic?".":"")+cancel+note(i,raised)+(duration||"")
   }).replaceAll("@","2").replaceAll("$","4").replace("T","3")
   return bookPart(page,label+(melodic?" · melodyczna":" · harmoniczna"),key,fast?2:4,music,
    melodic?"Zaśpiewaj szczyt frazy. Przy powrocie cofnij oba podwyższenia.":"Zwolnij na przejściu między szóstym i siódmym stopniem. Powtórz w równym tempie.")
  }
  const triad=short?"024|742|0@z":page===70?"024|79b|974|20X|0@z":fast?"02479b|eb9742|0Yz z":"024|79b|eT|b97|420|0T"
  const music=triad.replace(/[0-9a-e]/g,i=>note(parseInt(i,16))).replace("X","D").replaceAll("T","3").replace("@","2").replace("Y","4")
  return [scale(false),scale(true),bookPart(page,label+" · trójdźwięk",key,fast?6:3,music,scaleTip,fast?8:4)]
 }
 const am="Am7 Dm7 E7 Am7",dm="Dm7 Gm7 A7 Dm7",gm="Gm7 Cm7 D7 Gm7"
 lesson("a-moll · dwa powroty",62,"Am","A c e",[
  ...minor(64,"Am","A"),
  ex(65,161,"Am",2,"(A3/4{E})(E3/4{C})|(C3/4{E})(E3/4{A})","Skok wykonuj na końcu miary."),
  ex(65,162,"Am",4,"[.A.E.C.E .A.E.c.A]","Skróć atak, zachowując swobodny wydech."),
  ex(65,163,"Am",4,"[.A]({Bc def^g agfe dcBA})","Po pierwszej ósemce zagraj resztę legato.")
 ],"O zmroku","A2[ce]c|d2A2|B^GEB|A3z",am,"Poprowadź linię do Gis i rozwiąż na A.","Zmień ostatni takt. Spróbuj odpocząć po pierwszej mierze.")
 lesson("a-moll · triole",66,"Am","A B c",[
  ex(65,164,"Am",4,"A3/4{B}c3/4{d}[e^f^ga]","Zagraj staccato, a potem legato."),
  ex(65,165,"Am",4,"!mf!(3[(ABc)](3[(cde)](3[(ABc)](3[(cde)]","Poczuj cztery uderzenia pod triolami.")
 ],"Trzy do jednego","(3[ABc](3[cde]e2|(3[def](3[fed]A2|BE^GB|A2zz",am,"Na każdej grupie trzech nut wykonaj jeden ruch stopy.","Odpowiedz ćwierćnutami. Zacznij od H.")
 lesson("a-moll · długi łuk",68,"Am","A ^G A",[
  ex(66,166,"Am",3,"!p!([A^GABcd]|[eABcde])","Wzmacniaj stopniowo. Przy kolejnym wejściu oddziel krótki atak od łuku.")
 ],"Po zmroku","(Acd|fed|B^GE|A3)|czA|.d.f.a|^gBe|A3",am+" "+am,"Połącz pierwsze cztery takty i odpowiedz krótszym atakiem.","Odpowiedz fortepianowi nowym czterotaktowym łukiem.","waltz",3)
 lesson("Martwe liście · zmiana pulsu",88,"Am","A c e",[
  ex(67,"Ćw. 167 · Allegretto","C",6,"!p!(ABc)(ABc)|AcAB2B|(Bcd)(Bcd)|e6","Poczuj dwie grupy po trzy. Kontynuuj do zmiany metrum.",8),
  bookPart(67,"Ćw. 167 · slow-fox","C",4,"!p!f2-[f(GAB)]|ee-[e(FGA)]|d2-[dE^F^G]|c2-[c(ABc)]","Przenieś oddech na koniec zdania. Połącz obie części z PDF.")
 ],"Jesienny spacer","FA2F|GB2G|EG2E|Ac2A","Dm7 G7 Cmaj7 Am7","Zagraj po dwa dźwięki na akord. Za drugim razem zmień tylko rytm.","Na Cmaj7 wybierz E i G, na Am7 wybierz A i C.")
 lesson("Kołysanka · miękkie wejścia",56,"Am","c e a",[
  ex(67,168,"C",4,"!p!z2(ec|e4-|[e])z/2(d3/4{c}d3/4{e}c|A2E2-|E)z(ec)|dd3","Dwie pauzy na początku wyrównują przedtakt. Utrzymaj wiązania bez ponownego ataku.")
 ],"Późna godzina","(e2cA)|d3z|B2^GA|z4",am,"Graj piano. Po zakończeniu pozwól sekcji grać samej.","Zostaw cały ostatni takt ciszy.")
 lesson("d-moll · ruch w obu kierunkach",58,"Dm","D F A",[
  ...minor(68,"Dm","D"),
  ex(68,169,"Dm",3,"[(DF)(FA)(Ad)]|[(df)(fa)(ad')]","Powtórz końcowy dźwięk każdej pary."),
  ex(68,170,"Dm",2,"[.D.A.F.d]|[.A.f.d.a]","Przygotuj kciuk na zmianę rejestru."),
  ex(68,171,"Dm",4,"(3[DEF](3[EFG](3[FGA](3[GAB]","Akcentuj początki grup w pierwszej pętli."),
  ex(68,172,"Dm",4,"({DEFG EFGA FGA=B ABc^c})","Przejdź płynnie przez kasownik i krzyżyk.")
 ],"Dym","[DF]A2F|[GB]d2B|[A^c]e2^c|dAFD",dm,"Zagraj riff nisko i powtórz w górze.","Przesuń pierwszą ósemkę albo zmień kierunek skoku.","guitar")
 lesson("e-moll · łuk i staccato",60,"Em","E G B",[
  ...minor(69,"Em","E"),
  ex(69,173,"Em",3,"[(EG)(GB)(Be)]","Rozdziel pary lekkim ruchem języka."),
  ex(69,174,"Em",2,"[.E.B.G.e]|[.B.g.e.b]","Utrzymaj długość wszystkich ataków."),
  ex(69,175,"Em",2,"({EFGA Bc^de}|{edcB})[.A.G]","Zamknij łuk przed krótkim G."),
  ex(69,176,"Em",3,"E3/4{F}G3/4{A}B3/4{c}","Utrzymaj staccato przy rytmie punktowanym.")
 ],"Gitara w oknie","(EG).B.B|(Ac).e.e|(B^d).f.f|(eB)E2","Em7 Am7 B7 Em7","Podkreśl kontrast między łukiem a dwoma atakami.","Skopiuj artykulację gitary na innych wysokościach.","guitar",4,"guitar")
 lesson("g-moll · powrót do Fine",60,"Gm","G B d",[
  ...minor(70,"Gm","G"),
  ex(70,177,"Gm",4,"[(GD)(DG)(GB)(Bd)]","Zachowaj lekkość przy zmianie kierunku."),
  ex(70,178,"Gm",2,"(3[.G.d.B](3[.g.d.B]|(3[.B.g.d](3[.b.g.d]","Skróć wszystkie nuty trioli."),
  ex(70,179,"Gm",4,"([G]{AB cde^f}[g).B.g.f]","Zakończ łuk na G."),
  ex(70,180,"Gm",6,"!p!z4.B.c|(dc).B(A G).^F","Policz cztery ósemki przed wejściem. Zagraj powrót D.C. aż do Fine.",8)
 ],"Na rogu","GBd2|c2Gz|A^FAc|GBd2",gm,"Zapamiętaj pierwszy takt i przywróć go na końcu.","Zmień przedostatni takt, potem wróć do tematu.")
 lesson("h-moll · od niskiego H",58,"Bm","B, D F",[
  ...minor(71,"Bm","B,"),
  ex(71,181,"Bm",3,"[.B,.D(FD).F.B]|[.F.B(dB).d.f]","Oprzyj pierwszą nutę na stabilnym wydechu."),
  ex(71,182,"Bm",4,"[(B,F)(DB)(FB)(df)]","Domknij dolne klapy przed atakiem."),
  ex(71,183,"Bm",3,"!p!({Bcde fgfd}[B])z/2","Stopniowo poszerzaj łuk do całej frazy. Wykonaj oba zakończenia.")
 ],"Dwa piętra","B,DF2|EGB2|F^Ace|Bdf2","Bm7 Em7 Gb7 Bm7","Sprawdź intonację H w obu oktawach.","Odpowiedz wysoko, wróć do dolnego rejestru.")
 lesson("c-moll · Allegro",60,"Cm","C E G",[
  ...minor(72,"Cm","C"),
  ex(72,184,"Cm",3,"[(CEG)(EGc)]","Połącz po trzy szesnastki.",8),
  ex(72,185,"Cm",2,"[.C.G.E.c]","Utrzymaj krótki dół bez przyciskania stroika."),
  ex(72,186,"Cm",3,"!p!c3/4{d}e3/4{f}g3/4{a}","Dodaj tempo dopiero po trzech równych powtórzeniach.")
 ],"Coraz bliżej","CEGz|FAcz|G=Bdz|cegz|ceGz|AcFz|=BdGz|c3z","Cm7 Fm7 G7 Cm7 Cm7 Fm7 G7 Cm7","Utrzymaj krótki motyw przy narastaniu zespołu.","Zostaw czwartą miarę na oddech.","rise")
 lesson("fis-moll · szczyt frazy",52,"F#m","F A c",[
  ...minor(73,"F#m","F"),
  ex(73,187,"F#m",2,"!p!z3/2{FG}|({ABcd cfed})","Przedtakt po sześciu szesnastkach ciszy. Przygotuj zmianę kierunku.")
 ],"Widok z góry","F[Ac]f2|efba|g2^ec|A2F2","Gbm7 Bm7 Db7 Gbm7","Zaplanuj jedno wysokie H i odpręż powrót.","Zacznij powyżej Cis i zejdź spokojnie do Fis.")
 levels.at(-1).items[2].hint="Sprawdź klapę wysokiego Fis. Jeśli jej nie masz, przećwicz dolną oktawę. Porównaj wariant chwytu na s. 73."
 lesson("f-moll · skoki i zakończenia",52,"Fm","F A c",[
  ...minor(74,"Fm","F"),
  ex(74,"Ćw. 188 · 2/4","Fm",2,"[(FC)(CF)]|[(AF)(FA)]","Graj po dwa dźwięki na łuku."),
  ex(74,"Ćw. 188 · 3/4","Fm",3,"[FCAF cA]|[fcaf c'a]","Powtórz wzór z trzema zakończeniami."),
  ex(74,189,"Fm",2,"({FGAB cBAG})|[.F]{.f.f}[.Fz]","Oddziel powtórzenia w górnym rejestrze.")
 ],"Wahadło","FAzz|Bcdf|gecB|F3z","Fm7 Bbm7 C7 Fm7","Porównaj krótki motyw i długą odpowiedź.","Zagraj cztery ćwierćnuty, potem jeden długi ton.","smooth",4,"bass")
 lesson("cis-moll i gis-moll",54,"C#m","C E G",[
  ...minor(75,"C#m","C"),...minor(75,"G#m","G")
 ],"Dwa cienie","CEGz|G^Bdz|GBdz|cGEz","Dbm7 Ab7 Abm7 Dbm7","Przenieś pierwszą tercję z Cis na Gis.","Wróć od Gis do Cis, zachowując rytm.")
 lesson("b-moll i es-moll",54,"Bbm","B, D F",[
  ...minor(75,"Bbm","B,"),...minor(75,"Ebm","E")
 ],"Dwa brzegi","B,DFz|=AF=Az|EG_Bz|FDB,z","Bbm7 F7 Ebm7 Bbm7","Zachowaj odległości po przeniesieniu na Es.","Odpowiedz od Es i wróć do niskiego B.")
 lesson("Tango i wolna piosenka",62,"D","F A B",[
  ex(76,190,"C",2,"!mf!({ec'ba gfe^d})","Zaakcentuj początek długiego łuku."),
  ex(76,191,"D",4,"z3/2[F](B[cd])|ff-f3/2[F]","Dopełnij przedtakt ciszą. Zmień atak na miękki. Kontynuuj na s. 77.")
 ],"Ostatni tramwaj",".D[.F.A]d2|.B[.A.G]F2|(DFAd)|(BAGF)","D6 G6 D6 G6","Zamień krótkie wejścia na łuk.","Powtórz myśl z tanga dwukrotnie dłuższymi nutami.","tango")
 lesson("Beguine i rubato",60,"Eb","G B e",[
  ex(77,192,"Eb",4,"!p!z!tenuto!G!tenuto!e!tenuto!e|c2(3eef","Wejdź po pauzie. Na powrocie zakończ przy znaku."),
  ex(78,193,"F",4,"z/2[A]a-(3[agf](3[efg]","Najpierw zwolnij swobodnie bez metronomu. W PDF przejdź do regularnego tanga.")
 ],"Swobodne wejście","G2B2|e3z|[GB]e2d|B2Gz","Eb6 Ab6 Bb7 Eb6","Zacznij sam, potem wejdź razem z basem.","Powtórz motyw w stałym pulsie.","tango")
 lesson("Papużka · samba",66,"Eb","G A B",[
  ex(78,194,"Eb",2,"z{z(G^FG)}|{.c(G^FG).e(G^FG)}","Zacznij po pięciu szesnastkach ciszy. Utrzymaj akcenty i zagraj powrót.")
 ],"Prześwity","z[GB]e2|z[Ac]f2|z[Bd]f2|[eB]G2z","Eb6 Fm7 Bb7 Eb6","Zagraj pierwsze trzy odpowiedzi po pauzie.","Wypełnij przerwy krótkimi parami ósemek.","samba",4,"drums")


 const G="G6 C6 D7 G6",C="C6 F6 G7 C6",D="D6 G6 A7 D6"
 lesson("Krótka przednutka",60,"C","G A B",[
  ex(79,195,"C",3,".c/2z/2<B>c/2z/2<B>c/2z/2|.e/2z/2<^d>e/2z/2<^d>e/2z/2","Po każdej pauzie wracaj na czas. Przednutkę graj lekko."),
  ex(79,196,"C",2,"c<^d>e|<^f>g<B>c|<^d>e/2e/2<B>c/2c/2","Zagraj najpierw główne dźwięki. Dodaj przednutki przy powtórzeniu."),
  ex(79,197,"C",6,"<d>cGB<g>ece|<a>fec<A>GEC","Policz dwie grupy w każdym takcie. Nie opóźniaj czwartej ósemki.",8)
 ],"Mały ukłon","Gce2|Acf2|Bd<e>d2|c3z",C,"Zagraj krótko E przed drugim D.","W pierwszej pętli pomiń ozdobę. W drugiej dodaj jedną przednutkę.")
 lesson("Przednutki w ruchu",62,"D","A B d",[
  ex(80,198,"C",2,"<^d>e/2e/2<B>c/2c/2|<=F>G/2G/2E","Wracaj z przednutki od razu do równego pulsu. Po D.C. zakończ na Fine."),
  ex(80,199,"D",4,".f<ab>(a f)<ab>a|[.f.d.B.A .G.A.B.d]","Oba małe dźwięki zagraj na jednym oddechu przed A.")
 ],"Odpowiedź gitary","Adf2|Bdg2|A<cd>e2c|<ed>d3z",D,"Zagraj temat prosto. Ozdób tylko powrót.","Odpowiedz gitarze, przechodząc przez Cis i D do E.","guitar",4,"guitar")
 lesson("Grupy przednutek i mordent",58,"G","G B d",[
  ex(81,200,"C",2,"c/2z/2<Bc>d/2c/2|B/2z/2<^AB>c/2B/2","Prowadź palce blisko klap między grupami."),
  ex(81,201,"C",4,"<^def>(ec)<^fga>(ge)","Zmniejsz nacisk kciuka przy przejściu do wyższej grupy."),
  ex(81,"Ćw. 202 · wykonanie mordentu","G",2,"<de>[dBge]|<de>[dBge]","Szybko wróć z E na D. Zapis pętli rozwija znak mordentu.")
 ],"Zawahanie","B2d2|e4|<de>d3z|G3z",G,"Rozpocznij mordent na D, dotknij E i wróć na D.","Po długiej frazie odpowiedz jednym ozdobionym D.")
 lesson("Obiegnik · Gawot",56,"G","D E F",[
  {...bookPart(82,"Obiegnik · wykonanie","C",4,"(c{dcBc}e)z|(c{Bcdc}e)z","Zagraj najpierw powoli. W drugim takcie zacznij ozdobę od dolnego sąsiada.",8),signature:"2/4"},
  ex(82,203,"G",4,"!p!z2z/2[DEF]|<GA>([GFG B])<B>d/2z/2e/2z/2","Wyrównaj przedtakt ciszą. Na powrocie porównaj ozdobę z przykładem nad Gawotem.")
 ],"Dwie kadencje","dBc2|G3z|dB<dcBc>c2|G3z","D7 G6 D7 G6","Porównaj obie kadencje. Sprawdź moment wejścia na G.","Zachowaj rytm końcowy mimo obiegnika.")
 lesson("Tango · ozdoby i triole",58,"D","F G A",[
  ex(83,204,"D",2,"!p!(3[(.F.F.F)]<F>[GF]|A3/2{(de)}|f3/4{c}<f>[dB]|G3/2{(GA)}","Utrzymaj napięcie pauz między frazami. Zmiany poco rit. i a tempo przećwicz z PDF.")
 ],"O pół kroku","(3[DEF]A2F|G2B2|z<GA>c2A|d3z",D,"Zaczekaj do końca drugiego taktu i policz jeszcze jedną miarę.","Odpowiedz po pełnej frazie fortepianu.","tango")
 lesson("Etiuda · przejście do Trio",60,"G","B A G",[
  ex(84,"Ćw. 205 · wykonanie","G",2,"!mf!<de>([d]{BG DGB e})|<de>([d]{BG DGB e})","Rozwiń mordent. Po D.C. zagraj do Fine i przejdź do Trio."),
  bookPart(84,"Ćw. 205 · Trio","G",2,"!p!<^F>G/2z/2<^G>A/2z/2|<c>[e]{ed cBAG}","W Trio zmień dynamikę i skróć przednutki. Dokończ z PDF.")
 ],"Druga sala","!mf!GBd2|cBAG|!p!<A>GBd2|G3z",G,"Zmień głośność po drugim takcie.","Przenieś rytm pierwszego taktu do cichej części.")
 function own(title,tempo,meter,notes,tip,harmony,countBars=1){
  return {...task(1,title,0,tip,abc(notes)),author:true,key:"Dm",unit:4,meter,tempo,countBars,
   harmony:harmony?.split(" "),style:"chamber",group:4}
 }
 const eight=dm+" "+dm
 lesson("Czardasz · kontrast tempa",60,"Dm","D F A",[
  bookPart(84,"Ćw. 206 · Czardasz","G",4,
   "z2z/2!p!(B,/2<D>C/2B,/2)|B2-[BGGA]|<GA>([GF])c2-[cC]|[(CB,)(^DF) AA(BD)]|[(FE)]<EF>({E.^D.E.F})[G(B,]<=D>C/2B,/2)|B2-[BGGA]|<GA>([GF])c2-[cC]|[(CB,)E^D](A3/2[F])|[(FE)]<EF>([E^D]E)z",
   "Zagraj trzy zachowane pięciolinie Andante. Zwolnij w przedostatnim takcie i zrób przerwę przed osobną etiudą."),
  own("Kontrast · takty 1–8",60,4,"(D2FA)|<AB>d2BG|<B>A2^c2|d3z|(F2Ad)|<ed>c2BG|A2E^C|D3z","Poprowadź łuk przez dwie miary. Wysłuchaj basu przed każdą odpowiedzią.",eight),
  own("Kontrast · takty 9–16",84,2,"[DFAF]|[dBGA]|[A^c]e|dz|[FAdA]|[cBGA]|[AE]^C|Dz","Policz dwa takty w szybszym tempie. Zachowaj kontur wolnej części.",eight,2)
 ],"Dwa tempa","D2F2|A3z|[AFDA]F2|D3z",dm,"Porównaj dwa rytmy na D, F i A.","Odpowiedz na tych samych trzech dźwiękach najpierw wolno, potem dwa razy szybciej.","chamber")
 const theme="DFA|BGD|E2^C|D3|FAd|cBG|A2^C|D3"
 lesson("Temat i dwie wariacje",66,"Dm","F A d",[
  own("Temat · takty 1–8",66,3,theme,"Zapamiętaj rytm i miejsca oddechów po każdym czwartym takcie.",eight),
  own("Wariacja I · takty 9–16",66,3,"D<E>FA|<A>BGD|<F>E2^C|D3|F<G>Ad|<d>cBG|<B>A2^C|D3","Dodaj przednutki bez przesuwania głównych dźwięków.",eight),
  own("Wariacja II · takty 17–24",66,3,".A.F.D|(DGB)|.E2.^C|D3|.d.A.F|(GBc)|.A2.^C|D3","Odwróć kierunek przejść. Zagraj z samym basem i fortepianem.",eight)
 ],"Trzeci powrót",theme,eight,"Przypomnij sobie temat i wybierz miejsce na zmianę.","Ułóż własną trzecią wariację nad tym samym basem.","chamber",3)
 lesson("Przygotowanie do trylów",56,"C","G A B",["GA","AB","de"].map(pair=>{
  const n=pair[0]
  return {...own("Ruch palców · "+[...pair].map(t=>altoGrip(t,"C",{})[1]).join("–")+" · takty 1–4",56,4,
   "["+pair+"]"+n+"3|{"+pair.repeat(2)+"}"+n+"3|{"+pair.repeat(4)+"}"+n+"2|"+n+"2z2",
   "Graj na stałym wydechu. Wydłuż ruch do dwóch miar i rozluźnij dłonie na pauzie."),key:"C"}
 }),"Ostatnia nuta","G2c2|A3z|B2d2|{GAGA}G3",C,"Zostaw ozdobę na koniec odpowiedzi.","Ozdób ostatnią nutę, zachowując długość taktu.")
 function trills(page,id,rows){
  return rows.map(([first,second,tip])=>{
   const name=n=>altoGrip(n,"C",{})[1]
   const pair=(a,b)=>"({"+(a+b).repeat(8)+"})"
   const high=n=>n.replace(/[A-Ga-g]/,l=>l===l.toUpperCase()?l.toLowerCase():l+"'")
   const both=id===209&&page<92||page===92&&first==="^c"
   const music=pair(first,second)+(both?"|"+pair(high(first),high(second)):"")
   return bookPart(page,"Ćw. "+id+" · "+name(first)+"–"+name(second),"C",4,music,
    "Rozpisany tryl w wolnym tempie. "+tip+" Diagramy pokazują chwyty podstawowe. Porównaj ruch z PDF.")
  })
 }
 lesson("Tryle otwarte i zamknięte",48,"C","G A G",[
  bookPart(89,"Tryl otwarty · wykonanie","C",3,"({GAGA GAGA GAGA})","Porównaj z zakończeniem trylu zamkniętego i przykładami łańcuchowymi na s. 89."),
  bookPart(89,"Tryle zamknięte · wykonanie","C",4,"({BABA BABA BABA BAGA})|({GABA BABA BABA BAGA})","Porównaj wejścia od H i od G. Oba tryle zakończ G–A na jednym wydechu."),
  ...trills(90,209,[
   ["D","_E","Trzymaj D i poruszaj prawym małym palcem na Es."],["D","E","Poruszaj prawym serdecznym."],
   ["^D","E","Trzymaj Dis i ruszaj prawym serdecznym."],["_E","F","Trzymaj Es i ruszaj prawym środkowym."],
   ["E","F","Poruszaj prawym środkowym."],["E","^F","Poruszaj prawym wskazującym."],
   ["F","_G","Przy F użyj dźwigni trylowej Fis prawym serdecznym."],["F","G","Poruszaj prawym wskazującym."],
   ["^F","G","Poruszaj prawym środkowym."],["^F","^G","Trzymaj Gis i poruszaj klapą Fis."],
   ["G","_A","Trzymaj G i poruszaj dźwignią Gis."]
  ])
 ],"Na końcu oddechu","G2c2|A3z|B2d2|G2{GAGA}G",C,"Utrzymaj równy ton aż do trzeciej miary.","Dodaj jeden krótki tryl przy końcu wydechu.")
 lesson("Tryle trudne · wolny puls",40,"C","G B c",[
  ...trills(91,209,[
   ["G","A","Poruszaj lewym serdecznym."],["^G","A","Trzymaj Gis i ruszaj lewym serdecznym."],
   ["_A","_B","Przy As użyj bocznej dźwigni B."],["A","_B","Przy A poruszaj dźwignią B prawym wskazującym."],
   ["A","B","Poruszaj lewym środkowym."],["^A","B","Sprawdź oba warianty chwytu Ais."],
   ["_B","c","Przy B użyj dźwigni trylowej C."],["B","c","Przy H użyj dźwigni trylowej C."],
   ["B","^c","Poruszaj lewym wskazującym."],["c","_d","Poruszaj lewym środkowym."],
   ["c","d","Sprawdź dźwignię trylową D."],["^c","d","Poruszaj dźwignią D."]
  ]),
  ...trills(92,209,[["^c","^d","Użyj dźwigni wysokiego Dis."],["C","D","Poruszaj prawym małym palcem."],["C","_D","Poruszaj lewym małym palcem."]]),
  ...trills(92,210,[["^C","^D"],["B,","^C"],["B,","C"],["_B,","C"],["^A,","B,"],["c'","_d'"],["c'","d'"],["_d'","e'"],["d'","e'"]].map(pair=>[...pair,"Zatrzymaj ruch przy pierwszym napięciu dłoni."]))
 ],"Na czas","{GAGA}G2E|{ABAB ABAB}A2|{dede}d2B|c3z",C,"Zmieniaj długość trylu między jedną a dwiema miarami.","Zakończ tryl tak, by C wypadło na raz.")
 repertoire.push(
  [vocalLoop(61,40,"A",68,"Zaplanuj oddech przed powrotem frazy. Zachowaj rytm słów."),
   filmLoop(54,3,"E",64,"Temat · E-dur","E2B2|AGFe|B3z|AGFe",E,"Wersja w uproszczonym rytmie. Po skoku z E na H utrzymaj równy puls."),
   filmLoop(56,2,"B",60,"Fanfara · H-dur","(B2e2)|(e2a2)","B6 Emaj7","Połącz dwie kwarty i powtórz ciszej.")],
  [vocalLoop(71,56,"A",70,"Rozłóż oddechy na dłuższy fragment wokalu. Nie skracaj nut wiązanych."),
   {...repertoire[4].at(-1),from:67,tempo:82,focus:"a-moll · powrót motywu",hint:"Rytm uproszczony. Zagraj oba wejścia po pauzie, potem zostaw sam podkład."},
   filmLoop(82,4,"Eb",72,"Trąbka · Es-dur","BBeB|e2g2|b2gf|e3z","Ebmaj7 Cm7 Abmaj7 Eb6","Uproszczony rytm. Pilnuj intonacji Es w skoku od B.")],
  [vocalLoop(91,72,"A",72,"Zachowaj długość fraz. Za drugim razem wyłącz głos prowadzący."),
   {...repertoire[4].at(-1),from:84,tempo:88,focus:"a-moll · z sekcją",hint:"Rytm uproszczony. Porównaj wejścia z linią wzorcową i zagraj z samą sekcją."},
   filmLoop(87,2,"D",72,"Fanfara · D-dur","(A2d2)|(d2g2)","A6 Dmaj7","Połącz kwarty i powtórz z samym podkładem.")])
})()
