// Kolejność w kursie. Numery stron odnoszą się do „Aksamitnego brzmienia saksofonu altowego”.
const toneGuides={
 long:["Długie dźwięki","Utrzymaj pełny, równy ton.",2,
 "Weź spokojny wdech. Zacznij od środkowego G i utrzymaj je przez 6–8 sekund. Przy 60 BPM jedno uderzenie trwa sekundę.",
 "Słuchaj środka nuty. Zachowaj jednakowy nacisk szczęki i swobodne gardło. Zakończ płynnie i odpocznij przez całą pauzę.",
 "Gdy poznasz niższe nuty, zejdź od G przez F, E i D do C. Wróć tą samą drogą. Sprawdź, czy ton nie faluje."],
 dynamics:["Zmiany głośności","Zachowaj ciepłą barwę także w pianissimo.",2,
 "Na G, A i H podziel długi ton na cztery równe części. Przy ośmiu sekundach każda trwa dwie sekundy.",
 "Zacznij cicho, stopniowo zwiększaj głośność, potem ją zmniejsz i zakończ cicho. Na krótszej nucie zachowaj te same proporcje.",
 "Sprawdź tunerem, czy wraz z głośnością nie zmienia się wysokość. Graj tylko tak cicho, jak pozwala na to pełny ton."],
 attack:["Miękki początek","Porównaj dwa sposoby rozpoczęcia nuty.",3,
 "Przygotuj chwyt G. Zacznij samym powietrzem, utrzymaj nutę przez cztery sekundy i wygaszaj ją płynnie.",
 "Po pauzie powtórz G z lekkim dotknięciem stroika językiem. Posłuchaj pierwszej chwili obu nut.",
 "Szukaj wyraźnego wejścia bez ostrego „ta”. W wariancie z akcentami świadomie skontrastuj oba sposoby gry."],
 legato:["Legato","Połącz nuty na jednym wydechu.",6,
 "Powoli zagraj G – A – H – A – G, potem E – G – A – G – E. Przed każdą frazą nabierz powietrza.",
 "Językiem rozpocznij tylko pierwszą nutę pod łukiem. Przy zmianie chwytu utrzymuj ciągły wydech.",
 "Posłuchaj, czy między nutami nie ma przerw ani skoków głośności. Przy większych interwałach najpierw zwolnij."],
 voice:["Voicing","Zmieniaj kolor tonu ułożeniem języka.",4,
 "Zagraj długie G i wyobraź sobie kolejno samogłoski A, O, U oraz I. Zmieniaj położenie języka bez wypowiadania głosek.",
 "Przy powtórce porównaj tylko dwie samogłoski. Utrzymuj tę samą wysokość i głośność.",
 "Wybierz ustawienie dające swobodny rezonans. Zostaw szczękę luźną."],
 subtone:["Subtone","Dodaj do pełnego tonu odrobinę oddechu.",3,
 "Na środkowym D zagraj najpierw zwykły, stabilny ton. Powtórz go ciszej.",
 "Lekko rozluźnij zadęcie i delikatnie przesuń język. Zachowaj szczelność ust i ciągłość powietrza.",
 "Jeśli słychać sam szum, wróć do pełnej nuty. Dopiero po opanowaniu cichego D spróbuj niżej."],
 echo:["Śpiewanie i naśladowanie","Przenieś usłyszaną frazę na saksofon.",7,
 "Wybierz „Posłuchaj” i zapamiętaj krótką frazę. Na pauzie zaśpiewaj ją w wygodnym rejestrze.",
 "Przełącz na „Zagraj sam”. Odtwórz frazę ze słuchu, potem sprawdź nuty.",
 "Porównaj długość pauz, sposób rozpoczęcia i barwę. Przy kolejnej próbie popraw tylko jeden szczegół."],
 vibrato:["Vibrato","Dodaj delikatne falowanie na końcu nuty.",5,
 "Przez pierwsze cztery sekundy graj proste G. Później drobnym ruchem żuchwy zacznij lekko zmieniać wysokość.",
 "Spróbuj dwóch lub trzech równych fal na sekundę. Przed końcem znów ustabilizuj G.",
 "Utrzymaj równy wydech. Jeśli falowanie przesłania melodię, zmniejsz zakres ruchu."],
 bend:["Bending","Obniż wysokość i wróć do czystej nuty.",5,
 "Zagraj stabilne G. Zapamiętaj jego wysokość, korzystając z tunera.",
 "Bez zmiany chwytu delikatnie obniż dźwięk ułożeniem języka i niewielką zmianą zadęcia. Płynnie wróć do G.",
 "Porównaj początek i koniec. Jeśli powrót wymaga zaciskania ust, zmniejsz odchylenie."],
 scoop:["Scooping","Wejdź w docelową nutę od dołu.",6,
 "Najpierw zagraj czyste A jako punkt odniesienia. Po pauzie zacznij odrobinę poniżej tej wysokości.",
 "Na tym samym chwycie płynnie dojdź do A i utrzymaj je przez kilka sekund.",
 "Powtórz na przemian zwykłe i ozdobione wejście. Sprawdź, czy za każdym razem trafiasz w to samo A."],
 response:["Pytanie i odpowiedź","Zbuduj krótką rozmowę z dwóch fraz.",7,
 "Zagraj G – B – C. Zostaw pełny takt ciszy, potem odpowiedz C – B – G. B to obniżone H.",
 "Przy powtórce zachowaj pytanie i zmień długość ostatniej nuty odpowiedzi.",
 "Spróbuj odpowiedzieć ciszej. Zostaw tyle przestrzeni, żeby usłyszeć obie frazy osobno."],
 harmonics:["Alikwoty","Znajdź wyższy ton na tym samym chwycie.",4,
 "Zacznij od F z klapą oktawową. Zwolnij klapę i spróbuj utrzymać górne F samym ułożeniem języka i strumieniem powietrza.",
 "Kiedy niskie H odzywa się swobodnie, utrzymaj jego chwyt bez klapy oktawowej. Poszukaj wyższej składowej.",
 "Nuty pokazują dźwięk wyjściowy. Wystarczy kilka krótkich prób. Jeśli zaciskasz szczękę, odpocznij."]
}
const toneIntroductions=[
 [5,"voice","Samogłoski na G","G4-|G4|z4","Co dwa uderzenia wyobraź sobie inną samogłoskę. Graj bez przerw."],
 [7,"subtone","Miękkie D²","d4|z4|d4|z4","Zagraj pełne D², potem powtórz ciszej z odrobiną powietrza w tonie."],
 [9,"echo","Echo na G, A i H","(GAB2)|z4","W trybie „Posłuchaj” zaśpiewaj frazę w pauzie. Potem zagraj ją z pamięci."],
 [15,"vibrato","Końcówka G","G4-|G4|z4","Graj równo przez pierwszy takt. W drugim dodaj lekkie vibrato i wróć do prostego G."],
 [22,"bend","Powrót do G","G4|z4","W środku nuty lekko obniż G, potem wróć do czystej wysokości na tym samym chwycie."],
 [29,"scoop","Wejście na A","A4|z4","Zacznij tuż poniżej A, płynnie dojdź do celu i utrzymaj go."],
 [40,"response","Rozmowa na G, B i C","G_Bc2|z4|c_BG2|z4","Po takcie ciszy odpowiedz ciszej. B oznacza obniżone H."],
 [41,"harmonics","Górne F","f4|z4","W połowie F² zwolnij klapę oktawową. Spróbuj zachować tę samą wysokość."],
 [45,"harmonics","Niskie H","B,4|z4","Zostaw chwyt niskiego H bez klapy oktawowej. Poszukaj wyższej składowej bez zaciskania szczęki."]
]
// Minuta na nową technikę pochodzi z pierwszego zadania. Zachowujemy długość sesji.
for(const [n,kind,title,music,hint] of toneIntroductions){
 const {items}=levels[n-1]
 items[0].seconds-=60
 items.splice(items.findIndex(x=>x.section!==0),0,{
  ...warm(toneGuides[kind][0]+" · "+title,60,hint,music),kind,key:"C",unit:4,tempo:60
 })
}
function toneKind(x){
 if(x.kind)return x.kind
 if(["Zmiany głośności","Fala na A i H","Łuk głośności"].includes(x.title))return "dynamics"
 if(["Miękki początek","Łuk i akcent"].includes(x.title))return "attack"
 if(["Legato","Trzy kroki","Powrót z C²","Na jednym wydechu","Jeden wydech","Łuk na jednym oddechu","Skok i powrót","Ciche połączenie"].includes(x.title))return "legato"
 return "long"
}
function toneLibrary(index){
 const library=new Map()
 levels.slice(0,index+1).forEach(({items,tempo},i)=>{
  for(const exercise of items.filter(x=>x.section===0)){
   const kind=toneKind(exercise)
   if(!library.has(kind))library.set(kind,[])
   const notes=new Set()
   for(const bar of exercise.bars){
    const changes={}
    for(const token of bar.replace(/![^!]*!/g,"").match(/[_=^]{0,2}[A-Ga-g][,']?/g)||[])
     notes.add(altoGrip(token,exercise.key||"C",changes)[1])
   }
   library.get(kind).push({exercise,tempo:exercise.tempo||tempo,from:i+1,notes:[...notes].join(" · ")})
  }
 })
 return library
}
