// W zapisie roboczym k oznacza C³. Przy składaniu nut zamieniamy je na ABC c'.
const accents=s=>s.replace(/[A-Ga-gk]/g,"!accent!$&")
const first24="!mf!g2g|(agf)|e2e|(gfe)|!<(!(d2e|f2g)!<)!"
const last24="!f!a2!>(!a|(kba)|(g3!>)!|e2)z|!p!f2f|(agf)|(e3|g2)z|!f!a2!>(!a|(kba)|(g3!>)!|e2)z|!<(!(fga|b2g)|(k3|!<)!k)zz"
const repeat25=["(c2d2|cdc)z","(d2c2|dcd)z",accents("ccdd|edcz"),"(cded|cBAB|c)zz2","(dedc|ecde|d)zz2",accents("cdcd|ecec|dzz2"),"(ecde|fcfd|c)zz2",accents("dcec|decd|czz2"),"(dece|fcde|c)zz2"]
book.push(
 "G2G|E3|F2F|D3|CEG|c2B|A3-|Azz|BBA|F2D|AAG|E3|DDE|FAc|B3-|Bzz|G2G|E3|F2F|D3|FAG|A2B|c3-|czz",
 "CEG|c2c|B3|ABc|B2A|G3|GEC|A2A|G3|DEF|E2D|G3|GEC|A2A|G3|DEF|E2D|HC3",
 held("defgabkkbagfed"),
 [..."def"].flatMap(n=>[swell(n,3),accents(n.repeat(3)+"z")]).concat(swell("edf",3),accents("eeez")).join("|"),
 "dede|d2f2|efef|e4|fdfd|f2e2|dedf|e3z",
 "d2e|f2d|e2e|efe|d2e|f2d|fdf|He3",
 [..."gabkkbag"].map((n,j)=>(j<4?"!p!!<(!":"!f!!>(!")+n+"2"+n+n+"|"+(j<4?"!<)!":"!>)!")+"H"+n+"4").concat("!<(!a2bb|!<)!Hk4").join("|"),
 "k2ba|g2g2|bgab|k2g2|k2ba|g2g2|aaga|k3z|aaka|gzzb|aagg|k2b2|aaka|g3g|bgab|Hk4",
 [first24,'"^1."(e3|g)zz',first24,'"^2."(e3|e)zz',last24,last24].join("|"),
 [...repeat25.flatMap(s=>[s,s]),"c2c2|Hd4"].join("|")
)
// Sekwencje diatoniczne z ćwiczeń 26–32. Osobno zapisane zwroty i zakończenia.
function sequence(from,to,pattern){
 const step=from<=to?1:-1
 return Array.from({length:Math.abs(to-from)+1},(_,j)=>{
  const base=from+j*step
  const phrase=typeof pattern==="function"?pattern(base):pattern
  return phrase.replace(/[CDEFGABc]/g,n=>notes[base+step*notes.indexOf(n)])
 }).join("|")
}
const intervals=[
 [sequence(0,12,"(C2D2|C3)z|(CDED|C)zz2")+"|(b2k2|b3)z|(kbab|k)zz2",
  sequence(14,2,i=>([10,8].includes(i)?"(C2D2|C3)z":"C2D2|C3z")+"|(CD)(ED)|Czz2")+"|D2C2|D3z|(CD)(ED)|Czz2"],
 [sequence(0,11,"(C2E|D2F|E3|C)zz"),sequence(14,4,"CzE|DzF|(ECE|F)zz")+"|FzD|EzC|(DED|C)zz"],
 [sequence(0,11,i=>"(CF)|C/2D/2 E/2F/2|"+(i===11?"F":"C")+"z"),
  sequence(14,4,"CF|(C/2D/2) E/2F/2|Cz")+"|FC|(F/2E/2) D/2C/2|EA|(G/2F/2) E/2D/2|Cz"],
 [sequence(0,10,"(C2G2)|(C3/2D/2EF|G2)z2"),sequence(14,4,"(C3G)|(CDE3/2F/2|G3)z")],
 [sequence(0,9,"C(D/2E/2) (F/2G/2)|A2C|A2z"),
  sequence(14,5,"(C/2D/2 E F/2G/2)|(AC3/2A/2|C2)z")+"|(G/2A/2 G/2F/2 E/2D/2|C2)z"],
 [sequence(0,8,"(CD/2E/2|FG/2A/2)|(BA/2G/2|FE/2D/2)|(C2|B)z"),
  sequence(14,6,i=>"C3/2(D/2|E/2F/2 G/2A/2)|B3/2(A/2|G/2F/2 E/2D/2)|"+(i===6?"":"CB|Cz"))+"(B/2A/2)(G/2F/2)|(E/2D/2)HC"],
 [sequence(0,7,i=>(i<2?"!<(!":"")+"(C2D3/2E/2|F3/2G/2 A3/2B/2|"+(i<2?"!<)!":"")+"c)zCz"),
  sequence(14,7,i=>(i>12?"!>(!":"")+"C2(D3/2E/2)|(FG)(A3/2B/2)|"+(i>12?"!>)!":"")+(i===7?"cCc":"ccC")+"z")]
]
for(const pair of intervals)book.push(pair.join("|"))
function study(i,title,seconds,meter,hint,group=4){
 return {...task(1,title+" · ćw. "+i,seconds,hint,book[i]),i,meter,group}
}
function warm(title,seconds,hint,music,meter=4){
 return {...task(0,title,seconds,hint,music),meter}
}
function song(title,hint,music,harmony,style,seconds=300,meter=4){
 return {...task(2,title,seconds,hint,music),meter,harmony:harmony.split(" "),style}
}
function jam(title,hint,music,harmony,style,voice="",meter=4,seconds=360){
 return {...song(title,hint,music,harmony,style,seconds,meter),section:3,voice}
}
const sustain=s=>[...s].map(n=>n+"4|z4").join("|")
const waltz="G6 Em7 Am7 G6 Am7 Cmaj7 Dm7 G6"
const river="G6 Cmaj7 Dm7 Em7 Dm7 Em7 Am7 G6"
const blue="G7 G7 G7 G7 C7 C7 G7 G7 D7 C7 G7 G7"
levels.push(
 {title:"Walc na trzy",tempo:66,items:[
 warm("Długie G na trzy",120,"Graj przez dwa takty na jednym wydechu. Odpocznij przez trzeci.","G3-|G3|z3",3),
 warm("Fala na A i H",120,"Narastaj przez trzy uderzenia, potem wycisz ton przez kolejne trzy.","!<(!A3-|!<)!!>(!A3!>)!|z3|!<(!B3-|!<)!!>(!B3!>)!|z3",3),
 warm("Trzy kroki",120,"Połącz nuty na jednym wydechu. Na pauzie policz do trzech.","(GAB|BAG)|z3",3),
 study(16,"Wolny walc",420,3,"Poczuj pierwsze uderzenie każdego taktu. Przytrzymaj nuty połączone przez kreskę taktową."),
 study(17,"Melodia ludowa",300,3,"Graj po trzy takty. Wróć do niskiego C bez zaciskania ust.",3),
 song("Trzy kroki nad rzeką","Posłuchaj basu na raz. W drugim zdaniu wróć na G.","G2A|B3|ABc|B2z|A2G|E3|FGA|G3",waltz,"waltz",360,3),
 jam("Odpowiedz na trzy","Odpowiadaj na G, A i H. Za drugim razem zacznij po pauzie i zakończ na G.","G2A|B2z|BAG|G2z|A2B|A2z|zAB|G3","G6 Em7 G6 Em7 G6 Em7 G6 Em7","waltz","piano",3)
 ]},
 {title:"Klapa oktawowa",tempo:60,items:[
 warm("Spokojny wydech",180,"Wytrzymaj sześć uderzeń i odpocznij przez cztery.","G4-|G2z2|z2A2-|A4|z4|B4-|B2z2|z2G2-|G4|z4|A4-|A2z2|z2B2-|B4|z4"),
 warm("Powrót z C²",180,"Zmieniaj palce na A, H i C² bez poruszania szczęką.","A2B2|c2B2|z4"),
 {...task(1,"Przed ćw. 18 · D²",120,"Zamknij sześć klap i naciśnij klapę oktawową lewym kciukiem. Po każdej fermacie odpocznij.",held("dddd")),hold:true},
 study(18,"Drugi rejestr",240,4,"Graj od D² do C³ i wróć. Po każdym dźwięku weź spokojny oddech."),
 study(19,"Fala i akcent",240,4,"Zmieniaj głośność na długiej nucie. Krótsze zacznij wyraźnym ruchem języka.",3),
 study(20,"D², E², F²",120,4,"Trzymaj klapę oktawową. Zmieniaj palce prawej ręki równo z pulsem."),
 study(21,"Na trzy w górze",120,3,"Odliczaj trzy uderzenia. Zakończ spokojnym E²."),
 song("Po drugiej stronie","Przejdź płynnie z C² na D². Po czwartym takcie weź oddech.","G2A2|B2c2|d4|e2dz|d2f2|e2d2|c2A2|G4",river,"smooth"),
 jam("Echo w oktawie","Powtórz pytanie gitary oktawę wyżej. Najpierw graj D² i E², potem dodaj F².","D2E2|D3z|d2e2|d3z|D2EF|E2Dz|d2ef|e2dz",Array(8).fill("Dm9").join(" "),"smooth","guitar",4,300)
 ]},
 {title:"Dynamika w górnym rejestrze",tempo:60,items:[
 warm("Stabilny początek",120,"Graj cztery uderzenia i tyle samo odpoczywaj.",sustain("GA")),
 warm("Równe brzmienie",180,"Sprawdź tunerem środek każdej nuty. Zachowaj spokojny wydech.",sustain("def")),
 warm("Łuk głośności",120,"Zacznij G² cicho, wzmocnij i wróć do początkowej głośności.","!<(!g4-|!<)!!>(!g4!>)!|z4"),
 study(22,"Głośniej i ciszej",420,4,"Pierwsze cztery pary zacznij cicho, kolejne cztery mocno. Odpocznij po fermatach."),
 study(23,"Od C³ w dół",300,4,"Utrzymaj równą barwę. Policz pauzy przed kolejnym wejściem."),
 song("Światła po deszczu","Narastaj do czwartego taktu, potem stopniowo wycisz frazę.","d2e2|f2g2|a4|g3z|g2f2|e2d2|c2A2|G4","Dm9 G7 Am7 G7 Dm7 Em7 Am7 G6","rise"),
 jam("Ten sam motyw, inna siła","Powtórz rytm na G¹–A¹, C²–D² i D²–E². Wróć do G¹. W kolejnym przebiegu zagraj ciszej.","G2Az|G3z|G2Az|G3z|c2dz|c3z|c2dz|c3z|d2ez|d3z|G3z|G2z2",blue,"blues")
 ]},
 {title:"Legato i powtórki",tempo:60,items:[
 warm("Dwa rejestry",180,"Utrzymuj tę samą barwę przed zmianą chwytu i po niej.",sustain("cd")),
 warm("Łuk i akcent",180,"Zagraj płynnie, potem powtórz z akcentami.","(cde)c|z4|"+accents("cdec")+"|z4"),
 study(24,"Dwa zakończenia",390,3,"Powtórki są rozpisane. Za pierwszym razem zakończ na G², za drugim na E². Zmieniaj głośność pod łukiem."),
 study(25,"Legato i akcenty",390,4,"Każdy wzór zagraj dwukrotnie, jak w nutach. Przy przejściu C²–D² skoordynuj kciuk i pozostałe palce."),
 song("Dwie drogi","Powtórz trzy takty. Pierwszą frazę zawieś na A, drugą domknij na G.","(G2AB|c2B2)|A2G2|A3z|(G2AB|c2B2)|A2G2|G4","G6 Cmaj7 Am7 D7 G6 Cmaj7 Am7 G6","smooth"),
 jam("Inne zakończenie","Powtarzaj początek pytania. Zmień tylko dwie ostatnie nuty.","GAB2|A2Gz|GAB2|B2Az|GAB2|A2Gz|GAB2|A2Gz","G6 Em7 G6 Am7 G6 Em7 G6 G6","smooth","piano")
 ]}
)
const intervalLessons=[
 ["Sekundy",60,4,4,"GA","Przesuń jeden palec bez przerwy w wydechu.",
 song("Kołysanka nad wodą","Łącz sąsiednie dźwięki. Zostaw miejsce na oddech po czterech taktach.","(G2A2|B2A2)|G2F2|E3z|(F2G2|A2B2)|A2G2|G4",river,"smooth"),
 jam("Stopień wyżej","Przesuń pytanie o jeden stopień w górę. Zachowaj jego rytm.","G2A2|G3z|A2B2|A3z|A2B2|A3z|B2c2|B3z","G6 G6 Am7 Am7 Am7 Am7 Cmaj7 Cmaj7","smooth","piano")],
 ["Tercje",60,3,4,"GB","Zapamiętaj pierwsze cztery takty i przenieś ruch na kolejny stopień.",
 song("Walc w oknie","Zagraj lekko na raz. W drugim zdaniu zacznij tercję od A.","(G2B|A2c)|B2G|E2z|(A2c|B2d)|c2A|G3",waltz,"waltz",300,3),
 jam("Zaśpiewaj i zagraj","Zanuć odpowiedź podczas pytania. Potem zagraj ją na G–H lub A–C.","G2B|G2z|A2c|A2z|A2c|A2z|G2B|G2z","G6 G6 Am7 Am7 Am7 Am7 G6 G6","waltz","piano",3)],
 ["Kwarty",58,2,3,"Gc","Po skoku zagraj cztery równe ósemki. Licz raz i dwa i.",
 song("Spacer z kontrabasem","Posłuchaj basu w pauzach. Każdy skok wykonaj na jednym wydechu.","(Gc)|B/2A/2 G|Ez|AD|(DG)|F/2E/2 D|DG|Gz","Cmaj7 G6 Cmaj7 D7 G6 Dm7 G6 G6","duo",300,2),
 jam("Kwarta na koniec","Odpowiadaj kontrabasowi. W ostatnim takcie odpowiedzi zagraj D–G lub G–C.","DG|Dz|E/2F/2 E|DG|Gc|Gz|A/2B/2 A|Gc","G6 G6 Cmaj7 G6 Cmaj7 Cmaj7 Am7 Cmaj7","duo","bass",2)],
 ["Kwinty",56,4,3,"Gd","Przy przejściu w górę zachowaj głośność dolnego dźwięku.",
 song("Stały punkt","Słuchaj stałego G w basie. Wydłuż pierwszą nutę z kropką.","(G2d2)|B3/2A/2G2|D2A2|G3z|(G2d2)|c3/2B/2A2|D2A2|G4",river,"pedal"),
 jam("Skok i cisza","Zagraj G¹–D² i odczekaj cały takt. Potem zmień rytm skoku.","G2d2|z4|Gdz2|z4|d2G2|z4|dGz2|z4","G6 G6 G6 G6 G6 G6 G6 G6","pedal")],
 ["Seksty",54,3,3,"Ge","Przygotuj oddech na cały łuk. Opadające ósemki graj lekko.",
 song("Dalekie światła","Zostaw dużo powietrza na zejście po wysokim E.","(G2e|d2c)|B2A|G2z|(E2c|B2A)|G2F|E3","Em7 Dm7 G6 G6 Cmaj7 Am7 G7 Cmaj7","ballad",300,3),
 jam("Powrót po stopniach","Po sekście pianina odpowiedz sąsiednimi nutami w dół.","G2e|e2z|edc|B2z|E2c|c2z|cBA|G2z","Em7 Em7 Dm7 G6 Cmaj7 Cmaj7 Am7 G6","ballad","piano",3)],
 ["Septymy",52,2,2,"Fe","Zacznij powoli. Usłysz cel skoku przed zmianą chwytu.",
 song("Tuż przed domem","Po septymie F¹–E² zrób mały krok do F². W drugiej frazie zacznij niżej.","(Fe)|f2|e/2d/2 c|Az|(Ed)|e2|d/2c/2 B|Gz","Fmaj7 Fmaj7 Cmaj7 Am7 Em7 Em7 Dm7 G6","guitar",300,2),
 jam("Jeszcze jeden krok","Odpowiedz gitarze septymą i wejdź o stopień wyżej. Odlicz pauzę.","Fe|ez|Fe|fz|Ed|dz|Ed|ez","Fmaj7 Fmaj7 Fmaj7 Fmaj7 Em7 Em7 Em7 Em7","guitar","guitar",2)],
 ["Oktawy",52,4,3,"Gg","Dopasuj barwę góry do dołu. Pilnuj rytmu z kropką.",
 song("Dwa piętra","Powtórz cztery takty oktawę wyżej, zachowując rytm i miejsca oddechu.","G2A3/2B/2|c2B2|A2G2|G3z|g2a3/2b/2|k2b2|a2g2|g3z","G6 Cmaj7 Am7 G6 G6 Cmaj7 Am7 G6","smooth"),
 jam("Echo w dwóch rejestrach","Odpowiedz oktawę wyżej i ciszej. W drugiej parze wróć na dół i zagraj mocniej.","G2AB|A2Gz|g2ab|a2gz|a2bg|g3z|A2BG|G3z","G6 Am7 G6 Am7 Am7 G6 Am7 G6","smooth","guitar")]
]
intervalLessons.forEach(([title,tempo,meter,group,pair,hint,melody,impro],j)=>{
 const i=26+j,[lo,hi]=pair
 const parts=intervals[j].map((music,direction)=>({
  ...study(i,title+(direction?" w dół":" w górę"),390,meter,hint,group),
  bars:music.split("|"),firstBar:direction?intervals[j][0].split("|").length:0
 }))
 levels.push({title,tempo,items:[
  warm("Dwa punkty",180,"Zagraj osobno oba dźwięki skoku. Sprawdź każdy z tunerem.",sustain(pair)),
  warm("Na jednym wydechu",180,"Połącz dźwięki w obu kierunkach. Odpocznij po każdej parze.","("+lo+"2"+hi+"2)|z4|("+hi+"2"+lo+"2)|z4"),
  ...parts,melody,impro
 ]})
})
