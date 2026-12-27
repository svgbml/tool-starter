# Tool starter

Startpakket voor kleine tools die als één bestand in de browser werken, zoals [Sanger Rebasecaller](https://github.com/svgbml/sanger-rebasecaller).

*English: starter kit for small tools that run in the browser as a single file. Every tool gets Dutch and English, a light and dark theme, an in-app updater and tests.*

## Een nieuwe tool beginnen

```
node new.js ../rain-window "Regenvenster" "Rain window" --connect https://api.open-meteo.com/
```

De mapnaam wordt de naam van de repository. Laat `--connect` weg als de tool geen gegevens van internet nodig heeft: de browser blokkeert dan elke verbinding zodra er een bestand open is.

De nieuwe tool werkt meteen, met een voorbeeld dat kolommen van een tabel samenvat. Vervang alles waar `EXAMPLE` bij staat:

| Bestand | Inhoud |
| --- | --- |
| `calc.js` | het rekenwerk, zonder scherm |
| `app.js`, `index.html` | het scherm |
| `text.js` | de teksten in het Nederlands en Engels |
| `example.js` | verzonnen gegevens voor de voorbeeldknop |
| `test.js` | bovenste deel: tests van de tool; onderste deel laten staan |
| `README.md` | de uitleg |

`kit.js`, `kit-text.js`, `kit.css`, `build.js` en `look.js` zijn in elke tool hetzelfde. Verander die hier en kopieer ze.

```
node --test       # tests, ook of beide talen compleet zijn
node look.js      # opent de tool in een browser en maakt schermafbeeldingen (heeft Playwright nodig)
```

## Updates in de tool

- De tool zoekt hoogstens één keer per dag naar een nieuwe versie en downloadt die. *Bijwerken* vervangt in Chrome en Edge het eigen bestand. Andere browsers slaan het nieuwe bestand op als download.
- Zoeken kan alleen als er geen bestand open is. Zo hebben ook tools voor vertrouwelijke bestanden een updater. Komen er op een andere manier privégegevens binnen, zoals typen of plakken, roep dan zelf `seal()` aan.
- Een versie uitbrengen: verhoog `version` in `tool.js` en start bij *Actions* de workflow *Release*. De repository moet openbaar zijn.
- De controle van de download herkent een kapot bestand. Hij beschermt niet als iemand toegang heeft tot het GitHub-account.

## Dit pakket testen

`node test-kit.js` maakt een tool, voert een update uit in een echte browser en controleert de blokkade van internet. Playwright is daarvoor nodig. Het venster waarin je het bestand kiest, is in deze test nagemaakt.
