// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 그림을 그리면 노래가 되는 것을 신기해하며, 소리를 바꾸려고 다시 그려 보는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:      { value: 0.6,  min: 0,    max: 1,   step: 0.05 },
  voiceVolume: { value: 1.0,  min: 0,    max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:    { value: 0.12, min: 0,    max: 0.6, step: 0.02 }, // seconds between clips in one line
  boardSize:   { value: 10,   min: 2,    max: 20,  step: 1 },    // stickers on one sticker board
  sweepTime:   { value: 6,    min: 2,    max: 16,  step: 0.5 },  // seconds the light takes to cross the paper once
  beats:       { value: 16,   min: 8,    max: 32,  step: 1 },    // columns (notes in time) across the paper
  penWidth:    { value: 16,   min: 6,    max: 30,  step: 1 },    // px
  minStep:     { value: 6,    min: 1,    max: 20,  step: 1 },    // px a finger moves before the line takes a new point
  liveGap:     { value: 0.09, min: 0.03, max: 0.4, step: 0.01 }, // seconds between notes heard while drawing
  noteVolume:  { value: 0.3,  min: 0.05, max: 1,   step: 0.01 }, // loudness of one note
  playTip:     { value: 3,    min: 1,    max: 20,  step: 1 },    // lines drawn before the play button is pointed out
  stickerPlays:{ value: 3,    min: 1,    max: 10,  step: 1 },    // songs played for one sticker
};

// The pens: each colour is an instrument (voice line i_<key>).
window.PENS = [
  { key: 'piano', col: '#F0504A' }, { key: 'marimba', col: '#F7994A' }, { key: 'bell', col: '#F5C518' },
  { key: 'harp', col: '#4CC45A' }, { key: 'flute', col: '#4AA3F0' }, { key: 'bubble', col: '#B57BEA' },
];
// The notes, bottom to top: a pentatonic scale, so any picture sounds like a tune (semitones above C4).
window.SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
