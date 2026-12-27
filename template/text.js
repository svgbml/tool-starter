'use strict';
// EXAMPLE: replace these texts. Both languages need the same keys; test.js checks that.
globalThis.TEXT = {
  nl: {
    app: '__NL__', choose: 'Open een CSV-bestand', startTitle: 'Kijk snel wat er in een tabel staat',
    startText: 'Sleep een CSV-bestand in dit venster. Je ziet per kolom hoeveel er is ingevuld en wat het laagste, gemiddelde en hoogste getal is.',
    example: 'Open het voorbeeld', privacy: 'Je bestanden blijven op je eigen computer.',
    save: 'Overzicht opslaan', result: '{rows} rijen, {cols} kolommen', opened: '{name} is geopend.', bad: '{name} bevat geen tabel.',
    column: 'Kolom', filled: 'Ingevuld', missing: 'Leeg', min: 'Laagste', mean: 'Gemiddelde', max: 'Hoogste', outFile: 'overzicht.csv',
    limits: ['Een kolom krijgt alleen een gemiddelde als alle ingevulde cellen getallen zijn.', 'Lege cellen tellen niet mee in het gemiddelde.'],
  },
  en: {
    app: '__EN__', choose: 'Open a CSV file', startTitle: 'See quickly what a table holds',
    startText: 'Drag a CSV file into this window. For each column you see how much is filled in and the lowest, mean and highest number.',
    example: 'Open the example', privacy: 'Your files stay on your own computer.',
    save: 'Save overview', result: '{rows} rows, {cols} columns', opened: '{name} is open.', bad: '{name} does not contain a table.',
    column: 'Column', filled: 'Filled in', missing: 'Empty', min: 'Lowest', mean: 'Mean', max: 'Highest', outFile: 'overview.csv',
    limits: ['A column only gets a mean if every filled cell is a number.', 'Empty cells do not count towards the mean.'],
  },
};
