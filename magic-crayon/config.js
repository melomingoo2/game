// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 정답 없는 그림판에서 마음껏 그리고, 그림이 살아나는 마법을 보려고 다시 그리는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:       { value: 0.6,  min: 0,   max: 1,   step: 0.05 },
  voiceVolume:  { value: 1.0,  min: 0,   max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:     { value: 0.12, min: 0,   max: 0.6, step: 0.02 }, // seconds between clips in one line
  boardSize:    { value: 10,   min: 2,   max: 20,  step: 1 },    // stickers on one sticker board
  crayonWidth:  { value: 16,   min: 6,   max: 40,  step: 1 },    // px, the crayon and the rainbow pen
  glitterWidth: { value: 14,   min: 6,   max: 40,  step: 1 },    // px, the sparkly pen
  eraserWidth:  { value: 50,   min: 20,  max: 100, step: 2 },    // px
  stampSize:    { value: 76,   min: 30,  max: 140, step: 2 },    // px across one stamp
  minStep:      { value: 4,    min: 1,   max: 16,  step: 1 },    // px a finger moves before the line takes a new point
  loopClose:    { value: 80,   min: 20,  max: 200, step: 5 },    // px between a line's ends for it to count as a closed shape (gets a face)
  loopMin:      { value: 70,   min: 30,  max: 300, step: 5 },    // px, the smallest closed shape that gets a face
  magicTime:    { value: 5,    min: 1,   max: 10,  step: 0.5 },  // seconds of the big magic show
  wobble:       { value: 3,    min: 0,   max: 10,  step: 0.5 },  // px the lines jiggle once alive
  tipAfter:     { value: 5,    min: 1,   max: 30,  step: 1 },    // lines drawn before the magic wand is pointed out
};

// The crayon colours, in the order of the pots; key: voice line c_<key>.
window.PAINTS = [
  { key: 'black', col: '#3B3F5C' }, { key: 'red', col: '#F0504A' }, { key: 'orange', col: '#F7994A' }, { key: 'yellow', col: '#FFD23F' },
  { key: 'green', col: '#4CB848' }, { key: 'blue', col: '#3E95E8' }, { key: 'purple', col: '#9B6BDE' }, { key: 'pink', col: '#FF7EB6' },
];
window.STAMPS = ['star', 'heart', 'flower', 'sun', 'cat', 'bunny', 'fish', 'butterfly'];
window.PAPERS = ['#FFFFFF', '#E3F3FF', '#FFE9F2', '#E6F8EA', '#FFF6D9'];
