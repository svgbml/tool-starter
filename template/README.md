# __NL__

EXAMPLE: één of twee zinnen over wat het programma doet en voor wie.

*English: EXAMPLE, the same in one sentence. Use the English button at the bottom left.*

## Gebruiken

1. Download `__FILE__` bij [Releases](../../releases/latest).
2. Dubbelklik op het bestand. Het opent in je browser.
3. EXAMPLE: sleep je bestand in het venster.

Installeren is niet nodig. Op het startscherm staat een verzonnen voorbeeld.

## Wat het kan

- EXAMPLE

## Internet en updates

__INTERNET__

## Waar je op moet letten

- EXAMPLE: wat het programma niet doet, en waarop het wel en niet is getest.

## Voor ontwikkelaars

Er zijn geen dependencies. `calc.js` bevat het rekenwerk, `app.js` de interface, `text.js` de teksten en `example.js` het verzonnen voorbeeld. `style.css` bepaalt het uiterlijk. De bestanden die met `kit` beginnen zijn in elke tool uit [tool-starter](https://github.com/svgbml/tool-starter) hetzelfde.

```
node --test       # tests
node build.js     # maakt dist/__FILE__
node look.js      # opent het programma in een browser en maakt schermafbeeldingen (heeft Playwright nodig)
```

Nieuwe versie uitbrengen: verhoog `version` in `tool.js` en start bij *Actions* de workflow *Release*. Die maakt de release en zet het programma op de branch `program`, waar de updater kijkt. De updater werkt alleen als de repository openbaar is.
