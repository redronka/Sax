// Wersje ćwiczebne dla altu Es. Tempo, rytm i akompaniament są dostosowane do rozdziału.
function excerpt(from,title,artist,focus,tempo,hint,music,harmony,style="smooth",url=""){
 return {...song(title,hint,music,harmony,style),from,artist,focus,tempo,url}
}
function chorus(...args){
 return {...excerpt(...args),vocal:true}
}
const tgdUrl="https://www.youtube.com/watch?v=2DrV-PYilXU"
function maryiExcerpt(from,last,tempo){
 return {vocal:true,...maryiPart(1,last,"C"),from,tempo,totalBars:last,artist:"TGD",url:tgdUrl,
  focus:"Zwrotka · C-dur · 6/8",
  hint:last===3?"Po pauzie zagraj E¹, F¹, G¹ i C². Trzymaj C² do końca pętli bez ponownego ataku.":
   "Zacznij tak jak po poziomie 7. Przetrzymaj C² do początku czwartego taktu, potem zagraj F¹, G¹, A¹ i C²."}
}
const rhythmPractice=excerpt(6,"Rytm na G i A","","",64,
 "Zacznij na samym G. Za drugim razem dodaj A i zachowaj pauzę.",
 "GGGA|G2zz","G6 D7","guitar")
const introUrl="https://www.youtube.com/watch?v=shYBwCZVAuE"
const repertoire=[
 [
  maryiExcerpt(3,3,56),
  chorus(4,"Right Here Waiting","Richard Marx","Początek refrenu",60,
   "W uproszczonym rytmie powtórz G, a potem zejdź do D. Posłuchaj odpowiedzi pianina w pauzie.",
   "GGFE|D2z2","Cmaj7 G6")
 ],
 [
  maryiExcerpt(8,6,60),
  chorus(10,"Right Here Waiting","Richard Marx","Refren · dwa zdania",60,
   "Zagraj obie części refrenu w uproszczonym rytmie. Zostaw oddech przed powtórzeniem D.",
   "G2G/2F/2 E|D3z|D2D/2E/2 F|E3z","Cmaj7 G6 Dm7 Am7"),
  excerpt(10,"Star Trek","Alexander Courage","Fanfara · kwarty",58,
   "Ćwiczenie na kwartach z fanfary. Najpierw usłysz górny dźwięk, potem połącz go z dolnym.",
   "(G2c2)|(c2f2)","Cmaj7 Fmaj7","ballad"),
  excerpt(11,"Star Wars","John Williams","Temat główny · kwinta",66,
   "Zacznij od skoku kwinty w uproszczonym rytmie. Utrzymaj górny dźwięk bez zwiększania nacisku.",
   "C2G2|FEDc|G3z|FEDc","Cmaj7 Dm7 G6 Cmaj7"),
  excerpt(10,"El Dorado","Elton John","Wstęp · trąbka",60,
   "Zagraj początek partii trąbki w równym rytmie. Od poziomu 10 ćwicz pierwszy takt, po 14 połącz całość.",
   "GGcG|c2e2|g2fe|c3z","Cmaj7 Am7 Fmaj7 Cmaj7","rise",introUrl)
 ]
]
for(const s of repertoire[0])s.lessonVersion={}
repertoire[1].at(-1).lessonVersion={
 bars:["GGcG","z4"],harmony:["Cmaj7","Am7"],
 hint:"Powtórz G, skocz o kwartę do C² i wróć. W drugim takcie odpocznij."
}

