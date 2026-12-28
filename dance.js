// Rozdziały 12–13. W zapisie skrótowym [] oznacza ósemki, {} szesnastki.
// Przykłady z podręcznika są osobnymi pętlami. Numery taktów liczymy od początku wskazanej części.
;(()=>{
 const abc=s=>expandNotes(s).replace(/<([^>]+)>/g,"{$1}").replaceAll("~","!accent!").replaceAll("_t","!tenuto!").replaceAll(" ","")
 function repeatBars(notes,from,to,after){
  const bars=notes.split("|")
  bars.splice(after,0,...bars.slice(from-1,to))
  return bars.join("|")
 }
 function excerpt(no,page,name,key,notes,hint,meter=4,first=1,tempo){
  const count=notes.split("|").length
  const range=count===1?"takt "+first:"takty "+first+"–"+(first+count-1)
  return {...task(1,"Ćw. "+no+" · "+name+" · s. "+page+" · "+range,0,hint,abc(notes)),
   exercise:no,checkedScore:true,fullStudy:no<256,key,unit:4,meter,sourcePage:page,tempo,group:2}
 }
 function part(title,notes,chords,style,hint,extra={}){
  const harmony=chords.split(" ")
  return {...task(1,title,0,hint,abc(notes)),author:true,key:"C",unit:4,harmony,symbols:harmony,style,danceBand:style!=="smooth"&&style!=="samba",...extra}
 }
 function lesson(title,tempo,parts,tone,melody,dialog){
  const n=levels.length+1
  const count=parts.length
  const minimum=parts.map(p=>Math.ceil((p.bars.length+1)*(p.meter||4)*60/Math.min(tempo,p.tempo||tempo)))
  const extra=780-minimum.reduce((sum,t)=>sum+t,0)
  parts.forEach((p,i)=>p.seconds=minimum[i]+Math.floor(extra/count)+(i<extra%count?1:0))
  const sync=n%2?"[zX]X[Xz]X|[X~X]X2z":"[~X]X[X]Xz|X[z~X]Xz"
  levels.push({title,tempo,items:[
   {...warm("Długi ton · "+title,180,"Zacznij cicho. Utrzymaj barwę i intonację aż do pauzy.",tone+"4|z4|!p!"+tone+"4|z4"),key:"C",unit:4},
   {...warm("Synkopy · "+title,180,"Licz cztery równe uderzenia. Zaakcentuj nutę między uderzeniami i utrzymaj ją przez mocną część taktu. Wzór na s. 115.",abc(sync.replaceAll("X",tone))),kind:"attack",key:"C",unit:4},
   ...parts,{...melody,section:2,seconds:300},{...dialog,section:3,seconds:360}
  ]})
 }
 const blues="C7 F7 C7 C7 F7 F7 C7 C7 G7 F7 C7 G7"
 const turn="Dm7 G7 Cmaj7 C6",home="C6 F6 G7 C6"
 const twice=s=>s+" "+s
 function dance(title,tempo,parts,tone,name,music,chords,style,aim,voice="piano",phrase=2){
  const lead=part(name,music,chords,style,"Zagraj temat z sekcją. "+aim)
  const dialog=part("Solo · "+name,music+"|"+music,twice(chords),style,
   "Wybierz „Zagraj sam”. "+(phrase===4?"Słuchaj czterech taktów, odpowiedz w kolejnych czterech. ":"Słuchaj dwóch taktów, odpowiedz w następnych dwóch. ")+aim,{voice,phraseBars:phrase})
  const alternate={116:"straight",117:"samba",118:"latin",120:"latin",121:"swing"}[levels.length+1]
  if(alternate){
   lead.bars.push(...lead.bars)
   lead.harmony=lead.symbols=dialog.harmony
   for(const p of [lead,dialog]){
    p.alternate=alternate
    p.hint+=" Po czterech taktach zmienia się puls podkładu."
   }
  }
  lesson(title,tempo,parts,tone,lead,dialog)
 }
 function row(i,name,key,music,hint,meter=4){
  const pickup=({15:.5,16:1.5})[i]
  const last=({3:1,4:1,6:1,8:1,11:.5,13:1,14:1})[i]
  return {...excerpt(239,i<12?116:117,i+". "+name,key,music,hint,meter),pickup,last,signature:meter+"/4"}
 }
 dance("Fokstrot i swing",84,[
  row(1,"Fokstrot","D",[
   "A2[_tB].d[f-]|f2z2|~A~B[_td].e[=f-]|=f2-[f]~^f3/2",
   "A2[_tB].d[f-]|f2z2|[_ta a-a z z]g[^e]|[fd-dz]z2"
  ].join("|"),"Połącz Fis przez kreskę. W pauzie licz dalej."),
  row(2,"Swing moderato","D",[
   "[~F~A-][Az]z2|[~F~A-]A~d~f|[~e~B-][Bz]z2|z4|[~=F~_B-]Bz2",
   "~A~c~f~e|[~d~F-]Fz2|~=f3/2[~e-ez]z"
  ].join("|"),"Wejdź lekko na drugą ósemkę. Zachowaj puls podczas pauz."),
  row(3,"Swing","G",[
   "g3/2[e-]e2|c3/4{A}d3/4{c}[A]~^A3/2|g3/2[e-]e2|d3/4{c}d3/4{c}[B]~A3/2",
   "g2d3/2[B]|dc[A]^A3/2|B3/4{d}B3/4{G}[~_B]~A[~G-]|G"
  ].join("|"),"Utrzymaj pierwsze G przez półtora uderzenia."),
  row(4,"Fox moderato","F",[
   "g(e3/4{d}A)z|[z~^GAc d~ef=g]|a e3/4{d}Az|z2e3/4{c}_e",
   "dA3/4{G}Dz|[z~^CD~EF~GA~B]|c"
  ].join("|"),"Zagraj szesnastkę tuż przed zejściem na A."),
  row(5,"Fox moderato","C",[
   "z3/4{g}f3/4{e}d[eA-]|[A.A]zz2|z3/4{g}f3/4{e}d[eA-]|[A.A]zz2",
   "z3/4{g}f3/4{e}d[e_A-]|[_A._A]zz2|~e~f~g[~e~f-]|[f]~g3/2~e~f"
  ].join("|"),"Oddziel końcowe A od pauzy.")
 ],"G","Przed północą","G[AB]cE|[FA]c2A|[GB]d[Bd]G|c2z2",home,"swing","Porównaj równy podział z dłuższą pierwszą ósemką.","guitar")
 dance("Od mambo do bossa novy",86,[
  row(6,"Mambo","G",[
   "~D[z~F][~A]~F[~d-]|[d~c-]c~BA|~G[z^A~B]~D[~G-]|[G]~B~G[~E-]E",
   "~D[z~F][~A]~F[~d-]|[d~c-]c[BBAA]|G"
  ].join("|"),"Utrzymaj lekkie akcenty nad łukiem."),
  row(7,"Boogie","Bb","[z]_tb3/2~b~b|_c'3/4{b}zB3/4{B}B3/4{B}|_d3/4{B}zb3/4{a}b|g3/4{f}zB3/2[B]|G3/4{F}zz3/4{F}G3/4{^G}","Trzy wejścia po pauzie."),
  row(8,"Calypso","C",[
   "c'c'b[ba-]|[a]a[z]zg|c'c'b[ba-]|[a]a[z]zg",
   "bba[ag-]|[g]g[z]zg|(3gde[f]g[f]|e"
  ].join("|"),"Przetrzymaj A przez kreskę. Powrót na G przygotuj w ciszy."),
  row(9,"Samba","G",[
   "{~g}[g]{a~(c'bag)}|_tb[gd]|{~g}[g]{a~(c'bag)}|_tf[df]",
   "{a}[a]{bc'bag}|{~f^efgagfe}"
  ].join("|"),"Prowadź drugi przebieg na jednym oddechu.",2),
  row(10,"Madison","G",[
   "G[Be^cd]z|g[d a]z2|G[Be^cdcd]|g3/4{d}[ec]z2",
   "G[_Be^cd]z|g[da]z2"
  ].join("|"),"Nie zgub pulsu po krótkim Cis."),
  row(11,"Bossa nova","D",[
   "g4-|[g]f[g-g]a[g-]|g4-|[g]f[g-g]a[g-]",
   "g4|f[ga-a]c'[d'-]|d'4-|[d']"
  ].join("|"),"Przenieś dźwięk przez kreskę bez ponownego ataku.")
 ],"A","Zatoka","[zE]G[Ac]B|A[Fc]A[GF]|G[Bd][zc]B|[Gc]E2z",home,"latin","Powtórz motyw raz z akcentem basu, raz z gitarą.","guitar")
 dance("Od cha-chy do rhythm and bluesa",88,[
  row(12,"Cha-cha mambo","A",[
   "(A3/2[cfe)z(A]|G3/2[Bfe)]z|(G3/2[Bfe)zG]|(A3/2[cfe)]z",
   "(A3/2[cfe)zc]|d3/2[fba z a]"
  ].join("|"),"Po krótkiej pauzie wejdź dokładnie na ostatnią ósemkę."),
  row(13,"Bajao","C",[
   "[e]{cd}[eg]|[f]{de}f|[d]{Bc}[de]|{c}[c]{d}e",
   "[e]{cd}[eg]|[f]{de}f|{B}[B]{B}[Bd]|[(dc)]"
  ].join("|"),"Oprzyj pierwszą ósemkę o bas.",2),
  row(14,"Fokstrot","Bb",[
   "[_tf].f[(d].f)[_tf.f]|[fd].f[_tf].f[d]|f2gf-|f3/2[b]a3/4{g}f3/4{e}",
   "[_td].d[B].d[_tdd]|[dB].d[_td].d[B]|d2ed-|d"
  ].join("|"),"Oddziel powtarzane F.",4),
  row(15,"Rock and roll","F",[
   "[(c]|~a)~f[(gfdf)]|z3[zc]|~a~f[gfdf]",
   "z3[zc]|~_a~f[gfdf]|z3[zc]|~=a~f[gfdf]"
  ].join("|"),"Wejdź na ostatnią ósemkę odliczenia przed pełnym taktem."),
  row(16,"Twist","F",[
   "[ccc]|[ca]zz2|[aaggffed]|[cg]zz2",
   "z2z/2[BBB]|[Bg]zz2|[ggffee dc]"
  ].join("|"),"Odlicz wejście trzech ósemek przed pełnym taktem."),
  row(17,"Rhythm and blues","A",[
   "c3/2[c]dc|BABc|z[dd]ed|ceB2",
   "c3/2[c]dc|BABc"
  ].join("|"),"Zostaw czas na dłuższe pierwsze C.")
 ],"B","Dwie odpowiedzi","[zG]GB[dB]|A[GA]c2|[Gz]B[dc]B|c2Gz",home,"rock","Odpowiadaj basowi. Najpierw graj ćwierćnuty, potem synkopy.","bass")

 const foxOpening=[
  "[z].g[(eg_gfe]|[g^ceg_b].a)[z]",
  "[_tf].f[(dfe_ed)]|[f(_ag)(f-][f)]~f[z]|[z].e[(ce_edc]",
  "[ecd^de].a)[z]|[z(d^degade]"
 ].join("|")
 const foxStudy=[
  "!mf!"+foxOpening,"[g)]!f!~g3/2(_a3/4{_e}[ag)]",
  foxOpening,"c)!f![z(~aa)]~g3/2|f3/2[(Acdfg)]|[_ta].a[_ta-]a2",
  "g3/2[(egae)~g-]|[g]~g[z]z2|[z(ABc)f]f[f]",
  "[e^f^g(a-]T a2)|[(ABcd)e]e3/2|[(defg)a]~g3/2",
  "!mf!"+foxOpening,"[c)]~e[(~gg)]~^g3/2|~a2~b2|(d'c'3-|!ff!c')[~_e'~d'-]!fermata!d'2"
 ].join("|")
 const swingOpening=[
  "(B3/4{d}g3/4{f}[_te)]Md[(B-]|B3/4{d}g3/4{f}e3/2[d]",
  "B3/4{d}g3/4{f}e3/4{d}e3/4{d}|ed3/4{A)}z[z(d-]",
  "d3/4{e}f3/4{g}[a]a3/2)|(c3/4{d}e3/4{f}[_tg)]Mg[z]"
 ].join("|")
 const swingExit="(d3/4{e}d3/4{e}[f)za(g]"
 const swingStudy=[
  "!mf!"+swingOpening,"(d3/4{e}d3/4{c}[B)z^AB-]|B3z",
  swingOpening,swingExit,"g2-[g)z](G|c2de|g2)MaMb|_ta[gd-]d2-",
  "dz(gb|a[ge-]e2-|efge|a4-|a2[a)z]z",
  swingOpening,swingExit,"g3)z"
 ].join("|")
 dance("Fox i swing",86,[
  excerpt(240,117,"Fox moderato","C",foxStudy,"Po pierwszym skoku zagraj Ges, potem Cis i B. Repetycja jest rozpisana. Przy drugim przejściu zmień zakończenie i zachowaj puls do fermaty."),
  excerpt(241,118,"Swing","G",swingStudy,"Przetrzymaj H przez kreskę. Zaznacz różnicę między tenuto i krótkim D.")
 ],"d","Cztery za cztery","[zD]FA[cA]|B[Gd]Bz|EG[cd]e|d2c2",turn,"swing","Odpowiedz gitarze swoim czterotaktowym zdaniem.","guitar",4)
 dance("Boogie i rumba",82,[
  excerpt(242,118,"Tempo boogie","A",[
   "!mf!!<(!a4!<)!|Me_tc_t^d[(e=g-]|=g4-|[=g)] [z]zz2",
   "a4|Mg_td_t=f[^fe-]|e4-|[ez]zz3/4{e}f3/4{=g}",
   "^g3/4{b}g3/4{=g}f3/4{e}f3/4{^g}|^g3/4{b}g3/4{f}e3/4{d}c3/4{B}|c3/4{A-}A3-|[Az]zz2",
   "!mf!!<(!a4!<)!|Me_tc_t^d[(e=g-]|=g4-|[=g)] [z]zz2",
   "a4|Mg_td_t=f[^fe-]|e4-|[ez]zz3/4{e}f3/4{=g}",
   "^g3/4{b}g3/4{=g}f3/4{e}f3/4{^g}|^g3/4{b}g3/4{f}e3/4{d}c3/4{B}|c3/4{A-}A3-|[Az]z!f!MaMa",
   "=c'4|[z]~a3/2MaMa|[f]e3/2z2|z2MaMa",
   "=c'4|[z]~a3/2MaMa|[Mbz]z[z!p!_te_te_te]|Me z[z_te_te_te]",
   "Me[z_te]Me[z_te]|[Me e^de=f^fg^g]|a4|Me _tc_t^d[e=g-]",
   "=g4-|[=gz]zz2|a4|Mg_td_t=f[^fe-]",
   "e4-|[ez]zz3/4{e}f3/4{=g}|^g3/4{b}g3/4{=g}f3/4{e}f3/4{^g}|^g z3/4{e}e3/4{f}[ga-]",
   "a4-|[az]zMaMa|=c'3/4{a}zA3/4{A}A3/4{A}|=c3/4{A}zMa_ta",
   "f3/4{e}zA3/2[A]|F3/4{E}zz3/4{e}f3/4{=g}|^g3/4{b}g3/4{=g}f3/4{e}f3/4{^g}|^g z3/4{e}e3/4{f}[ga-]",
   "a4-|a2-[az]z"
  ].join("|"),"Wejdź na A ślizgiem od dołu. Po wzroście głośności skróć E. Zostaw całą pauzę po G. Oba zakończenia i powtórkę rozpisano kolejno."),
  excerpt(243,119,"Rumba","D",[
   "!mf![z(aba fdef)]|[g]g[e]g2|[z(gag e cde)]|[f]f[a]f2",
   "[z(aba f^def)]|[g]e[g]b2|[z(ac'b agfe]|d4)",
   "[e]f[^a]c'2-|[c' e^a bc'd'c'a]|[c']c'[b]f2-|f3=f",
   "[e]^f[^g]b2-|[bde^g].c'.b|a4-|a2[zABc]",
   "d[f.a zABc]|d3/2[.f zafa]|d'3/2[c'] [bagf]|[gafgeAB=c]",
   "^c[e.g zAB=c]|c3/2[.e z g e g]|c'3/2[b a g f e]|[fgefd z]d",
   "d'2-[d'b c'd']|~c'[~b~a-][a]~f3/2|[g]g[e]a^e|f3d",
   "d'2-[d'_b=c'd']|~=c'[_b~a-a]~g3/2|(3~f~f~f(3~f~e~d|a z[zABc]",
   "d[f.a zABc]|d3/2[.f zafa]|d'3/2[c'] [bagf]|[gafgeAB=c]",
   "^c[e.g zAB=c]|c3/2[.e z g e g]|d'3/2[b a^ab c']|d'z z2"
  ].join("|"),"W pierwszym i trzecim takcie prowadź siedem ósemek jednym wydechem.")
 ],"E","Na dwóch ulicach","[CEGA]c[AG]|[FzAc]A2|[GBdB]G[AG]|E[DC]C2",home,"boogie","Powtórz wysokości tematu z rytmem rumby. Zacznij po pauzie.")
 const rockTheme="GABD|G[AB-]B[DD]|GAB[dd]|=f[dB-BGAG]|dc_BG|d[c_B-BGAG]|dc=BG|[d]c[B-BGAG]|_B[GG]A[Gd-]|d[c_B-]B[GG-]"
 dance("Swing i rock and roll",90,[
  {...excerpt(244,120,"Swing","Eb",[
   "!f![(b]a3/4{g)}|[b]~b[z]z3/4{(b}a3/4{g)}|[b]~b[z]z3/4{(b}a3/4{g)}|b[Bb]b3/4{b}=a",
   "~_a3/4{B}[=ef-fz]z|!mf!G3/4{B}c3/4{e}_tf[_t^f.g-]|[g]g3/2[gz]z|G3/4{B}c3/4{e}_tg[_tb~a-]",
   "a2[az]z|a3/4{a}g3/4{g}[fa]z|g3/4{g}f3/4{f}[=eg]z|~g3/4{g}f3/4{_e}~g3/4{g}f3/4{e}",
   "g[zf]fz|G3/4{B}c3/4{e}_tf[_t^f.g-]|[g]g3/2[gz]z|G3/4{B}c3/4{e}_tg[_tb~a-]",
   "a2[az]z|a3/4{a}g3/4{g}[fa]z|g3/4{g}f3/4{f}[=eg]z|~g3/4{g}f3/4{_e}~f3/4{f}e3/4{d}",
   "e3z|._g3/2[_tg-g_f]e|=e3/2[e]e2|_e3/2[e e_d]_c",
   "_d3/4{e}_f3/4{_g}[a].d[z]|e3/2[_g](3ed_c|=d3/2[=B-]B2|_B[zB]c3/4{d}e",
   "g3/2[~f-]f2|G3/4{B}c3/4{e}_tf[_t^f.g-]|[g]g3/2[gz]z|G3/4{B}c3/4{e}_tg[_tb~a-]",
   "a2[az]z|a3/4{a}g3/4{g}[fa]z|g3/4{g}f3/4{f}[=eg]z|~g3/4{g}f3/4{_e}~f3/4{f}e3/4{d}",
   "e2-[ez]z"
  ].join("|"),"Zagraj trzy nuty pod łukiem, potem dwa wyraźne B. Policz pauzę ósemkową z kropką. Powtórkę z dwoma zakończeniami rozpisano w nutach."),pickup:1.5,signature:"4/4"},
  excerpt(245,120,"Rock and roll","G",[
   rockTheme,"G4-|[G~(_BAG)E]~D3/2",
   rockTheme,"G3/2[(^A]B3/4{^A}B3/4{=c}|^c3/4{d}[fg)]zH~G"
  ].join("|"),"Zachowaj synkopę na H. W czwartym takcie obniż Fis do F.")
 ],"G","Dwa riffy","G[GB]cB|A[Ac][AF]E|[GB]d[dB]A|G2E2",home,"rock","Ułóż drugi riff nad tymi samymi akordami. Oprzyj wejście na werblu.")
 dance("Samba i koda",66,[
  excerpt(246,121,"Samba vivo","C","!f!{~(c'egc')~(be^gb)}|{~(a c f a)~(g^ceg)}|{~(fedc)~(BGAB)}|[c z]z|Hz{z(g_gf)}","Akcent pod łukiem zagraj powietrzem. Po czterech taktach zatrzymaj się na fermacie.",2),
  excerpt(246,121,"Powrót od znaku segno · wiersz 2","C",repeatBars([
   "{~(egc'bag_gf}|{~egc'bag_gf}|{~egc'bagfe}|[d)z]{z(f e_e)}",
   "{~dfba gfe_e}|{dfba gfe_e}|{dfba gafg}|[e z]{zg_gf}",
   "{~egc'b ag_gf}|{~egc'b ag_gf}|{e gc'b c'bc'^c'}|[d'z]{zd'^c'd'}",
   "{~^d'c'a^f~c'a f^d}|{~a^f^d c~f d cA}|{~g_gfe =gfed}|[c z]{cdef}",
   "{geg^ga=gac'}|{d'c'ae}[g z]|{geg^ga=ga^a}|{ba g_g}[f z]",
   "{fdf^fg=fgb}|{d'b g d}[f z]|{fdf^fg=fg^g}|{a=g_gf}[e z]",
   "{geg^ga=gac'}|{d'c'ae}[g z]|{c'bc'^c'd'_bge}|{fefg}[az]",
   "{FA df Adfa}|{cegc' egb e'}|{d'c'ba gfed}|[c z]{zg_gf}"
  ].join("|"),1,14,32),"Powtórz motyw od znaku segno. W pierwszych dwóch taktach zagraj G, potem Ges. Przed następną grupą zostaw miejsce na oddech.",2),
  excerpt(246,121,"Koda · ostatni wiersz","C",[
   "{G^GA^ABc^cd}|{^def^f}[g z]|{~(ecde~fdef}|{~gefg~afga}",
   "{~bgab c'bc'd'}|[e')]{~C~C}[~Cz]"
  ].join("|"),"Po D.S. powtórz od segno do znaku kody w czwartym wierszu. Przy znaku kody przejdź do tego wejścia.",2)
 ],"c","Po przejściu","[zG]c[Ec]G|[AFcA]F[GA]|[zB]dG[BA]|c2z2",home,"samba","Zaczekaj na przejście perkusji, potem odpowiedz krótkim motywem.","drums")
 dance("Solo i tutti",84,[
  {...excerpt(247,122,"Midnight · unisono","G","!f!D|~G2[=F].D[~G-]|Gzz[~D~G-]|[G~A]~G[~=F].D[~G]","Odlicz trzy uderzenia przed wejściem. Po opadającym zakończeniu G posłuchaj ciszy."),pickup:1,signature:"4/4"},
  excerpt(247,122,"Midnight · solo","G",[
   "[G(~GB~d=f~_ag~f)]|e2[_tg].g[g-]|g3/2[~g]g2|[z]g3/2[(e^ABd]",
   "g[=fd-]d2)|[z]e3/2[c]~e[c]|d[_Bd]c[Bc]|[=B(~GB~dg~d=f~e]",
   "[d~G^AB)]z2|[z_tG_tG_tG]~Gz|[z_tG_tG_tG]~Gz|[z~G~Gzz~G~Gz]",
   "[z~G^F~G^G~A_B~=B]|c z[(^dega]|_b[ag]b[ag]|[e]d3/2[z]~g[d]",
   "[gd=fd^gd)z~a-]|a[^fc-]c2|[z]_b3/2[(a~ge~d]|[g~dgd']c'[_bg-]",
   "g)z!ff!~^C2"
  ].join("|"),"Rozpocznij solo od drugiej ósemki. Podkreśl D i As.",4,5),
  excerpt(247,122,"Midnight · tutti","C",[
   "=Czz2|z2z3/4{G}c3/4{e}|g3/4{~g}a3/4{^f}g3/4{~e}c3/4{~d}",
   "e3/4{~e}f3/4{~^d}e3/4{~c}G3/4{~B}|c3/2[~c]z2|z2z3/4{G}c3/4{e}|g3/4{~g}_a3/4{~^f}g3/4{~_e}c3/4{~d}",
   "_e3/4{~e}g3/4{~c}e3/4{~c}G3/4{~B}|c3/2[~c]z2|z2z3/4{G}c3/4{e}|g3/4{~g}a3/4{^f}g3/2[z]",
   "=f3/4{~f}g3/4{~e}f3/2[z]|e3/4{~e}f3/4{~^d}e3/4{~g}a3/4{~c'-}|c'4|~G[z~G-]G2-",
   "HG4"
  ].join("|"),"Po kasowniku przy kluczu graj F naturalne. Zakończ na G.",4,26),
  excerpt(248,122,"Sax-rhythm · solo altu","C","[~(ceg c'-]c'[~^c^e]|[^g^c'-]c'3)|[~=c'=gec ~a^f_ec]|[d=fac']=e'z","Prowadź linię do wysokiego Cis. Utrzymaj rytm na zmianach znaków."),
  excerpt(248,122,"Sax-rhythm · tutti i koda","C",repeatBars([
   "~c3~c|^c4|A2^F2|C[C D]zg",
   "[b]c'[b c'afd]|c'[ab-]b2|[^a]b[abgec]|b[g=a-]a2",
   "[defgabc'd']|[e']d'[~c'b g~b g]|e4-|e2zg",
   "[b]c'[b c'afd]|[~c'a~c'b-]b2|[^a]b[~a b g e c]|[~c'a~c'=b-]b2",
   "[d'_d'c'~b_b a~_a g]|[~_g f e ~_e d c ~B_B]|[A]{z~c}(3[AcA]e[ec-]|c2z3/4{c}d3/4{^d}",
   "[ez]zz2|z4|z2[z]b[_b]|[a_a g f e ^c B A]",
   "d z z2|z4|z2[z^cde]|[fa=c'd'e'z]z",
   "[b]c'[~b c'afd]|c'[ab-]b2|[^a]b[~a b g e c]|[~c'a~c'=b-]b2",
   "[D E F A c A e d]|[B c d e g e c'b]|[g f A c]e[ec-]|c2[cz]g",
   "[g f A c]e[ec-]|c2[c z z g]|[b]c'[b c'g e c]|[b ^f_e c]A[_A G-]",
   "[G=A B c](3[d e f](3[g a b]|c'2z He'"
  ].join("|"),5,34,36),"Zagraj wspólny akcent przed zmianą wysokości.",4,5)
 ],"D","Sygnał dla zespołu","[CEGc]e2|[cA]F[Ac]f|d[BG]AG|~c~G~Ez",home,"boogie","Prowadź przez cztery takty. Zakończ trzema wspólnymi akcentami.","piano",4)
 dance("Slow-fox i rozwój tematu",70,[
  {...excerpt(249,123,"Slow-fox · temat","A",[
   "!mf!^DE|A4-|[A]_tB[_tc-]c[AE]|=G4",
   "z[^EF]B[cd]|=F4-|[=F]E3/2e3/2[f]|^B2c2-",
   "c z^DE|A4-|[A]_tB[_tc-]c[AE]|=G4",
   "z[^EF]B[cd]|=F4-|[=FEef-]f[^Bc]|A4-|Az!f![~F~=G]~c"
  ].join("|"),"Po odliczeniu wejdź na Dis. Śpiewnie połącz A z dalszą frazą."),pickup:2,signature:"4/4"},
  excerpt(249,123,"Special-chorus · po zmianie tonacji","C",[
   "{(cB}[c-]c3)",
   "[z(d^defecG)]|{_BA}[B-]B3|[z^GA dfd](3[AdA]|{_AG}[A-]A3",
   "[z].G[_tgz]{ag}^c3/4{d-}|[d]~^d[~e-]e2|{GAce}[~a~a]{z b a g ^d e G A}",
   "c4|[c]{^cd}^d3/4{e-}e3/4{_e d_d c G}|_B4|[z]{^GA dfa d'ba d^d}e3/4{f}",
   "_A4|{z F ^F G}[ga](3[ac'a](3[gde]|c3/2{d^d e f ^f g ^g a ^a b}|!ff!c'2-c'z"
  ].join("|"),"Porównaj początek z tematem. Pilnuj przejścia przez Dis."),
  excerpt(250,124,"Tempo slow-foxa","F",[
   "!p![z(AcAcADE)]|[DD-]D3|[z(AcA)][c]A[_D-]|_D4",
   "C3/4{D}F3/4{A}_td_td|c c3|B3/4{B}d3/4{B}A^G|A3/2[G-]G2",
   "[z(AcAcADE)]|[DD-]D3|[z(AcA)][c]A[_D-]|_D4",
   "C3/4{D}F3/4{A}_tdc|BB3|[zAcA]_A[GF-]|F[zC]{DEFGABcd}",
   "~e2~f2|[zefe f]e3/2|c3/4{c}[cA-]A2|z_tA_tc_te",
   "~d2~e2|[zded e]d3/2|G3/4{G}[GG-]G2|_A3/4{A}[AG-]G2",
   "[zAcAcADE]|[DD-]D3|[zAcAc]A[_d-]|_d4",
   "[=d ded]f3/2[e]|c3/4{c}[cA-]A2|d3/4{B}d3/4{B}_tA_tA|F~^f~a~g"
  ].join("|"),"Utrzymaj Des przez kreskę. Wróć do pełnej barwy po pauzie."),
  excerpt(250,124,"Po kasowniku przy kluczu","C",[
   "(3[eg^d]e-[e]{g d e c B _B}|[A E A G-](3[GAB](3[c d ^d]|(3[e g ^d]e-[e]{g a c' _c' _b a}|[_a]~_A{e f}(3^f g ^g",
   "[aa b a]c'3/2[b]|[g_g f e e]~e3/2|(3~a~a~a(3~b~b~b|Hc'4"
  ].join("|"),"Zagraj H naturalne, potem B. Zachowaj równe triole.",4,33)
 ],"A","Wieczorne światła","E2[GA]c|A3[G F]|D[G B]d2|c3z",home,"smooth","Zostaw pierwszą i ostatnią nutę. W środku zmień kierunek melodii.")
 dance("Temat i dwie przeróbki",80,[
  excerpt(251,125,"Temat","G",repeatBars([
   "E[GB-][B]B3/2|~F3/2[.A]z[z(^A]|B)[A(G][G)]F3/2|[_tE.B]zz2",
   "E[GB-][B]B3/2|~F3/2[.A]z[z(^A]|B)[A(G][G)]F3/2|[_tG.E]zz2",
   "_te3/2[~fgf]e|[^d _te^e f-f]~f[z]|[z].c'[c'b a g f]|[e f g a b b]z",
   "e3/2[f g f]e|[^d e ^e f-]f2|[z]~c'3/2[bagf]|[egbe']z2"
  ].join("|"),1,16,16),"Na pierwszym H zachowaj ciągłość. Ais rozwiąż na H."),
  {...excerpt(251,125,"I przeróbka","G",[
   "[(bgf)]|[(efgb-][b)]~b[z]|[(fg^ga)z c'b^a]|[b]^d'3/2b[_ba]",
   "[g f e B-]B[z^A]|[B e g b-b]~e'[z]|c'3/2[.a e c A ^A]|[z B ^d f c'b_b a]",
   "[g ^d f e-]ez|[z]~b3/2 e'2|[f a c'e'-]e'2|^d'c'a f",
   "[gecB-]B2|[z].g[^d](3[eg d][eg]|[a ^a]b c'2|(3[b_ba][f^dfac'^a]|[bg^de z]"
  ].join("|"),"Po przedtakcie zagraj wznoszące ósemki płynnie. Posłuchaj, gdzie pada akcent."),pickup:1.5,last:2.5,signature:"4/4"},
  {...excerpt(251,125,"II przeróbka","G",[
   "[g a^a]|[b e'^a b-b(g f e)]|[^de^ef- f]~b[z]|^d'3/2[c'].b[ef]",
   "[gfeB-]B2|(3[eg^d][e B G A ^A B]|[~c B ~f ^d ~a f ~c'b-]|[b]b3/2[^a b g e-]",
   "e2[z]g[^d]|[e ^e f g-g f e =e]|[^d f a c'-]c'2|b3/2[^d'b a f ^d]",
   "[e.g]z[^d e ^d e-]|e3/2[f g a ^a b]|(3[=a ^a b][c'=a a]~^a3/2|b3/2[c'~^c']~d'[^d']",
   "e'3/2[e-]ez"
  ].join("|"),"Przygotuj chromatyczne dojście w przedtakcie. Zagraj drugi takt w równych ósemkach."),pickup:1.5,signature:"4/4"},
 ],"B","Trzecia wersja","E[GB]cG|[AF]A[cA]F|B[dB][AG]D|E2C2",home,"swing","Zaproponuj trzecią wersję. Przenieś jeden akcent i dodaj krótką nutę przed celem.")
 dance("Niewinny żart",84,[
  excerpt(252,126,"Tutti","C","!f![(c'ga c'-]c'2)|[(b^fb a-]a2)|[(^ga c'b)]~a[^g~b]","Zacznij z całą sekcją. Nie powtarzaj ataku na długiej nucie."),
  excerpt(252,126,"Tenor solo","C",[
   "b!p![(^FGAGce)]|e2e2|z[(g^fag ec)]|B4",
   "z[^GA_BAde]|f2f2|z[a^g ba^d a]|g4-",
   "g[(^FGAGce)]|e(3[e^df]e2|{z~ge^c}_B3/4{A}^c3/4{d}(3[e~g_g]|f4",
   "[z_a f d]{b a f d c _A F D}|[E G]g e2|z[degecG]|c2[z.c]d",
   "[edc_BA.G zC]"
  ].join("|"),"Po wysokim H zejdź do krótkiego wejścia tenorowego. Wzmacniaj do E.",4,4),
  excerpt(252,126,"Fox-moderato i Slow","F",[
   "D3/4{F}A3/4{c}d3/2[e]|d d2c|A3/2[F]ED",
   "B3[zC]|[D E G B]d3/2[f]|e e2d|c3/2[G]^Gd",
   "c3[z c]|[d f a c']d'3/2[e']|d'd'2c'|a3/2[f]ef",
   "d'3d'|f'3/2[_d']b g|[a c'e'd']d2|(3~a~^g~a~c'~a",
   "c'[=B,C D C F G]|A2A2|z[c=BdcAF]|E4",
   "z[^CD_E D G A]|B2B2|z[d^c ed^Ga]|c4",
   "z[=B c d c f g]|a2a2|z[^c d_e d c'=b]|_b4",
   "zbfg|a2c'2|z[ga c'ag d]|f4",
   "f[z\"^tr\"f] [g f e f]|e'2e'2|z[e'd'](3~=b~c'~d'|c'4",
   "za^ga|d'2a2|[z f g a]~d'[~_d'~c'-]|c'4",
   "c'[=B,C D C F G]|A2A2|z[c=BdcAF]|E4",
   "z[^CD_E D c B]|A2c2|z[GA c A G D]|[F]~f3/2d3/4{c}A3/4{F}",
   "_A _a(3~a~a~a|~g[^FGA G]{AGAc}"
  ].join("|"),"Zwolnij puls. Usłysz H naturalne przed zejściem na E.",4,1,62),
  excerpt(252,127,"Powrót tutti · wiersz 1","C",[
   "^d3/4{~e}B3/4{~c}[A].G[z]|[z g^f g a g]{^d e g c}|B(3[^C E G][B.B]z|[z A ^G A _B A](3[Ade]",
   "f3/4{d}[ef]f2|[z(^A]B3/4{d}[ag](3[b^da]|[g)]~G3/2[~G~_B~^c~e]|c2(dc)",
   "c'2c'2|z[b a](3^f_tg_ta|g4|ze<fe>^de",
   "a2e2|[z_t c_t d_t e]~a[_a~g-]|g[z]<c'^c'd'>[e']^c'e'",
   "d'[^FG](3[A_B G](3[c d ^d]|[e g ^d e-e]_te[z]|z/2<^a>[a g e c A c B]|B4",
   "z[^GA](3[d^ce](3[dgf]|[e f ^f g-]g2|z(3[b d'b][g_g f e-]|ez[z C E F]",
   "[G^FA G c B d ~c]|[e~d a ~g]c'2|e'3z"
  ].join("|"),"Po trioli podkreśl cztery ósemki. Zwolnij przy oznaczeniu molto rit.",4,4,80)
 ],"F","Zmiana prowadzenia","~c~G~Ez|[zF]Ac2|[Bd]GA[Bd]|~c2~Gz",home,"swing","Odpowiedz na sygnał sekcji. Po krótkiej pauzie wróć z zespołem.")
 function solo253(first,music,chords,hint){
  const harmony=chords.split(" ")
  return {...excerpt(253,127,"Solo ad libitum","G",music,hint,4,first),harmony,symbols:harmony,style:"boogie",danceBand:true}
 }
 const soloParts=[
  solo253(1,"[b]g[eg]g[e]|[(gb]g)z[de]|g[GABdeg]|=f[GBdcBG]|\"^tr\"_B[GABd]z|[z_B G A B d e g]",
   "G6 G6 G6 G7 C7 C7","W piątym takcie zagraj tryl na B. Nie zgub basu na zmianie akordu."),
  solo253(7,"[^fd]Bz[FG]|d(3[BAG][FGBd]|[cBcBc]d[c]|[Bd.eg_b gag]|z[DEGABc]|[dege]dz",
   "G6 G6 Am7 D7 G6 G6","W trioli zejdź do G, następnie odbuduj linię od Fis. Domknij pierwszy obieg."),
  solo253(13,"[zG^ABABGE]|D[zE](3[GA^A]B|[zG^ABABGE]|[DEDE]=F[AB]|[dd]cg[zc]|(3[_BcB][GABc]B",
   "G6 G6 G6 G7 C7 C7","Porównaj wejścia Ais i A naturalnego. Graj triole w tym samym pulsie."),
  solo253(19,"=B[FG Bdeg]|[fdBAG]E[G]|(3[ABA][EB](3[ABA]E|[GEGEFde(g-]|[g)=fe_ed]G[G]|[^ABGF]Gz",
   "G6 G6 Am7 D7 G6 G6","Przez ostatnie sześć taktów doprowadź linię do G. Potem ułóż własną odpowiedź.")
 ]
 const soloHarmony=soloParts.flatMap(p=>p.harmony)
 lesson("Boogie-woogie",86,[
  excerpt(253,127,"Temat","G",repeatBars([
   "<d^c=c>[Bdgb]\"^tr\"a[gb]|\"^tr\"a[bc']a z|<d^c=c>[Bd g b]\"^tr\"a[g b]|\"^tr\"a[b z]z2",
   "<d^c=c>[_B d g _b]\"^tr♭\"a[g b]|\"^tr♭\"a[g_b]a z|<d^c=c>[=B d g b]\"^tr\"a[g b]|[b z]zz[z ~b]",
   "[c'~b c'~b]c'[a~^a]|[b~c'b~a]gd3/4{d}|~e~f z2|(3[b c'b][^a~b g e]z",
   "[g d~f g]z2"
  ].join("|"),1,11,12),"Przed wejściem H zagraj trzy przednutki. Tryl zagraj z górnym sąsiadem. Po pierwszej wolcie powtórz temat."),
  ...soloParts
 ],"G",part("Ruchomy bas","[GBdg]b2|[GBdg]d2|[Bdeg]b[ag]|[dB]G2z","G6 G6 G6 G7","boogie","Posłuchaj ruchu basu i zachowaj rytm pierwszego taktu."),
 {...soloParts[0],title:"Ćw. 253 · Dwa obiegi nad basem boogie · s. 127 · solo, takty 1–24",
  bars:soloParts.flatMap(p=>p.bars),harmony:soloHarmony,symbols:soloHarmony,
  hint:"Najpierw posłuchaj zapisanej partii. Wybierz „Zagraj sam” i ułóż własne 24 takty nad tym samym basem."})
 dance("Od tematu do własnego solo",76,[
  {...excerpt(254,128,"Slow-fox · temat","E",[
   "!mp!(3[edc]|[eG-]G2(3[edc]|e-(3[ece]d-(3[dcB]|[c]G3/2(3[zBc](3[e f ^^f]",
   "g3/2{e g}[^^f]d3/2|^f3/2{df}[e]c3/2|d2(3f=f e|d3(3[edc]",
   "[e G-]G2(3[edc]|e-(3[ece]d-(3[dcB]|[cG-]G(3[zBc](3[e f ^^f]|g3/2{e g}[^^f]d3/2",
   "^f3/2{df}[e]c3/2|d3e"
  ].join("|"),"Po trzech uderzeniach odliczenia wejdź triolą. Utrzymaj G przez zmianę rytmu."),pickup:1,signature:"4/4"},
  excerpt(254,128,"Solo ad libitum","E",[
   "c2[z]!mf![G]{c^de=g}"
  ].join("|"),"Wejdź po pauzie, przed zmianą tonacji.",4,1),
  excerpt(254,128,"Solo po zmianie tonacji","F",[
   "[f A-]A[z]{de}[~f]{ed}|~g3/2{df}e{~g e d c}|[~d A-]A[z]{c d e}[.f]{g}",
   "a3/2{f a}[^g]e3/2|[z=g]{e f g e f}[d]{d ^c}[d]{~e-}|e2[e]{^de g}[^f]{=f}|e2[z]~f{e d}",
   "[f A-]A2(3[_td _te _tf]|f-(3[f d f]e-(3[e d c]|[d A-]A(3[z c'b](3[a g f]|a3/2{f a}[^g]e3/2",
   "[z=g e]{g e}[f]{^c d A d e f}|e2(3fff|d3z"
  ].join("|"),"Po zmianie tonacji pamiętaj o B i F naturalnym.",4,2),
  excerpt(255,128,"Tempo boogie","C",repeatBars([
   "[(GAce_ta].g)[z]|[(G.Ace_ta].g)[z]|[GAce_ta].g[e]|[gecA]A2",
   "[.c](3{c d c}[A c _t_e].d[z]|[.c](3{c d c}[A c _tg].c[e-]|[e c A G-]G2-|G4",
   "[g d g d g]d3/2|[e B e B e]B3/2|c4-|c2[z c B _B]",
   "A2[^G A c e]|g[_tg Mf z]Mg3/2|[f e c G-]G2-|G4",
   "z/2^f[z ^A B ^c ^f]|b2MbMc'|[~b g b ~a-a f a ~g-]|[g f e Md z]Mg[z]",
   "c2~C2|~C2[~C D E F]"
  ].join("|"),1,10,20),"Łuk zakończ krótkim G. Powtórz z wyraźnym A."),
  excerpt(255,129,"Solo ad libitum · F6","F",[
   "z[zF-]F3/2[F-]|F3/2[F-]F3/2[G]|[A]F[ F-]F2|[z].F[G A c d f]|_a4",
   "[_a].a[a a a a =a-]|[a f d c-c _c B A-]|[A]Mc[z]z[zG]|[G]Mc[G]d[G _G-]",
   "_G[_G _d]d[_G F-]|F2z2|z4|[_tf]Mf[f-]f[f f-]|[f f]f[f-f f f-]",
   "[f]Mb[z]z2|z4|c'3/2[b]_ab|[c']Mb[_a b c'b =a-]|[a f g a-a f g a-]",
   "a3/2[Mc']z2|[c'c'c'c'-]c'3/2[g]|[_g g g g-]g[e(f]|f) z z2",
   "z4"
  ].join("|"),"Policz pauzy przed pierwszym F i połącz synkopy na jednym wydechu.")
 ],"c","Powrót o świcie","[DF]Ac2|[BG]D[GB]d|[ce]GA[Bc]|G2E2",turn,"boogie","Po czterech taktach odpowiedzi wróć do tematu na pierwsze uderzenie.","guitar",4)

 // Nr 256. Przedtakt altu trwa trzy ósemki.
 const stab="~a~a~fz",run="[(aagf^g.a)]z",natural="[(aag=fg.a)]z"
 const fill="a3/4{a}g3/4{g}f3/4{f}e3/4{e}"
 const line="c2(ce)|B2(Bd)"
 const answer="[z].d[z]d3/2[d-]|dz[z(dfa)]"
 const seq=(page,system,notes,hint)=>excerpt(256,page,"Alt Es · "+system,"D",notes,hint)
 const bars256=[
  {...seq(130,"wiersz 1","[z]z|z2~Az|z2~^Gz|z2~=Gz|!<(!"+fill+"!<)!","Odlicz przedtakt. Wejdź na trzecią miarę kolejnych taktów, a potem narastaj z sekcją."),pickup:1.5,signature:"4/4"},
  seq(130,"wiersze 2–3",[stab,run,stab,run,"~a~a~=gz",natural,stab,run,line].join("|"),"Powtórz od początku drugiego wiersza po pierwszej wolcie. Wejdź od dołu pod łukiem."),
  seq(130,"wiersz 4 · pierwsza wolta","[z]d[B(dBdf)]|[~e~e]zz2","Po dwóch krótkich E policz trzy uderzenia i wróć do drugiego wiersza."),
  seq(130,"wiersz 4 · druga wolta","[z].d[z]d3/2[d-]|dz[z]!mf![(DEF]|[~GDEF~GDEF)]","Drugie zakończenie prowadzi do soli unisono. Słuchaj wspólnego początku ósemek."),
  seq(131,"wiersz 1","[G.G]z[z(FG^G]|[~AFG^G~AF=G^G]|[A.A)]z[z(^GA^A]|[B^GA^ABG=A^A]|[B.B)]zz2","Zwiększaj głośność krok po kroku. Sprawdź każdy znak przygodny po kresce taktowej."),
  seq(131,"wiersz 2","c'2[(bbaa]|[gfg.e)z]!sfz!~g3/2|"+stab+"|"+run+"|~a3/4{~a}[~a~f-]fz","Zacznij od górnego Cis. Po pauzie odpowiedz mocnym G."),
  seq(131,"wiersze 3–4",[run,"~a~a~=gz",natural,"~a3/4{~a}[~a~^f-]fz",run,line,answer].join("|"),"Po akcentach skróć ostatnią nutę pod łukiem. Trzy ósemki soli prowadzą do następnej strony."),
  seq(132,"wiersz 1","[_td'_td'_td'_td'z(dfa)]|[_td'_td'_td'_td'z(d=f_a)]|[_tb_tb_tb_tbz(ceb)]|(3a_ta_t_a_t(3g_tf_te","Zagraj pełne tenuto. W ostatnim takcie zmieść trzy ćwierćnuty w czasie dwóch."),
  seq(132,"wiersze 2–3","[(fAf g^g.a)]z|[(fAfg^g.a)]z|[(fAde^efab]|=c'<d'c'>[bafdef)]|[(bdb=c'^c'.d')]z|[(bdb=c'^c'.d')]z|[(aagfaagf]|[a.f)]zz2","Na wysokim C rozróżnij naturalne i podwyższone. Zakończ razem z sekcją."),
  seq(132,"wiersz 4","[(^c^BcBc)]Me[c]|[(B^ABAB)]Md[B]|[(A^GAG A)]Md[A]|"+fill,"Zagraj do końca zachowanego fragmentu. Zatrzymaj się przed autorskim boogie.")
 ]
 const riff="~C[EG]~A~G|~F[Ac]~A~F|~G[GE]~C~E|G2zz"
 const reply="[zF]Ac[AF]|z[Ac]Az|[zG]Ec[GE]|z[EG]Cz"
 const close="~G[Bd]~B~G|~F[Ac]~A~F|[CEGA]~c~G|~Cz3"
 const boogie=riff+"|"+reply+"|"+close
 lesson("Wspólne wejścia",84,[
  ...bars256,
  part("Boogie · 12 taktów",boogie,blues,"boogie","1–4 graj z trąbką i tenorem. W 5–8 odpowiadaj tenorowi, w 9–12 wróć do wspólnych akcentów.",{band:"brass"})
 ],"A",part("Trzy głosy",riff,"C7 F7 C7 C7","boogie","Skopiuj długość akcentów sekcji.",{band:"brass"}),
 part("Rozmowa z tenorem",boogie,blues,"boogie","W trybie „Zagraj sam” odpowiadaj tenorowi co dwa takty. Ostatnie cztery zagraj z sekcją.",{voice:"tenor",band:"brass",soloEnd:8}))
 const changes=twice(home)+" "+twice(turn)
 const melody="E[GA]c2|[AF]cA[GF]|G[Bd]B[AG]|E2Cz|G[Ec]e2|[cA]FAc|[Bd]g[dB]G|c3z"
 const lower="F2[AD]F|G2[BG]D|E[GE]C2|G2Ez|F[Ac]F2|D[GB]D2|E[GC]EG|~Cz3"
 lesson("Prowadzenie sekcji",88,[
  part("Kwintet saksofonowy · 16 taktów",melody+"|"+lower,changes,"swing","W pierwszych ośmiu taktach prowadź. Od dziewiątego zejdź pod pierwszy tenor i trzymaj drugi głos.",{band:"saxes"})
 ],"d",part("Wspólne odcięcie",lower,twice(turn),"swing","Graj pod tenorem. Skróć ostatnie C do jednej miary.",{band:"saxes"}),
 part("Dwa takty dla altu",melody,twice(home),"swing","Wybierz „Zagraj sam”. Po dwóch taktach sekcji wypełnij dwa takty ciszy. Wróć z nią na pierwszą miarę.",{voice:"tenor",band:"saxes",breaks:true}))
 const swingA="G[G_E]Cz|F[Ac]A z|[CE]GGz|_B2Gz|A[Fc]A z|[cA]F2z|G[GE]Cz|E2Gz|B[dB]Gz|A[cA]Fz|G[GE]Cz|[GB]d2z"
 const swingB="[zG]G[_BG]E|[zA]c[AF]z|[zE]G[GA]_B|[zc]G2z|[zA]c[ec]A|[zF]A[cA]z|[zG]_B[GE]C|[zE]G2z|[zB]d[BG]D|[zA]c[AF]C|[zG]E[GC]z|[zD]G2z"
 lesson("Swing i blues",92,[
  part("Blues · pierwszy obieg",swingA,blues,"swing","Kończ riff przed czwartą miarą. Słuchaj kroków kontrabasu.",{rhythmGuitar:true}),
  part("Blues · drugi obieg",swingB,blues,"swing","Poczuj pierwsze uderzenie bez grania. Wejdź na krótszą część pary ósemek.",{rhythmGuitar:true})
 ],"_B",part("Po drugiej stronie pulsu",swingB,blues,"swing","Powtórz riff ciszej, zachowując miejsca wejść.",{rhythmGuitar:true}),
 part("Po dwa z gitarą",swingA,blues,"swing","Wybierz „Zagraj sam”. Przejmuj ostatni rytm gitary w taktach 3, 7 i 11.",{voice:"guitar",rhythmGuitar:true}))
 const targets="F2Ac|B2dG|e2cG|E3z|A2cF|d2GB|G2Ec|C3z"
 const bop="[FG^F=F A cBA]|[BA^AB dBGF]|[ed^de cBAG]|E[EG]Cz|[AG^GAcA GF]|[dc^cd BAGF]|[GF^FG EcAG]|C3z"
 const cool="F3[A c]|B2z[dG]|e3[dc]|E2z2|A3[cF]|d2z[GB]|G3[EC]|C2z2"
 lesson("Bebop i cool jazz",80,[
  part("I · cele nad II–V–I",targets,twice(turn),"swing","Oprzyj pierwsze trzy takty na F, H i E. Usłysz tercję każdego akordu."),
  part("II · chromatyczne dojścia",bop,twice(turn),"bop","Celuj w te same nuty. Graj lekko półtony między nimi."),
  part("III · miejsce na oddech",cool,twice(turn),"cool","Przedłuż pierwsze nuty i zachowaj całą ciszę przy pianinie.")
 ],"F",part("Linia nad kontrabasem",bop,twice(turn),"bop","Słuchaj talerza i prowadź frazę przez kreskę."),
 part("Te same cele",cool,twice(turn),"cool","Po czterech taktach odpowiedz własną frazą nad szczotkami. Zachowaj F, H i E na początku następnego obiegu.",{voice:"piano",phraseBars:4}))
 const theme=melody+"|"+targets
 const smooth="E3/2[G]Ac|[zA]F[cA]F|G3/2[B]dB|[zE]C2z|G[Ec]e2|[zc]AFA|B[dg]dB|c3z|"+cool
 lesson("Własne solo i powrót",86,[
  part("Temat · trio jazzowe",theme,changes,"swing","Zapamiętaj pierwszy i dziewiąty takt formy. Zachowaj 16 taktów z kontrabasem, pianinem i perkusją."),
  part("Temat · smooth jazz",smooth,changes,"smooth","Zagraj ten sam temat nad równym pulsem gitary i elektrycznego pianina.")
 ],"c",part("Ostatni refren",smooth,changes,"smooth","Zagraj z pamięci. Sprawdź z nutami zakończenie ósmego taktu."),
 part("Finał · temat, solo, powrót",[theme,smooth,theme].join("|"),[changes,changes,changes].join(" "),"swing",
 "Zagraj temat w taktach 1–16. W taktach 17–32 improwizuj nad akordami według własnego pomysłu. Po przejściu perkusji wróć do tematu w takcie 33. „Zagraj sam” wycisza alt przez całą formę.",{finalForm:true}))
})()
