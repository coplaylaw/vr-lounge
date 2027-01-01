# CO:PLAY Lounge

En kort VR-oplevelse til de to Quest 2-headset i receptionen, stærkt inspireret af Oculus' "First Contact". Gæsten sidder ved et bord i en virtuel udgave af CO:PLAYs reception med søjlerne, glasvæggene, den blå skranke med et billede af receptionisten Pia, neonskiltet og elgmaleriet. Ud ad vinduerne ses en by i blå time med svævetog. Robotten CO:BOT byder velkommen, beder om en high five og kaster disketter over bordet. Når en diskette stikkes ind i maskinen, fortæller robotten om et emne, og maskinen printer noget at lege med:

| Diskette | Printer |
| --- | --- |
| Hvem er vi? | Bogstavklodser, der staver CO:PLAY |
| Jura + tech | Konfettikanon og fem skydeskiver rundt i rummet |
| Parkering | Sommerfugle, der lander på en hånd, der holdes stille, og flygter, når man vifter efter dem |
| Mens du venter | En kop kaffe med damp |

Når gæsten har prøvet de fire, kaster robotten fire bonusdisketter på bordet på én gang, og gæsten vælger selv rækkefølgen:

| Diskette | Printer |
| --- | --- |
| Smil! | Et polaroidkamera. Billederne kommer ud af kameraet og fremkaldes langsomt. Vendes kameraet mod gæsten, flyver robotten med på billedet |
| Godkendt | Et stempel og en aftale. Stemplet sætter aftryk på aftalen, bordet, tingene og robotten |
| Papirfly | To papirfly, der svæver, når de kastes roligt |
| Papirkurv | Fem papirkugler til skraldespanden bag gæsten, som tæller kurvene og flytter et nyt sted hen efter hver kurv |

Alt kan gribes og kastes, også efter robotten. Ting, der er uden for rækkevidde, hentes ved at pege på dem og holde knappen inde.

Rummet reagerer også: elgmaleriet kommer til at hænge skævt, vasen på skranken vælter, neonskiltet og gulvlampen blafrer, når de bliver ramt, og robotten flyver selv hen og retter maleriet og vasen. Gulvlampen tændes og slukkes ved at pege på den og trykke. Headsettene på bænken kan hentes og holdes op for øjnene, så ser gæsten sig selv gennem robottens kamera.

Den er bygget som en WebXR-side (three.js og cannon-es til fysik) og kører i Quest-browseren. Der er intet byggetrin, men bibliotekerne hentes fra jsDelivr, så headsettet skal være på nettet.

## Online

Siden ligger på https://vr-lounge.coplay.law (GitHub Pages fra `main`). Domænet står i [CNAME](CNAME), og hos DNS-udbyderen peger en CNAME-post `vr-lounge` på `coplaylaw.github.io`.

## Kør lokalt

```bash
node server.mjs
```

Serveren udleverer kun det, siden selv henter: `index.html`, `src`, `assets` og `tools/sounds.json`. Skal siden hente en ny mappe eller fil, skal den også på listen øverst i [server.mjs](server.mjs).

Åbn http://localhost:8080. I en almindelig browser trækker du i baggrunden for at kigge rundt, trækker i tingene for at flytte og kaste dem og bruger scrollhjulet til at flytte en ting frem og tilbage. Højreklik eller mellemrum, mens du holder kameraet, tager et billede.

## Kør på et Quest-headset via USB

Kræver udviklertilstand på headsettet (slås til i Meta Horizon-appen) og at USB-debugging er godkendt inde i brillerne.

```bash
adb devices
adb -s <serienummer> reverse tcp:8080 tcp:8080
adb -s <serienummer> shell am start -a android.intent.action.VIEW -d http://localhost:8080 com.oculus.browser
```

`adb reverse` gør, at headsettet kan nå serveren på pc'en som `localhost`. Det tæller som en sikker adresse, så WebXR virker uden HTTPS. Tryk derefter på "Start oplevelsen" i brillerne.

## Styring i VR

- **Grib:** grebknappen på siden af controlleren eller aftrækkeren. Med hænderne: knib tommel og pegefinger sammen.
- **Kast:** sving armen og giv slip.
- **Hent på afstand:** peg på en ting og grib, så flyver den hen i hånden.
- **Konfettikanonen** holdes med grebknappen og skyder med aftrækkeren (med musen: højreklik eller mellemrum). Gribes den med aftrækkeren eller med håndsporing, skyder den af sig selv.
- **Kameraet:** tryk på den anden knap, mens du holder det, eller tryk på den røde knap ovenpå med den anden hånds pegefinger.
- **Lampen:** peg på den og tryk.
- Controllerne vises med Quests egne controllermodeller, og med håndsporing vises Quests egne hænder.

## Ret tekster og indhold

