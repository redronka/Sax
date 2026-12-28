const chapters=[
 [7,"Pierwsze frazy i klapa oktawowa"],[14,"Interwały i legato"],
 [22,"C-dur i G-dur"],[31,"D-dur, A-dur i utwory"],
 [46,"Skraje skali i bemole"],[53,"Artykulacja i fraza"],
 [66,"Gamy durowe i chromatyka"],[83,"Tonacje molowe"],
 [94,"Ozdobniki i tryle"],[104,"Akordy i harmonia"],
 [115,"Duże skoki, wariacje i glissando"],[128,"Muzyka taneczna i sola"],
 [133,"Sekcja i style jazzowe"]
]

// Każdy wariant ma poziom wejścia. W panelu jeden utwór zajmuje jedną kartę.
const songVersions=repertoire.flat()
const versionsBySong=new Map()
;(()=>{
 function add(id,from,title,artist,focus,tempo,hint,notes,chords,key="C",meter=4,style="smooth",unit=4){
  const part={...excerpt(from,title,artist,focus,tempo,hint,"",chords,style),
   bars:typeof notes==="string"?expandNotes(notes).split("|"):notes.slice(),key,unit,meter,lessonVersion:{}}
  if(!catalog.some(s=>s.id===id))catalog.push({textbook:!['ode','bells','grace'].includes(id),id,title,artist,from,format:"Alt Es",version:focus,goal:hint,vocal:false})
  songVersions.push(part)
  return part
 }
 function source(level,index=0){
  return levels[level-1].items.filter(s=>s.section===1)[index].bars
 }
 add("ode",8,"Oda do radości","Ludwig van Beethoven","Temat · prosty rytm",68,
  "Graj równo. Nabierz powietrza po czwartym takcie i porównaj zakończenia.",
  "eefg|gfed|ccde|edd2|eefg|gfed|ccde|dcc2","C G C G C G C C")
 add("saints",18,"When the Saints Go Marching In","Melodia tradycyjna","Parada · C-dur",82,
  "Wejdź po pierwszej pauzie. Na długich nutach słuchaj marszowego pulsu basu.",
  source(18),"C C C C C C C G7 C C C7 F C C G7 C C","C",4,"guitar")
 add("sole",28,"’O sole mio","Eduardo di Capua","Początek · A-dur",66,
  "Zagraj początek śpiewnie. Nie ponawiaj ataku po wiązaniu w czwartym takcie.",
  source(28).slice(0,5),"A E7 A D E7","A",2)
 add("paloma",28,"La Paloma","Sebastián Iradier","Przedtakt i triole",58,
  "Wysłuchaj przedtaktu, potem przytrzymaj G przez kreskę taktową.",
  source(28,2).slice(0,4),"G7 C C G7","C",2,"tango")
 add("brahms",29,"Walc","Johannes Brahms","Pierwsza fraza · G-dur",72,
  "Zostaw lekki trzeci krok i nie przyspieszaj na krótkich nutach.",
  source(29,2).slice(0,3),"G G D7","G",3,"waltz")
 add("karlik",37,"Karlik","Melodia śląska","Dwie części · F-dur",88,
  "Zagraj osiem taktów, a po oddechu poprowadź drugą część do D.",
  source(37,1),"F Bb C7 F F Bb C7 F A7 Dm Gm A7 C7 Gm A7 Dm","F",4,"guitar")
 add("bells",48,"Jingle Bells","James Lord Pierpont","Refren · staccato",92,
  "Zagraj powtórzenia krótko. W drugiej połowie podkreśl inne zakończenie.",
  ".E.EE2|.E.EE2|EGC3/2[D]|E4|.F.F.F.F|.F.E.E[EE]|EDDE|D2G2|.E.EE2|.E.EE2|EGC3/2[D]|E4|.F.F.F.F|.F.E.E[EE]|GGFD|C3z",
  "C C C C F C G7 G7 C C C C F C G7 C","C",4,"guitar")
 add("adele",57,"Aria Adeli","Johann Strauss syn","Zemsta nietoperza · H-dur",104,
  "Zakończ każdą parę taktów lekkim staccato. Policz ciszę przed powrotem.",
  source(57).slice(0,4),"B B Gb7 Gb7","B",3,"waltz",8)
 add("leaves",70,"Autumn Leaves","Joseph Kosma","Martwe liście · slow-fox",70,
  "Zagraj melodię z wiązaniami. Zmiany akordów powierz sekcji.",
  source(70,1).slice(0,4),"Dm7 G7 Cmaj7 Fmaj7","C")
 add("summertime",71,"Summertime","George Gershwin","Kołysanka · fragment",55,
  "Po dwóch miarach wejdź miękko. Utrzymaj długi ton przez kreskę taktową.",
  source(71).slice(0,6),"Am7 Am7 E7 Am7 Dm7 Am7")
 add("czardas",90,"Czardasz","Vittorio Monti","Andante · 9 taktów",60,
  "Wysłuchaj pierwszego wejścia po pauzie. Połącz ozdobniki z główną linią.",
  source(90),"Bm Bm Em Bm Gb7 Bm Em Gb7 Bm","G",4,"chamber")
 const grace=add("grace",96,"Amazing Grace","Melodia tradycyjna","Ballada · akordy sekstowe",66,
  "Słuchaj basu na raz. W drugiej pętli zagraj temat z pamięci. Rytm uproszczony.",
  "z2G|c2[ec]|e2d|c2A|G2G|c2[ec]|e2d|g3|z2e|g2[eg]|e2c|G2A|c2c|c2[ec]|e2d|c3",
  "G7 C6 C6 F6 C6 C6 C6 G7 G7 C6 C6 Am7 F6 C6 G7 C6","C",3,"waltz")
 grace.symbols=grace.harmony
 const veniceIntro=source(110).slice(0,5)
 veniceIntro[0]="z3z2"+veniceIntro[0]
 add("venice",110,"Karnawał wenecki","J. Viard","Temat włoski · 6/8",92,
  "Wejdź po pięciu ósemkach. Zostaw miejsce na oddech przed powtórką.",
  veniceIntro,"C7 F F C7 F","F",6,"chamber",8)
 add("venice",113,"Karnawał wenecki","J. Viard","Temat i wejście wariacji I",100,
  "Po temacie i takcie ciszy zagraj początek pierwszej wariacji.",
  [...veniceIntro,"z6",...source(110,1).slice(0,2)],"C7 F F C7 F C7 F C7","F",6,"chamber",8)
 // Zrzuty zawierają 9 i 11 nazw dźwięków. Przyjęto ćwierćnuty i wygodny
 // rejestr altu. Pauzy dopełniają tylko osobne pętle do końca taktu.
 const take=catalog.find(s=>s.id==="take-five")
 const first=["G","c","_e","f","^f","g","^f","=f","_e"]
 const second=["G","_B","c","_B","G","F","G","d","c","_B","c"]
 function phrase(from,focus,tempo,tones){
  const bars=[]
  for(let i=0;i<tones.length;i+=5){
   const rest=i+5-tones.length
   bars.push(tones.slice(i,i+5).join("")+(rest>0?"z"+(rest===1?"":rest):""))
  }
  songVersions.push({...task(2,take.title,300,
   focus+". Równe ćwierćnuty w przyjętym rejestrze altu. Licz 1–2–3, 4–5. B oznacza B♭, Es to E♭, Fis to F♯.",
   bars.join("|")),from,artist:take.artist,focus,tempo,meter:5,unit:4,key:"C",group:2,
   style:"fivePractice",url:"https://www.youtube.com/watch?v="+take.video,lessonVersion:{}})
 }
 phrase(54,"Pierwsza fraza · 9 nut",60,first)
 phrase(56,"Druga fraza · 11 nut",60,second)
 phrase(65,"Obie frazy · 20 nut",76,[...first,...second])
 const father=add("father",8,"Father and Son","Cat Stevens","Początek · uproszczony rytm",60,
  "Pierwsze siedem nut melodii oktawę niżej. Zagraj sześć ćwierćnut i przytrzymaj ostatnie G przez dwie miary.",
  "EFGF|EFG2","C C")
 father.vocal=true
 for(const [from,first,last,tempo] of [[22,6,14,55],[46,23,33,65],[66,1,52,75]]){
  songVersions.push({...fatherPart(first,last),from,tempo,lessonVersion:{},seconds:300})
 }
 for(const s of songVersions){
  const song=catalog.find(c=>c.title===s.title&&c.artist===s.artist)
  s.songId=song.id
  if(!versionsBySong.has(song.id))versionsBySong.set(song.id,[])
  versionsBySong.get(song.id).push(s)
 }
 for(const list of versionsBySong.values())list.sort((a,b)=>a.from-b.from)
})()
function repertoireThrough(level){
 const result=[]
 for(const list of versionsBySong.values()){
  const available=list.filter(s=>s.from<=level)
  if(available.length)result.push(available.at(-1))
 }
 return result.sort((a,b)=>versionsBySong.get(b.songId)[0].from-versionsBySong.get(a.songId)[0].from)
}
repertoire.length=0
for(const [end] of chapters)if(end<=levels.length)repertoire.push(repertoireThrough(end))
