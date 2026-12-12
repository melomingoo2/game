// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 반복 규칙(AB, AAB, ABC…)을 보고 다음 것을 맞히는 일을 즐기는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:          { value: 0.6,  min: 0,    max: 1,   step: 0.05 },
  voiceVolume:     { value: 1.0,  min: 0,    max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:        { value: 0.12, min: 0,    max: 0.6, step: 0.02 }, // seconds between clips in one line
  hintAfterMisses: { value: 2,    min: 1,    max: 5,   step: 1 },    // wrong picks on a puzzle before the hint glow
  boardSize:       { value: 10,   min: 2,    max: 20,  step: 1 },    // stickers on one sticker board
  flyTime:         { value: 0.45, min: 0.15, max: 1,   step: 0.05 }, // seconds a picked cookie flies to the belt
  bounceTime:      { value: 0.6,  min: 0.2,  max: 1.5, step: 0.05 }, // seconds a wrong cookie bounces back
  beltTime:        { value: 1.4,  min: 0.5,  max: 3,   step: 0.1 },  // seconds the belt rolls the row into the box
  winTime:         { value: 1.0,  min: 0.3,  max: 3,   step: 0.1 },  // seconds of cheering before the belt rolls
  enterTime:       { value: 0.9,  min: 0.3,  max: 2,   step: 0.1 },  // seconds the next row takes to roll in
};

// Cookies: 'shape-flavour' or 'shape-flavour-small'. Shapes: circle, star, heart, square.
// Flavours: choc (brown), berry (pink), vanilla (yellow), mint (green).
// unit: the part that repeats. show: how many cookies sit on the belt. blanks: the places (0 = first)
// that are question marks, filled left to right. choices: the cookies offered (the answers are
// always among them). hint: the glow is on from the start. intro: a voice line said before it.
window.PUZZLES = [
  { unit: ['circle-choc', 'circle-berry'], show: 7, blanks: [6], choices: ['circle-choc', 'circle-berry'], hint: true, intro: 'hello' },
  { unit: ['star-vanilla', 'heart-berry'], show: 7, blanks: [6], choices: ['heart-berry', 'star-vanilla'], hint: true },
  { unit: ['circle-choc', 'circle-choc', 'star-vanilla'], show: 8, blanks: [7], choices: ['star-vanilla', 'circle-choc', 'heart-berry'] },
  { unit: ['circle-choc', 'heart-berry', 'star-vanilla'], show: 7, blanks: [6], choices: ['heart-berry', 'star-vanilla', 'circle-choc'], intro: 'threeIntro' },
  { unit: ['square-mint', 'circle-choc', 'circle-choc'], show: 8, blanks: [7], choices: ['square-mint', 'circle-choc', 'star-vanilla'] },
  { unit: ['heart-berry', 'heart-berry', 'star-vanilla', 'star-vanilla'], show: 8, blanks: [7], choices: ['heart-berry', 'square-mint', 'star-vanilla'] },
  { unit: ['star-mint', 'circle-berry'], show: 7, blanks: [3], choices: ['circle-berry', 'star-mint', 'circle-choc'], intro: 'midIntro' },
  { unit: ['square-choc', 'heart-vanilla', 'circle-mint'], show: 8, blanks: [6, 7], choices: ['circle-mint', 'square-choc', 'heart-vanilla'], intro: 'twoIntro' },
  { unit: ['circle-choc', 'circle-choc-small', 'circle-choc-small'], show: 8, blanks: [7], choices: ['circle-choc', 'circle-choc-small', 'circle-berry-small'], intro: 'sizeIntro' },
  { unit: ['star-choc', 'heart-berry', 'star-choc', 'square-vanilla'], show: 8, blanks: [7], choices: ['star-choc', 'square-vanilla', 'heart-berry'] },
];
