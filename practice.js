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
// Andrew D. Gordon, The Blues Scale In All 12 Keys · górna pięciolinia.
const bluesScales=[
 ["C","C","C _E F _G G _B c"],
 ["G","G","G _B c _d d =f g"],
 ["D","D","D =F G _A A =c d"],
 ["A","A","A =c d _e e =g a"],
 ["E","E","E =G A _B B =d e"],
 ["B","H","B =d e =f f =a b"],
 ["Gb","Ges","G =A c =c d =e g"],
 ["Db","Des","D =E G =G A =B d"],
 ["Ab","As","A =B d =d e _g a"],
 ["Eb","Es","E _G A =A B _d e"],
 ["Bb","B","B _d e =e f _a b"],
 ["F","F","F _A B =B c _e f"]
].map(([key,name,notes])=>{
 const [a,b,c,d,e,f,g]=notes.split(" ")
 const music=`${a}${b}${c}${d}|${e}${f}${g}2|${g}${f}${e}${d}|${c}${b}${a}2`
 return {...task(1,"Skala bluesowa "+name,0,
  "Graj równe ćwierćnuty. Przytrzymaj najwyższy dźwięk przez dwa uderzenia i zagraj go ponownie na początku trzeciego taktu.",music),
  key,unit:4,tempo:120,artist:"Opracowanie · Andrew D. Gordon"}
})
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
  "([EGAG]|[cBdc]|[edfe]|g2)|([ac'ba]|[geag]|[fdgf]|ed)|([cdeg]|[cdeg]|[fgac']|[fa]c')|([bagf]|[egec]|[BAGF]|[EDC)z]|([EGAG]|[cBdc]|[edfe]|g2)|([ac'ba]|[geag]|[fdgf]|ed)|([cdeg]|[cdeg]|[fgac']|[fa]c')|([bagf]|[egec]|[BAGF]|[EDC)z]|[DDDF]|[EGcB]|[AAAG]|[FAdc]|(B3/2[d]|[gfed]|eg|c'2)|[aaaf]|[edef]|[ggge]|[dc]e|([defd]|[BcdB]|[GABc]|[dg]e)",
  "[aaaf]|[edef]|[ggge]|[dc]A|([GDEF]|[GcBA]|[GFED]|C2)"
 ].join("|"),"Graj po cztery ósemki. Przy zmianie rejestru utrzymaj równy wydech.")
 ex(16,"C",3,[
  "!mf!(Ged|cBA|GE2-|E)zz|(Ged|c2A|B3-|B)z(d",
  "A2c|B)z(d|A2c|B)z(A|!<(!G2A|Bcd|e3-!<)!|e)zz",
  "!mf!(Ged|cBA|GE2-|E)zz|(Ged|c2d|A3-|A)zz",
  "ddd|(dcd)|(e3|G3)|AAA|(BcA)|(d3|\"^rit.\"d)HEHF",
  "\"^a tempo\"G2e-|eg3/2[e]|dA2-|ADE|F2d-|de3/2[d]|ce2-|eEF",
  "G2e-|eg3/2[e]|dA2-|ADE|F2d-|dA3/2[B]|c3|zee",
  "(f2e|Be3/2[d]|cA2)|zGG|(A2!<(!G|AB3/2[f]|e3-!<)!|e)EF",
  "G2e-|eg3/2[e]|dA2-|ABA|G2d-|d\"^rit.\"g3/2[e]|g3-|gzz"
 ].join("|"),"Piosenka o moim mieście · prowadź walca do długiego E.")
 ex(17,"C",4,"z!f!c[ee]f|g4|zc[ee]f|g4|zc ef|g2f2|c2e2|ed3|zeed|c4|zggg|gf3|ze[ee]f|g2e2|c2d2|c4-|czz2","When the Saints · pauza uzupełnia przedtakt. Wejdź na drugie uderzenie.")
 ex(18,"C",4,[
  "!mf!!accent!G!accent!^F!accent!G!accent!F|(G[^FG]AF)|!accent!D!accent!D!accent!E!accent!^F|([G^FGB]d2)",
  "!accent!e!accent!^f!accent!e!accent!g|(g[^fe]d[BG]|^FGFG|A2D)z",
  "=fdB[gf]|egc[^fg]|a^fd[ga]|([bag=f edcB])",
  "cG([^FGFG])|B=F([EFEF])|([DEF^F GABG]|c[^FG]C)z"
 ].join("|"),"Zmieniaj G i Fis bez poruszania lewą ręką.")
 ex(18,"C",2,"([^FGAG]|[^FGAB]|[cdec]|G2)|([def^f]|[g=fed]|[ede^f]|g=f)|([eg^fg]|[ag^fg]|[c'bag]|[=fedc])|[z(g^fg]|[=fdBG]|[^FGAB]|[c)zCz]","Utrzymaj Fis również w drugiej połowie taktu.")
 ex(19,"G",4,"GDDG|GBBd|dggb|bggd|dBBG|GDDG|GDDG|GBBd|dggb|bggd|dBBG|GDDG|HG4","Zagraj G i D z tej samej odległości od ustnika.")
 ex(19,"G",4,"GDBG|dBgd|bdgB|dGBD|GDBG|dBgd|bdgB|dGBD|HG4","Usłysz każdy składnik przed zmianą chwytu.")
 ex(19,"G",4,[
  "([GABc defg]|[fedc BA]G)|([ABcd efga]|[gfed cB]A)",
  "([Bcde fgab]|[agfe dc]B)|([cdef gabc']|[bagf ed]c)",
  "([bagf edcB]|[cdef ga]b)|([agfe dcBA]|[Bcde fg]a)",
  "([gfed cBAG]|[ABcd ef]g)|([fedc BAGF]|[GABc de]f)",
  "([edcB AGFE]|[FGAB cd]e)|([dcBA GFEF]|G3)z"
 ].join("|"),"Zwiększ tempo o 4 BPM dopiero po dwóch równych powrotach.")
 ex(19,"G",3,[
  "!p!([GFGA]!<(![Bc]|d2B)!<)!|([defg bg]|!mf!f3)|([efag fe]|cA2)",
  "([cdfe dc]|B3)|!p!([GFGA]!<(![Bc]|d2e)|(=f e3/2[B]|[cd]e2)!<)!",
  "!f!([cBcd e=f]|^f2d)|g f3/2[e]|dcA|!p!([GFGA][Bc]|d2B)",
  "([defg bg]|f3)|([efag fe]|gc2)|([cd]\"^rit.\"[ef bd]|g2)z"
 ].join("|"),"Zacznij cicho. Zwiększaj nośność do D bez przyspieszania.")
 ex(20,"G",3,[
  "!p!([GB])dd|[dd]BG|[dd]BG|!<(!([ce]g[fe])!<)!",
  "d2z|!<(!([ce]g[fe])!<)!|d2z|!mf![cc](ec)",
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
  "!f!a2g|f2e| (dbg)|=g2f",
  "(edc)|A2E|G3-|Gzz"
 ].join("|"),"Licz ósemki. Zachowaj miejsce na pauzę w czwartym takcie.",8)
 ex(20,"C",4,"^c2^c'2|^c^c'cz|^c2^c'2|^c^c'cz|^c'2^c2|^c' ^c c'z|^c'2^c2|^c' ^c c'z|(^c2^c'2)|^c3z|(^c'2^c2)|^c'3z|(^c2^c'2)|^c3z|(^c'2^c2)|^c'3z|^c2(^c'c)|(^c'^c)(c'c)|^c'2(^cc')|(^c^c'c)z|^c2(^c'c)|(^c'^c)(c'c)|^c'2(^cc')|(^c^c'c)z|!accent!^c'!accent!c'!accent!c'!accent!c'|!accent!^c!accent!c!accent!cz|!accent!^c!accent!^c'!accent!c'!accent!c|!accent!^c'!accent!c'!accent!^cz|!accent!^c'!accent!c'!accent!c'!accent!c'|!accent!^c!accent!c!accent!cz|!accent!^c!accent!^c'!accent!c'!accent!c|!accent!^c'!accent!c'!accent!^cz|H^c'4","Porównaj Cis w obu oktawach. Sprawdź zmianę kciuka.")
 ex(21,"G",4,[
  "!mf!(!<(![Bc^cd]g3/2[e]!<)!|!>(![gag e]d c)!>)!|(!<(![Bc^cd]b3/2[f]!<)!|!>(![ag ec]A2)!>)!|([GABb]e2)",
  "([EFGd]B2)|!<(![z^ccc]([cdef]|g3)z!<)!|!mf!(!<(![Bc^cd]g3/2[e]!<)!|!>(![gag e]d c)!>)!",
  "(!<(![Bc^cd]b3/2[a]!<)!|!>(![=c'bag]e2)!>)!|([ABca]g2)|([GABg]e2)|[z(def]b b)|g3z"
 ].join("|"),"Slow-fox · wróć łagodnie do C naturalnego po kresce.")
 ex(21,"C",4,"(d'2^c'2|d'2^c'2)|(b2^c'2|d'2)z2|(d'2^c'2|d'2^c'2)|(b2^c'2|d'2)z2|(^c'2d'2|^c'2d'2)|(b2a2|d'2)z2|(^c'2d'2|^c'2d'2)|(b2a2|d'2)z2|(b2c'^c'|d'3)z|(b2c'^c'|d'3)z|(d'2^c'b|a3)z|(d'2^c'b|a3)z|bb^c'c'|d'3z|bb^c'c'|d'3z|d'2b2|d'bd'z|d'2b2|d'bd'z|d'2a2|d'ad'z|d'2a2|d'ad'z|(d'^c'ba|d'^c'b)z|(d'^c'ba|d'^c'b)z|Hd'4","Połącz wysokie D z Cis bez szarpania instrumentem.")
 ex(22,"D",4,"DFFA|Addf|faad'|d'aaf|fddA|AFFD|DFFA|Addf|faad'|d'aaf|fddA|AFFD|HD4","Zacznij od niskiego D. Zostaw zapas powietrza na powrót.")
 ex(22,"D",4,"DAFd|Afd a|fd'fa|dfAd|FADF|DAFd|Afd a|fd'fa|dfAd|FADF","Zagraj raz osobno, potem łącz nuty parami.")
 ex(22,"D",2,[
  "!<(![(DE)(FG)]!<)!|!>(!(AF)!>)!|!<(![(EF)(GA)]!<)!|!>(!(BG)!>)!|[(FG)(AB)]|(cA)|[(GA)(Bc)]",
  "(dB)|[(AB)(cd)]|(ec)|[(Bc)(de)]|(fd)|[(cd)(ef)]|(ge)",
  "[(de)(fg)]|(af)|[(ef)(ga)]|(bg)|[(fg)(ab)]|(c'a)|!<(![(ga)(bc')]|d'2!<)!",
  "([d'c'ba]|d'b)|([c'bag]|c'a)|([bagf]|bg)|([agfe]|af)",
  "([gfed]|ge)|([fedc]|fd)|([edcB]|ec)|([dcBA]|dB)",
  "([cBAG]|cA)|([BAGF]|BG)|([AGFE]|AF)|([GFEF]|D2)"
 ].join("|"),"Prowadź każdą parę do drugiej nuty.")
 ex(23,"D",3,[
  "(D3/2[EFG]|A2F)|(G3/2[ABc]|d2A)|([fedced]|[cBdcBA]|G3|E2)z",
  "(D3/2[EFG]|B2c)|(d3/2[efg]|a2b)|(c'ba|ge3/2[=f]|^f3-|f)zz|(d3/2[efg]|a2f)",
  "(g3/2[abc']|d'2a)|[d'd'c'c'bb]|[aaggff]|(e3/2[fga]|b2z|d'c'd'|b2g)|(d'c'd'|a2f)|[z(ABcde]|[fgabc'a]|d')za|(ba)z|(D3/2[EFG]|A2F)|(G3/2[ABc]|d2A)|([fedced]|[cBdcBA]|G3|E2)z",
  "(D3/2[EFG]|B2c)|(d3/2[efg]|a2b)|(c'ba|ge3/2[=f]|^f3-|f)zz|(d3/2[efg]|a2f)",
  "(g3/2[abc']|d'2a)|[d'd'c'c'bb]|[aaggff]|(e3/2[fga]|b2z|d'c'd'|b2g)|(d'c'd'|a2f)|[z(c'bagf]|[edcBAG]|F)z(F|D2)z"
 ].join("|"),"Odlicz trzy uderzenia nawet przy długiej nucie. W drugim przebiegu usłysz drugie zakończenie.")
 ex(23,"D",4,[
  "!mf!((3[DFA](3[BAF](3[Ad e]f)|((3[gf e](3[dcB](3[AGF]E)|((3[EGB](3[cBG](3[Bef]g)|((3[agf](3[edc](3[edB]A)",
  "(3[AAA][Bc](3[dcd]A|(3[eee](3[Aeg](3[fff]d|(3[aaa](3[fed](3[bbb]e|((3[efg](3[ecA]d)z"
 ].join("|"),"Trzy ósemki na jedno kliknięcie. Nie akcentuj każdej nuty.")
 ex(23,"D",3,[
  "!mf!(3[def]!<(!(3[fga](3[def]|(3[efg](3[gab](3[efg]!<)!|!>(!(3[agf](3[gfe](3[fed]|(3[edc](3[dcB]A/2z/2!>)!",
  "!<(!(3[def](3[fga](3[def]|(3[gab](3[d'c'b]!<)!!>(!(3[bf d]|(3[c ed](3[cBA](3[GFE]!>)!|(3[DFA](3[d ec][dz]",
  "!p!(3[=ccc](3[BdB](3[cdB]|(3[AAA](3[GB A](3[GBd]|(3[ggg](3[fa g](3[fed]|(3[=ced](3[cAc][Bz]",
  "!f!(3[DEF](3[FGA](3[DEF]|(3[EFG](3[GAB](3[EFG]|(3[A^cB](3[AGF](3[AG E]|(3[DAF](3[DAF][Dz]"
 ].join("|"),"Prowadź crescendo przez sześć trójek.")
 ex(24,"D",2,[
  "!mf!(3[aaa]f|(3[ggg]e|((3[def](3[gab]|a[f)z]|(3[ggg]e|(3[fff]d|((3[efe](3[dcd]|e2)",
  "(3[aaa]f|(3[ggg]e|((3[def](3[af d]|b2)|((3[dc d]=f)|((3[dcd]f)|((3[agf](3[edc]|d)z",
  "BG|((3[Bdc](3[BAG]|A[FB]|A)z|GE|((3[GcB](3[AGE]|F[Ad]|f)z",
  "(3[aaa]f|(3[ggg]e|((3[def](3[gab]|a[f)z]|(3[ggg]e|(3[fff]d|(\"^rit.\"(3[c'ba](3[gfe]|d)z"
 ].join("|"),"Trzy razy ten sam dźwięk. Na kolejnym uderzeniu zmień palce.")
 ex(24,"C",4,"(C2C^C|=C2^C)z|(C2C^C|=C2^C)z|(C^C=C^C|=C2^C)z|(C^C=C^C|=C2^C)z|(^C2DE|D2^C)z| (E2D^C|=C2^C)z|(^C2DE|D2^C)z| (E2D^C|=C2^C)z|(C^CDE|FE^C)z|(C^CDE|FE^C)z|(DED^C|DE^C)z|(DED^C|DE^C)z|([D^CDC]DE)|([FED^C]D)z|([D^CDC]DE)|([FED^C]D)z|([E^CEC]EC)|([E^CED]C)z|([E^CEC]EC)|([E^CED]C)z|D^CE=C|H^C4","Przesuń lewy mały palec na Cis. Prawy pozostaw na klapie C.")
 ex(25,"A",4,"AEEC|CEEA|Acce|eaac'|c'aae|eccA|AEEC|HA4","W tonacji z trzema krzyżykami sprawdź oba Cis.")
 ex(25,"A",4,"AECE|AEcA|ecae|c'eaA|cECE|HA4","Przy powrocie na A zagraj dokładnie w pulsie.")
 ex(25,"A",4,[
  "([ABcd efga]|ec)[z(efg]|[agfe fgab]|c'2)z([bc']|[d'c'ba gfed]",
  "c)z([BAGF]|E[FGA Bcd]|[ec ec]A)z|([cdef efga]|[gfef edcB])",
  "[z(ABc defg]|[abc'b agfe]|[d)z]( [c'bagfe]|[dcBA GFED]",
  "[C)z]([DE FGAB]|c[defgab]|[c')z]([bagfed]|c[BA GFED]",
  "C)zEE|(A[Bc defg]|a)([cdefga]|b)([defgab]|c')za2|Hf4"
 ].join("|"),"Przerwij wydech na pół uderzenia i wejdź lekko.")
 ex(26,"A",4,[
  "([AGAB cBAc]|[BcBG]B)z|([cABc BAGB]|[AEcB]A)z|([GFEG]F3/2[A]",
  "[GFGB]c)z|([GBAG FAGF]|E[EF]E)z|([dcBc]d3/2[e]|[cBAc]c)z",
  "([BGAB AFGA]|[GFEF])[z(EFG)]|[(AGAB)(cBAc)]|[BBBc](dB)|[(cABc)(BGAB)]",
  "A3/2[(c]d2)|[fagf z agf]|[egfe z gfe]|[dcBc defg]|a3/2[A]HA2"
 ].join("|"),"Utrzymaj Gis blisko A. Nie unoś małego palca za wysoko.")
 ex(26,"A",6,[
  "!p!(A2Bc2d|efec3)|(dedB3)|!<(!(cea c'3)!<)!|z(c'b!>(!agf|decA3)!>)!",
  "(BcBFGA|B3)Bz!mf!d|e2dB2e|f2ec3|(!p!EFGAce|e3)czc'",
  "d'2c'be b|c'2ba3|(fedcBA|c3B2)z|!p!(A2Bc2d|efec3)",
  "(dedB3)|!<(!(cea c'3)!<)!|z(ba!>(!gfe|cAF E3)!>)!|(CDE)(FGE)|(A2A)zzz"
 ].join("|"),"W jednej frazie policz cztery duże kroki.",8)
 ex(26,"A",4,[
  "!p!!<(!(A3/4{B}A3/4{B}c3/4{d}c3/4{d}|e3/4{f}e3/4{f}g3/4{a}g3/4{a})|b3/2[a]gf!<)!|ec e2|Bcd2|ag e2",
  "!p!!<(!(A3/4{B}A3/4{B}c3/4{d}c3/4{d}|e3/4{f}e3/4{f}g3/4{a}g3/4{a})|b3/2[a]gf!<)!|ec e2|f3/2[f]af|ga b2",
  "!mf!aab3/2[a]|ggag|ffg3/2[f]|eefe|d3/2!>(![c]de|cde2|ffgg|a3z!>)!"
 ].join("|"),"Rozdziel krótkie szesnastki od dłuższych nut.")

 ex(27,"A",2,[
  "!p!([ed]c|BA)|([ABcA]|GF-|[FGAB]|[GF]F-|[FGAB]|[FE]E-",
  "[E)edc]|B A|([ABcA]|GF-|[FdcB])|([ecBA])|(B3/2[c])|(3[BcB]A-|[A] !mf![aag]",
  "ee-|[eggf]|d2-|[dggf]|dd-|[d(Bcd)]|e2-|e[ze]|=f2-|[=f(da=f]|e)e-|[e(cBA)]|e2-|[ec]HB3/4{A}|A2-|[Aaag]",
  "ee-|[eggf]|d2-|[dggf]|dd-|[d(Bcd)]|e2-|e[ze]|=f2-|[=f(da=f]|e)e-|[e(cBA)]|e2-|[ec]HB3/4{A}|A2-|[Az]z"
 ].join("|"),"O sole mio · prowadź śpiewnie do Fis. Nie ponawiaj ataku po kresce.")
 ex(27,"C",6,[
  "!mf!zcdecA|G3-G2E|G3-G2D|E6|zcccBc|(d3A3)|zdddcd|(e3B3)",
  "zABcde|^f3-f2e|d3-d2A|B6|zcdecA|G3-G2E|G3-G2D|E6",
  "zcccBc|(d3A3)|zdddcd|(e3B3)|ABcd2e|g3(fe2)|d3-d2G|c3-czz"
 ].join("|"),"Kwiaty, powiedzcie jej · wejdź po jednej ósemce.",8)
 ex(27,"C",2,[
  "!mf!z3/2[G]|G2-|(3[GEF][GA]|(3[BcA]B3/4{G}|F2-|F[zG]|d2-|(3[dec][dB]|(3[cBA]G3/4{F}|E2-|E[zG]|G2-|(3[GEF][GA]|(3[BcA]B3/4{G}|F2-|F[zG]|d2-|(3[dec][dB]|(3[cBA]G3/4{F}|E2",
  "!f!(3[ccc][cB]|(3[ddc][BA]|[A]G3/2-|G2|!p!(3[BBB][BA]|(3[AGG][GA]",
  "[GF]E-|Ez|(3[c'c'c'][c'b]|(3[d'd'c'][ba]|[a]g3/2-|g2|!p!(3[bbb][ba]|(3[agg][ga]|[gf]e-|ez",
  "(3[zGG](3[GA^F]|G2-|(3[GGG](3[GGA]|Bd-|(3[dec](3[dBc]|(3[ABc]e3/4{d}|(3[DEF]A3/4{G}|E2",
  "(3[zGG](3[GA^F]|G2-|(3[GGG](3[GGA]|Bd-|(3[dfe](3[dec]|(3[dBc]e3/4{d}|(3[DEF]A3/4{G}|c2"
 ].join("|"),"La Paloma · po przedtakcie utrzymaj G aż do trioli.")
 ex(28,"C",4,[
  "!p![GGce]g3/2[^f]|[ggag]=fe|!<(![ggag]c'3/2!<)![e]|(!>(!g^f=f2)!>)!|[GGce]g3/2[e]",
  "[ffgf]b3/2[g]|([g^fba] =fe|e3)z|!<(![ccfa]c'3/2[c']!<)!|[c'c'c'c']c'c'",
  "[c'c'c'c']!>(![d'c'ba]|g2!>)!([fedHg])|!p![GGce]g3/2[^f]|[ggag]c'3/2[e]|([g^fba][=gfAB]|c2)z2"
 ].join("|"),"Ej, przeleciał ptaszek · odróżnij Fis od F.")
 ex(28,"G",4,[
  "z3!p!D|G2-!<(![GF(GB])|([dg])g2!<)!!>(![(fe]|[dg)] !>)![(AB ceGA)]|[Bd]A2D|G2-[GF(GB)]|([db])b-[b(agf)]|([gbeg)]f3/2[=f]|(\"^rit.\"ef[d)z]D|G2-!<(![GF(GB])|([dg])g2!<)!!>(![(fe]|[dg)] !>)![(AB ceGA)]|[Bd]A2D|G2-[GF(GB)]|([db])b-[b(agf)]|([gbeg)]f3/2[=f]|(\"^rit.\"ef[d)z]D",
  "\"^a tempo\"G2-[GF(GB)]|([d=f])f2[(ed)]|([ceAc])B3/2[B]|A3/2[E]E[zG]|e2-[edeg]|([gc'])c'2[(ba)]",
  "([gbef])g3/2[d]|c3/2[B]B[AD]|G2-[GF(GB)]|([dg])g2[(fe]|[dg)(AB ceGA)]",
  "[Bd]A2D|G2-[GF(GB)]|(\"^rit.\"[db])b-[b(ag e)]|([dg])( [ABceAB])|!p![ce(EF)]HG2"
 ].join("|"),"Marzenie · po przedtakcie połącz G przez pół taktu i ósemkę.")
 ex(28,"G",3,[
  "!p!(B3/2[G])([GB])|(B3/2[G])([GB])|c(BA)|(B3/2[G])([GB])|(e3/2[B])([Bd])|(e3/2[B])([Bd])|[(fe)]d^c|(d3/2[F])([FB])",
  "(B3/2[G])([GB])|(B3/2[G])([GB])|c(BA)|(B3/2[G])([GB])|(e3/2[B])([Bd])|(e3/2[B])([Bd])|[(fe)]d^c",
  "(d3/2[B])([Bd])|(d3/2[A])([Ad])|(d3/2[B])([Bd])|(g3/2[d])([dg])|(g3/2[e])([eg])|!f!(a3/2[e])([eg])|[(gf)]ed",
  "!p!(B3/2[G])([GB])|(B3/2[G])([GB])|c(BA)|(B3/2[G])([GB])|(e3/2[B])([Bd])|(e3/2[B])([Bd])|[g\"^rit.\"d](cA)|Gzz"
 ].join("|"),"Walc Brahmsa · unieś frazę na ostatniej ósemce.")
 ex(29,"G",3,[
  "((3[DEF])GG|(G3/4{F})EE|D3/4{F}AA|A3/4{G}B2|((3[DEF])GG",
  "(G3/4{F})EE|(D3/4{F})AA|(A3/4{B}G)z",
  "\"^szybciej\"[G]{AB}[cc]|[cBAA]|[GBdd]|[dc]e|[G]{AB}[cc]|[cBAA]|[GBdd]|[decz]",
  "[G]{AB}[cc]|[cBAA]|[GBdd]|[dc]e|[G]{AB}[cc]|[cBAA]|[GBdd]|[de]c"
 ].join("|"),"Krzyżak · po ośmiu taktach przejdź z 3/4 do 2/4. W pierwszej próbie zachowaj wspólne tempo ćwierćnuty.")
 ex(29,"D",3,[
  "!p!d'3-|d'[c'bc'd']|c'b3/2[f]|a3|b3-|b[agab]|ag3/2[e]|a2g|f3-|f[f=f^fg]|feB|((3[ded]cB)|A3/2[(Bdc)]|g2f|d3|[zdfdfa]",
  "!mf!d'3-|d'[c'bc'd']|c'b3/2[f]|a3|b3-|b[agab]|ag3/2[e]|a2g|f3-|f[f=f^fg]|feB|((3[ded]cB)|A3/2[(Bdc)]|g2f|d3-|dzz"
 ].join("|"),"Serenada · przetrzymaj D przez cztery miary.")
 ex(29,"D",4,[
  "!mf!(3fffaf|c2c2|[z(Bcd]c3/2[B]|g4)|(3gggbg|e2e2",
  "[z(cde]d3/2[c]|a3)a|(3d'd'd'c'a|b2b2|(3aaafd|g4|[z(f=f^f)](b3/2[f])",
  "=f2f2|[zeee]ac'|(b2a)A|(3fffaf|c2c2|[z(Bcd]c3/2[B]|g4)",
  "(3gggbg|e2e2|[z(cde]d3/2[c]|a3)a|(b3/2[a]gf)|B2B2",
  "(a3/2[g]fe)|A3z|!mf!(3fffaf|c2c2|[z(Bcd]a3/2[f]|d3)z"
 ].join("|"),"Reminiscencja · zmieść trzy powtórzenia w dwóch uderzeniach.")
 ex(30,"D",4,[
  "!p!(FAdf|b2a2-|az[bagd]|B2A2-|A)z[FAdg]|f2e2-|ez[GBcf]|e2d2-|dz[FAdf]",
  "b2a2-|az[bagd]|B2A2-|Az[FAdg]|f2e2-|ez[GBcf]|d4-|!mf!ddcd",
  "b2g2|z[Bd]gb|a4|zA^GA|f2d2|z[Bc]dB|e4-|ez[FAdg]",
  "b2a2-|az[bagd]|B2A2-|Az[FAdg]|f2e2-|ez[GBcf]|d4-|dzz2"
 ].join("|"),"Z tobą · przyspiesz ruch palców, zachowując szeroki wydech.",8)
 ex(30,"D",3,[
  "!p!(A3/2[BfA]|f2)f|a3/2[gec]|B2A|(A3/2[BfA]|f2)f|a3/2[gec]|B2A",
  "d'c'b|a\"^rit.\"b3/2[f]|\"^a tempo\"a3/2[gec]|B2A|d'c'b|a\"^rit.\"b3/2[f]|\"^a tempo\"a3/2[gec]|B2A",
  "(A3/2[BfA]|f3)|(d3/2[ebd]|d'3)|f3/2[Age]|e3/2[Gfe]|d3/2[Fed]|(c2B)",
  "(ABg|f2e)|(de=c'|b2a)|(d3/2[ebd]|d'3)|(\"^rit.\"ABg|e2f|d3-|d)zz"
 ].join("|"),"Piosenka Caton · zagraj drugie Fis z nowym oddechem.")
 ex(30,"A",6,[
  "!f!a3g3|f3e3|!accent!g3-ge d|B3-Bzz|a3g3|f3e3|!accent!f3-fec|A3-Azz|!mf!a3g3|f3=f3|!accent!g3-g=f^f|!accent!b3-ba3/2[f]|!p!a3-a c d|e2=fH^f2g",
  "!f!a3g3|f3e3|!accent!g3-ge d|B3-Bzz|a3g3|f3e3|!accent!f3-fec|A3-Azz|!mf!a3g3|f3=f3|!accent!g3-g=f^f|!accent!b3-ba3/2[f]|!p!a3-a c d|e2=f^f2g|a3-a3-|azzzzz"
 ].join("|"),"Walc ze Sztygara · poczuj dwa kroki w takcie.",8)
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
 ex(31,"C",4,"!<(!Hd'4!<)!|!<(!H^d'4!<)!|!<(!He'4!<)!|!<(!Hf'4!<)!|!<(!He'4!<)!|!<(!H_e'4!<)!|!<(!Hd'4!<)!","Na każdej fermacie narastaj i wyciszaj ton. Odpocznij po każdym dźwięku.")
 ex(31,"C",4,"(d'^d'3)|(^d'e'3)|(e'f'3)|(f'e'3)|(e'_e'3)|(_e'd'3)|H=d'3z|(d'^d'3)|(^d'e'3)|(e'f'3)|(f'e'3)|(e'_e'3)|(_e'd'3)|H=d'3z","Przygotuj klapy dłoniowe przed wejściem. Porównaj Dis i Es.")
 ex(32,"C",4,"(d'_e'd'e'|d'3)z|(d'_e'd'e'|d'3)z|(^d'e'd'e'|^e'3)z|(^d'e'd'e'|^e'3)z|(e'f'e'f'|e'3)z|(e'f'e'f'|e'3)z|(f'e'_e'd'|f'3)z","Rozluźnij dłoń po powrocie na D.")
 ex(32,"C",3,"(c'd'e'|f'e'd'|f'2)z|(c'd'e'|f'e'd'|f'2)z|f'e'f'|e'_e'd'|=e'2z|Hf'3","Prowadź jednym wydechem aż do drugiego F.")
 ex(32,"C",4,[
  "(c'^c'd'e'|f'_e'd'_d'|c'e'f')z",
  "(c'e'd'f'|e'c'd'b|c'bc'd'|e'f'e'd')|(c'e'd'f'|e'c'd'b|c'bc'd'|e'f'e'd')|Hf'4"
 ].join("|"),"Przesuwaj dłoń małymi ruchami. Sprawdź każdy półton.")
 ex(32,"C",4,[
  "(c'f'c'f'|e'd'c')z|(e'c'd'e'|f'2c')z|(c'f'c'f'|e'd'c')z|(e'c'd'e'|f'2c')z",
  "([b^bc'^c' d'e'd'_d']|[c'=c'b_b]a2)"
 ].join("|"),"Utrzymaj barwę dolnego C również na F.")
 ex(33,"C",4,"_B2AB|Ac_Bz|_B2AB|Ac_Bz|c_BAG|A_Bcz|c_BAG|A_Bcz|EFG_B|c_BAG|EFG_B|c_BAG|(c_BAB|c_BAG)|(c_BAB|c_BAG)|(_BGcB|Ac_BG)|(_BGcB|Ac_BG)|(_BAGF|GA_BF)|(_BAGF|GA_BF)|H_B4","Porównaj oba chwyty B na tych samych nutach.")
 ex(33,"C",4,[
  "([c_BAG FGAB]|[c_BAG ABc)z]|([dc_BA GABc]|[dc_BA Bcd)z]",
  "([edc_B ABcd]|[edc_B cde)z]|([fedc _BAGF]|[c_Bdc BABG])|H_B4"
 ].join("|"),"Prowadź łuk przez B do E. Zacznij powoli.")
 ex(33,"C",4,"_BFGA|_BAGA|_BFGA|_BAGA|_BABF|_BFA G|_BABF|_BFA G|_BFEF|_BEFG|_BFEF|_BEFG|BG_B2","Przy chwycie Bis utrzymaj kontakt palca z klapą H.")
 ex(33,"C",3,"(dc_B|A_B=B)|(dc_B|A_B=B)|(cd_B|G_BA)|(cd_B|G_BA)|[FG_Bcde]|[fedc_BA]|c3","Zagraj B i H bez przerywania wydechu.")
 ex(33,"F",4,"FCCF|FAAc|cffa|ac'c'f'|f'c'c'a|affc|cAAF|FCCF|FAAc|cffa|ac'c'f'|f'c'c'a|affc|cAAF|HF4","Sprawdź, czy dwa niskie C brzmią równie pełnie.")
 ex(33,"F",4,"FCAF|cAfc|afc'a|f'ac'f|acfA|cFAC|FCAF|cAfc|afc'a|f'ac'f|acfA|cFAC|HF4","Powtórz skoki, skracając ruch palców.")
 ex(34,"F",4,[
  "(F3/4{G}A3/4{B}c3/4{d}e3/4{f}|g3/4{f}e3/4{d}c3/4{B}A)",
  "(G3/4{A}B3/4{c}d3/4{e}f3/4{g}|a3/4{g}f3/4{e}d3/4{c}B)",
  "(A3/4{B}c3/4{d}e3/4{f}g3/4{a}|b3/4{a}g3/4{f}e3/4{d}c)",
  "(B3/4{c}d3/4{e}f3/4{g}a3/4{b}|c'3/4{b}a3/4{g}f3/4{e}d)",
  "(c3/4{d}e3/4{f}g3/4{a}b3/4{c'}|d'3/4{c'}b3/4{a}g3/4{f}e)",
  "(d3/4{e}f3/4{g}a3/4{b}c'3/4{d'}|e'3/4{d'}c'3/4{b}a3/4{g}f)",
  "(f'3/4{e'}d'3/4{c'}b3/4{a}g3/4{f}|e3/4{f}g3/4{a}b3/4{c'}d')",
  "(e'3/4{d'}c'3/4{b}a3/4{g}f3/4{e}|d3/4{e}f3/4{g}a3/4{b}c')",
  "(d'3/4{c'}b3/4{a}g3/4{f}e3/4{d}|c3/4{d}e3/4{f}g3/4{a}b)",
  "(c'3/4{b}a3/4{g}f3/4{e}d3/4{c}|B3/4{c}d3/4{e}f3/4{g}a)",
  "(b3/4{a}g3/4{f}e3/4{d}c3/4{B}|A3/4{B}c3/4{d}e3/4{f}g)",
  "(a3/4{g}f3/4{e}d3/4{c}B3/4{A}|G3/4{A}B3/4{c}d3/4{e}f)",
  "(g3/4{f}e3/4{d}c3/4{B}A3/4{G}|F3/4{G}A3/4{B}c3/4{d}e)",
  "(f3/4{e}d3/4{c}B3/4{A}G3/4{F}|E3/4{F}G3/4{A}B3/4{c}d)",
  "(e3/4{d}c3/4{B}A3/4{G}F3/4{E}|D3/4{E}F3/4{G}A3/4{B}c)",
  "(d3/4{e}f3/4{g}a3/4{b}c'3/4{d'}|e'3/4{d'}c'3/4{b}a3/4{g}f)"
 ].join("|"),"Długie nuty prowadź aż do krótkiej szesnastki.")
 ex(34,"F",3,[
  "!p!([ABABcG]|[BAGFEF]|[DFEFAG]|[FEF^FG^G])|([ABABcG]|[BAGFEF]|[DFEFAG]|F2)z",
  "!mf!(!<(![EG^FGA=B]|[cdefed]!<)!|!>(![c=BA GAB]!>)!|[cdefg)z]",
  "(!<(![EG^FGA=B]|[cdefed]!<)!|!>(![c=BAdAB]|[c=BcBcB]|[c=BcBc_B])!>)!",
  "!p!([ABABcG]|[BAGFEF]|[DFEFAG]|[FEF^FG^G])|([ABABcG]|[BAGFEF]|[DFEFAG]|F3)",
  "!pp!([DFEGAG])|FA2|([DFEGAG]|F)zz"
 ].join("|"),"Nie akcentuj B przy zmianie chwytu.")
 ex(35,"F",2,[
  "((3[cde](3[fAc]|c2)|((3[c^fg](3[cdc]|cG)|((3[ABc](3[def]|g[ag]|g3/2[f])|[(ef)(fe)]|[(dc)(cB)]",
  "((3[cde](3[fAc]|c2)|((3[c^fg](3[cdc]|cG)|(A3/4{B}c)|(d3/4{e}f)|g((3[c'eg]|f)z",
  "((3[ga=b](3[c'ea]|g2)|((3[g=bc'](3[d'ga]|g2)|((3[ga=b](3[c'ea]|g2)",
  "((3[eag](3[fA=B]|(3[c=Bc](3[BcB]|\"^rit.\"(3[c=Bc](3[BcB])",
  "\"^a tempo\"((3[cde](3[fAc]|c2)|((3[c^fg](3[cdc]|cG)|(A3/4{B}c)|(d3/4{e}f)|g((3[c'eg]|f)z"
 ].join("|"),"Oddzielaj grupy oddechem dopiero po długim B.")
 ex(35,"F",2,[
  "!p!(F3/2[A])|({GF EG}[F])z/2|({FGFE FGAB})|[ccc]z/2|({fgag fedc}",
  "{Gegf edcB}|{Acfe dcBA}|[G)z]({cBAG})",
  "(F3/2[A])|({GF EG}[F])z/2|({FGFE FGAB})|[ccc]z/2|({fgag fedc}|{defe dcBA}|{Gfed cBAG}|[F)z]z"
 ].join("|"),"Zakończ lekko i zachowaj pół miary ciszy.")
 ex(35,"F",4,[
  "z3!f!c|f3(3[fcf]|!accent!a!accent!a!accent!a((3[abf]|a3/2[g]f)z|[(ga)]a3/4{g}[fz]g3/4{a}|ag3/4{a}a[fg]|g3c|f3(3[fcf]|!accent!a!accent!a!accent!a((3[abf]|a3/2[g]f)z|[(ga)]a3/4{g}[fz]g3/4{a}|ag3/4{a}a(3[gag]",
  "fz2!p!(3[fcf]|g3/4{c}c2(3[fcf]|g3/4{c}c2(3[fcf]|g3/4{c'}c'c'3/4{g}g-|g3/4{c}c3/4{c}c3/4{c}c3/4{c}",
  "!f!f3(3[fcf]|!accent!a!accent!a!accent!a((3[abf]|a3/2[g]f)z|[(ga)]a3/4{g}[fz]g3/4{a}|ag3/4{a}a(3[gag]|f f3/4{f}fz"
 ].join("|"),"Marsz triumfalny · po przedtakcie poczekaj trzy miary na triolę.")
 ex(36,"F",4,"!mf!caf2|ABc2|eede|fdc2|caf2|ABc2|eede|f3z|ge^cA|df a2|zb g2|a2a2|g3/2[f]eg|dB2B|e2a2|ddd z","Karlik · poczuj dwa duże uderzenia na takt.",4,"C|")
 ex(36,"C",4,"HC4|H=B,4|H_B,4|HC4|H_B,4|H=B,4|HC4","Zagraj każdy dźwięk osobno. Na fermatach zwiększaj i zmniejszaj głośność.")
 ex(36,"C",4,"CC_B,B,|=B,B,CC|DDB,B,|CC^CC|D_DC_C|_B,3z".replace(/[A-G][,]?/g,n=>"!accent!"+n).replace(/([=^_])!accent!/g,"!accent!$1").replace("!accent!_B,3","_B,3"),"Krótko podkreśl początki. Przesuwaj mały palec po rolkach.")
 ex(36,"C",4,"(C_B,CD|C=B,_B,2)|(C_B,CD|C=B,_B,2)|(D=B,C^C|DC_B,2)|(D=B,C^C|DC_B,2)|(F_B,)(F=B,)|(FC^CD)|H_B,4","Przygotuj klapę B przed zejściem z C.")
 ex(37,"C",4,"(_B,=B,C^C)|(D_DC_C)|(_B,=B,C^C)|(D_DC_C)|_B,2_D2|=B,2(_DC)|_B,2_D2|=B,2(_DC)|(_B,_D)(C_C)|(_B,2C2)|H_B,4","Zachowaj równy puls przy zmianach obu małych palców.")
 ex(37,"C",4,"_BB_B,B,|=BB=B,B,|ccCC|^CD=Cz|_B,B,_BB|=B,B,=BB|CCcc|^C^cC=C|_BB_B,B,|=BB=B,B,|ccCC|^CD=Cz|_B,B,_BB|=B,B,=BB|CCcc|^C^cC=C|_B,_BB,2","Porównaj oba rejestry. Skok zaczynaj bez ruchu szczęki.")
 ex(37,"C",4,"_EDED|([_EDE=EF_EDC]|[D_EDC]_B,)z|_EDED|([_EDE=EF_EDC]|[D_EDC]_B,)z|(_ECEC)|([_ECEC]_E)z|(_ECEC)|([_ECEC]_E)z|^DEDE|([^DEGE^EE^DC]|B,2)z2|(B,^DB,D)|([B,^DB,D]B,)z|(B,^DB,D)|([B,^DB,D]B,)z","Oprzyj prawy mały palec na klapie Es. Uważaj na kasownik.")
 ex(37,"C",4,"([_B,D_EDEDEC]|=B,C_B,)z|([_B,D_EDEDEC]|=B,C_B,)z|!accent!_B,!accent!_D!accent!F!accent!_E|!accent!_D!accent!_E!accent!C!accent!D|!accent!_B,!accent!_D!accent!F!accent!_E|!accent!_D!accent!_E!accent!C!accent!D|!accent!_B,!accent!B,!accent!B,z","Połącz niskie B z Es jednym ruchem obu dłoni.")
 ex(38,"Bb",4,"!accent!B,!accent!D!accent!D!accent!F|!accent!FBBd|dffb|bd'd'f'|f'd'd'b|bffd|dBBF|FDDB,|!accent!B,!accent!D!accent!D!accent!F|!accent!FBBd|dffb|bd'd'f'|f'd'd'b|bffd|dBBF|FDDB,|HB,4","Sprawdź pierwszy skok z niskiego B, potem powtórz z akcentami.")
 ex(38,"Bb",4,"!accent!B,!accent!F!accent!D!accent!B|!accent!FdBf|dbfd'|bf'd'f|bdfB|dFBD|FDB,D|!accent!B,!accent!F!accent!D!accent!B|!accent!FdBf|dbfd'|bf'd'f|bdfB|dFBD|FDB,D|HB,4","Nie przyspieszaj na wznoszących skokach.")
 ex(38,"Bb",4,[
  "((3[B,CD])((3[CDE])((3[DEF])((3[EFG])|((3[FGA])((3[GAB])((3[ABc])((3[Bcd])|((3[cde])((3[def])((3[efg])((3[fga])|((3[gab])((3[abc'])((3[bc'd'])((3[c'd'e'])|f'4|z4",
  "((3[e'd'c'])((3[d'c'b])((3[c'ba])((3[bag])|((3[agf])((3[gfe])((3[fed])((3[edc])|((3[dcB])((3[cBA])((3[BAG])((3[AGF])|((3[GFE])((3[FED])((3[EDC])((3[DCB,])|(3[EDC](3[FDB,]B,2"
 ].join("|"),"Na każdą trójkę wykonaj jeden łagodny atak.")
 ex(38,"Bb",4,[
  "!mf!(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}g3/4{f}_e3/4{d}|c3/4{d}c3/4{e}d3/4{e}d3/4{f}|e)(d3/4{e}f3/4{e}d3/4{c})",
  "(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}b3/4{a}g3/4{f}|^f3/4{g}a3/4{g}=f3/4{_e}d3/4{c}|B3/4{A}G3/4{F}G)z",
  "!mf!(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}g3/4{f}_e3/4{d}|c3/4{d}c3/4{e}d3/4{e}d3/4{f}|e)(d3/4{e}f3/4{e}d3/4{c})",
  "(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}b3/4{a}g3/4{f}|^f3/4{g}a3/4{g}=f3/4{_e}d3/4{c}|!accent!c2B)z",
  "([FGAB cdef]|[Bcde fgab]|[c'bag f=edc]|[f^edc BAGF])",
  "([DFGA Bcde]|[dcBA GFED]|[CD=EF GABG]|[FGAB cd]e)",
  "(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}b3/4{a}g3/4{f}|^f3/4{g}a3/4{g}=f3/4{_e}d3/4{c}|B3/4{A}G3/4{F}G3/4{A}B3/4{c})",
  "(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}g3/4{f}_e3/4{d}|c3/4{d}c3/4{e}d3/4{e}d3/4{f}|e)(d3/4{e}f3/4{e}d3/4{c})",
  "(d3/4{e}d3/4{f}e3/4{f}e3/4{g}|f)(=e3/4{f}b3/4{a}g3/4{f}|^f3/4{g}a3/4{g}=f3/4{_e}d3/4{c}|!accent!c2B)z"
 ].join("|"),"Połącz grupy na jednym wydechu. Nie połykaj krótkich nut.")
 ex(39,"Bb",3,[
  "!mf!([defgfe]|[dcBAGF]|[GAGcAF])|!accent!(d2B)|([defgfe]|[dcBAGF]",
  "[GAGcAF]|B3)|([FGABcd]|[efedcB])|A[Bzdz]|!accent!c2-[cz]",
  "[gfedcB]|[AGABcd]|(ed_d|c)zz|([defgfe]|[dcBAGF]",
  "[GAGcAF])|!accent!(d2B)|([defgfe]|[dcBAGF]|[GAGcAF]|B3)",
  "!p!([GAGcAF])|!accent!(d2B)|([GAGcAF])|B3-|B3-|B3-|B2z|HB,3"
 ].join("|"),"Przeprowadź łuk przez G do dolnego F.")
 ex(40,"Bb",4,[
  "[F(FB)B-][B(cd)d]|[ff(d d)]g2|[ffbb (ggdd)]|[ff(ee)]c2",
  "[F(Fc)c-][c(de)e]|[gg(ee)]a2|[ggc'c' ggee]|[ggff]d2",
  "[dd(AA)(BBGG)]|[ccGG AAF]F/2|[AA=EE FFDD]|[GGDD =EE]C",
  "([DC=EG dc dc])|([DCFA dc dc])|[(GFAc)gfgf]|[(GFBd)gfgf]|[aagg ffee]|[ccAA GG_GG]",
  "\"^a tempo\"[F(FB)B-][B(cd)d]|[ff(d d)]g2|[ffbb ggdd]|[ff(ee)]c2",
  "[F(Fc)c-][c(de)e]|[gg(ee)]a2|[ggc'c' ggee]|[ggff]d2|[ggfd gfec]",
  "[aa gf bbfd]|[fedc]B2|[F^FGA]B2|[cc ee ddff]|\"^rit.\"[bfec]B2"
 ].join("|"),"Graj płynnie pod łukiem. Krótkie grupy zaczynaj równo z pulsem.")
 ex(40,"Bb",3,[
  "!p!((3[BFG](3[ABc](3[de=e]|f3/4{c}[f)z]!accent!F|((3[dcB](3[AcB](3[^FA G]|(3[=FG=E](3[FGE](3[FGA]",
  "(3[BFG](3[ABc](3[dcB]|f3/4{A}[c)z]!accent!^c|((3[=ed^c](3[dGA](3[BD=E]|F2)F",
  "!mf!((3[AFG](3[ABc](3[de=e]|f3/4{=e}[f)z]!accent!F|((3[AGA](3[FGA](3[Bcd]|(3[ef=e][f)z]F",
  "((3[dcB](3[Adc](3[cBA]|(3[Bdf](3[b ag](3[fed]|(3[cgf](3[edc](3[BAc])|!accent!c[Bz]F",
  "!mf!((3[AFG](3[ABc](3[de=e]|f3/4{=e}[f)z]!accent!F|((3[AGA](3[FGA](3[Bcd]|(3[ef=e][f)z]F",
  "((3[dcB](3[Adc](3[cBA]|(3[Bdf](3[b ag](3[fed]|(3[cgf](3[edc](3[BAc])|!accent!c2[Bz]"
 ].join("|"),"Wyrównaj triole i kontroluj ostatnie E naturalne.")
 ex(41,"Eb",4,"EB,B,E|EGGB|Beeg|gbbe'|e'bbg|geeB|BGGE|EB,B,E|EGGB|Beeg|gbbe'|e'bbg|geeB|BGGE|HE4","Po niskim B wróć na Es bez nacisku ust.")
 ex(41,"Eb",4,"EB,GE|BGeB|gebg|e'gbe|gBeG|BEGB,|EB,GE|BGeB|gebg|e'gbe|gBeG|BEGB,|HE4","Najpierw usłysz Es, potem poprowadź skoki.")
 ex(41,"Eb",2,"({EFGABAGF})|[G]!accent!F[E]|({FGABcBAG})|[A]!accent!G[F]|({GABcdcBA})|[B]!accent!A[G]|({ABcdedcB})|[c]!accent!B[A]|({Bcdefedc})|[d]!accent!c[B]|({cdefgfed})|[e]!accent!d[c]|({defgagfe})|[f]!accent!e[d]|e z|({efgabagf})|[g]!accent!f[e]|({fgabc'bag})|[a]!accent!g[f]|({gabc'd'c'ba})|[b]!accent!a[g]|({abc'd'e'd'c'b})|e'z|({e'd'c'babc'd'})|[e']!accent!d'[c']|({d'c'bagabc'})|[d']!accent!c'[b]|({c'bagfgab})|[c']!accent!b[a]|({bagfefga})|[b]!accent!a[g]|({agfedefg})|[a]!accent!g[f]|({gfedcdef})|[g]!accent!f[e]|({fedcBcde})|[f]!accent!e[d]|ez|({edcBABcd})|[e]!accent!d[c]|({dcBAGABc})|[d]!accent!c[B]|({cBAGFGAB})|[c]!accent!B[A]|({BAGFEFGA})|[B]!accent!A[G]|({AGFEDEFG})|[A]!accent!G[F]|({GFEDCDEF})|[G]!accent!F[E]|({FEDCB,CDE})|[F]!accent!E[D]|E z","Po ośmiu szesnastkach zaznacz F.")
 ex(42,"Eb",6,[
  "e2e(ede|g3-g[fedc]|B2)B([cBAGFE]|ED)DD[ Bcde]|f2ff=ef",
  "b3[agfedc]|B2B[dcBAGF]|FEE E2E|[DEFGAB]c2B",
  "[=ABcdef]g2e|[defgab]c'2b|[=agfedc]B2[dc]|Bcc c=Bc|f2[ec][dc=AGFE]",
  "DGFF2[EC]|C2zzBB|[=ABcdef]g2e|[defd]BzBB",
  "[=ABcdef]g2e|[defd]B[gabg]e|[defd]B[gabg]e|[defd]Bz2z",
  "[defd]Bz2z|z[defd]b[abc'a]|f[defd]B[BcdB]|e2edce",
  "e2e(ede|g3-g[fedc]|B2)B([cBAGFE]|ED)DD[ Bcde]|f2ff=ef",
  "b3[agfedc]|B2B[dcBAGF]|FEE E2E|[DEFGAB]c2B",
  "[=ABcdef]g2e|[defgab]c'2b|[=agfedc]B2[dc]|Bcc c=Bc",
  "a3[bagfed]|GcBB2[AF]|E3EGB|\"^rit.\"e3egb|e'3-e'zz"
 ].join("|"),"Policz trzy ósemki przed zejściem szesnastkami.",8)
 ex(42,"Eb",4,[
  "!mf!([eBcG BEGC])|(E2G2)|([eBcG BEGC])|(E2D2)|([fcdA cFAC])|(E2F2)",
  "([a=e f c _eAcD])|(A2G2)|([gdeB cGBE])|G2G2|([g^cd=A B^FGD])|E2E2",
  "([DGBd gb][d')z]|([D^F=Ad ^f=a][d')z]|([g^cd=A B ^FGD]|G2)z2",
  "(\"^accel.\"[A=EF^C]D2)|([c=A^FG]A2)|([fd e^A]B2)|([B=EF^G]A2)|([A=E F^C]D2)|([B=G A^F]G2)",
  "([gfec BcGA])|[BAFG]E2|\"^rit.\"[zA=EG]F2|[zcGB]A2|[zfce dGB]A/2|[AFC D]HE2"
 ].join("|"),"Na końcu łuku zachowaj pełny ton niskiego C.")
 ex(43,"Ab",2,"[AEEC]|[CEEA]|[Acc e]|[eaae']|[e'aac']|[c'aae]|[eccA]|[AEEC]|[CEEA]|[Acc e]|[eaae']|[e'aac']|[c'aae]|[eccA]|HA2","Porównaj dwa As. Zachowaj puls przy przejściu przez Es.")
 ex(43,"Ab",4,"A3/2[E]C3/2[E]|A3/2[E]c3/2[A]|e3/2[c]a3/2[e]|c'3/2[a]e'3/2[a]|c'3/2[e]a3/2[c]|e3/2[A]c3/2[E]|A3/2[E]C3/2[E]|A3/2[E]c3/2[A]|e3/2[c]a3/2[e]|c'3/2[a]e'3/2[a]|c'3/2[e]a3/2[c]|e3/2[A]c3/2[E]|HA4","Graj krótkie Es blisko kolejnego wejścia.")
 ex(43,"Ab",4,"!accent!A(B3/4{c}d3/4{c}B3/4{A})|!accent!B(c3/4{d}e3/4{d}c3/4{B})|!accent!c(d3/4{e}f3/4{e}d3/4{c})|!accent!d(e3/4{f}g3/4{f}e3/4{d})|!accent!e(f3/4{g}a3/4{g}f3/4{e})|!accent!f(g3/4{a}b3/4{a}g3/4{f})|!accent!g(a3/4{b}c'3/4{b}a3/4{g})|!accent!a(b3/4{c'}d'3/4{c'}b3/4{a})|!accent!b(c'3/4{d'}e'3/4{d'}c'3/4{b})|!accent!c'(d'3/4{e'}f'3/4{e'}d'3/4{c'})|!accent!d'(c'3/4{b}a3/4{b}c'3/4{d'})|!accent!c'(b3/4{a}g3/4{a}b3/4{c'})|!accent!b(a3/4{g}f3/4{g}a3/4{b})|!accent!a(g3/4{f}e3/4{f}g3/4{a})|!accent!g(f3/4{e}d3/4{e}f3/4{g})|!accent!f(e3/4{d}c3/4{d}e3/4{f})|!accent!e(d3/4{c}B3/4{c}d3/4{e})|!accent!d(c3/4{B}A3/4{B}c3/4{d})|!accent!B(A3/4{G}[FE]F3/4{G})|A2z2","Po akcencie zagraj trzy grupy pod jednym łukiem.")
 ex(44,"Ab",3,[
  "(!accent![AGAEFG])|(!accent![AGAEFG])|(!accent![AGABcd])|!accent!e!accent!c!accent!A|(!accent![dcdfed])|(!accent![cBc edc])",
  "(!accent![B=A Bfec])|(!accent![_A GF EFG])|(!accent![AGAEFG])|(!accent![AGAEFG])|(!accent![AGABcd])|!accent!e!accent!c!accent!A",
  "(!accent![GFGABc])|(!accent![B=ABc=de])|!accent!f!accent!=d!accent!B|e2z|(!accent![E=DE FGA])|(!accent![B=ABc=de])|(!accent![f=efagf])",
  "(!accent![e=dcBAF])|(!accent![E=DE FGA])|(!accent![B=ABc=de])|(!accent![fga])(!accent![Bc=d])|(!accent![efc_dBA])",
  "(!accent![AGAEFG])|(!accent![AGAEFG])|(!accent![AGABcd])|!accent!e!accent!c!accent!A|(!accent![F=EFAGF])|(!accent![_E=DE FGA])|!accent!B!accent!G!accent!E|A2z"
 ].join("|"),"W każdej szóstce podkreśl pierwsze As.",8)
 ex(44,"Eb",3,[
  "!mf!({c'bag agfe fedc}|[ed]d)z|(!<(!{b agf efga bc'd'e'}!<)!|!>(![d'c']c')z!>)!",
  "({c'bag agf=e}f)|({bagf gfe=d e_dcB})|[(=B_B)(cB)(gf)]|ezz",
  "!mf!({c'bag agfe fedc}|[ed]d)z|(!<(!{b agf efga bc'd'e'}!<)!|!>(![d'c']c')z!>)!",
  "({c'bag agf=e}f)|({bagf gfe=d e_dcB})|[(=B_B)(cB)(gf)]|[e(E=DEF E)]",
  "F/2{FE}[G]{GA}B|[A]{AB}[c]{cd}e|[e]{ef}[g]{ga}b|[a]{ab}[c']{c'd'}e'",
  "({e'd'c'b agfe dcBA})|[f]{fe}[d]{dc}[B]{BA}|(!<(!{GFEF GABc defg}!<)!|[a)z]!accent!Az",
  "F/2{FE}[G]{GA}B|[A]{AB}[c]{cd}e|[e]{ef}[g]{ga}b|[a]{ab}[c']{c'd'}e'",
  "({e'd'c'b agfe dcBA})|[f]{fe}[d]{dc}[B]{BA}|(!<(!{GFEF GABc defg}!<)!|[a)z]!accent!Az"
 ].join("|"),"Wyciszaj schodzące grupy. Zostaw całą miarę na wdech.")
 ex(44,"Ab",4,[
  "!f!z3(e3/4{f}|e)c3/4{e}dB3/4{d}|[cz]!accent!A2A3/4{B}|cA3/4{B}([cAf e])|e-{edBG}[Ez](e3/4{f}",
  "e)c3/4{e}dB3/4{d}|[cz]!accent!A2c3/4{e}|(a-{aecf}) (e-{edBe})|A3!p!e3/4{e}|e2E3/4{E}=E3/4{E}",
  "(_E3/2{GF}[Ez])!f!G3/4{B}|ee3/4{e}(e3/4{=d}e3/4{f})|!accent!g2[ez]e3/4{f}|e c3/4{e}dB3/4{d}|[cz]!accent!A2c3/4{e}",
  "(a-{aecf}) (e-{edBe})|[cz]c3/4{A}e3/4{c}a3/4{e}|c'2{c'aec}e-|{edBc}A3"
 ].join("|"),"Zagraj krótko przed pauzą, potem oprzyj dźwięk na As.")
 ex(45,"C",4,[
  ".c.c[.c.d].e|.d.d[.d.e].f|[.e.e.e.g].e.c|[.d.c.B.A][.Gz]z",
  "[.f.f.f.f.d.d.d.d]|[.g.g.g.g].e.e|[.a.a.a.a.f.f.f.f]|[.b.b.b.a.g.f.e.d]",
  ".c.c[.c.d].e|.d.d[.d.e].f|[.e.e.e.c.d.G.B.d]|.c.g.c'z"
 ].join("|"),"Staccato · dotykaj stroika czubkiem języka. Zostaw jednakowe odstępy.")
 ex(45,"C",4,[
  "[.c.c.B.B .A.A.G.G]|[.B.G.A.B].c.G|[.d.d.d.d .e.d.c.B]|[.c.d.B.A].Gz|[.E.G.G.G .F.A.A.A]",
  "[.G.B.d.f .e.f .gz]|[.E.G.E.E .F.A.F.A]|[.G.B.d.B].cz|[.d.B.d.B .c.A.c.A]|[.B.G.B.G .A.B.c.g]",
  "[._d._B.d.B .c .A.c.A]|[.G.F.E.F .G.C.Cz]|[.c.c.B.B .A.A.G.G]|[.B.G.A.B].c.G|[.d.d.d.d .e.d.c.B]",
  "[.c.d.B.A].Gz|[.E.G.G.E .F.A.A.F]|[.G.B.d.f .e.g.c'z]|[.E.F.G.E .F.G.A.F]|[.G.A.B.G].c.c"
 ].join("|"),"Utrzymaj tę samą długość dźwięku mimo skoków.")
 ex(46,"C",6,[
  "McMGMeMcMGMe|MdMcMBMczMG|(.A.A.A)(.B.B.B)|Mc z MdMezz",
  "(.f.e.d)(.f.e.d)|(.g.g.e)(.c.B.A)|MGzM^GMAzMB|McMeMdMcM_BMG|(.F.F.F)(.G.G.G)",
  "(.A.A.A)(_B.A.G)|(.c._B.G)(.c.B.G)|(.d.c.A)(.d.c.A)|(.f.f.f)(.g.f.d)|(.e.e.g.c'.c'.c'",
  ".b.a.g.f.e.d|c)zz.G.A.B|McMGMeMcMGMe|MdMcMBMczMG|(.A.A.A)(.B.B.B)",
  "Mc z MdMezz|(.f.e.d)(.f.e.d)|(.g.g.e)(.c.B.A)|MGzM^GMAzMB|McMGMEEzz"
 ].join("|"),"Spiccato · krótki, wyraźny impuls na każdą ósemkę.",8)
 ex(46,"C",4,[
  "[.e.g.e.c.d.g.d.B]|[.c(.G.A.B.c.d.e.f)]|[.e.g.e.c.d.f.d.B]|[.c(.G.A.B.c.d.e.f)]",
  "[.g.e.c.g.a.f.c.a]|[.b.g.g.b.c'.g.^f.g]|[.a.=f.d'.c'.b.g.a.b]|[.c'.g.e.g].cz",
  "[.B.B.B.B.c.c.c.c]|[.B.G.A.B]McMG|[.e.e.g.g.f.f.a.a]|[.b.a.g.f.g.f.e.d]|[McMG MG Mc MdMG MG Md]|[MeMeMdMdMcMdMeMe]|[.e.g.e.c.d.f.d.A]|[.B.d.B.G].cz|[.B.B.B.B.c.c.c.c]|[.B.G.A.B]McMG|[.e.e.g.g.f.f.a.a]|[.b.a.g.f.g.f.e.d]|[McMG MG Mc MdMG MG Md]|[MeMeMdMdMcMdMeMe]|[.e.g.e.c.d.f.d.A]|[.B.d.B.G].cz"
 ].join("|"),"Pod łukiem zmiękcz dotyk języka. Nie przerywaj strumienia powietrza.")
 ex(46,"C",3,[
  "!tenuto!G!tenuto!G!tenuto!G|!tenuto!A!tenuto!G!tenuto!F|!tenuto!E!tenuto!E!tenuto!E|!tenuto!G!tenuto!F!tenuto!E|.D.D.E|.F.G.F|(EGc|e2)z",
  "!tenuto!B!tenuto!B!tenuto!c|!tenuto!e!tenuto!d!tenuto!B|(g2e)|!tenuto!c'!tenuto!b!tenuto!a|!tenuto!g!tenuto!^f!tenuto!g|!tenuto!a!tenuto!^f!tenuto!d|([g=fedcB]|[d_dcBA_G])",
  "!tenuto!G!tenuto!G!tenuto!G|!tenuto!A!tenuto!G!tenuto!F|!tenuto!E!tenuto!E!tenuto!E|!tenuto!G!tenuto!F!tenuto!E|!tenuto!D!tenuto!E!tenuto!F|!tenuto!G!tenuto!A!tenuto!e|([cg_e=eBd]|c2)z"
 ].join("|"),"Tenuto · wypełnij każdą miarę do końca, zachowując równe początki.")
 ex(47,"F",2,[
  "[.F]{.A.A}[.G]{.B.B}|[.A]{.d.d}!accent!c|[.A]{.c.c}[.B]{.d.d}|[.c]{.e.e}!accent!d|[.a]{.e.e}[.g.f]",
  "[.e]{.^c.c}[.e.d]|[.c]{.=B.B}[.c]{.d.d}|!accent![c.d]{.c._B.A.G}|[.F]{.A.A}[.G]{.B.B}|[.A]{.d.d}!accent!c",
  "[.B]{.d.d}[.c]{.e.e}|[.d]{.g.g}!accent!f|[.d']{.a.a}[.c'.b]|[.a]{.^f.f}[.a.g]|[.=f]{.e.e}[.f]{.g.g}",
  "{.f.e.d.c.B.A.G.F}|[.G]{.B.B}[.A]{.c.c}|[.B]{.d.d}!accent!^c|[.A]{.^c.c}[.=B]{.d.d}|[.^c]{.^f.f}^e",
  "[.^f]{.a.a}[.=g.^e]|[.^g]{.=b.b}[.a.^f]|[.a.^c.^g.c]|[.=g.e.^c.A]|[.d]{.=f.f}[.e.^c]",
  "[.e]{.g.g}[.f.d]|[.f.a.g.f]|[._e.c.A.F]|[.B]{.F.F}[.c]{.F.F}|[._d]{.F.F}[.c]{.F.F}",
  "[.B._A._G.F]|[.c]!accent![C]!accent![D]!accent![=E]|[.F]{.A.A}[.G]{.B.B}|[.A]{.d.d}!accent!c|[.A]{.c.c}[.B]{.d.d}",
  "[.c]{.e.e}!accent!d|[.a]{.^f.f}[.a.g]|[.e]{.^c.c}[.e.d]|[.=c.B.e.d]|[.e.d.g.f]",
  "[.c']{.a.a}[.f]{.d.d}|[.c]{.A.A}[.F.c']|[.b]{.g.g}[.e]{.c.c}|[.B]{.G.G}[.E.G]|[.F]{.B.B}[.d]{.d.d}",
  "[.c]{.g.g}[.f]{.d.d}|[.c]{.g.g}[.f]{.d.d}|[.c]{.g.g}{.f.d.c.A}|[.Fz.fz]|!accent!F2"
 ].join("|"),"Zostaw miejsce na ostatni akcent. Nie skracaj pierwszej ósemki.")
 ex(48,"G",6,[
  "D[DD]DDGA|B[DD]DDGB|A[DD]DDFA|GGBd2z|D[DD]DDGA|B[DD]DDGB|A[DD]DDFA|G3Gzz",
  "d[dd]ddga|b[dd]ddgb|a[dd]ddfa|ggbd'2z|d[dd]ddga|b[dd]ddgb|a[dd]ddfa|g3gzz",
  "A[AA]AABc|B[BB]BBcd|cdcBcB|A[dd]dddd|A[AA]AABc|B[BB]BBcd|cdcBcB|Azz z3",
  "!p!D[DD]DDGA|B[DD]DDGB|A[DD]DDFA|GGBd2z",
  "!mf!d[dd]ddga|b[dd]ddgb|a[dd]ddfa|g[gg]gggg|G[GG]GGGG|BGABGA|BGABGA|Bzdgzz"
 ].join("|"),"Staccato · licz dwie grupy po trzy. Nie przyspieszaj szesnastek.",8)
 ex(48,"F",4,[
  "!f![Mc]z/2(!accent!c'[c')MgMeMc]|[A]z/2(!accent!a[a)MfMcMA]|[GzMg z]{(fe).d.c.(=BA).G.F}",
  "[(Gg).e.c(Gg).f.d]|[Me(gec)MG(gfd)]|[.e.d.e.f .g.a.=b.c']|[Ma(c'af)]!accent!e!accent!d|!accent![e(.g.e.c)G(.g.f.d)]",
  "[Me(.g.e.c)MG(.g.f.d)]|(e3/2[f])[e.c.d.=B]|c[.g.f]e3/2[d]|c2(f3/2[a])|[.g.f.e.f]de|!accent!f2!accent!e!accent!d",
  "[.c.d.e.f .a.g.f.e]|d2(f3/2[a])|[.b.a.g.a](gf)|!accent!e2!accent!e!accent!d|([defg agfe])|(!accent!g2f)z"
 ].join("|"),"Zamknij skok po pauzie lekkim atakiem i zmień artykulację.")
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
 ex(50,"Bb",2,[
  "!p!(c3/2[e]|{dcBd}[c])z/2|{.c.d.B.c.d.e.f.g}|[.g.g.gz]|!f!({c'd'e'd' c'bag}|{fbd'c' bagf}|{egc'bagfe}|[d)z]{.g.f.e.d}|(c3/2[e]|{dcBd}[c])z/2|{.c.d.B.c.d.e.f.g}|[.g.g.gz]|({c'd'e'd' c'ba^f}|{abc'bagfe}|{dcBAGFED}|C)z",
  "!mf!!accent!G3/2[.G]|{.A.G.F.E}.E|[.D]{.D.E}[.F.G]|!accent!F[.Ez]|!accent!G3/2[.G]",
  "{.A.G.F.E}.E|[.^F]{.F.G}[.A.d]|[Az]z|{.d.d.d.d}[.d.d]|{.e.d.c.B}!accent!B|[.A]{.A(B)}[.c.d]|(!accent!c3/2[B])|{.d.d.d.d}[.d.d']",
  "({d'e'd'c' bc'ba}|{gag^f}[g)z]|({gbc'd' e'd'c'b}|{ag a^f}[g)z]|({gbc'd' e'd'c'b}|{ag a^f bagf})|{(gbg)dd(gdB)}",
  "{(BdBG)G(BDG)}|[Ez]{(cecA)}|[.G.G]{(AcA^F)}|[.G(G.e).e]|[.A(A.f).f]|[.B(B.g).g]|[z(^F.GA)]|[^GA_B=B]",
  "!p!(c3/2[e]|{dcBd}[c])z/2|{.c.d.B.c.d.e.f.g}|[.g.g.gz]|!f!({c'd'e'd' c'bag}|{fbd'c' bagf}|{egc'bagfe}|[d)z]{.g.f.e.d}|(c3/2[e]|{dcBd}[c])z/2|{.c.d.B.c.d.e.f.g}|[.g.g.gz]|({c'd'e'd' c'ba^f}|{abc'bagfe}|{dcBAGFED}|C)z"
 ].join("|"),"Zapamiętaj wejście. Po D.C. nuty wracają do początku i kończą się na Fine.")
 ex(50,"A",3,[
  "((3[c'e'c'](3[ac'a]e)|(3[.f.a.f](3[.d.f.d].B|((3[BdB](3[GBG]E)|(3[.A.E.A](3[.c.A.c].e",
  "(3[cfc](3[Acf]a|(3[.g.b.g](3[.e.g.e].B|\"^rit.\"(3[cBb](3[af^d](3[BAF]|(3[EGB](3[egb]He'|\"^a tempo\"((3[c'e'c'](3[ac'a]e)",
  "(3[.f.a.f](3[.d.f.d].B|((3[BdB](3[GBG]E)|(3[.A.E.A](3[.c.A.c].e|((3[ABc](3[def](3[=g^ga]|(3[bag][a)z]z",
  "((3[c'e'c'](3[aec](3[dcB]|(3[Ace][a)z]z|((3[gbg](3[ege]B)|(3[aba](3[^dad]B|(3[^dag](3[fed](3[cBA]",
  "(3[GBe](3[geg]Hb|((3[e^de](3[fga](3[bc'=d']|(3[c'e'c'](3[ac'a]e)|(3[.f.a.f](3[.d.f.d].B|((3[BdB](3[GBG](3[EFG])",
  "(3[.A.E.A](3[.c.A.c].e|((3[ABc](3[def](3[=g^ga]|(3[c'ba](3[bab](3[.g.f.e])|(3[.c.f.e](3[.c.A.F](3[.E.F.G]|.Azz"
 ].join("|"),"Prowadź obie triole jednym łukiem. Zakończ na E.")
 ex(51,"Eb",2,[
  "!mf![E]{zE}[G]{zG}|[B]{zB}[e]{ze}|[d]{zd}[B]{zB}|[d]{zd}[f]{zf}|[a]{za}[f]{zf}|[b]{zb}[a]{za}|[g]{zg}[b]{zb}|[g]{zg}[e]{ze}|[e']{ze'}[b]{zb}|[a]{za}[g]{zg}|[d']{zd'}[c']{zc'}|[a]{za}[fz]|c'3/4{b}g3/4{e}|b3/4{a}f3/4{d}|e3/4{g}b3/4{g}|ez",
  "!mf![E]{zE}[G]{zG}|[B]{zB}[e]{ze}|[d]{zd}[B]{zB}|[d]{zd}[f]{zf}|[a]{za}[f]{zf}|[b]{zb}[a]{za}|[g]{zg}[b]{zb}|[g]{zg}[e]{ze}|[e']{ze'}[b]{zb}|[a]{za}[g]{zg}|[d']{zd'}[c']{zc'}|[a]{za}[fz]|c'3/4{b}g3/4{e}|b3/4{a}f3/4{d}|e3/4{g}b3/4{g}|ez",
  "[B,]{zB,}[D]{zD}|[F]{zF}[B]{zB}|[=A]{zA}[e]{ze}|[c]{zc}[=A]{zA}|[_A]{zA}[f]{zf}",
  "[a]{zf}[d]{zA}|[G]{zG}[B]{zB}|[E]{zE}[e]{ze}|[_d]{zd}[g]{zg}|[b]{zb}[_e']{ze'}",
  "[c']{zc'}[e']{ze'}|[c']{zc'}[az]|g3/4{b}e3/4{g}|f3/4{a}d3/4{f}|e3/4{g}b3/4{e'}|ez",
  "[B,]{zB,}[D]{zD}|[F]{zF}[B]{zB}|[=A]{zA}[e]{ze}|[c]{zc}[=A]{zA}|[_A]{zA}[f]{zf}",
  "[a]{zf}[d]{zA}|[G]{zG}[B]{zB}|[E]{zE}[e]{ze}|[_d]{zd}[g]{zg}|[b]{zb}[_e']{ze'}",
  "[c']{zc'}[e']{ze'}|[c']{zc'}[az]|g3/4{b}e3/4{g}|f3/4{a}d3/4{f}|e3/4{g}b3/4{e'}|ez"
 ].join("|"),"Zachowaj ciszę po staccato. Połącz kolejne wejścia pod łukiem.")
 ex(51,"A",2,[
  "!p!z3/2{(^de}|[.f).e.=d.c]|!accent!^A[B]{(cd}|[.e).d.c.B]|({BAG A}[.c]){ab}|[.c'.b.a.g]",
  "[.a.g.f.e]|({^defd BcdB}|[e)]{^d e d e d e}|[.f.e.=d.c]|!accent!^A[B]{(cd}",
  "[.e).d.c.B]|({BAG A}[.c]{ab}|{c'bag fedc}|{B^fg=f edcA}|[.G).e.e.e]",
  "[.A]{EDGABc}|!mf![.d]{(ed}[.c)]{(dc)}|[.B]{(cB}[.A)]{BG}|[.G.G.G.G]|({BAG A}[.c]){=bg}",
  "[.e]{(fe}[d)]{(ed)}|[.c]{(dc}[B)]{(cB)}|[.^A.A.A.A]|{cB^AB}[.d]{(fe}|[d)zz]{(d'c'}|[.b)zz]{(ba}",
  "[.g)zz]{(gf}|[.e)zz]{(^de}|[.f).e.d.c]|!accent!^A[B]{(cd}|[.e).d.c.B]|({BAG A}[.c]{ab}",
  "{c'bag fedc}|{B^fg=f edcA}|[.G).e.e.e]",
  "[.A]{EDGABc}|!mf![.d]{(ed}[.c)]{(dc)}|[.B]{(cB}[.A)]{BG}|[.G.G.G.G]|({BAG A}[.c]){=bg}",
  "[.e]{(fe}[d)]{(ed)}|[.c]{(dc}[B)]{(cB)}|[.^A.A.A.A]|{cB^AB}[.d]{(fe}|[d)zz]{(d'c'}|[.b)zz]{(ba}",
  "[.g)zz]{(gf}|[.e)zz]{(^de}|[.f).e.d.c]|!accent!^A[B]{(cd}|[.e).d.c.B]|({BAG A}[.c]{ab}",
  "{c'bag fedc}|{B^fg=f edcA}|[.G).e.e.e]",
  "[.A]z/2z"
 ].join("|"),"Po krótkim łuku zagraj trzy oddzielne ósemki. Sprawdź D naturalne.")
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
   s.tip,s.music),
   i,sourcePage:s.page,fullStudy:true,...(i===74?{meterChanges:{8:2}}:{}),unit:s.unit,key:s.key,meter:s.meter,signature:s.signature,group:3}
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
