// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 정답 없는 색칠을 끝까지 즐기고, 다 칠한 그림이 살아나는 보상에 다음 그림을 고르는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:      { value: 0.6,  min: 0,   max: 1,   step: 0.05 },
  voiceVolume: { value: 1.0,  min: 0,   max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:    { value: 0.12, min: 0,   max: 0.6, step: 0.02 }, // seconds between clips in one line
  boardSize:   { value: 10,   min: 2,   max: 20,  step: 1 },    // stickers on one sticker board
  fillTime:    { value: 0.45, min: 0.1, max: 1.5, step: 0.05 }, // seconds the paint takes to spread over a part
  idleHint:    { value: 9,    min: 3,   max: 30,  step: 1 },    // seconds without a tap before the white parts shimmer
  aliveTime:   { value: 4.5,  min: 2,   max: 10,  step: 0.5 },  // seconds the finished picture moves before the sticker
  rainbowAt:   { value: 1,    min: 0,   max: 10,  step: 1 },    // stickers that open the rainbow paint
  sparkleAt:   { value: 3,    min: 0,   max: 10,  step: 1 },    // stickers that open the sparkly paint
};

// The paints, in the order of the pots: key (voice c_<key>), colour, and the stickers that open it.
window.PAINTS = [
  { key: 'red', col: '#F0504A' }, { key: 'orange', col: '#F7994A' },
  { key: 'yellow', col: '#FFD84A' }, { key: 'green', col: '#5CC45A' },
  { key: 'blue', col: '#4AA3F0' }, { key: 'purple', col: '#A57BE0' },
  { key: 'pink', col: '#FF9EC4' }, { key: 'brown', col: '#A8714A' },
  { key: 'rainbow', col: '#FF6B6B', unlock: 'rainbowAt' }, { key: 'sparkle', col: '#FFE08A', unlock: 'sparkleAt' },
];
// The pictures, in the order of the cards; the shapes of each are drawn in index.html (PICTURES).
window.PICTURE_ORDER = [
  'dino', 'cat', 'car', 'cake', 'house', 'fish',
  'butterfly', 'unicorn', 'icecream', 'rocket', 'bunny', 'whale',
  'flower', 'castle', 'owl', 'robot', 'turtle', 'balloon',
]; // six to a page
