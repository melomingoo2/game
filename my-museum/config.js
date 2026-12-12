// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 자기 그림이 미술관에 걸리고 손님들이 감탄하는 것을 보며 더 그리고 싶어 하는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:      { value: 0.6,  min: 0,   max: 1,   step: 0.05 },
  voiceVolume: { value: 1.0,  min: 0,   max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:    { value: 0.12, min: 0,   max: 0.6, step: 0.02 }, // seconds between clips in one line
  boardSize:   { value: 10,   min: 2,   max: 20,  step: 1 },    // stickers on one sticker board
  perWall:     { value: 3,    min: 1,   max: 4,   step: 1 },    // pictures on one wall
  panTime:     { value: 0.6,  min: 0.2, max: 2,   step: 0.1 },  // seconds a walk to the next wall takes
  guests:      { value: 4,    min: 1,   max: 6,   step: 1 },    // animal guests at an opening
  partyTime:   { value: 9,    min: 3,   max: 20,  step: 0.5 },  // seconds the opening party lasts
  walkSpeed:   { value: 160,  min: 40,  max: 400, step: 10 },   // px per second, a guest walking
  maxArt:      { value: 30,   min: 6,   max: 60,  step: 1 },    // pictures the museum keeps; the oldest goes to storage
};

// The frames, in the order of the picker (voice line f_<key>).
window.FRAMES = ['gold', 'wood', 'flower', 'star', 'rainbow', 'pearl'];