- Alle tekster på dansk og engelsk: [src/content.js](src/content.js). Sprogknapperne: [src/language.js](src/language.js)
- Robotten: [src/robot.js](src/robot.js). Taleboblen er skjult. Robotten taler med indtalt stemme, og munden følger stemmens styrke.
- Bordet, maskinen og printpladen: [src/desk.js](src/desk.js)
- Disketter, klodser, kanon, kaffe, skydeskiver, konfetti og sommerfugle: [src/items.js](src/items.js)
- Bonusdisketternes ting (kamera og billeder, stempel og aftale, papirfly, papirkugler og skraldespand): [src/toys.js](src/toys.js)
- Maleriet, vasen, neonskiltet, lampen og headsettene på bænken: [src/props.js](src/props.js)
- Gæstens avatar, som kun ses på billeder og gennem headsettet: [src/avatar.js](src/avatar.js)
- Greb og kast: [src/input.js](src/input.js), fysik: [src/physics.js](src/physics.js)
- Forløbet: [src/main.js](src/main.js)
- Rummet og byen: [src/world.js](src/world.js), teksturer: [src/materials.js](src/materials.js)
- Lyset: gulv, vægge og loft har bagt lys, som regnes ud ved start i [src/bake.js](src/bake.js). Lyskilderne (spots, gulvlampe, vinduer) og skyggekasterne sættes op i `buildRoom` i world.js, og styrken justeres i `bakeRoom`. Gulvlampens lys bages for sig (gruppen `lamp`) og lægges oven i, så lampen kan tændes og slukkes.
- Lydniveauerne: `python3 tools/levels.py` måler alle lyde og skriver en forstærkning pr. lyd til `assets/audio/levels.json`. Kør det igen, når der kommer nye lyde, og justér målene i scriptet.
- Kaffen: overfladen og udhældningen styres af `updateCoffee` og `CoffeeSpill` i [src/items.js](src/items.js).
- CVI-farverne: [src/palette.js](src/palette.js). Brug dem herfra i stedet for at skrive hex-koder. Logoet ligger i [assets/coplay-logo.png](assets/coplay-logo.png).

## Musik og lydeffekter

Musikken og lydeffekterne ligger i `assets/audio` og er genereret med ElevenLabs. Beskrivelsen af hver lyd står i [tools/sounds.json](tools/sounds.json). Ret en beskrivelse, og lav lyden igen med:

```bash
ELEVENLABS_API_KEY=... python3 tools/generate_audio.py --force <del af filnavn>
```

Uden `--force` laves kun de filer, der mangler.

Robottens replikker er indtalt med CO:BOT-stemmen og ligger i `assets/audio/voice`. Hver replik i [src/content.js](src/content.js) har et lydspor, fx `voice/topic-2-play-en`. Ret en tekst, slet dens lydfil, og indtal den igen med:

```bash
ELEVENLABS_API_KEY=... node tools/generate_voice.mjs
```

Lydene afspilles af [src/audio.js](src/audio.js) med rumlig lyd, så de kommer fra det sted i rummet, hvor det sker. Hvilken lyd der hører til hvilken hændelse, står i [src/main.js](src/main.js). Filer, der ender på `-1`, `-2` osv., er varianter, og der vælges en tilfældig af dem hver gang.

## Opførsel

- I VR starter oplevelsen med en ultrakort guide: to Quest 2-controllere svæver foran gæsten, grebknappen og aftrækkeren trykkes skiftevis ind og lyser, og CO:BOT forklarer dem på dansk og engelsk ([src/guide.js](src/guide.js)). Controllermodellerne i `assets/models` er Metas egne fra [WebXR Input Profiles](https://github.com/immersive-web/webxr-input-profiles) (MIT). I den flade visning springes guiden over.
- Indtil sproget er valgt, er der kun robotten, sprogknapperne og et gitter i et mørkt tomrum. Bagefter "indlæses" verdenen ud fra gæsten: først som lysende cyan gitterlinjer, der så fyldes ud ([src/reveal.js](src/reveal.js)).
- Gæsten vælger først dansk eller engelsk ved at røre en af de to knapper over bordet (eller klikke på den i den flade visning). Derefter velkomst, high five (springes over efter 14 sekunder) og én diskette ad gangen. Har gæsten prøvet alle fire, kommer de fire bonusdisketter på én gang. Når alle otte er prøvet, kommer en afslutning, og alle disketterne fortsætter i ring.
- Ryger en diskette på gulvet, kaster robotten en ny efter 8 sekunder.
- Hænger maleriet skævt, eller er vasen væltet, flyver robotten hen og retter det efter et par sekunder, når den ikke er i gang med andet.
- Rører gæsten ikke noget i 30 sekunder, kommer et tip.
- Tages headsettet af i mindst 5 sekunder, ryddes bordet, og oplevelsen starter forfra med controllerguiden og sprogvalget, så snart næste gæst tager det på. Siden kan altså bare stå åben i headsettet. Ender VR-sessionen alligevel (fx når headsettet går i dvale), starter et tryk hvor som helst på startskærmen VR igen.
- Scenen drejes, så robotten altid står foran gæsten, når VR starter, eller når brillerne centreres igen.

## Fejlfinding

I browserens konsol findes `lounge` med de vigtigste dele. `lounge.advance(10)` spoler 10 sekunder frem uden at tegne, og `lounge.printItem('blaster')` printer en ting direkte (også `camera`, `stamp`, `plane` og `paperballs`).
