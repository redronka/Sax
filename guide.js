// Numeracja druku pomija 12 stron wstępnych. Po s. 84 brakuje czterech stron.
const pdfNumber=p=>p+(p>=89?8:12)
const studyNumber=x=>x.author||x.title.startsWith("Przed ")?0:Number(x.title.match(/ćw\. (\d+)/i)?.[1]||0)
const isWorkingDraft=n=>n===235||n===236||n===239||n>=242&&n<=255
const hasFullStudy=x=>x.fullStudy||(studyNumber(x)>0&&studyNumber(x)<=32)
function printedPage(x){
 const n=studyNumber(x)
 return x.sourcePage||Number(x.title.match(/· s\. (\d+)/)?.[1])||
  (x.author?null:x.title.startsWith("Przed ")?6:[1,6,7,13,17,22,25,26,27,28,30,31,32].findIndex(end=>n<=end)+1)
}
function revisionItems(c){
 const result=[]
 for(let i=c?chapters[c-1][0]:0;i<chapters[c][0];i++){
  for(const x of levels[i].items){
   if(x.section!==1||!i||x.firstBar>0)continue
   const n=studyNumber(x)
   if(x.style==="study"&&x.firstMeasure>1){
    const previous=result.at(-1)
    if(previous.exercise!==n||previous.bars.length+1!==x.firstMeasure)throw Error("Kolejność taktów "+n)
    for(const field of ["bars","harmony","symbols"])previous[field]=previous[field].concat(x[field])
    previous.title=previous.title.replace(/–\d+$/,"–"+previous.bars.length)
    previous.hint=x.hint
    continue
   }
   const joined=n>=26&&n<=32
   const bars=joined?book[n].split("|"):x.bars
   const title=joined?levels[i].title+" · ćw. "+n+" · oba kierunki":x.title
   const complete=!!hasFullStudy(x)
   const incomplete=n===206||n===256
   const label=x.author?"Autorskie":incomplete?"Fragment · brak dalszych stron":isWorkingDraft(n)?"Zapis roboczy · sprawdź z PDF":complete?n<=38?"Całość w kursie":"Przebieg w kursie":"Zapis kursowy · porównaj z PDF"
   result.push({...x,bars,title,complete,incomplete,artist:"Poziom "+(i+1)+" · "+label,
    tempo:x.tempo||levels[i].tempo,originLevel:i,original:x})
  }
 }
 for(const study of result){
  if(!study.ending)continue
  study.endingStart=study.bars.length
  study.bars=study.bars.concat(study.ending)
  study.harmony=study.harmony.concat(study.ending.map(()=>null))
  study.symbols=study.symbols.concat(study.ending.map(()=>""))
  study.title=study.title.replace(/–\d+$/,"–"+study.bars.length)
  study.hint=study.hint.replace(" W powtórce połącz grupy wraz z zakończeniem."," Ostatnie dźwięki zagraj bez podkładu.")
 }
 return result
}
function openRevision(c,selected){
 const back=selected?{level,idx}:null
 const items=revisionItems(c)
 const start=selected?items.findIndex(y=>y.original===selected||studyNumber(selected)&&(studyNumber(selected)<=32||selected.style==='study')&&studyNumber(y)===studyNumber(selected)):0
 closeFinale()
 panel="revision"
 level=-1
 lesson={chapter:c,items,back}
 document.body.classList.add("freePlay")
 $("encore").hidden=true
 $("heading").textContent="Powtórka · "+chapters[c][1]
 $("subtitle").textContent="Rozdział "+number(c+1)+" · technika bez limitu czasu"
 const list=$("songs")
 list.hidden=false
 list.innerHTML=items.map((x,i)=>`<button data-study="${i}"><small>${x.artist}</small><strong>${x.title}</strong></button>`).join("")
 list.onclick=e=>{
  const card=e.target.closest("[data-study]")
  if(card)loadItem(+card.dataset.study)
 }
 nav()
 loadItem(Math.max(0,start))
}
function returnToStudy(){
 const {back,chapter}=lesson
 loadLevel(back?.level??chapters[chapter][0]-1)
 if(back)loadItem(back.idx)
}
function studyActions(){
 const revision=panel==="revision"
 const c=revision?lesson.chapter:chapters.findIndex(([end])=>level<end)
 const n=studyNumber(item)
 const button=(label,action)=>{
  const b=document.createElement("button")
  b.textContent=label
  b.onclick=action
  $("hint").append(" ",b)
 }
 if(item.fullStudy&&n>=39||isWorkingDraft(n)){
  const note=document.createElement("small")
  note.textContent=isWorkingDraft(n)?" Zapis roboczy. Sprawdź nuty, rytm, powtórki i artykulację w PDF.":n===41?" Odczyt końcówki pierwszego wiersza jest niepewny.":" Transkrypcja robocza · stałe tempo, oznaczenia i nuty do weryfikacji."
  $("hint").append(note)
 }
 const multiPart=[209,210,231,237].includes(n)
 if(!revision)button(multiPart?"Ćwicz tę część bez limitu":hasFullStudy(item)?"Wykonaj pełne ćwiczenie":"Ćwicz bez limitu",()=>openRevision(c,item))
 else button("Wróć do lekcji",returnToStudy)
 if(!item.author){
  const short=n===206||n===256
  if(short&&!revision)$("hint").append(" W pliku brakuje zakończenia.")
  button(short?"Zachowany fragment w PDF":hasFullStudy(item)?"Porównaj z PDF":"Wykonaj pełne ćwiczenie · PDF",()=>readBook(c,item))
 }
}
function readBook(c,current){
 stop()
 const dialog=$("reader")
 // Dialog musi pozostać wewnątrz elementu wyświetlanego na pełnym ekranie.
 studio.append(dialog)
 const index=$("bookIndex")
 const seen=new Set()
 const entries=revisionItems(c).filter(x=>{
  if(x.author)return false
  const key=studyNumber(x)?studyNumber(x)+'/'+printedPage(x):x.title
  if(seen.has(key))return false
  seen.add(key)
  return true
 })
 index.replaceChildren(...entries.map(x=>new Option((studyNumber(x)?"Ćw. "+studyNumber(x):x.title.split(" · s.")[0])+" · s. "+printedPage(x))))
 index.selectedIndex=Math.max(0,entries.findIndex(x=>x.original===(current.original||current)||studyNumber(current)&&studyNumber(x)===studyNumber(current)&&printedPage(x)===printedPage(current)))
 function displayPage(){
  const i=index.selectedIndex,x=entries[i]
  const p=pdfNumber(printedPage(x))
  $("bookPrev").disabled=i===0
  $("bookNext").disabled=i===entries.length-1
  $("bookTitle").textContent=index.value
  const url=manualURL||(location.protocol==="file:"?"../../szkoa-na-saksofon.pdf":null)
  $("bookStatus").textContent=(x.incomplete?"Brak zakończenia w tym wydaniu pliku. ":"")+
   (url?"Strona PDF "+p+" · graj bez limitu, z powtórkami.":"Wybierz swój plik „Szkoła na saksofon” (141 stron). Pozostanie w tej karcie. Początek na stronie PDF "+p+".")
  $("bookTab").hidden=$("bookFrame").hidden=!url
  if(url){
   $("bookTab").href=url+"#page="+p+"&zoom=page-width"
   const frame=$("bookFrame")
   const next=frame.cloneNode(false)
   next.src=$("bookTab").href
   frame.replaceWith(next)
  }
 }
 index.onchange=displayPage
 $("bookPrev").onclick=()=>{index.selectedIndex--;displayPage()}
 $("bookNext").onclick=()=>{index.selectedIndex++;displayPage()}
 $("pickBook").onclick=()=>$("bookFile").click()
 $("bookFile").onchange=e=>{
  const file=e.target.files[0]
  if(!file)return
  if(manualURL)URL.revokeObjectURL(manualURL)
  manualURL=URL.createObjectURL(file)
  displayPage()
 }
 dialog.onclose=()=>$("bookFrame").removeAttribute("src")
 displayPage()
 dialog.showModal()
}

