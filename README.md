# gift-snake

Snake voor TikTok LIVE. De slang speelt zelf en kijkers helpen of saboteren hem met gifts.

Spelen: https://d1amondnl.github.io/gift-snake/

## Live gaan vanaf je pc
1. Start de TikFinity-desktopapp op dezelfde pc en verbind die met je TikTok-account.
2. Open de link hierboven in Chrome, of gebruik `start.bat` voor een los venster zonder tabbladen. Vraagt Chrome om toegang tot apps op je apparaat of je lokale netwerk, sta dat dan toe.
3. "Waiting for TikFinity" verdwijnt zodra de koppeling werkt.
4. Voeg het venster in TikTok LIVE Studio toe als vensteropname, in liggend beeld (16:9). Laat het open en niet geminimaliseerd.
5. Klik een keer in het spel voor geluid.

Zonder TikFinity kun je proefdraaien: toetsen 1 t/m 8 bootsen de gifts uit de tabel na. Met de pijltjestoetsen neem je de slang even over; na 10 seconden speelt hij weer zelf.

## Winnen en verliezen
De slang volgt steeds dezelfde route langs alle 336 vakjes en wint als het hele scherm vol is. Een appel is 1 punt waard en elke lengte kost 20 punten, dus 20 appels. Zonder gifts duurt een ronde bijna 4 uur.

Een verlies is een Reset zonder Safe, of een botsing terwijl je zelf speelt. De tellers blijven bewaard als je het spel afsluit. Met Shift+R zet je ze op nul. Gifts uit de testmodus tellen niet mee.

Wil je het anders, pas dan `POINTS_PER_APPLE`, `POINTS_PER_LENGTH` en `APPLES` aan bovenin `index.html`.

## Gifts
Groen helpt altijd, rood saboteert altijd.

| Toets | Gift | Munten | Kleur | Effect |
|---|---|---|---|---|
| 1 | Rose | 1 | groen | 1 appel |
| 2 | Finger Heart | 5 | groen | 5 appels |
| 3 | Doughnut | 30 | groen | 50 appels |
| 4 | Hand Heart | 100 | groen | Safe: houdt één Reset tegen, ook als het aftellen al loopt |
| 5 | TikTok | 1 | rood | 1 bom |
| 6 | Overreact | 5 | rood | 5 bommen |
| 7 | Ghostfire | 30 | rood | 50 bommen |
| 8 | Corgi | 299 | rood | Reset: het spel staat 10 seconden stil, daarna begint de slang opnieuw en komt er een verlies bij |

Gekochte appels liggen meteen op het veld. Is het veld vol, dan wacht de rest en verschijnt er steeds een op het vakje dat de staart vrijmaakt.

Een bom blijft 20 seconden liggen en haalt 1 lengte weg als de slang hem raakt. Elke andere gift geeft 1 appel per munt. Gifts tussen twee rondes tellen mee in de volgende ronde. Een Safe geldt alleen in de ronde zelf.

De namen en prijzen komen uit Amerikaanse lijsten van december 2026. Vergelijk ze met het gift-menu in je eigen LIVE, want het aanbod verschilt per land. Zit Overreact of Ghostfire er niet tussen, kies dan een andere gift en zet die bovenin `index.html` onder AANPASSEN.

De plaatjes van de gifts komen rechtstreeks van TikTok, dus je hebt internet nodig. Lukt dat niet, dan zie je een emoji. Kies je een andere gift, haal dan ook de oude regel `image` weg: het juiste plaatje verschijnt zodra iemand die gift een keer stuurt.

## Aanpassen
Alles staat in `index.html`, met de instellingen bovenin onder AANPASSEN. Test: `node test.cjs` (Playwright nodig).
