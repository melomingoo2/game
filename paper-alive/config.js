// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 종이에 그린 그림이 화면 속에서 살아 움직이는 걸 보려고 또 그리고 또 찍는가?
// Date: 2026-12-12
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:       { value: 0.6,  min: 0,    max: 1,    step: 0.05 },
  voiceVolume:  { value: 1.0,  min: 0,    max: 1.5,  step: 0.05 }, // the voice clips, on top of volume
  voiceGap:     { value: 0.12, min: 0,    max: 0.6,  step: 0.02 }, // seconds between clips in one line
  boardSize:    { value: 10,   min: 2,    max: 20,   step: 1 },    // stickers on one sticker board
  stickerEvery: { value: 3,    min: 1,    max: 10,   step: 1 },    // friends added for one sticker
  maxFriends:   { value: 12,   min: 3,    max: 30,   step: 1 },    // friends kept in the world; the oldest goes home
  // The cutting: how a photo of a drawing on white paper becomes a sticker.
  procSize:     { value: 768,  min: 240,  max: 1280, step: 16 },   // px, the photo's long side while it is cut
  keepSize:     { value: 420,  min: 120,  max: 700,  step: 10 },   // px, the sticker's long side when kept (about 2x its size in the world, for sharp tablet screens)
  inkDark:      { value: 0.17, min: 0.04, max: 0.5,  step: 0.01 }, // how much darker than the paper beside it a pixel must be to be drawing (0..1)
  inkColor:     { value: 0.20, min: 0.05, max: 0.6,  step: 0.01 }, // how much more colourful than the paper a pixel must be to be drawing (0..1)
  gapClose:     { value: 4,    min: 0,    max: 12,   step: 1 },    // px (at procSize) an outline's gaps are closed by, so its inside is kept
  minPart:      { value: 0.004, min: 0,   max: 0.05, step: 0.001 },// a speck smaller than this share of the photo is dropped
  border:       { value: 6,    min: 0,    max: 16,   step: 1 },    // px (at procSize) of white sticker edge round the cut
  tooBig:       { value: 0.75, min: 0.3,  max: 1,    step: 0.05 }, // a cut covering more of the photo than this is "no white paper": try again
  cutTime:      { value: 2.2,  min: 0.6,  max: 5,    step: 0.1 },  // seconds of the scissors show
  // The world.
  friendSize:   { value: 190,  min: 80,   max: 320,  step: 10 },   // px, a friend's long side on the ground and in the pond
  flySize:      { value: 160,  min: 80,   max: 300,  step: 10 },   // px, a friend's long side in the sky
  swimSpeed:    { value: 75,   min: 20,   max: 200,  step: 5 },    // px per second
  walkSpeed:    { value: 65,   min: 20,   max: 200,  step: 5 },    // px per second
  flySpeed:     { value: 95,   min: 20,   max: 250,  step: 5 },    // px per second
  comeSpeed:    { value: 2.4,  min: 1,    max: 5,    step: 0.1 },  // times the usual speed when called with a tap
  jumpPower:    { value: 620,  min: 200,  max: 1200, step: 20 },   // px per second up when a friend is tapped
  danceTime:    { value: 4.5,  min: 1,    max: 10,   step: 0.5 },  // seconds the music lasts
  enterTime:    { value: 1.4,  min: 0.4,  max: 3,    step: 0.1 },  // seconds a new friend takes to fly into the world
};

// The drawings in the sample box: drawn in code as a photo of crayon on paper, then cut like a
// real photo. motion: the move a starting friend takes.
window.SAMPLES = [
  { key: 'fish', motion: 'swim' }, { key: 'bird', motion: 'fly' }, { key: 'cat', motion: 'walk' },
  { key: 'butterfly', motion: 'fly' }, { key: 'car', motion: 'walk' }, { key: 'turtle', motion: 'swim' },
];
window.MOTIONS = ['swim', 'walk', 'fly'];
