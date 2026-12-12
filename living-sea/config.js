// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 자기가 칠한 바다 친구가 바다에서 헤엄치는 모습을 보려고 계속 새 친구를 칠하는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:       { value: 0.6,  min: 0,   max: 1,   step: 0.05 },
  voiceVolume:  { value: 1.0,  min: 0,   max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:     { value: 0.12, min: 0,   max: 0.6, step: 0.02 }, // seconds between clips in one line
  boardSize:    { value: 10,   min: 2,   max: 20,  step: 1 },    // stickers on one sticker board
  fillTime:     { value: 0.4,  min: 0.1, max: 1.5, step: 0.05 }, // seconds the paint takes to spread over a part
  maxFriends:   { value: 14,   min: 4,   max: 40,  step: 1 },    // sea friends kept; the oldest swims off when a new one comes
  swimSpeed:    { value: 70,   min: 20,  max: 200, step: 5 },    // px per second, an ordinary swim
  fleeDist:     { value: 180,  min: 40,  max: 400, step: 10 },   // px from a tap in the water that friends dart away from
  foodCount:    { value: 7,    min: 1,   max: 20,  step: 1 },    // crumbs one feeding drops
  releaseTime:  { value: 2.4,  min: 0.8, max: 5,   step: 0.1 },  // seconds the new friend takes to dive into the sea
  stickerEvery: { value: 3,    min: 1,   max: 10,  step: 1 },    // friends sent to the sea for one sticker
};

// The paints: eight colours, then four patterns (voice line c_<key>).
window.PAINTS = [
  { key: 'red', col: '#F0504A' }, { key: 'orange', col: '#F7994A' }, { key: 'yellow', col: '#FFD84A' }, { key: 'green', col: '#5CC45A' },
  { key: 'blue', col: '#4AA3F0' }, { key: 'purple', col: '#A57BE0' }, { key: 'pink', col: '#FF9EC4' }, { key: 'white', col: '#FFFFFF' },
  { key: 'dots', col: '#FF6FA8' }, { key: 'stripes', col: '#FFB547' }, { key: 'stars', col: '#3E5BB8' }, { key: 'rainbow', col: '#FF6B6B' },
];
// The sea friends to colour, in the order of their cards (drawn in index.html under the same names).
window.FRIENDS = ['fish', 'octopus', 'turtle', 'jelly', 'crab', 'seahorse'];
