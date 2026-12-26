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
  if(args[1]===193)part.meterChanges={2:2}
  if(args[1]===160)part.meterChanges={25:4}
  part.fullStudy=true
  return part
 }
 function lesson(title,tempo,key,tones,parts,name,notes,chords,tip,answer,style="smooth",meter=4,voice="piano"){
  const [a,b,c]=tones.split(" "),music=abc(notes)
  const notation={key,unit:4}
  const minutes=Math.max(2,Math.ceil(13/parts.length))
  for(const p of parts)p.seconds ||= minutes*60
  // Zachowaj czas lekcji, gdy pełny przebieg z powtórkami wymaga więcej niż jednego odcinka.
  const minimum=parts.map(p=>Math.ceil((p.bars.length+1)*p.meter*60/tempo))
  for(const [i,p] of parts.entries()){
   for(const [j,other] of parts.entries()){
    if(p.seconds>=minimum[i])break
    const extra=Math.min(minimum[i]-p.seconds,Math.max(0,other.seconds-Math.max(60,minimum[j])))
    p.seconds+=extra
    other.seconds-=extra
   }
  }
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
  ex(52,137,"E",2,[
   "[(EB,).B,.E]|[(GE).E.G]|[(BG).G.B]|[(eB).B.e]|[(ge).e.g]|[(bg).g.b]|!accent!e'2",
   "[.b.e'(e'b)]|[.g.b(bg)]|[.e.g(ge)]|[.B.e(eB)]|[.G.B(BG)]|[.E.G(GE)]|[.B,.E(EB,)]|!accent!E2"
  ].join("|"),"Po łuku powtórz dolny dźwięk krótko. W drugiej połowie zacznij od dwóch krótkich ataków."),
  ex(52,138,"E",3,"[EB,GEBG]|[eBgebg]|e'2z|[be'gbeg]|[BeGBEG]|E2z","Powtórz figurę legato i staccato."),
  ex(52,139,"E",4,[
   "[.E.E.F.F .G.G.A.A]|[.B.B.c.c .d.d.e.e]|[.f.f.g.g .a.a.b.b]|[.c'.c'.d'.d']e'z",
   "[.e'.e'.d'.d' .c'.c'.b.b]|[.a.a.g.g .f.f.e.e]|[.d.d.c.c .B.B.A.A]|[.G.G.F.F]Ez"
  ].join("|"),"Drugi atak każdej pary zagraj równie lekko."),
  ex(52,140,"E",2,[
   "{EGFA GBAc}|{Bdce dfeg}|{fagb ac'bd'}|e'2",
   "{e'c'd'b c'abg}|{afge fdec}|{dBcA BGAF}|E2"
  ].join("|"),"Ćwicz po cztery szesnastki, potem połącz grupy.")
 ],"Bursztyn","(EGB2)|[cB]A2z|.F.A.B.d|e3z",E,"Zagraj początek na jednym wydechu i skróć odpowiedź.","Powtórz kontur E–Gis–H krótkim atakiem.")
 lesson("Tańce dworskie · introdukcja",72,"E","B c d",[
  ex(53,141,"E",2,[
   "!p!(3[Bcd](3[eee]|(3[efg](3[ggg]|(3[gag]!accent!(3[fgf]|(3[efe]B|!<(!(3[Bcd](3[eee]|(3[efg](3[ggg]!<)!|!f!(3[g^^fg](3[b^af]|gz",
   "(3[d'd'd'](3[d'd'd']|(3[d'd'd'](3[d'd'd']|(3[d'c'b](3[^aba]|gz|!p!(3[ddd](3[ddd]|(3[ddd](3[ddd]|(3[dcB](3[^ABA]|Gz",
   "!p!(3[F^EG](3[FEG]|F!sfz!f|z2|!p!(3[F^EG](3[FEG]|F!sfz!f|!fermata!z2",
   "!p!(3[Bcd](3[eee]|(3[efg](3[ggg]|(3[gag]!accent!(3[fgf]|(3[efe]B|(3[Bcd](3[eee]|(3[efg](3[ggg]|(3[g^^fg](3[b^af]|(3[egf](3[edc]",
   "!f!(3[Bcd](3[eee]|(3[efg](3[ggg]|(3[gag]!accent!(3[fgf]|(3[efe]B|(3[Bcd](3[eee]|(3[efg](3[ggg]|(3[fc'b](3[agf]|[ez]z"
  ].join("|"),"Graj triole staccato. Fisis brzmi jak G. Po fermacie wróć do początkowego pulsu.")
 ],"Za kurtyną","(3[Bcd]e2B|z4|(3[ABc]B2A|G2E2",E,"Policz cały takt pauzy. Wejdź na raz triolą.","Zacznij od pauzy, potem zagraj własną triolę.")
 lesson("H-dur · skoki i łuki",60,"B","B, D F",[
  ...major(53,"B","B,"),
  ex(54,142,"B",3,[
   "(B,D).B,|(DF).D|(FB).F|(Bd).B|(df).d|(fb).f|b3",
   ".b(fb)|.f(df)|.d(Bd)|.B(FB)|.F(DF)|.D(B,D)|B,3"
  ].join("|"),"Skróć trzecią ósemkę.",8),
  ex(54,143,"B",2,"[B,FDB]|[FdBf]|[dbfd']|[bdfB]|[dFBD]|[FB,]!fermata!B,","Powtórz skoki na jednym strumieniu powietrza."),
  ex(54,144,"B",4,[
   "(3[(B,CD](3[EDC)][.B,.B,]!accent!D|(3[(CDE](3[FED)][.C.C]!accent!E|(3[(DEF](3[GFE)][.D.D]!accent!F",
   "(3[(EFG](3[AGF)][.E.E]!accent!G|(3[(FGA](3[BAG)][.F.F]!accent!A|(3[(GAB](3[cBA)][.G.G]!accent!B",
   "(3[(ABc](3[dcB)][.A.A]!accent!c|(3[(Bcd](3[edc)][.B.B]!accent!d|(3[(cde](3[fed)][.c.c]!accent!e",
   "(3[(def](3[gfe)][.d.d]!accent!f|(3[(efg](3[agf)][.e.e]!accent!g|(3[(fga](3[bag)][.f.f]!accent!a",
   "(3[(gab](3[c'ba](3[bfd](3[BFD]|B,3)z"
  ].join("|"),"Oddziel powtórzenia H i zaakcentuj D."),
  ex(54,145,"B",4,[
   "(B,3/2[C)][.D.E.F.G]|(C3/2[D)][.E.F.G.A]|(D3/2[E)][.F.G.A.B]|(E3/2[F)][.G.A.B.c]|(F3/2[G)][.A.B.c.d]",
   "(G3/2[A)][.B.c.d.e]|(A3/2[B)][.c.d.e.f]|(B3/2[c)][.d.e.f.g]|(c3/2[d)][.e.f.g.a]|b3z",
   ".b[z(a][gfed)]|.a[z(g][fedc)]|.g[z(f][edcB)]|.f[z(e][dcBA)]|.e[z(d][cBAG)]",
   ".d[z(c][BAGF)]|.c[z(B][AGFE)]|.B[z(A][GFED)]|.A[z(G][FEDC)]|B,3z"
  ].join("|"),"Nie skracaj pierwszej nuty z kropką.")
 ],"Niski riff","B,2[DF]B|[GE]F2z|[FA]B2c|dBF2",H,"Utrzymaj ten sam puls po skoku z niskiego H.","Zmień dwa ostatnie dźwięki. Wróć do H.")
 lesson("Aria Adeli · lekki atak",84,"B","B c d",[
  ex(55,146,"B",3,[
   "!p!([Bc].d).F|.dzz|([cd].e).F|.ezz|(!<(!cde|ba!<)!g|f3-|f2)z",
   "([Bc].d).F|.dzz|([cd].e).F|.ezz|(dgf|e2A|B2)z|zzd",
   "ddd|(db^e|c)[.f.g.a.b]|.c'zc|ccc|(c=af|B)[.e.f.g.=a]|.bzz",
   "(gB)[AB]|(cB)z|(gB)[=g^g]|!fermata!b^e[ze]|!mf!!accent!(g3/2[f^^cd])|(e3/2[dBG])|(!accent!G2=G|F2)f",
   "(b3/2[de^e])|(g3/2[fdB])|(G2A|B)z!p!d|d2d|e2e|e2d|dze|f2f",
   "g2g|g2f|!fermata!f3|!p![.g.f].e.B|.b.b.b|[.d.e].f.g|.a.a.a|[.c.d].e.g|.f.f.f",
   "[.B.c].d.f|[.d'.c'.b.a.g.f]|[.g.f].e.B|.b.b.b|[.d.e].f.g|.a.a.a|(a2[^^ga]|c'3/2[bag])",
   "!f!(f[efac']|d')z!p!(g|c')z(f|b)z(^e|g3/2)([fdB])|(d2c|B3-|Bzz)"
  ].join("|"),"Zachowaj lekkość po łuku. Porównaj piano i forte, wróć do tempa po fermacie.",8)
 ],"Pytanie Adeli","[Bc]d.F|.Gzz|[cd]e.A|.Bzz",H,"Skróć ostatnią nutę pod łukiem oddechowym.","Odpowiedz fortepianowi trzema nutami i pauzą.","waltz",3)
 lesson("Fis-dur · powtarzane figury",58,"F#","F A c",[
  ...major(55,"F#","F",1),
  ex(55,147,"F#",4,[
   "[(FC)(CF) (AF)(FA)]|[(cA)(Ac) (fc)(cf)]|[(af)(fa) (c'a)(ac')]|f3z",
   "[(ac')(c'a) (fa)(af)]|[(cf)(fc) (Ac)(cA)]|[(FA)(AF) (CF)(FC)]|F3z"
  ].join("|"),"Drugą parę zacznij bez podbijania tonu."),
  ex(56,148,"F#",2,"[F]C[A]|[F]c[A]|[f]c[a]|[f]c'[a]|[c']f[a]|[c]f[A]|[c]F[A]|[C]F[A]|F2","Trzymaj ćwierćnutę między ósemkami przez całą miarę."),
  ex(56,149,"F#",4,[
   "(F3/4{G}A3/4{B}c3/4{d}e3/4{f}|[g)z].f3/4{.e}.d3/4{.c}.B3/4{.A}",
   "(G3/4{A}B3/4{c}d3/4{e}f3/4{g}|[a)z].g3/4{.f}.e3/4{.d}.c3/4{.B}",
   "(A3/4{B}c3/4{d}e3/4{f}g3/4{a}|[b)z].a3/4{.g}.f3/4{.e}.d3/4{.c}",
   "(B3/4{c}d3/4{e}f3/4{g}a3/4{b}|[c')z].b3/4{.a}.g3/4{.f}.e3/4{.d}",
   "(c3/4{d}e3/4{f}g3/4{a}b3/4{c'}|[d')z].c'3/4{.b}.a3/4{.g}.f3/4{.e}",
   "(d3/4{e}f3/4{g}a3/4{b}a3/4{g}|f3)z",
   "(c'3/4{b}a3/4{g}f3/4{e}d3/4{c}|[B)z].c3/4{.d}.e3/4{.f}.g3/4{.a}",
   "(b3/4{a}g3/4{f}e3/4{d}c3/4{B}|[A)z].B3/4{.c}.d3/4{.e}.f3/4{.g}",
   "(a3/4{g}f3/4{e}d3/4{c}B3/4{A}|[G)z].A3/4{.B}.c3/4{.d}.e3/4{.f}",
   "(g3/4{f}e3/4{d}c3/4{B}A3/4{G}|[F)z].G3/4{.A}.B3/4{.c}.d3/4{.e}",
   "(f3/4{e}d3/4{c}B3/4{A}G3/4{F}|[E)z].F3/4{.G}.A3/4{.B}.c3/4{.d}",
   "(e3/4{d}c3/4{B}A3/4{G}F3/4{E}|F3)z"
  ].join("|"),"Graj crescendo, zachowując proporcję trzy do jednego.")
 ],"Sześć świateł","F2[Ac]f|[dB]c2z|[ce]f2g|afc2",Fis,"Odtwórz rytm riffu z H-dur.","Przenieś rytm na Fis–Ais–Cis.")
 lesson("Mazur i Furman · akcent",76,"F#","c d e",[
  ex(56,150,"F#",3,[
   "!mf!!accent![fa]c'c'|!accent![c'g]ba|!accent!f2g|dc2|!accent![fa]c'c'|!accent![c'g]ba|!accent!f2g|dc2",
   ".f.a.a|[.a.g].b.a|.f.a.a|[.a.g].b.a|!accent!f2g|.d!accent!c2",
   ".f.a.a|[.a.g].b.a|.f.a.a|[.a.g].b.a|!accent!f2g|.d!accent!c2|c'2g|!accent!g!accent!fz"
  ].join("|"),"Zagraj pierwsze dwie szesnastki jednym gestem.",8),
  ex(56,151,"F#",2,[
   "!mf![.c]{.d.c}[.B.G]|[.F.F.A.F]|[.E.E.G.E]|[.F.G.A.B]",
   "[.c]{.d.c}[.B.G]|[.F.F.A.F]|[.E.E.G.E]|[.F.G.A.B]|!f!!accent!cB3/4{G}|[.F.F.A.F]|[.E.F.G.E]",
   "[.F.G.A.B]|!accent!cB3/4{G}|[.F.F.A.F]|[.E.F.G.E]|Fz",
   "[.c]{.d.c}[.B.G]|[.F.F.A.F]|[.E.E.G.E]|[.F.G.A.B]",
   "[.c]{.d.c}[.B.G]|[.F.F.A.F]|[.E.E.G.E]|[.F.G.A.B]|!f!!accent!cB3/4{G}|[.F.F.A.F]|[.E.F.G.E]",
   "[.F.G.A.B]|!accent!cB3/4{G}|[.F.F.A.F]|[.E.F.G.E]|!accent!f[Fz]"
  ].join("|"),"Graj staccato. Zostaw równy odstęp między atakami.")
 ],"Trzy i dwa","!accent!fac|d!accent!Bc|!accent!e[dc]z|!accent!cFz",Fis,"W pierwszej parze policz do trzech. W drugiej graj przez dwie miary.","Zmieść dwie nuty w trzech miarach i odpocznij na trzecią.","waltz",3)
 lesson("Cis-dur · siedem krzyżyków",54,"C#","C E G",[
  ...major(57,"C#","C"),
  ex(57,152,"C#",2,"[CCEE]|[GGcc]|[eegg]|c'2|[c'c'gg]|[eecc]|[GGEE]|C2","Każdą parę zacznij cicho."),
  ex(57,153,"C#",3,"(CGE)|(cGe)|(cge)|(c'eg)|(ceG)|(cEG)|C3","Oprzyj łuk na pierwszej nucie."),
  ex(57,154,"C#",4,[
   "!mf!(C3/4{D}E3/4{C}D3/4{E}F3/4{D}|E3/4{F}G3/4{E}F3/4{G}A3/4{F}|G3/4{A}B3/4{G}A3/4{B}c3/4{A}|B3/4{c}d3/4{B}c)z",
   "!pp!(c3/4{d}e3/4{c}d3/4{e}f3/4{d}|e3/4{f}g3/4{e}f3/4{g}a3/4{f}|g3/4{a}b3/4{g}a3/4{b}c'3/4{a}|b3/4{c'}d'3/4{b}c')z",
   "!f!(c'3/4{b}a3/4{c'}b3/4{a}g3/4{b}|a3/4{g}f3/4{a}g3/4{f}e3/4{g}|f3/4{e}d3/4{f}e3/4{d}c3/4{e}|d3/4{c}B3/4{d}c)z",
   "!mf!(c3/4{B}A3/4{c}B3/4{A}G3/4{B}|A3/4{G}F3/4{A}G3/4{F}E3/4{G}|F3/4{E}D3/4{F}E3/4{D}C3/4{E}|D3/4{C}B,3/4{D}C)z"
  ].join("|"),"Utrzymaj precyzję palców w crescendo.")
 ],"Łuk światła","!p!!<(!CEG2|ABc2!<)!|!>(!dB[AG]F|E2C2!>)!","Dbmaj7 Gbmaj7 Ab7 Db6","Wzmacniaj do początku trzeciego taktu i wycisz zakończenie.","Zejdź od Dis do Cis, stopniowo ściszając ton.")
 // Powroty wykonujemy w kolejności grania. W drugiej części nr 155
 // zmiana z A-dur na F-dur jest zapisana znakami przy nutach.
 const memoryStart="z!p!(3[(EAc]e3/4){f}"
 const memoryTheme=[
  "c3-|c(3[(EAc]e3/4){g}|g3-|g!mf!(3[(EAc]e3/4){a}",
  "!f!b2-[b(g]|a2-[a)(g]|c3-|c)!p!(3[(EAc]e3/4){f}",
  "c3-|c(3[(EAc]e3/4){g}|g3-|g(3[(EAc]e3/4){a}",
  "!f!d'2(3[(c'bB)]|g(3[g^AB](3[dFE]"
 ].join("|")
 const fine="A3-|Azz"
 const memoryBridge="!mf!a3-|[a(=g=f)=B=cd]|e3|d3|=c3|(=G2A)|!p!=F3-|=Fzz"
 const memoryFinal=[
  "!p!=f3-|[=fe(d^ced)]|!mf!=f3-|[=f(ed e=f=g)]|a3-|[a=g=fegf]",
  "a3-|[a(=g^fg a_b)]|d'3-|[d'(=c'_ba_b=c')]|d'3-|[d'(^c'=b^abc')]",
  "!f![(d'=b)(bd')(d'^c')]|[(^c'=b)(b^f)(a^g)]|[(^g^f)(=fe)(ed)]|[(d=B)(B^G)(G^F)]",
  "(E3/4{^F}e)z|(^F3/4{^G}e)z|!mf![^G=B]^fz|[D^f]!fermata!e3/2[^G]"
 ].join("|")
 lesson("Wspomnienie · swoboda tempa",60,"A","E A c",[
  ex(58,155,"A",3,[
   memoryStart,memoryTheme,"A3-|[Az](3[(EAc]e3/4){f}",memoryTheme,fine,
   memoryBridge,"=f3-|[=f(ed)^c e=B]|=c3|=B3|A3|=G3|=C3-|=Czz",
   memoryBridge,memoryFinal,memoryStart,memoryTheme,fine
  ].join("|"),"Powtórki i D.C. al Fine są już rozpisane. Zagraj w stałym pulsie, potem samodzielnie dodaj ritardando i wydłuż fermatę.")
 ],"Fotografia","z(3[EAc]e|d2c|z(3[BAG]E|A3","Amaj7 Dmaj7 E7 A6","Oddychaj przed triolami. Pozwól wybrzmieć ostatniej nucie.","Zachowaj rytm, obróć kierunek trioli.","waltz",3)
 const marchStart=[
  "!mf!{.f.f.f.f .f.f.f.f}|[fde^e]|[fgfd]|f{(abc'd')}|a{(abc'd')}",
  "a{(abc'd')}|[c']{(c'b)}[gf]|[(ag)(_BA)]|{.g.g.g.g .g.g.g.g}|[gfgb]|[g^cde]",
  "e{(gabc')}|g{(gabc')}|g{(gabc')}|[e']{(d'c')}[b^g]|[(ba)(BA)]|{.f.f.f.f .f.f.f.f}",
  "[fde^e]|[fgfd]|f{(abc'd')}|a{(abc'd')}|a{(abc'd')}"
 ].join("|")
 const marchMiddle=[
  "[a]{(a^g)}[ab]|[(c'a)(Ac)]|{.e.e.e.e .f.f.f.f}|{.^g.g.g.g .a.a.a.a}|[^gfec]",
  "e{(ef^ga)}|e{(ef^ga)}|e{(ef^ga)}|[b]{bb}[bc']|[az]A",
  "!f!D2-|D{(CD).^E.F}|A2-|A{AFDF}|B2-|B{BFDF}",
  "^A2-|^A{^AB^Bc}|G2-|G{E^EFG}|F2-|F{FDB,D}|!accent!F!accent!F|!accent!G!accent!F",
  "F2-|FE|D2-|D{(CD).^E.F}|A2-|A{AFDF}|B2-|B{BFDF}|c2-|cc",
  "^G2-|^G{^G^ABc}|^A2-|^A{^A^GF^D}|C^A-|^A^G|[Fz]z|z2"
 ].join("|")
 const marchCoda=[
  "[e']{(e'd')}[.c'.d']|[(fd)(FD)]|{.a.a.a.a .a.a.a.a}|[agfa]|[gfeB]",
  "e{(dced)}|{.a.a.az .b.b.bz}|{.a.a.az .f.f.fz}|{.a.c'.=c'.b ._b.a.^g.a}|[d']{d'd'}[d'z]"
 ].join("|")
 lesson("Marsz florencki · powroty",64,"D","d e f",[
  ex(59,156,"D",2,[marchStart,marchMiddle,marchStart,marchCoda].join("|"),"Wyrównaj osiem ataków. Po części marcato odsłuch wraca do znaku i przeskakuje do kody.")
 ],"Sygnał","[.d.d]fA2|!accent!B2zz|[.A.A]e2c|d3z","D6 G6 A7 D6","Wyrównaj ataki po ciszy.","Powtórz rytm sygnału na trzech stopniach D-dur.")
 const cycle=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"]
 lesson("Dwanaście gam durowych",56,"C","C E G",cycle.map(key=>{
  const n=i=>degree(key[0],i)
  const run=Array.from({length:16},(_,i)=>n(8-Math.abs(8-i))).join("")
  return ex(60,"Ćw. 157 · "+(namesPL[key]||key)+"-dur",key,4,"({"+run+"}|["+n(0)+")."+n(2)+"."+n(4)+"."+n(2)+"]."+n(0)+"z","Połącz gamę z trójdźwiękiem. Skróć ostatnie cztery dźwięki.")
 }),"Schodki","CEGz|_DF_Az|D^FAz|_EG_Bz","C6 Db6 D6 Eb6","Przenieś trójdźwięk co takt o półton.","Przesuń motyw wraz z basem, zaczynając od D.")
 // Kolejność chromatyczna z obu pięciolinii na s. 61. W figurach
 // odtwarzamy znaki po każdej kresce taktowej.
 const up="_B, =B, C ^C D _E =E F ^F G ^G A _B =B c ^c d _e =e f ^f g ^g a _b =b c' ^c' d' _e' =e' f'".split(" ")
 const down="f' e' _e' d' _d' c' b _b a _a g _g f e _e d _d c B _B A _A G _G F E _E D _D C B, _B,".split(" ")
 function chromaticFigures(scale){
  return scale.slice(0,-12).map((root,i)=>{
   const sequence=scale.slice(i,i+12).join("")
   const last=scale[i+12]
   return "({"+sequence+"}"+(i===19?"!fermata!"+last+")":"["+last+")."+(/^[A-Ga-g]/.test(root)?"=":"")+root+"]")
  }).join("|")
 }
 lesson("Chromatyka · w górę",52,"C","F ^F G",[
  ex(61,"Ćw. 158 · skala w górę","C",4,"(_B,=B,C^C|D_E=EF|^FG^GA|_B=Bc^c|d_e=ef|^fg^ga|_b=bc'^c'|d'_e'=e'!fermata!f')","Graj po cztery dźwięki na pulsie. Zatrzymaj górne F na fermacie."),
  ex(61,"Ćw. 158 · skala w dół","C",4,"(f'e'_e'd'|_d'c'b_b|a_ag_g|fe_ed|_dcB_B|A_AG_G|FE_ED|_DCB,_B,)","Zejdź do niskiego B. Powtórz staccato."),
  ex(61,"Ćw. 158 · figury wznoszące","C",4,chromaticFigures(up),"Połącz dwanaście szesnastek z pierwszą ósemką. Wróć oktawę niżej krótkim atakiem.")
 ],"Pół kroku","[^FG]B2z|[^cd]F2z|[^de]G2z|[^FG]c3","G6 D7 Em7 C6","Podejdź z dołu i zatrzymaj się na dłuższej nucie.","Poprzedź E i G dolnym półtonem.")
 lesson("Chromatyka · w dół",52,"C","G _G F",[
  ex(62,"Ćw. 158 · zejścia","C",4,chromaticFigures(down),"Zejdź legato i wróć oktawę w górę. Ostatnie niskie B przytrzymaj na fermacie."),
  ex(62,159,"C",2,[
   "({C^CD^D ED=DC}|{D^DEF ^F=FED}|{EF^FG ^G=GF=F}|{^FG^GA ^A=AG=G}",
   "{^GA^AB cBA=A}|{^ABc^c dc=cB}|c)z|({c^cd^d ed=dc}|{d^def ^f=fed}",
   "{ef^fg ^g=g^f=f}|{^fg^ga ^a=ag=g}|{^ga^ab c'ba=a}|{^ab c'^c' d'c'=c'b}|c')z",
   "({c'b_ba ^gab=b}|{_ba_ag _g=ga=a}|{_ag_gf efg=g}|{_gfe_e de=ef}",
   "{e_ed_d cd=de}|{d_dcB _B=Bcd}|c)z|({cB_BA _A=AB=B}|{_BA_AG _G=GA=A}",
   "{_AG_GF EF G=G}|{_GF E_E DE=EF}|{E_ED_D CD=DE}|{D_DCB, _B,=B,CD}|[C)z]z"
  ].join("|"),"Utrzymaj równy ruch przy kasownikach. Weź oddech podczas pauzy.")
 ],"Powrót","{g_gf_e}d2z|{d_dcB}A2z|{B_BA_A}G2z|C3z","G7 Dm7 G7 C6","Zacznij powoli. Trafiaj na drugą miarę.","Zakończ zejście na pierwszą miarę ostatniego taktu.")
 const study160=[
  "({CDCB, C^CD^D EF^FG}|{AG^FG ^GA^AB c^cd=c}|{BcB^A Bc^cd ^def^f}",
  "{gag^f g^ga^a}[b)z]|{.d.e.d.^c .d.e.f.^f .g.^g.b.a}|{.c.d.c.B .c.d.^d.e .f.^f.a.g}",
  "{.B.c.B.^A .B.c.d.e .f.g.a.b}|[.c']{(bc' e'c'ge}[c)z]|({G^GA^A Bc^cd ^def^f}",
  "[g)]{(b_b a_ag_g fe_ed)}|({^FG^GA ^ABc^c d^def}|[^g)]{(c'b _ba_ag _gf e_e}",
  "[e)]{(^cd ^def^f g^ga^a}|[b)]{(c'b _ba_ag ^f=fe^d}|{e=f^fg ^ga^ab}[c')z]",
  "{z.g.f.e .d.c.B.A .G.F.E.D}|({CDCB, C^CD^D EF^FG}|{AG^FG ^GA^AB c^cd=c}",
  "{BcB^A Bc^cd ^def^f}|{gag^f g^ga^a}[b)z]|{.d.e.d.^c .d.e.f.^f .g.^g.b.a}",
  "{.c.d.c.B .c.d.^d.e .f.^f.a.g}|{.B.c.B.^A .B.c.d.e .f.g.a.b}|[.c'z]{(_ba^g=g f_fe_e}",
  "{dc_cB _BA^G=G F_FE_E}|C)z!accent!c'z|!fermata!C4"
 ].join("|")
 lesson("Etiuda chromatyczna",54,"C","C ^C D",[
  ex(63,160,"C",3,study160,"Zmianę kierunku zagraj bez przerwania łuku.")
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
  ex(65,161,"Am",2,[
   "(A3/4{E})(E3/4{C})|(C3/4{E})(E3/4{A})|(A3/4{c})(c3/4{e})|(e3/4{a})(a3/4{c'})",
   "(c'3/4{e'})(e'3/4{c'})|(c'3/4{a})(a3/4{e})|(e3/4{c})(c3/4{A})|!fermata!A2"
  ].join("|"),"Skok wykonuj na końcu miary."),
  ex(65,162,"Am",4,"[.A.E.C.E .A.E.c.A]|[.e.c.a.e .c'.a.e'.c']|[.a.e'.a.c' .e.a.c.e]|[.A.c.E.A .C.E.A.c]|!fermata!A4","Skróć atak, zachowując swobodny wydech."),
  ex(65,163,"Am",4,[
   "[.A]({Bc def^g agfe dcBA}|[B)]({cd ef^ga bagf edcB}|[c)]({de f^gab c'bag fedc}",
   "[d)]({ef ^gabc' d'c'ba gfed}|[e)]({f^g abc'd' e'd'c'b agfe}|[.a).e.e'.c'].a/2z/2z",
   "[.e']({d'c' ba^gf efga bc'd'e'}|[.d')]({c'b a^gfe defg abc'd'}|[.c')]({ba ^gfed cdef gabc'}",
   "[.b)]({a^g fedc Bcde fgab}|[.a)]({^gf edcB ABcd efga}|[.^g)]({fe dcBA ^GAce}[a)z]"
  ].join("|"),"Po pierwszej ósemce zagraj resztę legato.")
 ],"O zmroku","A2[ce]c|d2A2|B^GEB|A3z",am,"Poprowadź linię do Gis i rozwiąż na A.","Zmień ostatni takt. Spróbuj odpocząć po pierwszej mierze.")
 lesson("a-moll · triole",66,"Am","A B c",[
  ex(65,164,"Am",4,"A3/4{B}c3/4{d}e3/4{^f}^g3/4{a}|=g3/4{=f}e3/4{d}c3/4{B}[Az]|B3/4{c}d3/4{e}^f3/4{^g}a3/4{b}|a3/4{=g}=f3/4{e}d3/4{c}[cz]|c3/4{d}e3/4{^f}^g3/4{a}b3/4{c'}|b3/4{a}=g3/4{=f}e3/4{d}[cz]|d3/4{e}^f3/4{^g}a3/4{b}c'3/4{d'}|c'3/4{b}a3/4{=g}=f3/4{e}[az]","Zagraj staccato, a potem legato."),
  ex(65,165,"Am",4,[
   "!mf!(3[(ABc)](3[(cde)](3[(ABc)](3[(cde)]|(3[(dcB)](3[(Bcd)](3[(cBA)](3[(ABc)]",
   "(3[(BA^G)](3[(GAB)](3[(A^G^F)](3[(FGA)]|(3[(^GA^A)]!<(!(3[.B.^c.^d]!<)!(e[E)z]|(3[(ABc)](3[(cde)](3[(ABc)](3[(cde)]",
   "(3[(Bcd)](3[(def)](3[(Bcd)](3[(def)]|(3[(edc)](3[(dcB)](3[(cBA)](3[(BA^G)]|(3[.A.c.d](3[.e.^f.^g]az"
  ].join("|"),"Poczuj cztery uderzenia pod triolami.")
 ],"Trzy do jednego","(3[ABc](3[cde]e2|(3[def](3[fed]A2|BE^GB|A2zz",am,"Na każdej grupie trzech nut wykonaj jeden ruch stopy.","Odpowiedz ćwierćnutami. Zacznij od H.")
 lesson("a-moll · długi łuk",68,"Am","A ^G A",[
  ex(66,166,"Am",3,[
   "!p!([A^GABcd]|[eABcde]|[fefgaf]|e2)z|[(fedc.B)z]|[(edcB.A)z]|[(A^GABcA]|[.B)z](.e.e)|([A^GABcd]|[eABcde]|[fefgaf]|e2)z",
   "[(e^de^fga]|b[ag^fe]|[^dcBA G^F]|E2)z",
   "!f![.c'z.ez.c'z]|!accent!b2z|[.az.cz.az]|!accent!a2z|[(d^cdef^g]|[a^gfed^c]|[d^cded=c]|[.B)z.gz.gz]",
   "!f![.c'z.ez.c'z]|!accent!b2z|[.az.cz.az]|!accent!a2z|[(d^cdef^g]|[a=gfed=c]|[.B)z.gz.Bz]|!accent!c2z",
   "!p![(E^F^GA.B)z]|[(ABcd.e)z]|[(e^f^ga.b)z]|[(abc'b.a)z]",
   "!f![(e'd'c'e'd'c']|[bagfed]|[cBAcBA]|[.e)z(edcB)]",
   "!p!([A^GABcd]|[eABcde]|[fefgaf]|e2)z|[(fedc.B)z]|[(edcB.A)z]|[(A^GABcA]|[.B)z](.e.e)|([A^GABcd]|[eABcde]|[fefgaf]|e2)z",
   "[(e'd'c'bag]|[fedcBA]|[.^G)z.Ez.ez]|!accent!A2z"
  ].join("|"),"Wzmacniaj stopniowo. Przy kolejnym wejściu oddziel krótki atak od łuku.")
 ],"Po zmroku","(Acd|fed|B^GE|A3)|czA|.d.f.a|^gBe|A3",am+" "+am,"Połącz pierwsze cztery takty i odpowiedz krótszym atakiem.","Odpowiedz fortepianowi nowym czterotaktowym łukiem.","waltz",3)
 const slowFox=[
  "!p!f2-[f(GAB)]|ee-[e(FGA)]|d2-[dE^F^G]|c2-[c(ABc)]",
  "f2-[f(GAB)]|ee-[e(FGA)]|d2-[d(Bdc]|A2)z[(^GA)]",
  "[(BE]B-[B)(BAB)]|c2-[c(cBc)]|d2-[dG]!fermata![gf]|e3[(^de]",
  "[f)fdd](B3/2[f)]|ee2A|(d3/2[c)](B[cE]"
 ].join("|")
 lesson("Martwe liście · zmiana pulsu",88,"Am","A c e",[
  ex(67,"Ćw. 167 · Allegretto","C",6,[
   "!p!(ABc)(ABc)|AcAB2B|(Bcd)(Bcd)|e6|(egf)(egf)",
   "egfd3|(Bdc)(Bdc)|BcAB2B|(ABcecB|A3B3)",
   "(ABc)!fermata!agf|e3-e2e|(fdcBcd)|e3-e2e|_e(ec)(cBA|B2)z(ABc)"
  ].join("|"),"Poczuj dwie grupy po trzy. Następnie przejdź do części slow-fox.",8),
  ex(67,"Ćw. 167 · slow-fox","C",4,[slowFox,"A2)[z(ABc)]",slowFox,"A)[(gf)]!fermata!a2"].join("|"),"Przenieś oddech na koniec zdania. Oba zakończenia są rozpisane.")
 ],"Jesienny spacer","FA2F|GB2G|EG2E|Ac2A","Dm7 G7 Cmaj7 Am7","Zagraj po dwa dźwięki na akord. Za drugim razem zmień tylko rytm.","Na Cmaj7 wybierz E i G, na Am7 wybierz A i C.")
 lesson("Kołysanka · miękkie wejścia",56,"Am","c e a",[
  ex(67,168,"C",4,[
   "!p!z2(ec|e4-|[e])z/2(d3/4{c}d3/4{e}c|A2E2-|E)z(ec)|dd3",
   "z(c3/4{A}c3/4{A}c|B4-|B)z!p!(ec|e4-|[e])z/2(d3/4{c}d3/4{e}c",
   "A2E2-|E2)zE|(G[EG]Ac|edc2|A4-|A)z3"
  ].join("|"),"Dwie pauzy na początku wyrównują przedtakt. Utrzymaj wiązania bez ponownego ataku.")
 ],"Późna godzina","(e2cA)|d3z|B2^GA|z4",am,"Graj piano. Po zakończeniu pozwól sekcji grać samej.","Zostaw cały ostatni takt ciszy.")
 lesson("d-moll · ruch w obu kierunkach",58,"Dm","D F A",[
  ...minor(68,"Dm","D"),
  ex(68,169,"Dm",3,"[(DF)(FA)(Ad)]|[(df)(fa)(ad')]|!accent!d'!accent!f!accent!a|[(d'a)(af)(fd)]|[(dA)(AF)(FD)]|D2z","Powtórz końcowy dźwięk każdej pary."),
  ex(68,170,"Dm",2,"[.D.A.F.d]|[.A.f.d.a]|[.f.d'.f.a]|[.d.f.A.d]|[.F.A.D.F]|!fermata!D2","Przygotuj kciuk na zmianę rejestru."),
  ex(68,171,"Dm",4,"(3[DEF](3[EFG](3[FGA](3[GAB]|(3[AB^c](3[Bcd](3[cde](3[def]|(3[efg](3[fga](3[gab](3[ab^c']|d'3z|(3[d'^c'b](3[c'ba](3[bag](3[agf]|(3[gfe](3[fed](3[ed^c](3[dcB]|(3[^cBA](3[BAG](3[AGF](3[GFE]|D3z","Akcentuj początki grup w pierwszej pętli."),
  ex(68,172,"Dm",4,[
   "({DEFG EFGA FGA=B AB^cd}|{=B^cde cdef defg efga}|{fgab gab^c'}[d')z]z",
   "({d'=c'_ba c'bag bagf agfe}|{gfed fed^c edc_B dcBA}|{cBAG BAGF AGFE}[D)z]"
  ].join("|"),"Przejdź płynnie przez kasownik i krzyżyk.")
 ],"Dym","[DF]A2F|[GB]d2B|[A^c]e2^c|dAFD",dm,"Zagraj riff nisko i powtórz w górze.","Przesuń pierwszą ósemkę albo zmień kierunek skoku.","guitar")
 lesson("e-moll · łuk i staccato",60,"Em","E G B",[
  ...minor(69,"Em","E"),
  ex(69,173,"Em",3,"[(EG)(GB)(Be)]|[(eg)(gb)(be')]|!accent!e'!accent!g!accent!b|[(e'b)(bg)(ge)]|[(eB)(BG)(GE)]|E2z","Rozdziel pary lekkim ruchem języka."),
  ex(69,174,"Em",2,"[.E.B.G.e]|[.B.g.e.b]|[.g.e'.g.b]|[.e.g.B.e]|[.G.B.E.G]|!fermata!E2","Utrzymaj długość wszystkich ataków."),
  ex(69,175,"Em",5,[
   "({EFGA Bc^de dcBA}[.G).F.Ez]|({FGAB c^def edcB}[.A).G.Fz]",
   "({GABc ^defg fedc}[.B).A.Gz]|({ABc^d efga gfed}[.c).B.Az]",
   "({Bc^de fgab agfe}[.d).c.Bz]|({c^def gabc' ^d'c'ba gfed}[e)z]"
  ].join("|"),"Graj w pięciu miarach. Zakończ łuk na pierwszej ósemce i pozostaw miejsce na pauzę."),
  ex(69,176,"Em",3,[
   "E3/4{F}G3/4{A}B3/4{c}|B3/4{e}d3/4{e}B3/4{A}|G3/4{B}A3/4{G}F3/4{E}|^D3/4{F}D3/4{F}[Bz]|G3/4{B}G3/4{B}e3/4{d}",
   "c3/4{e}c3/4{e}a3/4{g}|f3/4{g}f3/4{e}^d3/4{e}|^d3/4{c}B3/4{A}[Gz]|E3/4{F}G3/4{A}B3/4{c}|B3/4{c}B3/4{A}G3/4{F}",
   "G3/4{A}B3/4{c}^d3/4{e}|^d3/4{c}B3/4{A}[Gz]|g3/4{b}a3/4{g}f3/4{e}|c'3/4{b}a3/4{g}f3/4{e}|^d3/4{c}B3/4{A}G3/4{F}|[Ezez]z"
  ].join("|"),"Utrzymaj staccato przy rytmie punktowanym.")
 ],"Gitara w oknie","(EG).B.B|(Ac).e.e|(B^d).f.f|(eB)E2","Em7 Am7 B7 Em7","Podkreśl kontrast między łukiem a dwoma atakami.","Skopiuj artykulację gitary na innych wysokościach.","guitar",4,"guitar")
 lesson("g-moll · powrót do Fine",60,"Gm","G B d",[
  ...minor(70,"Gm","G"),
  ex(70,177,"Gm",4,"[(GD)(DG)(GB)(Bd)]|[(dg)(gb)(bd')(d'b)]|[(bg)(gd)(dB)(BG)]|!fermata!G4","Zachowaj lekkość przy zmianie kierunku."),
  ex(70,178,"Gm",2,"(3[.G.d.B](3[.g.d.B]|(3[.B.g.d](3[.b.g.d]|(3[.d.b.g](3[.d'.b.g]|(3[.g.B.d](3[.G.B.D]|G2","Skróć wszystkie nuty trioli."),
  ex(70,179,"Gm",4,"([G]{AB cde^f}[g).d.b.g]|([d']{c'b ag=f_e}[.d).c.B.A]|(G2g)z","Zakończ łuk na G."),
  ex(70,180,"Gm",6,[
   "!p!z4.B.c|(dc).B(A G).^F|!accent!G3-G([AG^FG]|.A)[(BAGA].B[(cBAG]|[^FGAF].D)z.d.e|(fe).d(c.B).A|B3-B([cBAB]|.e)[(fede].A)([dcBA]|G3-G) !mf!.A.B",
   "(c.B).A(A.G).F|F!accent!B2-B.c.d|!accent!(c[dcBA]B[cBAG]|A)D2z.a.b",
   "(c.b).a(a.g).f|f!accent!b2-b.c'.d'|!accent!(c'[d'c'ba]b[c'bag]|.a)!accent!d'2z[(c'bag]|.a)!accent!d'2z[(c'bag]|.a)!accent!d'2.a!accent!d'2|.a!fermata!d'2z.B.c",
   "(dc).B(A G).^F|!accent!G3-G([AG^FG]|.A)[(BAGA].B[(cBAG]|[^FGAF].D)z.d.e|(fe).d(c.B).A|B3-B([cBAB]|.e)[(fede].A)([dcBA]|G3-G)z2"
  ].join("|"),"Policz cztery ósemki przed wejściem. Zagraj powrót D.C. aż do Fine.",8)
 ],"Na rogu","GBd2|c2Gz|A^FAc|GBd2",gm,"Zapamiętaj pierwszy takt i przywróć go na końcu.","Zmień przedostatni takt, potem wróć do tematu.")
 lesson("h-moll · od niskiego H",58,"Bm","B, D F",[
  ...minor(71,"Bm","B,"),
  ex(71,181,"Bm",3,"[.B,.D(FD).F.B]|[.F.B(dB).d.f]|[.b.f(df).d.B]|[.d.B(FB).F.D]|!fermata!B,3","Oprzyj pierwszą nutę na stabilnym wydechu."),
  ex(71,182,"Bm",4,"[(B,F)(DB)(FB)(df)]|[(bd)(fB)(dF)(DB,)]|!fermata!B,4","Domknij dolne klapy przed atakiem."),
  ex(71,183,"Bm",3,[
   "!p!({Bcde fgfd}[B)z]|({efga gfge}[b)z]|({cdef gfed}[c).g]",
   "!accent!{(edcB)(edcB)}[.c z]|({Bcde fgfd}[B).b]|({agfg agfe}[f).B]",
   "{dcde fABc defg}|({agfe dcB^A}[B)z]",
   "({F^G^AB cdcA}[F)z]|({Bcde fgfd}[B)z]|({^ABcd efed}[c)z]|({Bcde fgfd}[B)z]",
   "({F^G^AB cdef}[ef)]|{.b.d.f.b .=a.=c.f.a .g.B.e.g}|({fgfb agfe dcB^A}|B)zz",
   "({F^G^AB cdcA}[F)z]|({Bcde fgfd}[B)z]|({^ABcd efed}[c)z]|({Bcde fgfd}[B)z]",
   "({F^G^AB cdef}[ef)]|{.b.d.f.b .=a.=c.f.a .g.B.e.g}|({fgfb agfe dcB^A}|B)[bz]z"
  ].join("|"),"Stopniowo poszerzaj łuk do całej frazy. Wykonaj oba zakończenia.")
 ],"Dwa piętra","B,DF2|EGB2|F^Ace|Bdf2","Bm7 Em7 Gb7 Bm7","Sprawdź intonację H w obu oktawach.","Odpowiedz wysoko, wróć do dolnego rejestru.")
 lesson("c-moll · Allegro",60,"Cm","C E G",[
  ...minor(72,"Cm","C"),
  ex(72,184,"Cm",3,"[(CEG)(EGc)]|[(Gce)(ceg)]|[(c'ge)(gec)]|[(ecG)(cGE)]|!fermata!C3","Połącz po trzy szesnastki.",8),
  ex(72,185,"Cm",2,"[.C.G.E.c]|[.G.e.c.g]|[.c'.e.g.c]|[.e.G.c.E]|!fermata!C2","Utrzymaj krótki dół bez przyciskania stroika."),
  ex(72,186,"Cm",3,[
   "!p!c3/4{d}e3/4{f}g3/4{a}|g3/4{c'}b3/4{a}g3/4{f}|e3/4{g}f3/4{e}d3/4{c}|=B3/4{c}d3/4{B}[Gz]",
   "^F3/4{=A}G3/4{=B}d3/4{G}|_A3/4{G}F3/4{E}D3/4{C}|=B,3/4{C}[D z]!accent!G",
   "c3/4{d}e3/4{f}g3/4{a}|g3/4{a}g3/4{f}e3/4{d}|c3/4{g}f3/4{e}d3/4{c}",
   "=B3/4{d}[G]z/4{(g}c'3/4{b}|a3/4{c'}[f)]z/4{(f}a3/4{g}|f3/4{b}[e)]z/4{(B}e3/4{d}|c3/4{=B}[c)]z/4{(F}A3/4{D}|F[Ez]!accent!G)",
   "(G3/4{^F}G3/4{=B}d3/4{A}|G3/4{^F}G3/4{c}e3/4{A}|=B3/4{g}a3/4{g}f3/4{e}|d3/4{c}=B3/4{A}[G)z]",
   "c3/4{d}e3/4{f}g3/4{a}|g3/4{a}g3/4{f}e3/4{d}|c3/4{g}f3/4{e}d3/4{c}",
   "=B3/4{d}[G]z/4{(g}c'3/4{b}|a3/4{c'}[f)]z/4{(a}[gf]|e3/4{g}[c)]z/4{(c}a3/4{g}|f3/4{e}d3/4{e}d3/4{c}",
   "=B3/4{A}G3/4{F}E3/4{D}|C)(C3/4{D}E3/4{F}|G3/4{^F}G3/4{=A}=B3/4{G}|c3/4{=B}c3/4{d}e3/4{f}",
   "g3/4{^f}g3/4{=a}=b3/4{g}|[c')z](e'3/4{d'}c'3/4{a}",
   "g3/4{a}g3/4{f}e3/4{d}|c3/4{d}e3/4{d}c3/4{A}|G3/4{A}G3/4{F}E3/4{D}|C)zc|!fermata!c3"
  ].join("|"),"Dodaj tempo dopiero po trzech równych powtórzeniach.")
 ],"Coraz bliżej","CEGz|FAcz|G=Bdz|cegz|ceGz|AcFz|=BdGz|c3z","Cm7 Fm7 G7 Cm7 Cm7 Fm7 G7 Cm7","Utrzymaj krótki motyw przy narastaniu zespołu.","Zostaw czwartą miarę na oddech.","rise")
 lesson("fis-moll · szczyt frazy",52,"F#m","F A c",[
  ...minor(73,"F#m","F"),
  ex(73,187,"F#m",2,[
   "!p!z3/2{(FG}|{ABcd cfed}|{cBAB}[.c)]{(FG}|{AGFA GF^EG}|F)[z]{(FG}",
   "{ABcd cfed}|{cBAB}[.c)]{(cd}|{efec BcBE}|A)[z]{(C^D}",
   "{^EFGA Bc^d^e}|{fgaf}[.c')]{(C^D}|{^EFGA Bc^d^e}|f3/2){(B,C}",
   "{^DEFG ABc^d}|{efga}[.b)]{(Bc}|{^dBcd efga}|[b]{^ac'}[.b)]{(^AB}",
   "!accent!=c[.B)]{(^AB}|!accent!=c[.B)]{(^AB}|!accent!d[.c)]{(^Bc}|d[c)]{(FG}|{ABcd cfed}",
   "{cBAB}[.c)]{(cd}|{efec BcBE}|A)[z]{(AB}|{cdcd ca gf}|{edcB}[c)]{(fg}",
   "{agfa gf^eg}|{fgaf ^efge}|{fgaf ^efge}|[f)z]{(c'd'c'a}",
   "{fgfd cdcA)}|{(FGFC)(FGFC)}|{(FGFC)(FGFC)}|[Fzfz]|!fermata!F2"
  ].join("|"),"Przedtakt po sześciu szesnastkach ciszy. Przygotuj zmianę kierunku.")
 ],"Widok z góry","F[Ac]f2|efba|g2^ec|A2F2","Gbm7 Bm7 Db7 Gbm7","Zaplanuj jedno wysokie H i odpręż powrót.","Zacznij powyżej Cis i zejdź spokojnie do Fis.")
 levels.at(-1).items[2].hint="Sprawdź klapę wysokiego Fis. Jeśli jej nie masz, przećwicz dolną oktawę. Porównaj wariant chwytu na s. 73."
 lesson("f-moll · skoki i zakończenia",52,"Fm","F A c",[
  ...minor(74,"Fm","F"),
  ex(74,"Ćw. 188 · 2/4","Fm",2,[
   "[(FC)(CF)]|[(AF)(FA)]|[(cA)(Ac)]|[(fc)(cf)]|[(af)(fa)]|[(c'a)(ac')]|!fermata!f'2",
   "[(c'f')(f'c')]|[(ac')(c'a)]|[(fa)(af)]|[(cf)(fc)]|[(Ac)(cA)]|[(FA)(AC)]",
   "[(FC)(CF)]|[(AF)(FA)]|[(cA)(Ac)]|[(fc)(cf)]|[(af)(fa)]|[(c'a)(ac')]|!fermata!f'2",
   "[(c'f')(f'c')]|[(ac')(c'a)]|[(fa)(af)]|[(cf)(fc)]|[(Ac)(cA)]|[(FA)(AC)]|F2"
  ].join("|"),"Graj po dwa dźwięki na łuku."),
  ex(74,"Ćw. 188 · 3/4","Fm",3,[
   "[FCAFcA]|[fcafc'a]|f'3|[c'f'ac'fa]|[cfAcFA]|F3",
   "[FCAFcA]|[fcafc'a]|f'3|[c'f'ac'fa]|[cfAcFA]|F3",
   "[FCAFcA]|[fcafc'a]|f'3|[c'f'ac'fa]|[cfAcFA]|F3"
  ].join("|"),"Trzy przebiegi. Najpierw połącz nuty parami od drugiej ósemki, następnie zagraj krótko pierwszą i połącz pozostałe. Na koniec połącz pierwsze cztery i skróć dwie ostatnie."),
  ex(74,189,"Fm",2,[
   "({FGAB cBAG})|[.F]{.f.f}[.Fz]|({GABc dcBA})|[.G]{.g.g}[.Gz]|({ABcd =edcB})|[.A]{.a.a}[.Az]",
   "({Bcd=e fedc})|[.B]{.b.b}[.Bz]|({cd=ef gfed})|[.c]{.c'.c'}[.cz]|({d=efg agfe})|[.d]{.d'.d'}[.dz]",
   "({=efga bagf})|[.=e]{.=e'.e'}[.ez]|({fgab c'bag})|[.f]{.f'.f'}!fermata!f'|({f'_e'_d'c' bc'd'e'}|[.f')]{.f.f}[.f'z]",
   "({e'd'c'b abc'd'}|[.e')]{.e.e}[.e'z]|({d'c'ba gabc'}|[.d')]{.d.d}[.d'z]|({c'bag fgab}|[.c')]{.c.c}[.c'z]|({bagf efga}",
   "[.b)]{.B.B}[.bz]|({agfe defg}|[.a)]{.A.A}[.az]|({gfed cdef}|[.g)]{.G.G}[.gz]|({fedc BAG=E)}|[.F]{.C.C}[.Fz]"
  ].join("|"),"Oddziel powtórzenia w górnym rejestrze.")
 ],"Wahadło","FAzz|Bcdf|gecB|F3z","Fm7 Bbm7 C7 Fm7","Porównaj krótki motyw i długą odpowiedź.","Zagraj cztery ćwierćnuty, potem jeden długi ton.","smooth",4,"bass")
 lesson("cis-moll i gis-moll",54,"C#m","C E G",[
  ...minor(75,"C#m","C"),...minor(75,"G#m","G")
 ],"Dwa cienie","CEGz|G^Bdz|GBdz|cGEz","Dbm7 Ab7 Abm7 Dbm7","Przenieś pierwszą tercję z Cis na Gis.","Wróć od Gis do Cis, zachowując rytm.")
 lesson("b-moll i es-moll",54,"Bbm","B, D F",[
  ...minor(75,"Bbm","B,"),...minor(75,"Ebm","E")
 ],"Dwa brzegi","B,DFz|=AF=Az|EG_Bz|FDB,z","Bbm7 F7 Ebm7 Bbm7","Zachowaj odległości po przeniesieniu na Es.","Odpowiedz od Es i wróć do niskiego B.")
 lesson("Tango i wolna piosenka",62,"D","F A B",[
  ex(76,190,"C",2,[
   "!mf!({ec'ba gfe^d}|e3/4{c}A)|({eagf ec d^d}|ed)|{B}[c]{^c}!accent!d",
   "{c}[d]{^d}!accent!e|([^d]{^ga}[c']{ba}|be)|({ec'ba gfe^d}|e3/4{c}A)",
   "({^c}[e]{g}[ _b]{a^g}|a2)|!p!{f}[d]{e}[fa]|(3[eab]c'|{b}[c']{^c'}d'3/4{^g}|[a]{z(e ^f^gab}",
   "c'a-|[a)c']b3/4{a}|fd-|d2|b^g-|[^gf]e3/4{^d}",
   "e2-|ez|^ce-|[eg]_b3/4{a}|gf-|f2|^d^f-|[^fa]c'3/4{b}",
   "a^g-|[^g]{zE ^F^GAB}|cA-|[Ac]B3/4{A}|FD-|D2|B^G",
   "[zcAg]|e2-|[ez]!f!(E/8^D/8E/8^F/8^G/8A/8B/8c/8)|(d3/4{B}d)|[z]({E^F}[^G]{AB})|(c3/4{A}c)",
   "[z]({Bc}[e]{cA}|FE)|[z]({^AB}[f]{ec}|[A]{zC EAc e}|[f)]{zA c e a c'}|!fermata!^c'2"
  ].join("|"),"Zaakcentuj początek łuku. Najpierw zwolnij przed grupą ośmiu trzydziestodwójek, potem wróć do równego pulsu."),
  ex(76,191,"D",4,[
   "z3/2[F](B[cd])|ff-f3/2[(F]|[Bdfa gfag)]|(3[(gag]f3-|f3/2)[F](B[df])",
   "({efe^d}e2-[e)B]|[ddee ffee]|d(3[(cdc)]B2",
   "zz/2[F](B[cd])|ff-f3/2[(F]|[Bdfa gfag)]|(3[(gag]f3-|f3/2)[F](B[df])",
   "({efed}e2-[e)d]|[ddee ffee]|d(3[(cdc)]B2-",
   "B2z2|b3/2[f]f2-|f3/2[gabag]|[geef]g2-|g4|a3/2[e]e2-",
   "e3/2[fga]!fermata![ba]|[gf f^e]f2-|f[z(dedef]|c4-|c)[zF](B[cd])",
   "ff-f3/2[(F]|[Bdfa gfag)]|(3[(gag]f3-|f3/2)[F](B[df])",
   "({efed}e2-[e)B]|[ddee ffee]|d(3[(cdc)]B2-|B3/2[F](B[cd])",
   "gg2-[g(=c]|[defg abag]|bb3-|b4-|b)z3"
  ].join("|"),"Dopełnij przedtakt ciszą. Zmień atak na miękki. Utrzymaj długie dźwięki aż do końca wiązania.")
 ],"Ostatni tramwaj",".D[.F.A]d2|.B[.A.G]F2|(DFAd)|(BAGF)","D6 G6 D6 G6","Zamień krótkie wejścia na łuk.","Powtórz myśl z tanga dwukrotnie dłuższymi nutami.","tango")
 lesson("Beguine i rubato",60,"Eb","G B e",[
  ex(77,192,"Eb",4,[
   "!p!z!tenuto!G!tenuto!e!tenuto!e|c2(3eef|g2(3gec|f4-|f!tenuto!A!tenuto!f!tenuto!f|d2(3ffe|d2(3=Bee",
   "c4-|[cz](c=eg|!f!b4-|b)(gb3/2[a)]|[g]f3/2-f2-",
   "[fz](Bdf|a4-|a)(=Ba3/2[g)]|g4-|g!p!Gee",
   "c2(3eef|g2(3gec|f4-|f!tenuto!A!tenuto!f!tenuto!f|d2(3ffe|d2(3=Bee",
   "c4-|cz[(gecG)]|A2-[A(FGA)]|(c3/2[=B]e3/2[d)]|[c]G3/2-G2-",
   "Gz[(gecG)]|B2-[B(Bdf)]|(b3/2[a]g3/2[f)]|[a]g3/2-g2-|[gz]!p!Gee",
   "c2(3eef|g2(3gec|f4-|f!tenuto!A!tenuto!f!tenuto!f|d2(3ffe|d2(3=Bee",
   "c4-|cz!pp!(3=Bee|c4-|cz(3=Bf=e|!f!g3/2[c cccc]|c!p![.C.C].Cz"
  ].join("|"),"Wejdź po pauzie. Powrót od znaku i przejście do kody są już rozpisane."),
  ex(78,193,"F",4,[
   "[z(A]a-(3[agf](3[efg]|(3[feb-](3[ba^g]a!fermata!^c)",
   "[dz]z|z2",
   "!p!A2-|[A]{^GA}!accent![f]{ed}|A2-|[Az]z|A2-|[A]{^GA}!accent![f]{ed}|B2-|[B]E/4F/8G/8A/8B/8c/8d/8e/8f/8g/8a/8",
   "b2-|(3[ba_a](3[gfe]|a2|_a2|g2-|(3[gfe](3[d^cd]|f2-|{fAcA d^cfe}",
   "!p!A2-|[A]{^GA}!accent![f]{ed}|A2-|[Az]z|A2-|[A]{^GA}!accent![f]{ed}|B2-|[B]E/4F/8G/8A/8B/8c/8d/8e/8f/8g/8a/8",
   "!f![bg]{d'_d'bg}|[af]{d'^c'e'd'}|[ge]{bad'b}",
   "(a/8^g/8a/8d'/8_d'/8b/8a/8_a/8g/8f/8e/8_d/8d/8B/8A/8_A/8)|(G/8^F/8G/8A/8B/8A/8B/8c/8d/8^c/8e/8d/8=c/8B/8A/8G/8",
   "F/8E/8F/8G/8A/8F/8G/8A/8d/8^c/8d/8e/8f/8e/8g/8f/8|e/8^d/8e/8a/8g/8f/8e/8d/8^c/8B/8A/8G/8F/8E/8D/8^C/8|[D)z]z"
  ].join("|"),"Wstęp ćwicz swobodnie. Po dwóch taktach przejdź z 4/4 na 2/4 i pilnuj równego pulsu tanga.")
 ],"Swobodne wejście","G2B2|e3z|[GB]e2d|B2Gz","Eb6 Ab6 Bb7 Eb6","Zacznij sam, potem wejdź razem z basem.","Powtórz motyw w stałym pulsie.","tango")
 lesson("Papużka · samba",66,"Eb","G A B",[
  ex(78,194,"Eb",2,[
   "z{z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({=BGBd gfed}|.e){z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({=BGBd ^fged}|c2)",
   "({B=ABc ^cdfa}|[g).e]z|({B=ABc ^cdfb}|[g)z]z",
   "({G^FG=A B=Bdf}|[e.c)]z|({c=Bcd fedc}|[g)z]{z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({=BGBd gfed}|e){z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({AG^FG A=AB=B}|c)[zG]",
   "{.=e(G^FG).g(GFG)}|{.f(G^FG =AGFG)}|{.d(G^FG).f(GFG)}|{.=e(G^FG  =AGA=B)}",
   "({cd=ef g=ac'=b}|f){z(G=A^A}|{=Bcd=e g=b=ag}|=e)[zG]",
   "{.=e(G^FG).g(GFG)}|{.f(G^FG =AGFG)}|({fG=Bd =adfa}|^g){z(=e^fg}",
   "{=a^ga=b c'gd'c'}|=a3/2){(g=e}|{dc=B=A GF=ED}|[C)z]{(G^GAB)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({=BGBd gfed}|.e){z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({=BGBd ^fged}|c2)",
   "({B=ABc ^cdfa}|[g).e]z|({B=ABc ^cdfb}|[g)z]z",
   "({G^FG=A B=Bdf}|[e.c)]z|({c=Bcd fedc}|[g)z]{z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({=BGBd gfed}|e){z(G^FG)}",
   "{.c(G^FG).e(GFG)}|!accent![dg]{z(G^FG)}|({AG^FG A=AB=B}|c)[zz]"
  ].join("|"),"Zacznij po pięciu szesnastkach ciszy. Powrót od znaku do Fine jest rozpisany w nutach.")
 ],"Prześwity","z[GB]e2|z[Ac]f2|z[Bd]f2|[eB]G2z","Eb6 Fm7 Bb7 Eb6","Zagraj pierwsze trzy odpowiedzi po pauzie.","Wypełnij przerwy krótkimi parami ósemek.","samba",4,"drums")


 const G="G6 C6 D7 G6",C="C6 F6 G7 C6",D="D6 G6 A7 D6"
 lesson("Krótka przednutka",60,"C","G A B",[
  ex(79,195,"C",3,[
   "[.cz]<B>[cz]<B>[cz]|[.ez]<^d>[ez]<d>[ez]|[.gz]<^f>[gz]<f>[gz]|[.ez]<^d>[ez]<B>[cz]",
   "e[.g.f.e.d]|[.cz]<^c>[dz]<c>[dz]|[.Gz]<^F>[Gz]<F>[Gz]|!fermata!c2z"
  ].join("|"),"Po każdej pauzie wracaj na czas. Przednutkę graj lekko."),
  ex(79,196,"C",2,[
   "c<^d>e|<^f>g<B>c|<^d>[ee]<B>[cc]|<^d>e[fe]|c<^d>e|<^F>G<B>c",
   "<^d>[ec]<d>[ec]|[g]<B>[cz z]|[g]<g>[f]<f>[e]<e>[d]|<d>[c]<c>[B]<B>A|[f]<f>[e]<e>[d]<d>[c]",
   "<c>[B]<B>[A]<A>G|[e]<e>[d]<d>[c]<c>[B]|<B>[A]<A>[G]<G>F|[E]<D>[C]<F>[E]<A>[G]|<f>[e]<A>[G]<d>[cz]"
  ].join("|"),"Zagraj najpierw główne dźwięki. Dodaj przednutki przy powtórzeniu."),
  ex(79,197,"C",6,[
   "<d>cGc<g>ece|<a>gec<A>GEC|<g>fdB<A>GBd|<^d>eee<d>eee",
   "<^d>e<d>e<d>e<d>e<d>e<d>e|<B>ccc<B>ccc|<B>ccc<B>c<B>c<B>c|<e>gggc2z",
   "ecc<d>cBA|AGF<A>GGG|<B>AAA<c>_BBB|<d>ccc<f>eee",
   "<g>fff<a>ggg|<b>c'3-c'zz|C<F>EC<A>GEG|<B>c<^d>e<^f>g!fermata!c'3"
  ].join("|"),"Policz dwie grupy w każdym takcie. Nie opóźniaj czwartej ósemki.",8)
 ],"Mały ukłon","Gce2|Acf2|Bd<e>d2|c3z",C,"Zagraj krótko E przed drugim D.","W pierwszej pętli pomiń ozdobę. W drugiej dodaj jedną przednutkę.")
 lesson("Przednutki w ruchu",62,"D","A B d",[
  ex(80,198,"C",2,[
   "<^d>[ee]<B>[cc]|<=F>[GG]E|<E>[=F]<E>[F]D|<^G>[A]<G>[A]=G",
   "<^d>[e]<d>[e]<B>[c]<B>[c]|<A>[G]<A>[G]E|<A>[GB]<^f>[gB]|c-[cz]",
   "<A>{G^FGA}G|<c>{B^ABc}B|<e>{d^cde}<e>{d=cBA}",
   "<A>{GABA}[GD]|<A>{G^FGA}G|<c>{B^ABc}B|<e>{d^cde}<e>{d=cBA}|[G]<^f>[g]<f>[gz]",
   "<^d>[ee]<B>[cc]|<=F>[GG]E|<E>[=F]<E>[F]D|<^G>[A]<G>[A]=G",
   "<^d>[e]<d>[e]<B>[c]<B>[c]|<A>[G]<A>[G]E|<A>[GB]<^f>[gB]|c-[cz]"
  ].join("|"),"Wracaj z przednutki od razu do równego pulsu. Po D.C. zakończ na Fine."),
  ex(80,199,"D",4,[
   ".f<ab>(a.f)<ab>(a|[.f).d.B.A .F.G.A.B]|.A<ef>(e.A)<ef>(e|[.c).e.c.A].F[z(d]",
   ".f)<ab>(a.f)<ab>(a|[.f).e.d.B .A.F.A.d]|.c<ef>(e.c)<ef>(e|[.f).e.d.^G]Az|.a<ab>(a.=g)<ga>(g",
   "[.f).F.A.d]fz|.g<ga>(g.c)<ef>(e|[.d).a.f.d]Az|._B<d_e>(d.B)<de>(d|[.A).F.d._B]Az",
   "._B<d_e>(d.B)<de>(d|[._B).d.G.B]dz|.=B<GA>(G.d)<B=c>(B|g)<ga>(gf)<fg>(f|e)<ef>(e_e)<e=f>(e",
   "[.d).c.d.=c]Bz|.B<GA>(G=c)<AB>(A|^c)<AB>(Ad)<Bc>(B|e)<cd>(cf)<de>(d|b)<ag>[.f.e]dz",
   ".a<gf>[.e.d]cz|.g<ed>[.c.B]Az|.g<ed>[.c.B].A<GF>[.E.D]|.C<EF>G<GA>B<cd>[.e.g]",
   ".f<ab>(a.f)<ab>(a|[.f).d.B.A .F.G.A.B]|.A<ef>(e.A)<ef>(e|[.c).e.c.A].F[z(d]",
   ".f)<ab>(a.f)<ab>(a|[.f).e.d.B .A.F.A.d]|.B<de>[.d.B].c<ef>[.e.c]|.d<fg>a<ab>.d'z"
  ].join("|"),"Oba małe dźwięki zagraj na jednym oddechu przed A.")
 ],"Odpowiedź gitary","Adf2|Bdg2|A<cd>e2c|<ed>d3z",D,"Zagraj temat prosto. Ozdób tylko powrót.","Odpowiedz gitarze, przechodząc przez Cis i D do E.","guitar",4,"guitar")
 lesson("Grupy przednutek i mordent",58,"G","G B d",[
  ex(81,200,"C",2,[
   "[cz]<Bc>[dc]|[Bz]<^AB>[cB]|[Az]<^GA>[BA]|G<^f>g",
   "<Bc>[cG]<Bc>[eG]|<de>[fG]<ef>[gG]|<de>[fG]<Bc>[eG]|<AB>[dG]c"
  ].join("|"),"Prowadź palce blisko klap między grupami."),
  ex(81,201,"C",4,[
   "<^cde>(ec)<^fga>(ge)|<def>(fd3/4){.f}B2|<^def>(ec)<^fga>(a^f)|<^efg>([gBdA]G)z",
   "<^cde>(ec)<^fga>(ge)|<def>(fd3/4){.f}B2|<Bcd>(cA)<^GAB>(A^F)|<^EFG>([G^ABd]g2)",
   "<efg>(fdB3/4){.d}G|<^gab>(bfd3/4){.f}B|<^fga>g<=efg>f<^cde>d<^AB=c>[B=A]|(G3/2[A])[(Bc^cd)]",
   "<^cde>(ec)<^fga>(ge)|<def>(fd3/4){.f}B2|<^def>(ec)<efg>(fd)|<^fga>(ge)<^gab>a2",
   "<^fga>([gecA Gceg])|<e=fg>([fdBA GBdf])|<^fga>([gecA Gceg])|<efg>([fdBd]c2)"
  ].join("|"),"Zmniejsz nacisk kciuka przy przejściu do wyższej grupy."),
  ex(81,"Ćw. 202 · wykonanie mordentu","G",2,[
   "<de>[dBge]|<de>[dBge]|<de>[dB]<cd>[cA]|<Bc>[BA]G",
   "<de>[dBge]|<de>[dBge]|<de>[dA]<cd>[cF]|[G]{Bd}[gz]"
  ].join("|"),"Szybko wróć z E na D. Zapis pętli rozwija znak mordentu.")
 ],"Zawahanie","B2d2|e4|<de>d3z|G3z",G,"Rozpocznij mordent na D, dotknij E i wróć na D.","Po długiej frazie odpowiedz jednym ozdobionym D.")
 lesson("Obiegnik · Gawot",56,"G","D E F",[
  {...bookPart(82,"Obiegnik · wykonanie","C",4,"(c{dcBc}e)z|(c{Bcdc}e)z","Zagraj najpierw powoli. W drugim takcie zacznij ozdobę od dolnego sąsiada.",8),signature:"2/4"},
  ex(82,203,"G",4,[
   "!p!z2z/2[DEF]",
   "<GA>([GFGB])<B>[fzez]|!accent!(e2-[edcA)]|(.E.F)<F>[BzAz]|!accent!D2-[D(DEF)]",
   "<GA>([GFGB])<B>[fzez]|!accent!^d2-[de^ef]|[.^az.^gz.ez.^cz]|[.Bz]!accent!d[c(DEF)]",
   "<GA>([GFGB])<B>[fzez]|!accent!(e2-[edcA)]|(.E.F)<F>[BzAz]|!accent!D2-[D(DEF)]",
   "<GA>([GFGB])<B>[fzez]|!accent!(e2-[edcA)]|(.E.F)<F>[BzAz]|G3z",
   "!p!{.B.B.B.B}[.B.^A .B.c.G.=A]|{.B.B.B.B}[.B.^A .B.c.G.=A]|{.B.B.B.B}[.B.c]{.d.d.d.d}[.d.^d]|{.e.e.e.e}[.e.=d.c.B.^A.B]",
   "{.B.B.B.B}[.B.^A .B.c.G.=A]|{.B.B.B.B}[.B.^A .B.c.G.=A]|{.B.B.B.B}[.B.c]{.d.d.d.d}[.d.^d]|{.e.e.e.e}[.e.f]!accent![gDEF]",
   "<GA>([GFGB])<B>[fzez]|!accent!(e2-[edcA)]|(.E.F)<F>[BzAz]|!accent!D2-[D(DEF)]",
   "<GA>([GFGB])<B>[fzez]|!accent!^d2-[de^ef]|[.^az.^gz.ez.^cz]|[.Bz]!accent!d[c(DEF)]",
   "<GA>([GFGB])<B>[fzez]|!accent!(e2-[edcA)]|(.E.F)<F>[BzAz]|!accent!D2-[D(DEF)]",
   "<GA>([GFGB])<B>[fzez]|!accent!(e2-[edcA)]|(.E.F)<F>[BzAz]|G3z"
  ].join("|"),"Wyrównaj przedtakt ciszą. Zagraj przednutki na jednym strumieniu powietrza. Powrót do Fine jest już rozpisany.")
 ],"Dwie kadencje","dBc2|G3z|dB<dcBc>c2|G3z","D7 G6 D7 G6","Porównaj obie kadencje. Sprawdź moment wejścia na G.","Zachowaj rytm końcowy mimo obiegnika.")
 lesson("Tango · ozdoby i triole",58,"D","F G A",[
  ex(83,204,"D",2,[
   "!p!(3[(.F.F.F)]<F>[GF]|A3/2{(de)}|f3/4{c}<e>[dB]|G3/2{(GA)}|B3/4{c}[ed]|<de>[dc]([c]{eB}|d3/4){A}[cG]",
   "[cA-Ad]|(3[(.d.c.B)][cB]|[dF]<G>(3[F^EF]|(3[GBd][cB]|d3/2[f]",
   "(3[(.f.e.c)][dB]|[ec](3[ABc]|(3[edc][cB]|Az",
   "(3[(.F.F.F)]<F>[GF]|A3/2{(de)}|f3/4{c}<e>[dB]|G3/2{G^A}|B3/4{c}[ed]|[dcz]{^A^B}|c3/4{d}[fe]|[cdzd]",
   "(3[cef][eB]|d3/2[d]|(3[cef][eB]|d3/2[d]|(3[Bcd][BF]|^A3/2[A]",
   "(3[^G^AB][AG]|c3/2[^A]|(3[Bc^e]<^de>[^dc]|^A3/2[A]|!tenuto!B!tenuto!B|(3[^AB^B](3[c]<^e>[^dc]",
   "(3[Bc^e]<^de>[^dc]|^A(3[=AdB]|(3[AGd][^Ec]|F(3[FAG]|(3[FEB][E^E]",
   "(3[(.F.F.F)]<F>[GF]|A3/2{(de)}|f3/4{c}<e>[dB]|G3/2{(GA)}|B3/4{c}[ed]|<de>[dc]([c]{eB}|d3/4){A}[cB]",
   "[B]A[d]|d-(3[dde]|(3[g=f=c]<A_B>(3[AG=F]|_B-(3[BB^c]|(3[ed^E](3[F]<A>[GF]",
   "(3[FGA][GF]|(3[FBF][E]!fermata![z]|(3[zGF][F]!fermata![E]|[D]{z(A}a)|z3/4{(A}a)|!pp!f2|d'2"
  ].join("|"),"Utrzymaj napięcie pauz między frazami. W pętli ćwicz równo, później samodzielnie dodaj zwolnienia.")
 ],"O pół kroku","(3[DEF]A2F|G2B2|z<GA>c2A|d3z",D,"Zaczekaj do końca drugiego taktu i policz jeszcze jedną miarę.","Odpowiedz po pełnej frazie fortepianu.","tango")
 lesson("Etiuda · przejście do Trio",60,"G","B A G",[
  ex(84,"Ćw. 205 · wykonanie","G",2,[
   "!mf!<de>([d]{BG DGBe})|<de>([d]{BG DGBe})|<de>([d]{Bd})<ga>([g]{fe})|<fg>[fe]c",
   "<cd>([c]{AF DFAd})|<cd>([c]{AF DFAd})|<cd>([c]{Ac})<fg>([f]{ed})|<ef>[ed]B",
   "<de>([d]{BG DGBe})|<de>([d]{BG DGBe})|<de>([d]{Bd})<ga>([g]{fg})|<ab>[ag]e",
   "<ef>[e]{.^d.e .a.^g.a.^a}|<bc'>[b]{.a.g .f.a.g.e}|[.d](3{cdc}{BcBA}|[Gz]z",
   "!f!<AB>[A^c]({e^de^e}|[fd)]<de>[d]{.c.B}|{.A(a^ga ga=ge}|{.Aa^ga gafd)}",
   "!f!<AB>[A^c]({e^de^e}|[fd)]<de>[d]{.c.B}|{.A(a^ga =gaea}|[d)z]z",
   "!mf!<de>([d]{BG DGBe})|<de>([d]{BG DGBe})|<de>([d]{Bd})<ga>([g]{fe})|<fg>[fe]c",
   "<cd>([c]{AF DFAd})|<cd>([c]{AF DFAd})|<cd>([c]{Ac})<fg>([f]{ed})|<ef>[ed]B",
   "<de>([d]{BG DGBe})|<de>([d]{BG DGBe})|<de>([d]{Bd})<ga>([g]{fg})|<ab>[ag]e",
   "<ef>[e]{.^d.e .a.^g.a.^a}|<bc'>[b]{.a.g .f.a.g.e}|[.d](3{cdc}{BcBA}|[Gz]z"
  ].join("|"),"Rozwiń mordent. Odsłuch zawiera powrót do Fine. Potem otwórz Trio."),
  ex(84,"Ćw. 205 · Trio","G",2,[
   "!p!<^F>[Gz]<^G>[Az]|<c>[e]({ed cBAG})|({EGce}[g)^g]|[aB]!accent!B|<E>[Fz]<^F>[Gz]",
   "<e>[f]({fe dcBA})|({GABd})[ag]|({^fg^de}[c)z]|<=F>[Gz]<^G>[Az]|<c>[e]({ed cBAG})",
   "{(_BA^GA)}[.g.a]|<ga>[gf]f|({^GAGA GAcA})|({^FGFG FGcA})|({GBdf})[.a.g]|({c'age}[c)z]"
  ].join("|"),"W Trio zmień dynamikę i skróć przednutki. Prowadź wydech przez cały łuk.")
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
   return {...bookPart(page,"Ćw. "+id+" · "+name(first)+"–"+name(second),"C",4,music,
    "Rozpisany tryl w wolnym tempie. "+tip+" Diagramy pokazują podstawowe chwyty obu dźwięków. Przy szybkim trylu stosuj ruch opisany powyżej."),fullStudy:true}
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
