// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세 아이가 2쌍→6쌍 여러 판을 혼자서 즐겁게 끝까지 할까?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Stages: the challenge's ramp ----
  stages:       { value: 5,   min: 1,   max: 7,   step: 1 },    // stages in one round (one sticker each)
  startPairs:   { value: 2,   min: 2,   max: 6,   step: 1 },    // pairs on stage 1; +1 pair each stage
  maxPairs:     { value: 6,   min: 2,   max: 8,   step: 1 },    // never more pairs than this (8 animals drawn)
  previewStart: { value: 1.5, min: 0,   max: 4,   step: 0.1 },  // seconds all cards show face-up on stage 1
  previewEnd:   { value: 0.8, min: 0,   max: 4,   step: 0.1 },  // seconds face-up on the last stage

  // ---- Card timing ----
  dealDelay:     { value: 0.4,  min: 0,    max: 2,   step: 0.05 }, // seconds before the opening peek
  flipTime:      { value: 0.3,  min: 0.1,  max: 1,   step: 0.05 }, // seconds for one card to turn over
  mismatchDelay: { value: 1.0,  min: 0.3,  max: 3,   step: 0.1 },  // seconds two different cards stay up
  bounceTime:    { value: 0.6,  min: 0.2,  max: 1.5, step: 0.05 }, // seconds of the happy hop on a match
  clearDelay:    { value: 1.0,  min: 0.2,  max: 3,   step: 0.1 },  // seconds after the last pair before the sticker
  nextButtonDelay: { value: 1.2, min: 0,   max: 4,   step: 0.1 },  // seconds before the "next" button shows

  // ---- Help, never punishment ----
  hintMisses: { value: 3,   min: 1, max: 10, step: 1 },   // misses in a row before a pair glows
  hintTime:   { value: 1.6, min: 0.5, max: 5, step: 0.1 }, // seconds the hint glow lasts

  // ---- Look ----
  cardAspect: { value: 0.78, min: 0.6, max: 1, step: 0.02 }, // card width / height
  maxCardH:   { value: 300,  min: 150, max: 400, step: 10 }, // largest card height, logical px

  // ---- Voice (recorded clips in voice.js, ko-KR-SunHiNeural) ----
  voiceGain:  { value: 1.6, min: 0, max: 3, step: 0.1 }, // voice loudness against the effects (before the master volume)
};
