# Adding a language to the cards

Pulse Cards speak English, Greek and French. Adding your language takes one file per card and no code. This page is the whole recipe; if anything in it is unclear, open an issue and we'll fix the page too.

## How a card picks its language

Each card follows the language of your Home Assistant profile (`hass.locale.language`, only the first part: `fr-CA` counts as `fr`). When a card has no dictionary for that language, or a dictionary lacks a line, it shows the English text instead. Dates and times ("3 minutes ago", weekday names) come from your browser in your language already; they need no translation.

## Where the words are

Every card keeps its interface text in one file, `src/localize.ts`:

| Card | File |
| :- | :- |
| Area Pulse Card | `cards/area-pulse-card/src/localize.ts` |
| Home Pulse Card and Home Pulse Shortcuts | `cards/home-pulse-card/src/localize.ts` |
| Tile Pulse Card | `cards/tile-pulse-card/src/localize.ts` |
| Scene Pulse Card | `cards/scene-pulse-card/src/localize.ts` |
| Device Pulse Card and Alerts | `cards/device-pulse-card/src/localize.ts` |

Inside, each language is one dictionary: `const en: Dict = { … };`, `const el: Dict = { … };`, `const fr: Dict = { … };`. The line `const LANGS: Record<string, Dict> = { en, el, fr };` lists the languages the card knows.

## Adding a language

For each of the four files:

1. Copy the whole `en` dictionary and rename the copy to your language's two-letter code, for example `const de: Dict = {`. Put it after the last dictionary, before `const LANGS`.
2. Translate the text between the quotes. Leave the keys on the left as they are.
3. Add the code to `LANGS`: `{ en, el, fr, de }`.

Then, for the house and room modes, add your words to `ICON_GUESSES` in `cards/home-pulse-card/src/modes.ts` **and** `cards/area-pulse-card/src/modes.ts` (the two lists are kept identical). They pick an icon from a mode's name: with `nacht|schlaf` in the night line, a mode called "Nacht" gets the moon. Use the start of a word (`vacances` matches "Vacances d'été") and avoid short fragments that hide inside other words.

## Rules that keep it working

- **Keep every `{placeholder}` exactly as it is**, with the same name: `{n} lights on` becomes `{n} lumières allumées`, never `{nombre}`. You can move it within the sentence.
- **Translate the meaning, keep it short.** Chips and buttons are small: "Lights on" should stay about as long. Compare with the Greek and French lines when you're unsure what a line is for.
- **Don't translate** YAML keys, entity IDs, action names (`vacuum.clean_area`) or Home Assistant menu paths that your Home Assistant doesn't show in your language.
- **Quotes inside a line**: use typographic quotes («…», „…“, "…") rather than `"`; a plain `"` must be written `\"`.
- **Missing a few lines is fine.** A line you leave out shows in English; you or someone else can add it later.

## Checking your work

```bash
npm install
npm test          # includes a check that every dictionary uses only English keys, with the same placeholders
npm run build
```

To see it, open a card's test page with your language: serve the folder that holds `pulse-cards` (`python3 -m http.server 8765`) and open, for example, `http://localhost:8765/pulse-cards/cards/area-pulse-card/test/harness.html?lang=de`. Look at the chips, the popups and the editor texts, in light and dark (`&dark=1`), and at a phone-sized window.

## Sending it

Open a pull request with the four files (and the two `modes.ts` files if you added mode words). One language per pull request. Say in it whether you can try a pre-release in your own Home Assistant: every release runs in the maintainer's house first, and a native speaker's eye on a real dashboard is the best test there is. Your language goes into the next release, with your name in the changelog if you'd like.