// Każdy wpis objaśnia zjawisko i podaje próbę do wykonania na instrumencie.
const concepts=`Dźwięk powstaje, gdy strumień powietrza wprawia stroik w drgania. Najpierw ustabilizuj ton, żeby przy zmianach chwytu słyszeć pracę palców. Oprzyj ciężar instrumentu na pasku, rozluźnij ramiona i zagraj pojedyncze G. Przytrzymaj je do końca wydechu bez dociskania ustnika. Łuk z kropką nad nutą to fermata, czyli swobodne wydłużenie dźwięku.
Każdy palec otwiera lub zamyka otwór, zmieniając długość drgającego słupa powietrza. Trzymaj opuszki blisko klap. Porównaj dwa wykonania tej samej nuty, pierwsze z łagodnym początkiem, drugie z akcentem. Akcent podkreśla początek, a reszta nuty ma brzmieć stabilnie.
Gdy ręce zmieniają chwyt w różnym momencie, słychać krótki obcy dźwięk. Przećwicz zmianę bez dmuchania, nasłuchując jednego stuknięcia klap. Potem połącz dźwięki na wydechu. Podczas pauzy licz dalej i przygotuj kolejny chwyt.
W metrum 3/4 takt mieści trzy ćwierćnuty. Walc płynie, gdy pierwsza miara jest punktem oparcia, a druga i trzecia prowadzą dalej. Mów „raz, dwa, trzy”, klaszcz rytm i zagraj go na jednym dźwięku. Półnutę trzymaj przez dwie miary.
Klapa oktawowa ułatwia wzbudzenie wyższego rejestru. Oprzyj lewy kciuk na podpórce i przetocz jego czubek na klapę. Porównaj dolne i górne D, zachowując położenie ustnika. Jeśli pomiędzy nimi słychać załamanie, zwolnij ruch i zsynchronizuj kciuk z palcami.
Crescendo oznacza stopniowe narastanie, diminuendo stopniowe wyciszenie. Na jednej nucie podziel wydech na dwie równe części. W pierwszej zwiększaj głośność, w drugiej wracaj do wyjściowej. Sprawdź tunerem, czy na końcu wysokość pozostaje stabilna.
Łuk nad różnymi nutami łączy je legato. Dotknij stroika językiem tylko na początku grupy, dalej zmieniaj chwyty na ciągłym wydechu. Przy repetycji wróć do początku powtarzanego odcinka. Za drugim razem omiń pierwszą woltę i przejdź do drugiego zakończenia.
Sekunda łączy sąsiednie stopnie gamy. Odległość może mieć pół tonu lub cały ton. Zaśpiewaj najpierw parę, potem połącz ją na jednym wydechu. Posłuchaj, czy przejście przez zmianę rejestru jest równie gładkie jak pozostałe.
Tercja obejmuje trzy stopnie liczone razem z początkiem. Pomiń środkowy stopień, lecz spróbuj usłyszeć go w myślach. Zagraj cztery takty i zacznij ten sam układ stopień wyżej. Zachowaj długość pierwszej nuty.
Kwarta obejmuje cztery stopnie. Najpierw usłysz oba końce skoku, następnie zagraj przejście po kolejnych stopniach. Porównaj nutę docelową w obu wersjach. Powinna mieć identyczną wysokość i barwę.
Kwinta łączy pierwszy i piąty stopień. Ćwicz skok z wyprzedzeniem, przygotowując palce jeszcze podczas długiej nuty. Kropka dodaje połowę wartości nuty. Odlicz krótką nutę po kropce na głos przed grą.
Seksta wymaga jednoczesnej zmiany kilku klap. Zagraj najpierw tylko dolny i górny punkt figury, po czym dodaj ruch po stopniach. Utrzymaj równy przepływ powietrza aż do pauzy.
Septyma leży o stopień od oktawy. Wyobraź sobie oktawę i cofnij się o stopień, żeby przewidzieć cel. Przećwicz skok w obu kierunkach i sprawdź, czy długa nuta pozostawia czas na krótką odpowiedź.
Oktawa łączy tę samą nazwę dźwięku w dwóch rejestrach. Porównaj brzmienie góry i dołu przy tej samej głośności. W rytmie z kropką licz cztery równe ósemki na parę złożoną z ćwierćnuty z kropką i ósemki.
Gama C-dur nie ma znaków przykluczowych. Półtony leżą między E i F oraz H i C. Trójdźwięk C–E–G wybiera stopnie 1, 3 i 5. Zaśpiewaj je, a potem szukaj tych punktów w biegnących ósemkach. Przy każdym powrocie do C sprawdź strój.
Dwie ósemki wypełniają ćwierćnutę. W 6/8 pogrupuj sześć ósemek po trzy, z oparciem na pierwszej i czwartej. Wystukaj dwie duże miary, śpiewając rytm. Łuk między dwiema nutami tej samej wysokości sumuje ich czas, więc nie powtarzaj ataku.
W walcu po zwolnieniu trzeba odnaleźć pierwotny puls. „A tempo” oznacza powrót do poprzedniego tempa. Zapamiętaj trzy miary pierwszego taktu i wystukaj je przed ponownym wejściem. Dopiero potem dodaj ozdobne zmiany tempa.
Przedtakt to niepełny takt prowadzący do pierwszej mocnej miary. Policz pełny takt wstępu, zaśpiewaj wejście i zaznacz stopą następne „raz”. Weź wdech odpowiednio wcześniej, żeby pierwsza nuta miała pełną wartość.
Krzyżyk podwyższa dźwięk o pół tonu. Porównaj F i Fis w każdym rejestrze, zanim połączysz oktawy. Znak przy nucie działa do kreski taktowej w tej oktawie, chyba że odwoła go inny znak.
G-dur ma Fis przy kluczu we wszystkich oktawach. Fis jest pół tonu poniżej G i prowadzi do niego. Najpierw połącz te dwa dźwięki, potem zagraj trójdźwięk G–H–D. Posłuchaj powrotu do G na końcu frazy.
Trzy ósemki w 3/8 wypełniają cały takt. Zaznacz początek, a następne dwie poprowadź ku kolejnemu taktowi. Zagraj rytm cicho, później dodaj narastanie. Jeśli przy wzmacnianiu tonu przyspieszasz, powtórz rytm na jednym chwycie.
Przejście z Cis na wysokie D zmienia ułożenie dłoni. Ustaw palce blisko klap i powoli przejdź między chwytami, zachowując równy ton. Kasownik przywraca naturalną wysokość dźwięku. Zaznacz w myślach, gdzie po kresce wracają znaki przykluczowe.
D-dur zawiera Fis i Cis. Usłysz Cis prowadzące do D i odszukaj składniki D–Fis–A. Pod łukiem prowadź wydech do końca grupy. Jeśli słychać przerwę, zagraj tylko dwie nuty po obu stronach zmiany.
Triola ósemkowa dzieli ćwierćnutę na trzy równe części. Wypowiedz „ta-ta-ta” na jedno stuknięcie stopy. Przećwicz osobno dojście do obu wolt, żeby powtórka nie zaburzyła pulsu.
Niskie Cis wymaga szczelnego domknięcia klap. Zagraj najpierw wygodne D, połącz je w dół z Cis, a następnie rozpocznij Cis po pauzie. Gdy wyskakuje wyższy ton, sprawdź pozycję palców i zwolnij nacisk szczęki.
W A-dur obowiązują Fis, Cis i Gis. Gis prowadzi do A. Utrzymuj lewy mały palec tuż nad klapą Gis i sprawdź, czy jego ruch nie unosi pozostałych palców. W trójdźwięku wyodrębnij A–Cis–E.
Szesnastki dzielą ćwierćnutę na cztery równe części. Wystukaj ćwierćnuty, wypowiedz po cztery sylaby, potem zagraj je na jednym A. Dołącz ruch palców, zachowując wyraźny początek każdej grupy.
W arii o kształcie frazy decyduje kierunek melodii, w tangu szczególnie słychać miejsca akcentów i pauz. Zaśpiewaj pierwsze zdanie każdego przykładu. Na instrumencie zachowaj kontrast długości zakończeń.
Wyciszenie na końcu walca łatwo zamienia się w nieplanowane zwolnienie. Najpierw policz ostatnie dwa takty na jednym tonie. Potem stopniowo zmniejszaj głośność, zostawiając trzecią miarę dokładnie na swoim miejscu.
Charakter frazy zależy od sposobu rozpoczęcia, długości i siły dźwięku. W każdej melodii znajdź jeden punkt kulminacyjny. Zagraj dojście do niego i porównaj, jak zmienia się efekt po złagodzeniu początku.
Oddech rozdziela zdania muzyczne. Prześledź znaki powtórzeń i wybierz miejsce na wdech w obu przebiegach. Zacznij próbę dwa takty przed powrotem i graj do dwóch taktów za nim.
Klapy dłoniowe otwierasz niewielkim ruchem lewej dłoni. Zostaw opuszki w pobliżu podstawowych klap. Wejdź na wysoką nutę powoli, utrzymaj ją i sprawdź, czy ustnik pozostaje nieruchomy.
Zejście z górnego rejestru ćwiczy zwalnianie klap w odpowiedniej kolejności. Zacznij od pary dźwięków na granicy rejestrów. Dołączaj po jednej nucie przed zmianą i po niej, nasłuchując przypadkowych dźwięków.
W polskim zapisie B to obniżone H. Chwyt z małą klapą Bis bywa wygodny w przebiegu gamowym, a boczny przy zmianie H–B. Porównaj oba w tej samej figurze i wybierz płynniejszy dla konkretnego przejścia.
F-dur ma B przy kluczu. Zagraj F–A–C, następnie wypełnij przestrzeń między A a C dźwiękiem B. Usłysz półton A–B i sprawdź, czy przy zejściu zachowujesz to samo B.
Równy podział wymaga utrzymania wspólnej miary przy zmianie liczby nut. Zagraj na F jedną, dwie i cztery nuty na uderzenie. Dopiero gdy kolejne grupy zaczynają się razem z kliknięciem, odczytaj wysokości.
Alla breve, oznaczone przekreślonym C, ma dwie miary półnutowe. Licz „raz i dwa i”, stawiając krok na każdą półnutę. Podkreśl rytm marsza i pozostaw pełny czas długim wartościom.
Niskie H i B dzieli półton. Przesuwaj lewy mały palec po rolkach, zachowując domknięcie pozostałych klap. Porównaj wejście z C z atakiem po ciszy. Obie próby powinny zaczynać się w tym samym rejestrze.
Es leży pół tonu powyżej D. Oprzyj prawy mały palec blisko klapy Es i utrzymaj pozostałe palce na miejscu. Porównaj połączenie D–Es w obu oktawach, potem dodaj zmianę rejestru.
W B-dur przy kluczu stoją B i Es. Zaśpiewaj B–D–F, a potem zagraj ten trójdźwięk bez przerw w strumieniu powietrza. W gamie zwróć uwagę na półtony D–Es i A–B.
Łuk określa połączenie nut, akcent wskazuje, która ma się wyróżnić. Najpierw zagraj sam łuk. Potem uwypuklij wskazany dźwięk impulsem powietrza, pozostawiając długość frazy bez zmian.
Przy zmianie tempa triola nadal zajmuje jedną właściwą dla niej miarę. Wystukaj nowy puls przez dwa takty i podziel go na trzy. Połącz ostatni takt starego tempa z pierwszym nowego.
Es-dur zawiera B, Es i As. Znajdź w obu rejestrach Es–G–B. Graj figurę powoli i obserwuj moment, w którym do ruchu prawego małego palca dołącza lewa ręka.
Dialog wymaga przewidywania końca cudzej frazy. Podczas partii gitary licz miary i weź wdech przed odpowiedzią. Powtórz jej rytm, a następnie zmień tylko zakończenie. W etiudzie rozdziel pracę nad równością i przyspieszeniem.
As-dur ma B, Es, As i Des. Wydobądź z gamy As–C–Es. Zagraj jedną grupę legato, a potem każdą nutę osobno. Zachowaj te same miejsca zmian palców w obu wykonaniach.
Etiuda łączy kilka umiejętności w dłuższym przebiegu. W każdej z trzech znajdź powracającą figurę i zaznacz, gdzie zmienia zakończenie. Ćwicz od ostatniego trudnego miejsca, dodając po takcie z lewej strony.
Kropka nad lub pod nutą oznacza staccato. Skróć brzmienie, pozostawiając odstęp do kolejnego ataku. Zagraj kilka równych nut na jednym wydechu, lekko dotykając stroika językiem. Posłuchaj długości ciszy między nimi.
Spiccato sugeruje sprężyste odbicie, portato delikatnie oddzielone nuty, tenuto utrzymanie pełnej wartości. Porównaj trzy sposoby na jednym dźwięku, potem zachowaj ten kontrast w zapisanych grupach.
Akcent jest czytelny także dzięki następującej po nim ciszy. Wystukaj same akcenty i licz wszystkie pauzy. Dodaj ciche nuty, pilnując, aby mocne wejścia pozostały na swoich miejscach.
Riff to krótka powracająca figura rytmiczna lub melodyczna. Zapamiętaj jej pierwszy atak i zakończenie. Po przerwie przygotuj chwyt o miarę wcześniej i wróć z tą samą artykulacją.
Dwie ósemki i triola ósemkowa mieszczą się w tym samym czasie. Mów na przemian „ta-ka” i „ta-ki-ta”, stukając stały puls. Pierwsze sylaby muszą spotykać się z każdym uderzeniem.
Da capo al Fine prowadzi od oznaczenia D.C. na początek utworu. Przy pierwszym przejściu miń Fine, przy powrocie zakończ w tym miejscu. Przed grą wskaż palcem całą drogę po nutach.
Przy dużym skoku pod łukiem palce odpowiadają za czystość zmiany, a wydech za ciągłość. Zagraj najpierw bez akcentów, następnie dodaj podkreślenia we wskazanych miejscach. Sprawdź, czy nie akcentujesz automatycznie każdej wysokiej nuty.`.split("\n")
concepts.push(...`E-dur ma Fis, Cis, Gis i Dis. Usłysz Dis prowadzące do E. Wyodrębnij E–Gis–H, następnie wypełnij skoki dźwiękami gamy, pilnując powrotu do Dis również w dół.
Introdukcja przygotowuje tempo i charakter tańca. Przeczytaj pierwsze wejście i pauzy, zanim zaczniesz grać. Wyklaszcz rytm otwarcia, po czym dopasuj długość ostatniej nuty do wejścia następnej frazy.
H-dur dodaje Ais do czterech krzyżyków E-dur. Powtórz H–Dis–Fis i dojście Ais–H. W skokach pod łukiem przygotuj chwyt docelowy podczas poprzedniej nuty, utrzymując stałe ciśnienie powietrza.
Lekkość arii wynika z połączenia krótkiego ataku z dokładnie odliczoną pauzą. Zaśpiewaj motyw na „du”, potem zagraj go cicho. Po fermacie przywołaj w myślach poprzedni puls przed następnym wejściem.
Fis-dur ma sześć krzyżyków, w tym Eis brzmiące jak F. Nazwa Eis wskazuje siódmy stopień prowadzący do Fis. W każdej figurze nazwij pierwszy dźwięk i sprawdź, czy kolejny wzór zaczynasz w rytmie.
W mazurze akcent może przypaść na drugą lub trzecią miarę. Licz równo na trzy i klaszcz tylko zapisane akcenty. Porównaj ich miejsca w obu przykładach i odtwórz je na jednym chwycie.
W Cis-dur każda nazwa ma krzyżyk. Eis brzmi jak F, His jak C. Nazwij stopnie przed grą, połącz His z Cis i wyodrębnij Cis–Eis–Gis. Przy zejściu pilnuj tych samych znaków.
Fermata zatrzymuje ruch, a swoboda tempa pozwala wydłużyć ważną część frazy. Najpierw wykonaj melodię z równym pulsem. Potem zaznacz jedno miejsce zawieszenia i przygotuj czytelne wznowienie.
W marszu powrót od znaku musi zachować krok. Znajdź znak segno i miejsce powrotu, następnie przećwicz dwa takty przed skokiem i dwa po nim. Licz także pauzy na styku odcinków.
Każda gama durowa ma półtony między stopniami 3–4 i 7–8. Przed każdym przebiegiem nazwij tonikę i znaki, a potem zaśpiewaj ostatni półton. Porównaj ten sam układ w kolejnych tonacjach.
Chromatyka wykorzystuje kolejne półtony. Rozdziel skalę na krótkie odcinki i sprawdzaj, czy nie pomijasz dźwięku przy zmianie chwytu. Przy wznoszeniu zachowaj równy rytm także na klapach bocznych.
Przy zejściu chromatycznym ten sam dźwięk może mieć inną nazwę niż przy wejściu. Połącz końcową nutę jednej grupy z początkiem kolejnej. Zatrzymuj się co kilka półtonów i sprawdzaj punkt docelowy.
Chromatyczna etiuda uczy prowadzić długą linię przez drobne ruchy. Zaznacz pierwszą nutę każdej miary i zagraj sam ten szkielet. Wstaw pozostałe półtony bez przesuwania głównych nut.
W a-moll harmonicznej Gis prowadzi do A w obu kierunkach. W melodycznej w górę zagraj Fis i Gis, wracając G i F. Porównaj oba zejścia, a potem usłysz A–C–E jako punkty oparcia.
Triola w a-moll może zmieniać kierunek w obrębie jednej miary. Wypowiedz trzy równe sylaby, zaakcentuj lekko początek każdej grupy, następnie usuń pomocniczy akcent. Pilnuj zapisanych znaków przy G.
Długi łuk wymaga zaplanowania wydechu. Zaśpiewaj frazę i wskaż jej szczyt. Rozpocznij oszczędnie, rozwijaj brzmienie ku temu miejscu i zostaw powietrze na ostatnią nutę.
Przy przejściu od Allegretto do slow-foxa zmienia się sposób odczuwania pulsu. Wystukaj początek każdej części osobno. Połącz je, licząc długie nuty przez kreskę taktową i biorąc oddech na końcu zdania.
Kołysanka wymaga delikatnego początku także po pauzie. Przygotuj wydech przed wejściem, zwolnij język ze stroika i pozwól nucie wybrzmieć. Porównaj głośność kolejnych początków.
W d-moll przy kluczu stoi B. Harmoniczna zawiera Cis, melodyczna w górę H i Cis, w dół C i B. Zagraj górne cztery stopnie w obu kierunkach, następnie wróć do D–F–A.
W e-moll harmonicznej pojawia się Dis, w melodycznej w górę Cis i Dis. Przy zejściu melodycznym wracają D i C. Porównaj łuk i staccato na tych samych nutach, zachowując Fis przy kluczu.
G-moll ma B i Es. W harmonicznej zagraj Fis, w melodycznej w górę E i Fis. Przy zejściu melodycznym przywróć F i Es. Przećwicz powrót do Fine razem z ostatnią zmianą chwytu.
H-moll ma Fis i Cis. Ais prowadzi do H w odmianie harmonicznej, melodyczna w górę dodaje Gis. Zagraj najpierw spokojne niskie H i sprawdź domknięcie klap, potem dołącz kolejne stopnie.
W c-moll harmonicznej B zmienia się w H. W melodycznej w górę dochodzi A zamiast As. Wyćwicz te zmiany wolno, zanim przejdziesz do Allegro. W szybkim przebiegu kontroluj pierwszą nutę każdej miary.
W fis-moll Eis prowadzi do Fis, a w melodycznej w górę pojawia się także Dis. Znajdź najwyższy punkt melodii i przygotuj wydech dwa takty wcześniej. Po szczycie stopniowo rozluźnij frazę.
F-moll ma cztery bemole. E naturalne prowadzi do F w harmonicznej, w melodycznej w górę dochodzi D naturalne. Przećwicz osobno oba zakończenia i policz, kiedy takt dwudzielny ustępuje trójdzielnemu.
W cis-moll harmonicznej His prowadzi do Cis, w gis-moll Fisis do Gis. Podwójny krzyżyk podwyższa o cały ton. Zaśpiewaj końcowy półton każdej gamy, potem porównaj go z chwytem na instrumencie.
W b-moll harmonicznej A prowadzi do B, w es-moll D do Es. Nazwij znaki przed grą i porównaj zejścia odmian melodycznych. Wróć do bemoli przykluczowych, gdy schodzisz naturalną odmianą gamy.
W tangu o charakterze decydują akcenty i długości pauz. W wolnej piosence wyraźniej słychać ciągłość tonu. Zagraj najpierw rytm każdego przykładu na jednej nucie, potem dodaj melodię.
Rubato pozwala elastycznie rozłożyć czas frazy. Beguine wymaga wyczucia regularnego pulsu pod przesuniętymi akcentami. Zagraj najpierw równo, później wybierz miejsce zwolnienia i punkt powrotu do rytmu.
Synkopa przenosi ciężar na słabszą część miary. W sambie utrzymuj stopą stały puls, a dłonią zaznacz wejścia między uderzeniami. Dźwięki związane przez mocną miarę przytrzymaj bez ponownego ataku.
Krótka przednutka prowadzi do dźwięku głównego. Zagraj melodię bez ozdobników i zapamiętaj położenie nut docelowych. Przywracaj po jednej przednutce krótkim ruchem palca, pilnując punktu dojścia.
W szeregu przednutek najłatwiej zgubić puls po ozdobie. Ćwicz grupę od nuty poprzedzającej aż do następnej miary. Zachowaj jeden wydech i zmniejsz wysokość unoszenia palców.
Mordent to szybkie odejście od nuty głównej do sąsiedniej i powrót. Odczytaj kierunek z rozpisanego wykonania. Graj trzy składniki powoli, potem skracaj samą ozdobę bez zmiany długości całej grupy.
Obiegnik otacza główny dźwięk nutami sąsiednimi. Ustal kierunek według przykładu i sprawdź znaki chromatyczne. W gawocie zagraj sam rytm taneczny, następnie dodaj obiegnik na jego miejscu.
W tangu triola zajmuje określoną część taktu, przednutka ozdabia cel. Oddziel te warstwy. Wyklaszcz podział na trzy, zagraj go bez ozdób i dodaj je po ustabilizowaniu pulsu.
Trio to kontrastowa część utworu. Odczytaj jej tonację i dynamikę przed rozpoczęciem etiudy. Ćwicz przejście od ostatniej miary poprzedniej części do pierwszej pełnej frazy Trio.
Kontrast wolnej i szybkiej części wymaga osobnego przygotowania obu pulsów. W zachowanym fragmencie prowadź długie nuty do ozdobionych wejść. Po przerwie rozpocznij osobną etiudę autorską i policz odliczenie przed zmianą tempa.
Wariacja zachowuje rozpoznawalny element tematu, zmieniając inne szczegóły. Zapamiętaj rytm i miejsca oddechu tematu. W pierwszej wersji śledź dodane ozdoby, w drugiej zmiany artykulacji. Porównaj zakończenia.
Tryl opiera się na szybkim ruchu między dwoma chwytami. Rozpocznij od równych ósemek, potem podwój liczbę ruchów na miarę. Wróć na dolną nutę dokładnie w wyznaczonym miejscu.
W trylu otwartym i zamkniętym różni się sposób zakończenia. Porównaj rozpisane końcówki przed zwiększeniem szybkości. Utrzymuj jeden wydech i poruszaj tylko palcami potrzebnymi do zmiany.
Trudny tryl ćwicz krótkimi seriami. Zatrzymaj się na każdym z dwóch chwytów, żeby sprawdzić wysokość. Potem wykonaj kilka zmian na jednym uderzeniu, utrzymując swobodną dłoń. Diagram podstawowy może różnić się od chwytu trylowego.`.split("\n"))
concepts.push(...`Trójdźwięk durowy tworzą pryma, tercja wielka i kwinta czysta. Usłysz C–E–G jako wzór. Przed każdym kolejnym akordem nazwij podstawę, potem zaśpiewaj tercję i sprawdź ją na alcie.
Seksta wielka dodana do dur nadaje mu łagodniejszą barwę. W C6 dochodzi A. Zagraj trójdźwięk, dodaj sekstę i wróć na kwintę. Śledź ten sam ruch przy zmianach podstawy.
Symbol 7 przy akordzie durowym oznacza dodaną septymę małą. W C7 to polskie B. Zagraj osobno tercję i septymę, żeby usłyszeć napięcie między nimi. Utrzymaj ich długość w przebiegu.
Nona wielka leży o cały ton powyżej oktawy. W C9 jest to D, a akord zawiera też septymę małą. Zagraj najpierw podstawę i nonę, następnie wypełnij odległość pozostałymi składnikami.
O brzmieniu moll decyduje tercja mała. Porównaj C–E–G i C–Es–G na jednym poziomie głośności. Przy następnych podstawach przewiduj brzmienie tercji przed zmianą chwytu.
Symbol m6 łączy molową tercję z wielką sekstą. W Cm6 są to Es i A. Zagraj najpierw trójdźwięk molowy, dodaj sekstę i wsłuchaj się w zmianę barwy, utrzymując równy puls.
Akord m7 składa się z trójdźwięku molowego i septymy małej. W Cm7 usłysz C–Es–G–B. Zaśpiewaj septymę i porównaj ją z oktawą, potem wróć w dół bez przyspieszania.
W Cm9 dźwięk D rozszerza Cm7 o nonę wielką. Zaznacz najwyższy składnik każdej figury, po czym zagraj całość, łagodząc wejście na górę. Sprawdź, czy tercja nadal brzmi molowo.
Zmniejszony trójdźwięk tworzą dwie tercje małe. Pełny akord septymowy zmniejszony dodaje trzecią. Wyrównaj kolejne skoki i zapamiętaj symetrię układu. Sprawdź dostępność najwyższego chwytu przed ostatnią figurą.
Trójdźwięk zwiększony zawiera dwie tercje wielkie. W C są to C–E–Gis. Porównaj zwykłą i podwyższoną kwintę, a potem zagraj wzór od kolejnej podstawy. Utrzymuj tę samą barwę na każdym stopniu.
Przy dużym skoku trzeba przewidzieć wysokość i przygotować chwyt przed atakiem. Zagraj oddzielnie niski i wysoki cel, potem połącz je w zapisanym rytmie. W staccato porównaj długości dolnych nut.
Più mosso oznacza więcej ruchu, rallentando stopniowe zwalnianie. Przećwicz dwa tempa oddzielnie, potem połącz je przez ostatnią miarę pierwszej części. Ustal, przy którym powrocie kończysz na Fine.
Szybkie skoki w szesnastkach obciążają synchronizację palców. Ćwicz grupę czterech razem z pierwszą nutą kolejnej grupy. Przenieś punkt startu o jedną miarę i połącz odcinki.
Tryl powinien mieścić się w czasie ozdabianej nuty. Najpierw wykonaj drugi takt bez ozdoby, potem z rozpisanym ruchem palców. Zachowaj dynamikę całego zdania i moment wejścia następnej nuty.
Meno mosso oznacza spokojniejszy ruch, più vivo żywszy. Zaznacz każdy punkt zmiany i prześledź dojście do wspólnego zakończenia. Po fermacie przygotuj nowy puls jeszcze podczas wdechu.
Temat to punkt odniesienia dla wariacji. Zaśpiewaj główne dźwięki i znajdź je w pierwszej wariacji. Wykonaj tylko te punkty, następnie otocz je zapisanymi figurami w tym samym pulsie.
W drugiej wariacji powtarzany układ zmienia położenie. Znajdź pierwszą nutę kolejnych grup, a następnie przećwicz sam styk dwóch figur. Sprawdź, czy zmiana chwytu nie przesuwa mocnej miary.
W trzeciej wariacji rozdziel linię tematu i dźwięki wypełniające. Zagraj powoli całość z lekkim podkreśleniem nut tematu. Stopniowo wyrównaj akcenty, zachowując słyszalny kierunek melodii.
Czwarta wariacja wymaga utrzymania ciągłości przez zmianę strony. Zapamiętaj takt poprzedzający przejście i pierwszy takt po nim. Ćwicz ich połączenie od wolnego tempa, następnie dołącz zakończenie.
Glissando to płynne przejście między wysokościami. Ustal czysto oba końce z tunerem. Na spokojnym wydechu wypróbuj małą zmianę położenia języka i płynny ruch palców. Wróć do stabilnej wysokości na końcu nuty.
Alt Es brzmi o sekstę wielką niżej niż zapis. Zapisane C daje koncertowe Es. Aby zagrać partię koncertową na alcie, przenieś ją o sekstę wielką w górę i sprawdź tonację. Przykłady oznaczone „alt Es” są już przepisane.
Fokstrot i swing różnią się sposobem prowadzenia pulsu i artykulacją. Wystukaj drugą i czwartą miarę. Porównaj równe ósemki z elastycznie wydłużoną pierwszą ósemką pary. Dostosuj proporcje do tempa sekcji.
Porównując mambo, boogie i rytmy latynoskie, słuchaj relacji melodii do basu. W każdym przykładzie wystukaj podstawowy puls, wyklaszcz wejścia melodii i zaznacz, które wypadają między uderzeniami.
Krótkie wzory taneczne różnią się rozkładem akcentów. Wybierz dwie sąsiednie figury, wystukaj każdą dwukrotnie i przełączaj się między nimi bez zatrzymywania stopy. Następnie przywróć wysokości.
Przy przejściu od fokstrota do swingu zmienia się sposób podawania ósemek. Posłuchaj podziału w sekcji i zaśpiewaj pierwszą frazę przed wejściem. Pilnuj czasu nut prowadzących do pauz.
Boogie opiera się na powtarzalnym ruchu basu, w rumbie ważne są przesunięcia akcentów. Posłuchaj jednego obiegu i zaznacz miejsca wspólnych wejść. Zagraj sam rytm melodii na jednym dźwięku.
Swing i rock and roll mogą wykorzystywać podobny puls przy innej artykulacji. Posłuchaj werbla i długości krótkich nut w obu przykładach. Zmień sposób ataku, zachowując stałe miejsca akcentów.
Segno wskazuje miejsce powrotu, koda osobne zakończenie. Prześledź przebieg od początku przez powrót do przejścia w kodę. Przećwicz oba skoki z jednym taktem przed zmianą, utrzymując rytm samby.
Unisono oznacza wspólną linię, tutti grę całego zespołu, solo wysunięcie jednego głosu. W części wspólnej dopasuj czas zakończeń. W solo zaplanuj własny oddech i policz miary do powrotu sekcji.
Chorus to pełny przebieg formy. Porównaj początek tematu z opracowanym przebiegiem po zmianie tonacji. Nazwij nowe znaki przy kluczu i usłysz pierwszą nutę przed wejściem.
Przeróbka może zachować długość zdania przy zmianie rytmu lub wysokości. Porównaj te same miejsca w trzech wersjach. Zagraj po kolei początki, a następnie zakończenia i wskaż, co pozostało wspólne.
Zmiana od tutti do sola tenoru wymaga orientacji w partyturze. Śledź własny głos i licz pauzy podczas sola. Przed odcinkiem Slow przygotuj nowy puls, a powrót zagraj razem z sekcją.
Ad libitum daje swobodę wyboru nut w obrębie formy. Zapamiętaj rytm basu boogie i policz obieg. W pierwszej próbie zmień tylko zakończenie motywu. Zostaw miejsce na wspólne wejście.
Przejście od tematu do improwizacji jest łatwiejsze, gdy zachowasz jeden element melodii. Powtórz jej rytm na składnikach akordu. W F6 znajdź F, A, C i D. Zaplanuj powrót przed końcem obiegu.
W partyturze czytaj linię altu pionowo względem pozostałych głosów. Znajdź wspólne ataki i wolty, policz pauzy. Po ostatnim zachowanym systemie przerwij grę i odlicz osobno autorskie boogie.
Głos prowadzący podaje artykulację i kierunek dynamiki. Gdy przejmujesz melodię, rozpocznij ją wyraźnie. Przy oddawaniu prowadzenia ścisz partię, zachowując puls i wspólny koniec nuty.
Forma bluesa obejmuje tu dwanaście taktów. Podziel ją na trzy grupy po cztery i licz początki grup. W drugim obiegu zostaw dwa takty na odpowiedź gitary i wróć bez przesuwania formy.
W progresji II–V–I drugi stopień prowadzi przez dominantę do toniki. Wybierz po jednym składniku docelowym każdego akordu. W wersji bebop dodaj chromatyczne dojście, w spokojniejszej zostaw przestrzeń przed celem.
Forma składa się z tematu, własnego sola i powrotu. Zapamiętaj rytm pierwszego taktu. W solo wykorzystaj krótki motyw, zmień jego zakończenie i zostaw pauzę przed ponownym wejściem tematu. Porównaj oba podkłady.`.split("\n"))

