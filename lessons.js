// ABC, jednostka podstawowa = ćwierćnuta. B w ABC odpowiada polskiemu H.
const notes = "CDEFGABc", names = ["C¹","D¹","E¹","F¹","G¹","A¹","H¹","C²"]
const fingers = ["1111111","1111110","1111100","1111000","1110000","1100000","1000000","0100000"]
const held = s => [...s].map(n=>"H"+n+"4").join("|")
const swell = (s,d) => [...s].map(n=>"!<(!"+n+"4-|!<)!!>(!"+n+d+"!>)!"+(d===2?"z2":"z")).join("|")
const book = [
 null,
 held("ccBBAAGGAABBcc"),
 [..."GABccBAGAABBcc"].map(n=>"!accent!"+n+"4").join("|"),
 swell("cBAGABGc",2),
 "c2G2|A2z2|B2A2|G2z2|c2B2|A2z2|B2B2|c4|G2G2|A2z2|A2A2|B2z2|B2G2|B2z2|A2B2|Hc4",
 "G2A2|G4|A2B2|A4|B2c2|B4|A2B2|G4|c2B2|c4|B2A2|B4|A2G2|A4|G2B2|c4",
 "cccc|BBB2|AGAB|c2G2|AcBA|GGG2|BGAB|c2z2|GGG2|AAA2|BGAB|cAG2|GABG|BGA2|ABAG|c2z2",
 held("FFEEDDCCDDEEFF"),
 swell("FEDCFEDC",3),
 "E2C2|E3z|F2D2|F3z|E2F2|D3z|D2E2|C3z|C2D2|E3z|D2E2|F3z|E2C2|D3z|D2E2|HC4",
 "E2D|C3|F2E|D3|FFF|E3|DED|C2z|DED|F2D|zEF|EC2|zDE|D3|FED|C3",
 "zEF|C2C|DzE|F2C|zEF|D2D|EzE|F2z|CCC|DDD|zEC|FED|CzC|DDD|EEC|F2z",
 "C3E|D2z2|EFED|E2Cz|F2FF|E3z|DDEC|F2z2|CDCD|EFEz|EDED|CDEC|zDCD|E2F2|EFED|Czz2",
 "C2D2|E3z|D2E2|F3z|E2F2|G3z|F2G2|A3z|G2A2|B3z|A2B2|c3z|c2B2|A3z|B2A2|G3z|A2G2|F3z|G2F2|E3z|F2E2|D3z|E2D2|C3z",
 "C2D|E2z|D2E|F2z|E2F|G2z|F2G|A2z|G2A|B2z|A2B|c2z|c2B|A2z|B2A|G2z|A2G|F2z|G2F|E2z|F2E|D2z|E2D|C2z",
 "CEDF|E2G2|AAGF|E2D2|CCFA|c2B2|AGFE|D2z2|FAzG|FEDF|EGzF|EDCE|DEFG|AzBG|c2GE|C3z"
]
const breaths = {1:1,2:1,3:2,4:2,5:2,6:2,7:1,8:2,9:2,10:2,15:4}
function technique(i,seconds,limit){
 const hand=i<7?"Lewa ręka":i<13?"Prawa ręka":"Obie ręce"
 const bars=book[i].split("|").slice(0,limit)
 const hint= i===1||i===7 ? "Przytrzymaj każdą nutę. Po każdym dźwięku weź spokojny oddech." :
 i===2?"Graj bardzo wolno. Wyraźnie zaakcentuj początek każdej nuty." :
 i===3||i===8?"Stopniowo zwiększaj i zmniejszaj głośność. Połącz nuty pod łukiem na jednym wydechu." :
 i===15?"Graj w umiarkowanym tempie. Zachowaj puls również podczas pauz." :
 "Graj powoli i równo. Rozłóż wydech na całą frazę i dokładnie odliczaj pauzy."
 return {section:1,title:hand+" · ćw. "+i, seconds, hint, bars, i, meter:[10,11,14].includes(i)?3:4}
}
function task(section,title,seconds,hint,music){
 return {section,title,seconds,hint,bars:music.split("|"),meter:4}
}
const longTone=()=>task(0,"Długie dźwięki",240,"Weź spokojny wdech. Graj G przez 6 uderzeń, potem odpocznij przez 4. Powtarzaj bez zmiany głośności.","G4-|G2z2|z2G2-|G4|z4")
const dynamics=()=>task(0,"Zmiany głośności",90,"Zacznij cicho, pogłośnij i wróć do cichego tonu. Odpocznij po każdej nucie.",[..."GAB"].map(n=>"!<(!"+n+"4-|!<)!!>(!"+n+"4!>)!|z4").join("|"))
const attack=()=>task(0,"Miękki początek",90,"Zacznij G samym powietrzem. Po pauzie powtórz z delikatnym ruchem języka.","G4|z4|G4|z4")
const levels=[
 {title:"Pierwsze dźwięki",tempo:60,items:[
 longTone(),technique(1,180,8),technique(7,180,6),
 task(2,"Pierwsze kroki",180,"Zagraj po jednej nucie na takt. Posłuchaj pianina i wróć na G w ostatnim takcie.","G4|A4|B4|G4"),
 task(3,"Jeden dźwięk, wiele możliwości",120,"Masz tylko G. Wybierz, kiedy zacząć i kiedy zrobić pauzę. Nuty pokazują przykład odpowiedzi.","G2z2|z2G2|G3z|z4")
 ], theory:["Cała nuta w metrum 4/4 trwa cztery uderzenia. Policz powoli do czterech.","Łuk z kropką nad nutą to fermata. Możesz przedłużyć dźwięk. Znak V wskazuje miejsce na oddech.","Na C² naciśnij środkowy palec lewej ręki. Do F¹, E¹ i D¹ trzy główne klapy lewej ręki pozostają zamknięte."]},
 {title:"Kontrola palców",tempo:60,items:[
 {...longTone(),seconds:180},dynamics(),attack(),
 ...[145,65,75,75,75,75,145,75,75,60,60,95].map((s,i)=>technique(i+1,s)),
 task(2,"Spokojny poranek",240,"Zagraj dwie czterotaktowe frazy. Słuchaj basu i zachowaj spokojny puls.","G2A2|B2AG|A2B2|G4|E2F2|EDC2|D2E2|F4"),
 task(3,"Muzyczna rozmowa",180,"Słuchaj przez dwa takty. W kolejnych dwóch odpowiedz po swojemu na G, A i H.","G2AB|A2G2|z4|z4")
 ],theory:["Znak > nad nutą oznacza mocniejszy początek. Po akcencie utrzymaj równy strumień powietrza.","Rozszerzające się widełki oznaczają stopniowo głośniej, zwężające się – ciszej. Łuk między jednakowymi nutami sumuje ich czas.","W metrum 3/4 licz do trzech. Półnuta z kropką zajmuje cały taki takt."]},
 {title:"Obie ręce",tempo:65,items:[
 {...longTone(),seconds:180},dynamics(),attack(),task(0,"Legato",60,"Połącz dźwięki na jednym wydechu. Nie przerywaj powietrza przy zmianie palców.","(GAB2|A2G2)|z4|(EGAB|A2G2)|z4"),
 ...[13,14,15].map(i=>technique(i,200)),
 task(2,"Wieczorny spacer",240,"Graj swobodnie nad pianinem, basem i perkusją. Przy zmianie rąk utrzymaj równy ton.","E2GA|B2G2|FED2|E3z|GABc|B2A2|GED2|C4"),
 task(3,"Dwa dźwięki wystarczą",240,"W każdym takcie wybierz jeden lub oba pokazane dźwięki. Zmieniaj rytm i zostaw miejsce na ciszę.","G2A2|E2F2|D2E2|C2D2")
 ],theory:["W ćwiczeniu 13 licz do czterech, a w 14 do trzech. Utrzymaj tę samą długość ćwierćnuty.","Pauza jest częścią taktu. Odlicz ją przed wejściem następnej nuty.","Moderato w ćwiczeniu 15 oznacza tempo umiarkowane. Przy zmianie ręki zachowaj płynny puls."]}
]
