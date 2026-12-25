// Zapis dla altu Es. Wysokości w ścieżce audio są już koncertowe.
const keySigns={Am:"",C:"",G:"F",D:"FC",A:"FCG",F:"B",Bb:"BE",Eb:"BEA",Ab:"BEAD",
 E:"FCGD",B:"FCGDA","F#":"FCGDAE","C#":"FCGDAEB",Db:"BEADG",Gb:"BEADGC",
 Dm:"B",Em:"F",Gm:"BE",Bm:"FC",Cm:"BEA","F#m":"FCG",Fm:"BEAD","C#m":"FCGD","G#m":"FCGDA",Bbm:"BEADG",Ebm:"BEADGC"}
function altoGrip(token,key,changes){
 const [,mark,name]=token.match(/^([_=^]{0,2})(.*)$/)
 const letter=name[0].toUpperCase(),degree="CDEFGAB".indexOf(letter)
 const octave=name.endsWith(",")?0:name.endsWith("'")?3:name===letter?1:2
 if(mark)changes[name]={_: -1,"=":0,"^":1,"^^":2,"__":-2}[mark]
 const delta=changes[name]??(keySigns[key].includes(letter)?(keySigns[key].startsWith("F")?1:-1):0)
 const pitch=51+12*(octave-1)+[0,2,4,5,7,9,11][degree]+delta
 const label=(Math.abs(delta)===2?(letter==="B"?"H":letter)+(delta>0?"𝄪":"𝄫"):(delta<0?["Ces","Des","Es","Fes","Ges","As","B"]:delta>0?["Cis","Dis","Eis","Fis","Gis","Ais","His"]:["C","D","E","F","G","A","H"])[degree])+"⁰¹²³"[octave]
 const special={
  49:["1111111","B"],50:["1111111","H"],52:["1111111","C♯"],54:["1111110","D♯"],
  57:["1110100"],59:["1110000","G♯"],61:["1000000","Bis"],64:["0000000"],
  66:["1111110","D♯"],69:["1110100"],71:["1110000","G♯"],73:["1000000","Bis"],
  76:["0000000"],77:["0000000","D"],78:["0000000","D+Es"],79:["0000000","D+Es+E"],80:["0000000","D+Es+E+F"],81:["0000000","D+Es+E+F+Fis"]
 }[pitch]
 const [grip,aux]=special||[fingers[midi.indexOf(pitch)]]
 if(!grip)throw Error("Brak chwytu "+token)
 return [pitch,label,grip,aux]
}
// Skróty w transkrypcjach: każde [...] to grupa ósemek, {...} szesnastek.
function expandNotes(s){
 return s.replace(/\[([^\]]+)\]|\{([^}]+)\}/g,(_,eight,sixteen)=>
  (eight||sixteen).replace(/[A-Ga-gz][',]?/g,n=>n+(eight?"/2":"/4")))
}
const studies=[]
function sourceStudy(page,key,meter,music,tip,unit=4,signature){
 studies.push({page,key,meter,unit,signature,music:expandNotes(music),tip})
}
{
 const ex=sourceStudy
 ex(14,"C",4,"CEEG|Gcce|eggc'|c'gge|eccG|GEEC|HC4","Powtórz każdą środkową nutę równym atakiem. Zatrzymaj ostatnie C.")
 ex(14,"C",4,"CGEc|Gecg|ec'eg|ceGc|EGCE|HC4","Usłysz wyższą nutę przed skokiem. W powtórzeniu łącz pierwszą parę.")
 const runs=[..."CDEFGABc"].map((n,j)=>{
  const scale="CDEFGABcdefgabc'd'".match(/[A-Ga-g]'?/g).slice(j,j+8)
  return "("+n+"["+scale.slice(1,7).join("")+"]|"+scale[7]+"["+scale.slice(1,7).reverse().join("")+"]|"+n+")zz2"
 })
 ex(14,"C",4,runs.join("|"),"Na pauzach złap oddech. Każdy łuk zacznij o stopień wyżej.")
 ex(15,"C",4,[
  "([cdef])g3/2[g]|([fedc])Bc|([cdec]g3/2[f]|[efge]c2)",
  "([cdec cdef]|[gfed]c3/2[e])|([defe gfed]|[cege]c2)",
  "([defe] [g)fed]|[(efg)e]cc|([defd] [g)fed]|[(efg)e]cc",
  "([cdef]) [gggg]|([gfed] [c)dec]|([defd] [g)fed]|[cege]c2"
 ].join("|"),"Czerny · oddziel ostatnią ósemkę od nuty z kropką.")
 ex(15,"C",2,[
  "c[cc]|cc|[(dc)Bc]|dz",
  "e[ee]|ee|[(dc)Bc]|(ed)",
  "c[BA]|Bd|([cB]A)|Bd",
  "[(cd)ec]|[(Bc)]A|G2|z[(Bc)]",
  "d[dd]|e[dc]|d2|z[(cd)]",
  "e[ee]|[(fe)dc]|d2|z[(cd)]",
  "e[(fe)]|d[(ed)]|c[(dc)]|B[(cB)]",
  "A[(fd)]|[(ec)]d|(c2|c)z"
 ].join("|"),"Pilnuj pauzy po D. Zagraj drugi motyw z takim samym pulsem.")
 ex(15,"C",6,[
  "!mf!c3-cBc|(B3A2)G|A3-AGC|E3-E2E|G3-GDE|(F3D)zF",
  "A3-AGA|G3-G2G|c3-cBc|(B3A2)G|A3-AGC|E3-E2E",
  "D3-DEG|(G3D2)B|d3-dcA|G3-G2z|d3-dBG|(c3G2)G|f3-fdG",
  "e3-eze|a3-age|(g3f2)d|f3-fee|e3-e2z|d3-dBG|(c3G2)G",
  "f3-fgf|e3-eze|d3-dc'b|(a3g2)c|e3-ede|c3-c2z"
 ].join("|"),"Licz dwie grupy po trzy. Nie skracaj pierwszej nuty.",8)
 ex(16,"C",2,[
  "([EGAG]|[cBdc]|[edfe]|g2)",
  "([ac'ba]|[geag]|[fdgf]|ed)",
  "([cdeg]|[cdeg]|[fgac']|[fa]c')",
  "([bagf]|[egec]|[BAGF]|[EDC)z]",
  "[DDDF]|[EGcB]|[AAAG]|[FAdc]",
  "(B3/2[d]|[gfed]|eg|c'2)",
  "[aaaf]|[ed ef]|[ggge]|[dc]e",
  "([defd]|[Bc dB]|[GABc]|[dg]e)",
  "[aaaf]|[edef]|[ggge]|[dc]A",
  "([GDEF]|[GcBA]|[GFED]|C2)"
 ].join("|"),"Graj po cztery ósemki. Przy zmianie rejestru utrzymaj równy wydech.")
 ex(16,"C",3,"!mf!(Ged|cBA|GE2-|E)zz|(Ged|c2A|B3-|B)z(d|A2c|B)z(d|A2c|B)zA","Piosenka o moim mieście · prowadź walca do długiego E.")
 ex(17,"C",4,"z!f!c[ee]f|g4|zc[ee]f|g4|zc ef|g2f2|c2e2|ed3|zeed|c4|zggg|gf3|ze[ee]f|g2e2|c2d2|c4-|czz2","When the Saints · pauza uzupełnia przedtakt. Wejdź na drugie uderzenie.")
 ex(18,"C",4,[
  "!mf!!accent!G!accent!^F!accent!G!accent!F|(G[^FG]AF)|!accent!D!accent!D!accent!E!accent!^F|([G^FGB]d2)",
  "!accent!e!accent!^f!accent!e!accent!g|(g[^fe]d[BG]|^FGFG|A2D)z",
  "=fdB[gf]|egc[^fg]|a^fd[ga]|([bag=f edcB])",
  "cG([^FGFG])|B=F([EFEF])|([DEF^F GABG]|c[^FG]C)z"
 ].join("|"),"Zmieniaj G i Fis bez poruszania lewą ręką.")
 ex(18,"C",2,"([^FGAG]|[^FGAB]|[cdec]|G2)|([def^f]|[g=fed]|[ede^f]|g=f)|([eg^fg]|[ag^fg]|[c'bag]|[=fedc])|[z(g^fg]|[=fdBG]|[^FGAB]|[c)zCz]","Utrzymaj Fis również w drugiej połowie taktu.")
 ex(19,"G",4,"GDDG|GBBd|dggb|bggd|dBBG|GDDG|HG4","Zagraj G i D z tej samej odległości od ustnika.")
 ex(19,"G",4,"GDBG|dBgd|bdgB|dGBD|HG4","Usłysz każdy składnik przed zmianą chwytu.")
 ex(19,"G",4,[
  "([GABc defg]|[fedc BA]G)|([ABcd efga]|[gfed cB]A)",
  "([Bcde fgab]|[agfe dc]B)|([cdef gabc']|[bagf ed]c)",
  "([bagf edcB]|[cdef ga]b)|([agfe dcBA]|[Bcde fg]a)",
  "([gfed cBAG]|[ABcd ef]g)|([fedc BAGF]|[GABc de]f)",
  "([edcB AGFE]|[FGAB cd]e)|([dcBA GFEF]|G3)z"
 ].join("|"),"Zwiększ tempo o 4 BPM dopiero po dwóch równych powrotach.")
 ex(19,"G",3,"!p!([GFG A]!<(![Bc]|d2B)!<)!","Zacznij cicho. Zwiększaj nośność do D bez przyspieszania.")
 ex(20,"G",3,[
  "!p!([GB])dd|[dd]BG|[dd]BG|!<(!([ce]g[ec])!<)!",
  "d2z|!<(!([ce]g[ec])!<)!|d2z|!mf![cc](ec)",
  "[BB](dB)|([AB]ce|d2)z|!p![cc]ec",
  "[BB]dB|([AB]cF|G2)z"
 ].join("|"),"Melodia ludowa · odetchnij po piątym takcie.")
 ex(20,"G",2,"!mf![dcBD]|G3/2[B]|[dcBc]|A2|[dcBD]|G3/2[B]|[dcBc]|A2|GG|[BdBG]|AA|[ce dc]|[BB AA]|Gz|GG|[B dBG]|AA|[ce dc]|[BB AA]|Gz","Melodia ludowa · przygotuj skok w dół na D.")
 ex(20,"G",3,[
  "!p!B3|(BAG)|(G2F)|z!<(!GA",
  "d3-!<)!|!>(!dcA|B3!>)!|z!<(!(Bc)",
  "!<)!!mf!g3|(gfg)|(f2e)|z(Ac",
  "f3-|fed|B3)|!p!z(GA)",
  "B3|(BAG)|(G2F)|z(AB)",
  "c2c|!<(!de=f|^f3!<)!|zef",
  "!f!a2g|f2e| (dae)|=g2f",
  "(edc)|A2E|G3-|Gzz"
 ].join("|"),"Licz ósemki. Zachowaj miejsce na pauzę w czwartym takcie.",8)
 ex(20,"C",4,"^c2^c'2|^c^c'cz|^c'2^c2|^c' ^c c'z","Porównaj Cis w obu oktawach. Sprawdź zmianę kciuka.")
 ex(21,"G",4,"!mf!!<(!([Bc^cd]g3/2[e]|!<)!!>(![gag e]d c)!>)!","Slow-fox · wróć łagodnie do C naturalnego po kresce.")
 ex(21,"C",4,"(d'2^c'2|d'2^c'2|b2^c'2|d'2)z2","Połącz wysokie D z Cis bez szarpania instrumentem.")
 ex(22,"D",4,"DFFA|Addf|faad'|d'aaf|fddA|AFFD|HD4","Zacznij od niskiego D. Zostaw zapas powietrza na powrót.")
 ex(22,"D",4,"DAFd|Afd a|fd'fa|dfAd|FADF","Zagraj raz osobno, potem łącz nuty parami.")
 ex(22,"D",2,"!<(!([DE])([FG])!<)!|!>(!(AF)!>)!|([EF])([GA])|(BG)|([FG])([AB])|(cA)","Prowadź każdą parę do drugiej nuty.")
 ex(23,"D",3,"(D3/2[EFG]|A2F)|(G3/2[ABc]|d2A)","Odlicz trzy uderzenia nawet przy długiej nucie. W książce porównaj oba zakończenia.")
 ex(23,"D",4,"!mf!((3[DE A](3[BAG](3[Ade]f)|((3[agf](3[edc](3[BAG]E)","Trzy ósemki na jedno kliknięcie. Nie akcentuj każdej nuty.")
 ex(23,"D",3,"!mf!(3[def]!<(!(3[fga](3[def]|(3[efg](3[gab](3[efg]!<)!","Prowadź crescendo przez sześć trójek.")
 ex(24,"D",2,"!mf!(3[a a a]f|(3[ggg]e","Trzy razy ten sam dźwięk. Na kolejnym uderzeniu zmień palce.")
 ex(24,"C",4,"(C2C^C|=C2^C)z","Przesuń lewy mały palec na Cis. Prawy pozostaw na klapie C.")
 ex(25,"A",4,"AEEC|CEEA|Acce|eaac'|c'aae|eccA|AEEC|HA4","W tonacji z trzema krzyżykami sprawdź oba Cis.")
 ex(25,"A",4,"AECE|AEcA|ecae|c'eaA|cECE|HA4","Przy powrocie na A zagraj dokładnie w pulsie.")
 ex(25,"A",4,"([ABcd efga]|ec)z/2([cde])","Przerwij wydech na pół uderzenia i wejdź lekko.")
 ex(26,"A",4,"([AGAB cBAB]|[BABG]B)z","Utrzymaj Gis blisko A. Nie unoś małego palca za wysoko.")
 ex(26,"A",6,"!p!(A2Bc2d|efec3)","W jednej frazie policz cztery duże kroki.",8)
 ex(26,"A",4,"!p!(A3/4{B}A3/4{B}c3/4{d}c3/4{d})","Rozdziel krótkie szesnastki od dłuższych nut.")

 ex(27,"A",2,"!p!([ed]c|BA)|([ABcA]|GF-|[FGAB])","O sole mio · prowadź śpiewnie do Fis. Nie ponawiaj ataku po kresce.")
 ex(27,"C",6,"!mf!zcdecA|(G2G)E2G-|G2D D3","Kwiaty, powiedzcie jej · wejdź po jednej ósemce.",8)
 ex(27,"C",2,"z3/2[G]|G2-|(3[G EF][GA]|(3[BcA]B3/4{G}","La Paloma · po przedtakcie utrzymaj G aż do trioli.")
 ex(28,"C",4,"!p![GGce]g3/2[^f]|[ggag]=fe","Ej, przeleciał ptaszek · odróżnij Fis od F.")
 ex(28,"G",4,"z3!p!D|G2-!<(![GF(GB])!<)!","Marzenie · po przedtakcie połącz G przez pół taktu i ósemkę.")
 ex(28,"G",3,"!p!(B3/2[G])([GB])|B3/2[G]([GB])|c(BA)","Walc Brahmsa · unieś frazę na ostatniej ósemce.")
 ex(29,"G",3,"((3[DEF])GG|(G3/4{F})EE","Krzyżak · licz triolę tylko na raz.")
 ex(29,"D",3,"!p!d'3-|d'[c'bc'd']|c'3/2[g]a","Serenada · przetrzymaj D przez cztery miary.")
 ex(29,"D",4,"!mf!(3fffaf|c2c2","Reminiscencja · zmieść trzy powtórzenia w dwóch uderzeniach.")
 ex(30,"D",4,"!p!([FAdf]ba)","Z tobą · przyspiesz ruch palców, zachowując szeroki wydech.",8)
 ex(30,"D",3,"!p!(A3/2[BfA]|f2)f|a3/2[gec]|B2A","Piosenka Caton · zagraj drugie Fis z nowym oddechem.")
 ex(30,"A",6,"!f!a3g3|f3e3|!accent!f3-fec|(G3G)zz","Walc ze Sztygara · poczuj dwa kroki w takcie.",8)
 ex(31,"A",2,[
  "!mf!ee|[f]!accent!e[c]|ee|[f]!accent!e[c]",
  "BB|[cB]A|A[Ac]|E2",
  "ee|[f]!accent!e[c]|ee|[f]!accent!e[c]",
  "BB|[d]!accent!c[B]|A2|Az",
  "!f!ff|[a] !accent!g[f]|ee|[f]!accent!e[c]",
  "BB|[d]!accent!c[B]|A[Ac]|ee",
  "aa|[b]!accent!a[f]|ee|[f]!accent!e[c]",
  "BB|[d]!accent!c[B]|A2|Az"
 ].join("|"),"Hej, tam w dolinie · podkreśl drugą nutę bez zmiany tempa.")
 ex(31,"C",4,"Hd'4|H^d'4|He'4|Hf'4|He'4|H_e'4|Hd'4","Na każdej fermacie narastaj i wyciszaj ton. Odpocznij po każdym dźwięku.")
 ex(31,"C",4,"(d'^d'3)|(^d'e'3)|(e'f'3)|(f'e'3)|(e'_e'3)|(_e'd'3)|H=d'3z","Przygotuj klapy dłoniowe przed wejściem. Porównaj Dis i Es.")
 ex(32,"C",4,"(d'_e'd'e'|d'3)z","Rozluźnij dłoń po powrocie na D.")
 ex(32,"C",3,"(c'd'e'|f'e'd'|f'2)z","Prowadź jednym wydechem aż do drugiego F.")
 ex(32,"C",4,"(c'^c'd'e'|f'_e'd'_d'|c'e'f')z","Przesuwaj dłoń małymi ruchami. Sprawdź każdy półton.")
 ex(32,"C",4,"(c'f'c'f'|e'd'c')z","Utrzymaj barwę dolnego C również na F.")
 ex(33,"C",4,"_B2AB|Ac_Bz","Porównaj oba chwyty B na tych samych nutach.")
 ex(33,"C",4,"([c_BAG EFG B])","Prowadź łuk przez B do E. Zacznij powoli.")
 ex(33,"C",4,"_BGAB|_BAGA","Przy chwycie Bis utrzymaj kontakt palca z klapą H.")
 ex(33,"C",3,"(dc_B|A_B=B)","Zagraj B i H bez przerywania wydechu.")
 ex(33,"F",4,"FCCF|FAAc|ceeg|gbbe'|e'bbg|geec|cAAF|HF4","Sprawdź, czy dwa niskie C brzmią równie pełnie.")
 ex(33,"F",4,"FCAF|cAfc|afc'a|f'ac'f|acfA|cAFC|HF4","Powtórz skoki, skracając ruch palców.")
 ex(34,"F",4,"(F3/4{G}A3/4{B}c3/4{d}e3/4{f})","Długie nuty prowadź aż do krótkiej szesnastki.")
 ex(34,"F",3,"!p!([ABABcG]|[BAGFEF])","Nie akcentuj B przy zmianie chwytu.")
 ex(35,"F",2,"((3[cde](3[fAc])|B2","Oddzielaj grupy oddechem dopiero po długim B.")
 ex(35,"F",2,"!p!(F3/2[A])|({GF EG}[F])z/2","Zakończ lekko i zachowaj pół miary ciszy.")
 ex(35,"F",4,"z3!f!c|f3(3[gcg]|!accent!a!accent!a!accent!a((3[agf])","Marsz triumfalny · po przedtakcie poczekaj trzy miary na triolę.")
 ex(36,"F",4,"!mf!caf2|ABc2|eede|fdc2|caf2|ABc2|eede|f3z|ge^cA|df a2|zb g2|a2a2|g3/2[f]eg|dB2B|e2a2|ddd z","Karlik · poczuj dwa duże uderzenia na takt.",4,"C|")
 ex(36,"C",4,"HC4|H=B,4|H_B,4|HC4|H_B,4|H=B,4|HC4","Zagraj każdy dźwięk osobno. Na fermatach zwiększaj i zmniejszaj głośność.")
 ex(36,"C",4,"CC_B,B,|=B,B,CC|DDB,B,|CC^CC|D_DC_C|_B,3z".replace(/[A-G][,]?/g,n=>"!accent!"+n).replace(/([=^_])!accent!/g,"!accent!$1").replace("!accent!_B,3","_B,3"),"Krótko podkreśl początki. Przesuwaj mały palec po rolkach.")
 ex(36,"C",4,"(C_B,CD|C=B,_B,2)|(E=B,C^C|DC_B,2)|(F_B,)(F=B,)|(FC^CD)|H_B,4","Przygotuj klapę B przed zejściem z C.")
 ex(37,"C",4,"(_B,=B,C^C)|(D_D C_C)","Zachowaj równy puls przy zmianach obu małych palców.")
 ex(37,"C",4,"_BB_B,B,|=BB=B,B,","Porównaj oba rejestry. Skok zaczynaj bez ruchu szczęki.")
 ex(37,"C",4,"_EDED|([_EDE=EF_EDC])","Oprzyj prawy mały palec na klapie Es. Uważaj na kasownik.")
 ex(37,"C",4,"([_B,D_EDEDEC]|=B,C_B,)z","Połącz niskie B z Es jednym ruchem obu dłoni.")
 ex(38,"Bb",4,"!accent!B,!accent!D!accent!D!accent!F|!accent!FBBd|dffb|bd'd'f'|f'd'd'b|bffd|dBBF|FDDB,|HB,4","Sprawdź pierwszy skok z niskiego B, potem powtórz z akcentami.")
 ex(38,"Bb",4,"!accent!B,!accent!F!accent!D!accent!B|!accent!FBdf|dbfd'|bf'd'f|bd fB|dFB D|FB,DB,|HB,4","Nie przyspieszaj na wznoszących skokach.")
 ex(38,"Bb",4,"((3[B,CD])((3[CDE])((3[DEF])((3[EFG])","Na każdą trójkę wykonaj jeden łagodny atak.")
 ex(38,"Bb",4,"!mf!(d3/4{e}d3/4{f}e3/4{f}e3/4{g})","Połącz grupy na jednym wydechu. Nie połykaj krótkich nut.")
 ex(39,"Bb",3,"!mf!([defgfe]|[dcBAGF])","Przeprowadź łuk przez G do dolnego F.")
 ex(40,"Bb",4,"[F(FG)A-][A(Bc)d]","Połącz powtórzone A i wejdź na B równo z pulsem.")
 ex(40,"Bb",3,"!p!((3[BFG](3[ABc](3[de=e])","Wyrównaj triole i kontroluj ostatnie E naturalne.")
 ex(41,"Eb",4,"EB,B,E|EGGB|Bee g|gbbe'|e'bbg|ge eB|BGGE|HE4","Po niskim B wróć na Es bez nacisku ust.")
 ex(41,"Eb",4,"EB,GE|GBec|gebg|e'gb e|cGBE|B,GB,E|HE4","Najpierw usłysz Es, potem poprowadź skoki.")
 ex(41,"Eb",2,"({EFGA BAGE})|[G]!accent!F[E]","Po ośmiu szesnastkach zaznacz F.")
 ex(42,"Eb",6,"e2e(ede|g3g[fedc])","Policz trzy ósemki przed zejściem szesnastkami.",8)
 ex(42,"Eb",4,"!mf!([eBcGBEGC])|(EG3)","Na końcu łuku zachowaj pełny ton niskiego C.")
 ex(43,"Ab",2,"[AEEC]|[CEEA]|[Acc e]|[eaae']|[e'aac']|[c'aae]|[eccA]|HA2","Porównaj dwa As. Zachowaj puls przy przejściu przez Es.")
 ex(43,"Ab",4,"A3/2[E]C3/2[E]|A3/2[E]c3/2[A]|e3/2[c]a3/2[e]|c'3/2[a]e'3/2[a]|c'3/2[e]a3/2[c]|e3/2[A]c3/2[E]|HA4","Graj krótkie Es blisko kolejnego wejścia.")
 ex(43,"Ab",4,"!accent!A(B3/4{c}d3/4{c}B3/4{A})","Po akcencie zagraj trzy grupy pod jednym łukiem.")
 ex(44,"Ab",3,"(!accent![A G A E F G])|(!accent![A G A E F G])","W każdej szóstce podkreśl pierwsze As.",8)
 ex(44,"Eb",3,"!mf!({c'bag agfe fedc}|[ed]d)z","Wyciszaj schodzące grupy. Zostaw całą miarę na wdech.")
 ex(44,"Ab",4,"!f!(e3/4{f}e)(c3/4{e}d)| (B3/4{d}[c])z/2!accent!A2","Zagraj krótko przed pauzą, potem oprzyj dźwięk na As.")
 ex(45,"C",4,[
  ".c.c[.c.d].e|.d.d[.d.e].f|[.e.e.e.g].e.c|[.d.c.B.A][.Gz]z",
  "[.f.f.f.f.d.d.d.d]|[.g.g.g.g].e.e|[.a.a.a.a.f.f.f.f]|[.b.b.b.a.g.f.e.d]",
  ".c.c[.c.d].e|.d.d[.d.e].f|[.e.e.e.c.d.G.B.d]|.c.g.c'z"
 ].join("|"),"Staccato · dotykaj stroika czubkiem języka. Zostaw jednakowe odstępy.")
 ex(45,"C",4,"[.c.c.B.B.A.A.G.G]|[.B.G.A.B].c.G","Utrzymaj tę samą długość dźwięku mimo skoków.")
 ex(46,"C",6,"McMGMeMcMGMe|MdMcMBMczMG","Spiccato · krótki, wyraźny impuls na każdą ósemkę.",8)
 ex(46,"C",4,"[.e.g.e.c.d.g.d.B]|[.c(.G.G.A.B.d.e.g)]","Pod łukiem zmiękcz dotyk języka. Nie przerywaj strumienia powietrza.")
 ex(46,"C",3,"GGG|AGF|EEE|GFE".replace(/[A-G]/g,n=>"!tenuto!"+n)+"|.D.D.E|.F.G.F|(EGc|e2)z|"+"ddd|ede|fff".replace(/[a-z]/g,n=>"!tenuto!"+n)+"|(g2e)","Tenuto · wypełnij każdą miarę do końca, zachowując równe początki.")
 ex(47,"F",2,"[.F]{.A.A}[.G]{.B.B}|[.A]{.d.d}!accent!c","Zostaw miejsce na ostatni akcent. Nie skracaj pierwszej ósemki.")
 ex(48,"G",6,"F[FF]FFGB|B[DD]DDGB","Staccato · licz dwie grupy po trzy. Nie przyspieszaj szesnastek.",8)
 ex(48,"F",4,"!f![Mc]z/2(!accent!c'[c')MgMeMc]|[A]z/2(!accent!a[a)MfMcMA]","Zamknij skok po pauzie lekkim atakiem i zmień artykulację.")
 ex(49,"Bb",4,[
  "!mf!.B(3[.c.c.c].B.c|.d(3[.e.e.e].d.e|.f(3[.g.g.g].f(3[.g.g.g]|[.f.g.f.g].fz",
  ".b(3[.^f.f.f].a.g|.=f(3[.d.d.d].f.e|.d(3[.g.g.g].f(3[.=e.e.e]|[.f.c.c'.a].fz",
  ".e(3[.c.c.c].d.f|.e(3[.c.c.c].d.b|.a(3[.g.g.g].a(3[.g.g.g]|.^fzz/2[.d.=e.f]",
  ".g(3[.d.d.d].=f._e|.d(3[.A.A.A].c.B|.A(3[.B.B.B].A(3[.B.B.B]|(3[.A.A.A](3[.^c.c.c].=ez",
  ".^f(3[.d.d.d].=e(3[.A.A.A]|.g(3[.=e.e.e].^f(3[.d.d.d]|(3[.a.a.a](3[.g.g.g](3[.^f.f.f](3[.=e.e.e]|(3[.d.d.d](3[.^c.c.c](3[.=B.B.B](3[.A.A.A]",
  "._B(3[.G.G.G].A.=E|.d(3[.=B.B.B].c.F|(3[.e.e.e](3[.c.c.c](3[.A.A.A](3[.F.G.A]|.B(3[.c.c.c].B.c",
  ".d(3[.e.e.e].d.e|.f(3[.g.g.g].f(3[.g.g.g]|[.f.g.f.g].fz|.c'(3[.a.a.a].c'.b",
  ".a(3[.=e.e.e].g.f|[._e.d.e.f .g.f.e.d]|[.c.=B.c.d .e.d.c.A]|.B(3[.B.d.f]!accent!b2",
  ".G(3[.G.B.e]!accent!g2|(3[.f.f.f](3[.e.e.e](3[.d.d.d](3[.c.c.c]|(3[.B.B.B](3[.d.d.d](3[.f.f.f]!accent!b|(3[.A.A.A](3[.c.c.c](3[.e.e.e]!accent!g",
  "(3[.B.B.B](3[.d.d.d](3[.f.f.f]!accent!a|(3[.A.A.A](3[.c.c.c](3[.e.e.e]!accent!g|[.f.g.f.e .d.e.d.c]|.B(3[.B.B.B](3[.d.d.d](3[.f.f.f]",
  ".bz z2"
 ].join("|"),"Zmieść trzy krótkie nuty między kliknięciami. Po nich wróć do ćwierćnut.")
 ex(50,"Bb",2,"!p!(c3/2[e]|{dcBd}[c])z/2","Zapamiętaj wejście. Po D.C. w książce wróć do niego i zatrzymaj się na Fine.")
 ex(50,"A",3,"((3[c'e'c'](3[ac'a]e)","Prowadź obie triole jednym łukiem. Zakończ na E.")
 ex(51,"Eb",2,"!mf![.E]{zG}[(E]{zG)}","Zachowaj ciszę po staccato. Połącz kolejne wejścia pod łukiem.")
 ex(51,"A",2,"!p!({^de}[f])[.=d.c]","Po krótkim łuku zagraj trzy oddzielne ósemki. Sprawdź D naturalne.")
}

// Nienumerowane gamy i trójdźwięki przed ćwiczeniami palcowymi.
const scales={
 33:[14,"C2DE|FGAB|c2de|fgab|c'2ba|gfed|c2BA|GFED|C2z2","C2EG|c2eg|c'2ge|c2GE|C2z2"],
 44:[19,"G2AB|cdef|g2fe|dcBA|G2z2","G2Bd|g2dB|G2z2"],
 54:[22,"D2EF|GABc|d2ef|gabc'|d'2c'b|agfe|d2cB|AGFE|D2z2","D2FA|d2fa|d'2af|d2AF|D2z2"],
 62:[25,"A2Bc|defg|a2gf|edcB|A2z2","A2ce|a2ec|A2z2"],
 91:[33,"F2GA|B cde|f2ga|bc'd'e'|f'2e'd'|c'bag|f2ed|cBAG|F2z2","F2Ac|f2ac'|f'3z|f'2c'a|f2cA|F3z"],
 106:[37,"B,2CD|EFGA|B2cd|efga|b2ag|fedc|B2AG|FEDC|B,2z2","B,DF|Bdf|bfd|BFD|B,2z",3],
 113:[41,"E2FG|ABcd|e2fg|abc'd'|e'2d'c'|bagf|e2dc|BAGF|E2z2","EGB|egb|e'bg|eBG|E2z",3],
 118:[43,"A2Bc|defg|a2gf|edcB|A2z2","Ace|aec|A2z",3]
}

// Każda sesja ma własną frazę. W improwizacji instrument podaje pierwsze dwa takty,
// a takty 3–4 pokazują jedną możliwą odpowiedź.
const progressions={
 C:"Cmaj7 Am7 G7 C6",G:"G6 Em7 D7 G6",D:"D6 Bm7 A7 D6",A:"A6 Dmaj7 E7 A6",
 F:"F6 Dm7 C7 F6",Bb:"Bb6 Eb6 F7 Bb6",Eb:"Eb6 Cm7 Bb7 Eb6",Ab:"Ab6 Fm7 Eb7 Ab6"
}
// Minuty na kolejne numery z książki, łącznie z powtórkami i grą z PDF.
// Gama i trójdźwięk mają dodatkowo po dwie minuty.
const bookMinutes=[
 [3,3,7],[6,5,6],[7,9],[13],[6,7],[3,3,7],[5,4,4,5],[4,7,5],
 [3,3,8],[6,6,6],[8,5],[3,3,8],[6,6,7],[7,6,8],[5,7,6],[5,7,6],[6,6,6,5],
 [6,7],[4,4,4,5],[4,5,4,4],[3,3,9],[6,6,7],[8,6],[3,3,4,4,4],[7,6],
 [3,3,8],[9,8],[8,8],[3,3,9],[9,8],[3,3,8],[7,7,6],
 [6,8],[6,7,5],[14],[7,7],[15],[7,8],[8,9]
]
function session(last,title,tempo,key,tones,name,motif,goal,reply,style="smooth",meter=4,voice="piano"){
 const first=levels.length===14?33:levels.at(-1).last+1
 const notation={key,unit:4,meter}
 const minutes=bookMinutes[levels.length-14]
 const exercises=studies.slice(first-33,last-32).map((s,j)=>{
  const i=first+j,count=s.music.split("|").length
  const page=s.page+(i===35?"–15":"")
  return {...task(1,"Ćw. "+i+" · s. "+page+" · "+(count===1?"takt 1":"takty 1–"+count),60*minutes[j],
   s.tip+" Następnie zagraj całość z podręcznika, uwzględniając znaki powtórzeń.",s.music),
   i,sourcePage:s.page,unit:s.unit,key:s.key,meter:s.meter,signature:s.signature,group:3}
 })
 if(scales[first]){
  const [page,scale,triad,beats=4]=scales[first]
  const patterns=[scale,triad].map((music,i)=>({
   ...task(1,(i?"Trójdźwięk ":"Gama ")+(key==="Bb"?"B":key==="Eb"?"Es":key==="Ab"?"As":key)+"-dur · s. "+page+" · takty 1–"+music.split("|").length,120,
    "Zacznij cicho. Stopniowo wzmacniaj ton w górę i wyciszaj przy powrocie. Graj legato.",music),
   unit:4,key,meter:i?beats:4,scale:true,sourcePage:page
  }))
  exercises.unshift(...patterns)
 }
 const [a,b,c]=tones.split(" ")
 const music=expandNotes(motif),chords=progressions[key]
 const bars=music.split("|")
 const harmony=bars.length===8?chords+" "+chords:chords
 levels.push({last,title,tempo,items:[
  {...warm("Spokojny początek",180,"Na każdej pauzie rozluźnij dłonie. Powtórz ciszej, zachowując wysokość.",[a,b,c].map(n=>n+"4|z4").join("|")),key,unit:4},
  {...warm("Jeden wydech",180,"Połącz pierwsze trzy nuty. Wróć do początkowej wysokości bez ponownego ataku.", "("+a+b+c+"2|"+b+"2"+a+"2)|z4"),key,unit:4},
  ...exercises,
  {...song(name,goal,music,harmony,style),...notation},
  {...jam("Twoja odpowiedź · "+name,"Posłuchaj dwóch taktów. "+reply+" W trybie „Zagraj sam” sekcja zostawi Ci miejsce.",music,harmony,style,voice),...notation}
 ]})
}
{
 const add=session
 add(35,"Gama i trójdźwięk C-dur",64,"C","G A c","Na rogu","C2EG|A2Gz|[GA]BAG|E2Cz","Prowadź linię do A. Weź oddech na pauzie.","Odpowiedz tylko nutami C, E i G.")
 add(38,"Ósemki i oddech",68,"C","E G B","Dwa okna","[EGAG]E2|[Acec]Az|[GBAG]Dz|[EGFE]C2","Zagraj drugą grupę równie lekko jak pierwszą.","Skopiuj rytm, zmieniając wysokość ostatnich dwóch ósemek.","guitar")
 add(40,"Powrót do tempa walca",66,"C","G B d","Nad dachami","(Gce)|c2A|BGD|E2z","Zagraj dwa takty jednym łukiem. Na końcu zwolnij tylko w ostatniej pętli.","Zmień ostatni takt i wróć na raz.","waltz",3,"guitar")
 add(41,"When the Saints · przedtakt",76,"C","F A c","Parada","zEGc|e2cA|zDGB|c3z","Odlicz pierwszą pauzę. Zagraj drugi motyw równie zdecydowanie.","Zacznij na cztery drugiego taktu i doprowadź frazę do C.","guitar")
 add(43,"Fis w dwóch oktawach",60,"G","G A d","Pół kroku","G2BA|[GB]AGz|D2FG|BAGz","Pilnuj Fis, zwłaszcza w zejściu do G.","Zakończ ruchem Fis–G.","guitar",4,"guitar")
 add(46,"Gama i trójdźwięk G-dur",72,"G","G B d","Zielona linia","GABd|e2Bz|[AF]DAF|G3z|B2dB|[GA]Be2|dAFD|G3z","Za drugim razem unieś frazę do E i wróć lżej.","Wybierz inne zakończenie spośród G, H i D.")
 add(50,"Trzy ósemki i dynamika",80,"G","D G B","Małe koło","[GBdGBd]|[eBG]E3/2|[AFD AFD]|G2z","Graj po trzy ósemki. Pierwszą w każdej grupie zaznacz powietrzem.","Przenieś grupę trzech ósemek o stopień w dół.","waltz",3)
 add(53,"Cis i wysokie D",60,"G","A d f","Ostatni tramwaj","B3/2[d]B2|e2Bz|A2[^cd]A|G3z","Przygotuj Cis po długim A. Wróć miękko na G.","Zagraj Cis–D w wybranej oktawie.","ballad")
 add(56,"D-dur pod łukiem",62,"D","D A d","List z daleka","(DF)A2|(BA)Fz|(ce)A2|d3z","Połącz pary na jednym wydechu. Drugi dźwięk zagraj ciszej.","Zakończ na D, Fis lub A.","ballad")
 add(59,"Triole i dwa zakończenia",60,"D","F A d","Dwie drogi","[FA]dAF|(3[Bcd]B2z|(3[ABc]e[cB]A|F2Dz","Zmieść dwie ósemki i triolę w takim samym czasie.","Zastąp jedną triolę dwiema ósemkami.")
 add(61,"Niskie Cis",64,"D","D F A","Pod mostem","DFAD|B2Fz|E2CE|D3z","Poćwicz ostatnie dwa takty przy małym ruchu lewej dłoni.","Powtórz ten sam rytm ciszej.","guitar",4,"bass")
 add(64,"Gis i gama A-dur",60,"A","E A c","Niebieska godzina","AcBA|F2Az|E2GB|A3z","Przygotuj Gis na trzecim uderzeniu i poprowadź je przez H do A.","Odpowiedz bezpośrednim Gis–A.")
 add(67,"Krótkie wartości w A-dur",66,"A","A c e","Ostatni błysk","[Ac]e2c|d2Az|BE[GB]{cBAG}|A3z","Nie przyspieszaj przed czterema szesnastkami.","Zagęść tylko ostatnią miarę odpowiedzi.","guitar")
 add(70,"Od arii do tanga",66,"A","A B c","Dwa oblicza","(ABce)|d2Az|B3/2[G]EB|A3z","Zagraj początek śpiewnie, a końcówkę wyraźnie oddziel.","Najpierw połącz nuty, w kolejnej pętli skróć je o połowę.","guitar",4,"guitar")
 add(73,"Wyciszenie w walcu",64,"G","G B e","Pusta sala","GBd|e2B|AFD|G2z","Wyciszaj frazę od E do ostatniego G.","Podkreśl drugą miarę odpowiedzi.","waltz",3,"bass")
 add(76,"Trzy charaktery frazy",64,"D","D F d","Długi cień","(3[DFA]d2A|(3[Bcd]B2z|e3z|d3z","Doprowadź każdą triolę do długiej nuty.","Odpowiedz na triolę jednym spokojnym dźwiękiem.")
 add(80,"Oddechy i powtórki",72,"A","E A e","Miniatura","A2ce|d2Az|GBed|c2Az|[AB]ce2|[de]fAz|e2BG|A3z","Zaplanuj oddechy po każdym drugim takcie.","Przenieś początek z A na D i odpowiedz w tej tonacji.")
 add(82,"Dźwięki dłoniowe",56,"C","c g c'","Szczyt","c2eg|a2ez|g2d'b|c'3z","Zachowaj lekki atak na wysokim D. Zrób przerwę między pętlami.","Wybierz tylko jeden wysoki szczyt frazy.","ballad")
 add(86,"Powrót z góry skali",60,"C","e g b","Łuk","egc'e'|c'2az|bgfd|c3z","Wracaj z wysokiego E, stopniowo rozluźniając dłoń.","Zacznij na G i zakończ w środkowym rejestrze.","ballad")
 add(90,"Dwa chwyty B",64,"F","F A c","B nad basem","FA[Bc]A|d2Az|[cBAG]EG|F3z","Raz zagraj B klapą Bis, potem chwytem bocznym.","Porównaj oba chwyty w tym samym rytmie.","duo",4,"bass")
 add(93,"Gama i trójdźwięk F-dur",68,"F","F A c","Na fali","FAcA|d2Az|B2GE|F3z|[FA]cBA|F2Dz|EG[Bc]G|F3z","W drugiej części skróć pierwsze dwie nuty.","Przeplataj B z nutami F, A i C.")
 add(96,"Równe podziały w F-dur",66,"F","A c f","Odpowiedź gitarze","(3[FAc]A2F|[DF]Az2|{EGAc}BGE|F3z","Słuchaj basu podczas zmiany podziału.","Zamień jedną grupę szesnastek na trzy równe nuty.","guitar",4,"guitar")
 add(98,"Marsz i alla breve",80,"F","F A d","Krok za krokiem","!accent!F2Ac|!accent!d2Az|!accent!G2BE|F3z","Poczuj dwie połowy każdego taktu.","Odpowiedz na trzeciej ćwierćnucie.","guitar")
 add(103,"Niskie H i B",56,"F","D F A","Podwójny bas","F2CA|D2Fz|CB,C E|F3z","Nie dociskaj ustnika w zejściu C–B.","Podnieś odpowiedź o oktawę.","duo",4,"bass")
 add(105,"Es w dwóch rejestrach",60,"Bb","F B d","W dół rzeki","d2BF|GE2z|A2GE|D2B,z","Połącz G z Es, a potem z D.","Zbuduj własne zejście przez Es.")
 add(108,"B-dur pod łukiem",66,"Bb","B d f","Blues na trzy nuty","(Bd)(fb)|g2ez|(Ac)(BA)|B3z","W każdej parze atakuj tylko pierwszą nutę.","Prowadź odpowiedź po B, D i F.","blues")
 add(110,"Łuki i akcenty w B-dur",70,"Bb","F B f","Przerwa na piano","!accent!B(df)z|!accent!g(fe)z|!accent!c(AG)z|B3z","Za każdym razem zostaw pianinu całą czwartą miarę.","Zmień długość łuku, zachowując pauzę.")
 add(112,"Triole i zmiana tempa",60,"Bb","D F B","Dwa wyjścia","(3[Bdf]d2B|G2Ez|(3[FAc]e[dc]A|B3z","Powtórz pętlę o 4 BPM szybciej.","Wypełnij ten sam czas dwiema różnymi końcówkami.")
 add(115,"Es-dur w obu rejestrach",64,"Eb","E G B","Odbicie","EGB2|c2Gz|dBGF|E3z","Wróć do dolnego Es bez zmiany barwy.","Odwróć kierunek pierwszych trzech nut.","ballad")
 add(117,"Dialog z gitarą",68,"Eb","G B e","Dwa na dwa","[GB]e2B|c2Gz|{FBdc}BDF|E3z","Wyprzedź długie E równą parą ósemek.","Zachowaj dwa takty na własną odpowiedź.","guitar",4,"guitar")
 add(120,"As-dur i artykulacja",60,"Ab","E G B","O stopień","Ace2|f2cz|GBdB|A3z","Zacznij na As, potem przenieś rękę do wysokiego F.","Przesuń pierwsze trzy nuty o stopień.")
 add(123,"Trzy etiudy w As-dur",64,"Ab","A c e","Trzy światła","(Ac)e2|[fc]A2z|B3/4{c}BGE|A3z","Rozdziel śpiewne wejście, lekkie ósemki i rytm punktowany.","Zagraj motyw kolejno płynnie, krótko i z akcentem.","guitar")
 add(125,"Równe staccato",68,"C","E G c","Krótki krok","[ .G.G.E.G].cz|.A.c.Ez|.G.B.d.B|c3z","Utrzymuj równy odstęp między dźwiękami.","Odpowiedz dłuższymi nutami.","duo",4,"bass")
 add(128,"Spiccato, portato i tenuto",60,"C","C E G","Cztery długości","MGMcMeMc|(.A.c.e.c)|!tenuto!G!tenuto!B!tenuto!d!tenuto!B|(cGE)z","Zacznij ostro, zmiękcz drugi takt, wydłuż trzeci.","Powtórz cztery nuty, zmieniając tylko długość.")
 add(129,"Akcent i cisza",72,"F","F A c","Co drugi takt","[.F.A]czA|z!accent!dAz|[.G.B]czG|z!accent!F2z","Zostaw pierwszą miarę wolną przed akcentem.","Trafiaj w drugi puls co drugiego taktu.","guitar")
 add(131,"Powrót riffu",76,"G","G B d","Znany początek","[.G.B]d2B|[.G.B]e2z|[.G.B]A2F|[.G.B]G2z","Powtarzaj pierwszą parę identycznie.","Zmieniaj wszystko poza dwiema pierwszymi ósemkami.","guitar")
 add(132,"Triole kontra ósemki",64,"Bb","B d f","Trzy i dwa","(3[.B.d.f]d2B|(3[.G.B.e]G2z|[FAcA]G F|[Bd]B2z","Usłysz równe ósemki po dwóch taktach triol.","Przejdź do ósemek bez zmiany tempa.","smooth",4,"drums")
 add(134,"Da capo al Fine",72,"A","A c e","Tam i z powrotem","(Ace)c|d2Az|[BE]GBe|A3z|e2cA|[df]a2z|[BE]GBe|A3z","Powtórz pierwsze cztery takty po całej pętli i zakończ.","Wróć do pierwszego motywu po kontrastowej frazie.","guitar")
 add(136,"Skoki, łuki i akcenty",76,"Eb","E B e","Małe solo","!accent!E[GB]eg|c2Gz|[.F.B](df)B|e3z|(eg)bc'|[gc]e2z|!accent!d[.B.F]DB|E3z","Najpierw połącz skoki, potem wyodrębnij akcenty.","Zbuduj dwie odpowiedzi. Jedną zagraj krótko, drugą pod łukiem.","smooth",4,"guitar")
}