// Warianty istniejących partii. Pełny wokal pochodzi z lokalnych nut TGD.
function vocalLoop(from,last,key,tempo,hint){
 return {...maryiPart(1,last,key),artist:"TGD",from,vocal:true,tempo,url:tgdUrl,
  focus:"Takty 1–"+last+" · "+key+"-dur",totalBars:last,hint,lessonVersion:{}}
}
function filmLoop(from,index,key,tempo,focus,music,chords,hint){
 const original=repertoire[1][index]
 return {...excerpt(from,original.title,original.artist,focus,tempo,hint,music,chords,"guitar",original.url),
  key,unit:4,lessonVersion:{}}
}
repertoire.push(
 [
  vocalLoop(17,12,"C",62,"Połącz pierwsze dwa zdania. Nabierz powietrza po szóstym takcie i zachowaj długość wiązań."),
  filmLoop(20,3,"G",66,"Temat · G-dur","G2d2|cBAg|d3z|cBAg","Gmaj7 Am7 D7 G6","Zagraj kwintę G–D w uproszczonym rytmie. W drugiej pętli zostaw sam podkład."),
  {...repertoire[1][1],from:16,tempo:66,lessonVersion:{},focus:"Refren · oddechy",hint:"Zagraj uproszczony rytm refrenu. Oddychaj po drugim takcie. Powtórz ciszej z samym podkładem."}
 ],
 [
  vocalLoop(26,16,"A",56,"Przenieś melodię do A-dur. W takcie 9 połącz D³ i Cis³ bez ściskania ustnika."),
  filmLoop(23,4,"D",62,"Trąbka · D-dur","AAdA|d2f2|a2fe|d3z","Dmaj7 Bm7 Gmaj7 Dmaj7","Zagraj znany wstęp w D-dur. Zachowaj uproszczony puls przy przejściu na Fis."),
  filmLoop(31,2,"A",64,"Fanfara · A-dur","(e2a2)|(a2d'2)","A6 Dmaj7","Połącz dwie kwarty w równym rytmie i odetchnij przed powtórką.")
 ],
 [
  vocalLoop(36,25,"A",62,"Doprowadź linię wokalu do powrotu pierwszego motywu. Na wiązaniach nie ponawiaj ataku."),
  filmLoop(40,3,"Bb",70,"Temat · B-dur","B,2F2|EDCB|F3z|EDCB","Bbmaj7 Cm7 F7 Bb6","Zagraj kwintę od niskiego B, potem wejdź na Es. Rytm uproszczony."),
  filmLoop(45,4,"Ab",66,"Trąbka · As-dur","EEAE|A2c2|e2cB|A3z","Abmaj7 Fm7 Dbmaj7 Abmaj7","Zagraj wstęp w równych wartościach. Zostaw oddech na czwartą miarę ostatniego taktu.")
 ],
 [
  vocalLoop(53,39,"A",68,"Zagraj cały odcinek jak wokalista. Oprzyj wejścia na basie, wycisz końcówki i utrzymaj łączone dźwięki."),
  filmLoop(47,4,"C",72,"Trąbka · staccato",".G.G.c.G|c2e2|g2(fe)|c3z","Cmaj7 Am7 Fmaj7 Cmaj7","W uproszczonym wstępie oddziel cztery pierwsze nuty. Potem połącz F i E."),
  filmLoop(49,3,"F",74,"Temat · akcenty","!accent!F2c2|(.B.A.G)f|!accent!c3z|(.B.A.G)f","Fmaj7 Gm7 C7 F6","W uproszczonym temacie podkreśl początek nieparzystych taktów. Pozostałe wejścia zmiękcz.")
 ]
)

// Dwie frazy instrumentalne w a-moll na alt Es (brzmienie c-moll).
// Rytm ćwiczebny. Pierwsze wejście przypada na ostatnią ósemkę taktu.
const pantherLead="z3z/2^G/2|A3/2B/2c3/2^G/2|A3/2B/2c/2f/2e"
const pantherChanges="E7 Am7 Am7 Am7 Dm7 Am7 E7 Am7 Am7 Am7 E7 Am7"
repertoire[4].push({
 ...excerpt(39,"Różowa Pantera","Henry Mancini","Motyw · a-moll · 4/4",76,
  "Rytm uproszczony. Policz „raz, dwa, trzy, cztery i”. Na „i” wejdź krótkim Gis. W takcie 4 połącz E–Es–D–C. Po pauzie powtórz początek i zmień zakończenie. Wybierz „Zagraj sam”, żeby zostawić tylko sekcję.",
  pantherLead+"|z/2A/2c(e/2_e/2d/2c/2)|A3/2G/2A2|z4|"+
  pantherLead+"|z/2c/2e(a2|^g3)z|z4",pantherChanges,"panther","https://www.youtube.com/watch?v=VyZiIuMufTA"),
 unit:4,key:"Am",group:3,lessonVersion:{}
})

// Marsz Imperialny · a-moll na alcie Es. Krótkie pętle z własną harmonią.
const marchOpening="AAAF3/4c/4|AF3/4c/4A2"
function imperialMarch(from,focus,tempo,hint,music,harmony){
 return {...excerpt(from,"Marsz Imperialny","John Williams",focus,tempo,hint,music,harmony,
  "guitar","https://www.youtube.com/watch?v=s3SZ5sIMY6o"),key:"Am",unit:4,lessonVersion:{}}
}
repertoire[0].push(imperialMarch(6,"Trzy ataki · rytm uproszczony",56,
 "Powtórz A trzy razy. Zagraj F i wyższe C równymi ćwierćnutami. W czwartym takcie weź oddech.",
 "AAAF|cAFc|A4|z4","Am F Am E7"))
repertoire[1].push(imperialMarch(14,"Początek tematu · równe ósemki",64,
 "Na czwartej mierze podziel F i C po równo. Powtórz tę parę po następnym A. Rytm uproszczony.",
 "AAAF/2c/2|AF/2c/2A2","Am Am"))
repertoire[5].push(imperialMarch(48,"Temat i odpowiedź · rytm punktowany",76,
 "W parze F–C przedłuż F, a C zagraj na ostatniej szesnastce. Po drugim takcie weź oddech. Odpowiedź zacznij na wysokim E i wróć przez Gis do A.",
 marchOpening+"|eeef3/4c/4|^GF3/4c/4A2","Am Am Am E7"))