function setupGuide(){
 $("theory").onclick=()=>{
  stop()
  const i=panel==="revision"?item.originLevel:level
  const l=levels[i]
  $("guideTitle").textContent="Poziom "+(i+1)+" · "+l.title
  const box=$("explanation")
  box.replaceChildren()
  function line(tag,content){
   const el=document.createElement(tag)
   el.textContent=content
   box.append(el)
  }
  line("h3","Co ćwiczysz i po co")
  line("p",concepts[i])
  if([90,91,92,129,130,131,132,133].includes(i+1))
   line("p","W PDF brakuje stron 85–88 i dalszego ciągu po stronie 132. Zadania autorskie są osobnymi ćwiczeniami.")
  sections.forEach((name,j)=>{
   line("h3",(j+1)+". "+name)
   line("p",[
    "Ustal swobodne brzmienie przed pracą palców. Posłuchaj początku, środka i końca tonu. Przy zmianie chwytu zachowaj tę samą barwę.",
    "Przenieś cel poziomu na zapis nutowy. Najpierw policz rytm, potem sprawdź chwyty bez dmuchania. Połącz oba elementy w tempie, w którym możesz grać bez zatrzymań.",
    "Sprawdź, czy umiesz wykorzystać technikę w całym zdaniu muzycznym. Zaśpiewaj frazę i zaplanuj oddech, potem zagraj z podkładem i powtórz bez głosu prowadzącego.",
    "Sprawdź, czy potrafisz samodzielnie zbudować odpowiedź. Posłuchaj podkładu, zapamiętaj puls i wybierz krótki rytm. Zostaw ciszę na końcu odpowiedzi, żeby usłyszeć powrót zespołu."
   ][j])
   for(const x of l.items.filter(x=>x.section===j)){
    line("strong",(x.author?"Autorskie · ":"")+x.title)
    line("p",x.hint.replace(/ Następnie zagraj całość z (PDF|podręcznika).*/,""))
   }
  })
  line("h3","Jak sprawdzić postęp")
  line("p","Nagraj dwie próby. W pierwszej posłuchaj, czy wejścia po pauzach zgadzają się z pulsem. W drugiej sprawdź cel opisany na początku. Jeśli słyszysz błąd, zwolnij i połącz trudne miejsce z taktem przed nim i po nim. Wróć do tempa lekcji po dwóch równych próbach.")
  $("guide").showModal()
  $("guide").scrollTop=0
 }
}
