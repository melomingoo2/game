// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세 아이가 정각부터 15분 단위까지 단계를 따라가며 스스로 시계를 읽게 될까?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The round: what each stage asks is the STAGES table in index.html ----
  stages:      { value: 5, min: 1, max: 5, step: 1 },   // stages in one round (one sticker each)
  questions:   { value: 4, min: 1, max: 8, step: 1 },   // questions per stage

  // ---- Timing (seconds) ----
  nextDelay:       { value: 2.4, min: 0.8, max: 5,  step: 0.1 },  // after a right answer, before the next question
  clearDelay:      { value: 0.6, min: 0.2, max: 3,  step: 0.1 },  // after the stage's last answer, before the sticker
  nextButtonDelay: { value: 1.2, min: 0,   max: 4,  step: 0.1 },  // before the sticker screen's "next" button shows
  handSpeed:       { value: 420, min: 90,  max: 1500, step: 10 }, // degrees per second the shown hands glide to a new time
  shakeTime:       { value: 0.45, min: 0.1, max: 1.5, step: 0.05 }, // a wrong card's wobble

  // ---- Help, never punishment ----
  hintMisses:  { value: 2, min: 1, max: 6, step: 1 },     // gentle hints before the answer itself glows
  setIdleHint: { value: 6, min: 2, max: 20, step: 0.5 },  // seconds of no dragging (time still wrong) before a spoken hint

  // ---- Clock and hands ----
  clockMaxR:   { value: 270, min: 150, max: 340, step: 5 },    // largest clock radius, logical px
  hourLen:     { value: 0.5, min: 0.3, max: 0.7, step: 0.02 }, // short hand length, share of the radius
  minuteLen:   { value: 0.8, min: 0.6, max: 0.95, step: 0.02 },// long hand length
  grabRadius:  { value: 70,  min: 40,  max: 140, step: 5 },    // how near a hand a finger must land, logical px

  // ---- Voice (recorded clips in voice.js, ko-KR-SunHiNeural) ----
  voiceGain:   { value: 1.6, min: 0, max: 3, step: 0.1 },  // voice loudness against the effects
};
