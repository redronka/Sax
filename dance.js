// Rozdziały 12–13. W zapisie skrótowym [] oznacza ósemki, {} szesnastki.
// Przykłady z podręcznika są osobnymi pętlami. Numery taktów liczymy od początku wskazanej części.
;(()=>{
 const abc=s=>expandNotes(s).replace(/<([^>]+)>/g,"{$1}").replaceAll("~","!accent!").replaceAll("_t","!tenuto!").replaceAll(" ","")
 function excerpt(no,page,name,key,notes,hint,meter=4,first=1,tempo){
  const count=notes.split("|").length
  const range=count===1?"takt "+first:"takty "+first+"–"+(first+count-1)
  return {...task(1,"Ćw. "+no+" · "+name+" · s. "+page+" · "+range,0,hint,abc(notes)),
   exercise:no,fullStudy:no===240||no===241,key,unit:4,meter,sourcePage:page,tempo,group:2}
 }
 function part(title,notes,chords,style,hint,extra={}){
  const harmony=chords.split(" ")
  return {...task(1,title,0,hint,abc(notes)),author:true,key:"C",unit:4,harmony,symbols:harmony,style,danceBand:style!=="smooth"&&style!=="samba",...extra}
 }
 function lesson(title,tempo,parts,tone,melody,dialog){
  const n=levels.length+1
  const count=parts.length
  parts.forEach((p,i)=>p.seconds=Math.floor(780/count)+(i<780%count?1:0))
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
 const row=(i,name,key,music,hint,meter)=>excerpt(239,i<12?116:117,i+". "+name,key,music,hint,meter)
 dance("Fokstrot i swing",84,[
  row(1,"Fokstrot","D","A2[_tB].d[(g]|g2)z2","Połącz G przez kreskę. W pauzie licz dalej."),
  row(2,"Swing moderato","D","[~F~A-][Az]z2|[~F~A-]A~d~f","Wejdź lekko na drugą ósemkę. Zachowaj puls podczas pauz."),
  row(3,"Swing","G","g3/2[(e]e2)","Utrzymaj pierwsze G przez półtora uderzenia."),
  row(4,"Fox moderato","F","g(e3/4{d}A)z","Zagraj szesnastkę tuż przed zejściem na A."),
  row(5,"Fox moderato","C","z3/4{(g}f3/4{e}d)[e(A-]|[A).A]zz2","Oddziel końcowe A od pauzy.")
 ],"G","Przed północą","G[AB]cE|[FA]c2A|[GB]d[Bd]G|c2z2",home,"swing","Porównaj równy podział z dłuższą pierwszą ósemką.","guitar")
 dance("Od mambo do bossa novy",86,[
  row(6,"Mambo","G","~D[z~F][~A]~F[~d-]|[d~c-]c~BA","Utrzymaj lekkie akcenty nad łukiem."),
  row(7,"Boogie","F","[z]_ta3/2~a~a","Trzy wejścia po pauzie."),
  row(8,"Calypso","C","c'c'b[ba-]|[a]a[z]zg","Przetrzymaj A przez kreskę. Powrót na G przygotuj w ciszy."),
  row(9,"Samba","G","{~g}[g]{a~(c'bag)}","Prowadź drugi przebieg na jednym oddechu.",2),
  row(10,"Madison","G","G[Be(^cd)]z|g[da]z2","Nie zgub pulsu po krótkim Cis."),
  row(11,"Bossa nova","D","g4-|[g]f[g-g]a[g-]|g4","Przenieś dźwięk przez kreskę bez ponownego ataku.")
 ],"A","Zatoka","[zE]G[Ac]B|A[Fc]A[GF]|G[Bd][zc]B|[Gc]E2z",home,"latin","Powtórz motyw raz z akcentem basu, raz z gitarą.","guitar")
 dance("Od cha-chy do rhythm and bluesa",88,[
  row(12,"Cha-cha mambo","A","(A3/2[cge)zA]","Po krótkiej pauzie wejdź dokładnie na ostatnią ósemkę."),
  row(13,"Bajao","C","[e]{cd}[ea]|[g]{de}g","Oprzyj pierwszą ósemkę o bas.",2),
  row(14,"Fokstrot","Bb","[_tf].f[(d].f)[_tf.f]","Oddziel powtarzane F.",4),
  row(15,"Rock and roll","F","z7/2[(c]|~a)~f[(gfdf)]","Wejdź na ostatnią ósemkę odliczenia przed pełnym taktem."),
  row(16,"Twist","F","z2z/2[ccc]|[ca]zz2","Odlicz wejście trzech ósemek przed pełnym taktem."),
  row(17,"Rhythm and blues","D","c3/2[c]dc|BABc","Zostaw czas na dłuższe pierwsze C.")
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
  excerpt(242,118,"Tempo boogie","A","!mf!!<(!a4!<)!|Me_tc_t^d[(e=g-]|=g4-|[=g)] [z]zz2","Wejdź na A ślizgiem od dołu. Po wzroście głośności skróć E. Zostaw całą pauzę po G."),
  excerpt(243,119,"Rumba","D","[z(aba fdef)]|[g]g[e]g2|[z(gag e cde)]|[f]f[a]f2","W pierwszym i trzecim takcie prowadź siedem ósemek jednym wydechem.")
 ],"E","Na dwóch ulicach","[CEGA]c[AG]|[FzAc]A2|[GBdB]G[AG]|E[DC]C2",home,"boogie","Powtórz wysokości tematu z rytmem rumby. Zacznij po pauzie.")
 dance("Swing i rock and roll",90,[
  excerpt(244,120,"Swing","Eb","z2z/2!f![(b]a3/4{g)}|[b]~b[z]z3/4{(b}a3/4{g)}","Zagraj trzy nuty pod łukiem, potem dwa wyraźne B. Policz pauzę ósemkową z kropką."),
  excerpt(245,120,"Rock and roll","G","GAB D|G[AB-]B[DD]|GAB[dd]|=f[dB-BGAG]","Zachowaj synkopę na H. W czwartym takcie obniż Fis do F.")
 ],"G","Dwa riffy","G[GB]cB|A[Ac][AF]E|[GB]d[dB]A|G2E2",home,"rock","Ułóż drugi riff nad tymi samymi akordami. Oprzyj wejście na werblu.")
 dance("Samba i koda",66,[
  excerpt(246,121,"Samba vivo","C","!f!{~(c'egc')~(be^gb)}|{~(a c f a)~(g^ceg)}|{~(fedc)~(B G A B)}|[c z]z","Akcent pod łukiem zagraj powietrzem. Po czterech taktach zatrzymaj się na fermacie.",2),
  excerpt(246,121,"Powrót od znaku segno · wiersz 2","C","{~(egc'bag_gf}|{~egc'bag_gf}|{~egc'bagfe}|[d)z]{z(f e_e)}","Powtórz motyw od znaku segno. W pierwszych dwóch taktach zagraj G, potem Ges. Przed następną grupą zostaw miejsce na oddech.",2),
  excerpt(246,121,"Koda · ostatni wiersz","C","{G^GA^ABc^cd}|{^def^f}[g z]|{~(ecde~fdef}|{~gefg~afga}|{~bgab c'bc'd'}|[e')]{~C~C}[~Cz]","Po D.S. wróć do znaku na początku drugiego wiersza. Przy znaku kody przejdź do tego wejścia.",2)
 ],"c","Po przejściu","[zG]c[Ec]G|[AFcA]F[GA]|[zB]dG[BA]|c2z2",home,"samba","Zaczekaj na przejście perkusji, potem odpowiedz krótkim motywem.","drums")
 dance("Solo i tutti",84,[
  excerpt(247,122,"Midnight · unisono","G","z3!f!D|~G2[_t=F].D[~G-]|Gzz[~D~G-]|[G~A]~G[~=F].D[~G]","Odlicz trzy uderzenia przed wejściem. Po opadającym zakończeniu G posłuchaj ciszy."),
  excerpt(247,122,"Midnight · solo","G","[G(~GB~d=g~_afe)]","Rozpocznij solo od drugiej ósemki. Podkreśl D i As.",4,5),
  excerpt(248,122,"Sax-rhythm · solo altu","C","[~(ceg c'-]c'[~^c^e]|[^g^c'-]c'3)","Prowadź linię do wysokiego Cis. Utrzymaj rytm na zmianach znaków."),
  excerpt(248,122,"Sax-rhythm · tutti","C","~c3~(c|^c4)","Zagraj wspólny akcent przed zmianą wysokości.")
 ],"D","Sygnał dla zespołu","[CEGc]e2|[cA]F[Ac]f|d[BG]AG|~c~G~Ez",home,"boogie","Prowadź przez cztery takty. Zakończ trzema wspólnymi akcentami.","piano",4)
 dance("Slow-fox i rozwój tematu",70,[
  excerpt(249,123,"Slow-fox · temat","A","z2!mf!^DE|A4-|[A]_tB[_tc-]c[AE]|=G4","Po odliczeniu wejdź na Dis. Śpiewnie połącz A z dalszą frazą."),
  excerpt(249,123,"Special-chorus · po zmianie tonacji","C","{(cB}[c-]c3)|[z(d^defecG)]","Porównaj początek z tematem. Pilnuj przejścia przez Dis."),
  excerpt(250,124,"Tempo slow-foxa","F","[z!p!(AcAcADE)]|[DD-]D3|[z(AcA)][c]A[_D-]|_D4","Utrzymaj Des przez kreskę. Wróć do pełnej barwy po pauzie.")
 ],"A","Wieczorne światła","E2[GA]c|A3[G F]|D[G B]d2|c3z",home,"smooth","Zostaw pierwszą i ostatnią nutę. W środku zmień kierunek melodii.")
 dance("Temat i dwie przeróbki",80,[
  excerpt(251,125,"Temat","G","E[GB-][B]B3/2|~F3/2[.A]z[z(^A]|B)[A(G][G)]F3/2|[_tE.B]zz2","Na pierwszym H zachowaj ciągłość. Ais rozwiąż na H."),
  excerpt(251,125,"I przeróbka","G","z2z/2[(bge)]|[(efgb-][b)]~b[z]|[(fg^ga)z c'b^g]","Po przedtakcie zagraj wznoszące ósemki płynnie. Posłuchaj, gdzie pada akcent."),
  excerpt(251,125,"II przeróbka","G","z2z/2[g a^a]|[b e'^a b-b(g e c]|[^de^ef- f)]~b[z]","Przygotuj chromatyczne dojście w przedtakcie. Zagraj drugi takt w równych ósemkach.")
 ],"B","Trzecia wersja","E[GB]cG|[AF]A[cA]F|B[dB][AG]D|E2C2",home,"swing","Zaproponuj trzecią wersję. Przenieś jeden akcent i dodaj krótką nutę przed celem.")
 dance("Niewinny żart",84,[
  excerpt(252,126,"Tutti","C","!f![(c'ga c'-]c'2)|[(b^fb a-]a2)","Zacznij z całą sekcją. Nie powtarzaj ataku na długiej nucie."),
  excerpt(252,126,"Tenor solo","C","b!p![(^FGAGce)]|e2e2|z[(g^fag ec)]|B4","Po wysokim H zejdź do krótkiego wejścia tenorowego. Wzmacniaj do E.",4,4),
  excerpt(252,126,"Slow","F","A2A2|z[(c=BdcAF)]|E4","Zwolnij puls. Usłysz H naturalne przed zejściem na E.",4,1,62),
  excerpt(252,127,"Powrót tutti · wiersz 1","F","[z(^A]B3/4{d}[ag](3[b^da]|[g)]~G3/2[~G~_B~^c~e]","Wróć do wspólnego rytmu po trioli. Przenieś akcenty na końcowe cztery ósemki.",4,4,80)
 ],"F","Zmiana prowadzenia","~c~G~Ez|[zF]Ac2|[Bd]GA[Bd]|~c2~Gz",home,"swing","Odpowiedz na sygnał sekcji. Po krótkiej pauzie wróć z zespołem.")
 function solo253(first,music,chords,hint){
  const harmony=chords.split(" ")
  return {...excerpt(253,127,"Solo ad libitum","G",music,hint,4,first),harmony,symbols:harmony,style:"boogie",danceBand:true}
 }
 const soloParts=[
  solo253(1,"[b]g[eg]g[e]|[(gb]g)z[de]|g[GABdeg]|=f[GBdcBG]|{(c_BcB)}[GABd]z|[z_B G A B d e g]",
   "G6 G6 G6 G7 C7 C7","W piątym takcie zagraj rozpisany tryl na B. Nie zgub basu na zmianie akordu."),
  solo253(7,"[^fd]Bz[FG]|d(3[BAG][FGBd]|[cBcBc]d[c]|[Bd.eg_b gag]|z[DEGABc]|[dege]dz",
   "G6 G6 Am7 D7 G6 G6","W trioli zejdź do G, następnie odbuduj linię od Fis. Domknij pierwszy obieg."),
  solo253(13,"[zG^ABABGE]|D[zE](3[GA^A]B|[zG^ABABGE]|[DEDE]=F[AB]|[dd]cg[zc]|(3[_BcB][GABc]B",
   "G6 G6 G6 G7 C7 C7","Porównaj wejścia Ais i A naturalnego. Graj triole w tym samym pulsie."),
  solo253(19,"=B[FG Bdeg]|[fdBAG]E[G]|(3[ABA][EB](3[ABA]E|[GEGEFde(g-]|[g)=fe_ed]G[G]|[^ABGF]Gz",
   "G6 G6 Am7 D7 G6 G6","Przez ostatnie sześć taktów doprowadź linię do G. Potem ułóż własną odpowiedź.")
 ]
 const soloHarmony=soloParts.flatMap(p=>p.harmony)
 lesson("Boogie-woogie",86,[
  excerpt(253,127,"Temat","G","<d_c=c>[Bdgb]{(baba)}[gb]|{(baba)}[bc']a z","Przed wejściem H zagraj trzy przednutki. Tryl rozpisano na cztery szesnastki."),
  ...soloParts
 ],"G",part("Ruchomy bas","[GBdg]b2|[GBdg]d2|[Bdeg]b[ag]|[dB]G2z","G6 G6 G6 G7","boogie","Posłuchaj ruchu basu i zachowaj rytm pierwszego taktu."),
 {...soloParts[0],title:"Ćw. 253 · Dwa obiegi nad basem boogie · s. 127 · solo, takty 1–24",
  bars:soloParts.flatMap(p=>p.bars),harmony:soloHarmony,symbols:soloHarmony,
  hint:"Najpierw posłuchaj zapisanej partii. Wybierz „Zagraj sam” i ułóż własne 24 takty nad tym samym basem."})
 dance("Od tematu do własnego solo",76,[
  excerpt(254,128,"Slow-fox · temat","E","z3!mp!(3[edc]|[eG-]G2(3[edc]|e(3[ece]d(3[dcB]","Po trzech uderzeniach odliczenia wejdź triolą. Utrzymaj G przez zmianę rytmu."),
  excerpt(254,128,"Solo ad libitum · wejście","E","c2[z]!mf![G]{c^de=g}","Rozpocznij po pauzie. Na ostatniej ćwierćnucie wyraźnie pokaż cztery szesnastki."),
  excerpt(255,128,"Tempo boogie","C","[(GAce_ta].g)[z]|[(G.Ace_ta].g)[z]","Łuk zakończ krótkim G. Powtórz z wyraźnym A."),
  excerpt(255,129,"Solo ad libitum · F6","F","z[zF-]F3/2[F-]|F3/2[F-]F3/2[G]","Policz pauzy przed pierwszym F i połącz synkopy na jednym wydechu.")
 ],"c","Powrót o świcie","[DF]Ac2|[BG]D[GB]d|[ce]GA[Bc]|G2E2",turn,"boogie","Po czterech taktach odpowiedzi wróć do tematu na pierwsze uderzenie.","guitar",4)

 // Nr 256. Na początku pierwszej pętli pauza przedtaktu dopełniona do 4/4.
 const stab="~a~a~fz",run="[(aagf^g.a)]z",natural="[(aag=fg.a)]z"
 const fill="a3/4{a}g3/4{g}f3/4{f}e3/4{e}"
 const line="c2(ce)|B2(Bd)"
 const answer="[z].d[z]d3/2[d-]|dz[z(dfa)]"
 const seq=(page,system,notes,hint)=>excerpt(256,page,"Alt Es · "+system,"D",notes,hint)
 const bars256=[
  seq(130,"wiersz 1","z4|z2~Az|z2~^Gz|z2~=Gz|!<(!"+fill+"!<)!","Odlicz przedtakt. Wejdź na trzecią miarę kolejnych taktów, a potem narastaj z sekcją."),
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
