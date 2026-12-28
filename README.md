# Tool starter

Afspraken voor kleine tools, met een kant-en-klaar sjabloon voor tools die als één bestand in de browser werken, zoals [Sanger Rebasecaller](https://github.com/svgbml/sanger-rebasecaller).

*English: guidelines for small tools in any language, plus an optional template for tools that run in the browser as a single file.*

## Kies eerst de taal

Elke tool kiest zelf de programmeertaal en vorm die bij het werk past. Het sjabloon is een van de mogelijkheden:

| De tool | Past vaak bij |
| --- | --- |
| opent een bestand en laat iets zien, zonder installatie | het browsersjabloon hieronder |
| rekent veel, of heeft een bestaande bibliotheek nodig | Python, R of Rust |
| draait op de achtergrond of werkt met mappen | een script of desktopprogramma |
| hoort op de telefoon | een Android-app |
| breidt een bestaand project uit | de taal van dat project |

Zet in de README van de tool in één zin waarom deze taal is gekozen.

## Wat elke tool heeft, in welke taal ook

- Nederlands en Engels
- Een updater in de tool zelf, die uit kan en geen gegevens over bestanden meestuurt
- Een verzonnen voorbeeld en tests; nooit echte gegevens in de repository
- Een README met wat de tool doet, wat hij niet doet en waarop hij is getest
- Alleen verbinding met internet als dat nodig is, en de README zegt waarmee

De updater van het sjabloon leest `latest.json` (met `version` en `sha256`) op de branch `program`. Een tool in een andere taal kan dezelfde opzet gebruiken, of het updatesysteem dat bij die taal hoort.

## De interface is vrij

Elke tool krijgt een eigen ontwerp dat past bij wat je ermee doet: indeling, kleuren, lettertypen en bediening. De zijbalk en de kleuren van het sjabloon zijn een beginpunt en geen huisstijl. Vervang `style.css` en de indeling van `index.html` gerust helemaal.

`kit.js` zoekt wel een paar onderdelen op de pagina, zoals de taalknop, de uitleg en de updatemelding. Waar die staan en hoe ze eruitzien, maakt niet uit. `test.js` meldt het als er een ontbreekt.

## Een browsertool beginnen met het sjabloon

```
node new.js ../rain-window "Regenvenster" "Rain window" --connect https://api.open-meteo.com/
```

De mapnaam wordt de naam van de repository. Laat `--connect` weg als de tool geen gegevens van internet nodig heeft: de browser blokkeert dan elke verbinding zodra er een bestand open is.

De nieuwe tool werkt meteen, met een voorbeeld dat kolommen van een tabel samenvat. Vervang alles waar `EXAMPLE` bij staat:

| Bestand | Inhoud |
| --- | --- |
| `calc.js` | het rekenwerk, zonder scherm |
| `app.js`, `index.html`, `style.css` | het scherm, met een eigen ontwerp |
| `text.js` | de teksten in het Nederlands en Engels |
| `example.js` | verzonnen gegevens voor de voorbeeldknop |
| `test.js` | bovenste deel: tests van de tool; onderste deel laten staan |
| `README.md` | de uitleg |
| `screenshots.json` | welke [schermafbeeldingen](https://github.com/svgbml/readme-screenshots) GitHub na elke wijziging in de README zet |

`kit.js`, `kit-text.js`, `build.js` en `look.js` zijn in elke tool uit het sjabloon hetzelfde. Verander die hier en kopieer ze.

```
node --test       # tests, ook of beide talen compleet zijn
node look.js      # opent de tool in een browser en maakt schermafbeeldingen (heeft Playwright nodig)
```

## Feedback en voortgang

- Onder *Uitleg* staat vanzelf *Feedback geven op GitHub*. Dat opent een [vooraf ingevuld bericht](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue#creating-an-issue-from-a-url-query) met de naam en versie van de tool, de browser en de taal. Bestanden, bestandsnamen en resultaten gaan er nooit in. De gebruiker leest het na en verstuurt het zelf. Voor een pagina die niet uit het sjabloon komt, is er `feedback.js` in de hoofdmap: hetzelfde bericht, zonder de rest van de kit.
- Een oefentool roept `showProgress(element, onderdelen)` aan als hij zijn resultaten tekent. Dan komt er een link naar de [voortgangspagina](https://svgbml.github.io/#voortgang) onder. Zet daarna `"progress": true` bij de tool in `tools.json` van het portaal.

## Updates in een browsertool

- De tool zoekt hoogstens één keer per dag naar een nieuwe versie en downloadt die. *Bijwerken* vervangt in Chrome en Edge het eigen bestand. Andere browsers slaan het nieuwe bestand op als download.
- Zoeken kan alleen als er geen bestand open is. Zo hebben ook tools voor vertrouwelijke bestanden een updater. Komen er op een andere manier privégegevens binnen, zoals typen of plakken, roep dan zelf `seal()` aan.
- Een versie uitbrengen: verhoog `version` in `tool.js`, zet in `release-notes.md` wat er nieuw is en start bij *Actions* de workflow *Release*. Licentieteksten van lettertypen en bibliotheken (bestanden met `LICENSE` in de naam) komen vanzelf mee in het gebouwde bestand. De repository moet openbaar zijn.
- De controle van de download herkent een kapot bestand. Hij beschermt niet als iemand toegang heeft tot het GitHub-account.

## Dit pakket testen

`node test-kit.js` maakt een tool, voert een update uit in een echte browser, opent het feedbackbericht en controleert de blokkade van internet. Playwright is daarvoor nodig. Het venster waarin je het bestand kiest, is in deze test nagemaakt.
