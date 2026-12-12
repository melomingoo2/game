// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세 아이가 과일 그림의 도움으로 ?가 끝에 있든 가운데 있든 덧셈·뺄셈을 풀어 낼까?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.6, min: 0, max: 1, step: 0.05 },        // master volume (sounds and voice)
  voiceVolume: { value: 1.0, min: 0, max: 1.5, step: 0.05 },  // voice clips relative to sounds

  // ---- A round -------------------------------------------------------------------------
  questions: { value: 10, min: 3, max: 20, step: 1 },          // questions in one round = stars for a sticker
  subFrom: { value: 3, min: 0, max: 19, step: 1 },             // question index (0-based) where subtraction starts mixing in
  blankFrom: { value: 6, min: 0, max: 19, step: 1 },           // question index where "1 + ? = 2" questions start
  blankChance: { value: 0.75, min: 0, max: 1, step: 0.05 },    // from blankFrom on: share of questions with the gap in the middle
  subChance: { value: 0.5, min: 0, max: 1, step: 0.05 },       // from subFrom on: share of subtraction questions
  maxEasy: { value: 5, min: 2, max: 10, step: 1 },             // biggest number in the first questions
  maxHard: { value: 10, min: 3, max: 10, step: 1 },            // biggest number by the last question
  nearFrom: { value: 6, min: 0, max: 19, step: 1 },            // question index where wrong cards sit close to the answer
  farGap: { value: 2, min: 1, max: 5, step: 1 },               // early questions: wrong cards at least this far from the answer
  stickersPerShift: { value: 2, min: 1, max: 10, step: 1 },    // every N stickers saved, the next round starts one question further on
  maxShift: { value: 3, min: 0, max: 8, step: 1 },             // the most a round's start can move on

  // ---- Help, never a penalty ------------------------------------------------------------
  hintAfterMisses: { value: 2, min: 1, max: 3, step: 1 },      // wrong taps on one question before the right card glows
  countBeat: { value: 0.6, min: 0.3, max: 1.2, step: 0.05 },   // seconds between fruits when the fruit version counts aloud

  // ---- Timing (seconds) ------------------------------------------------------------------
  flyTime: { value: 0.7, min: 0.3, max: 1.5, step: 0.05 },     // a fruit's flight to the bear
  flyStagger: { value: 0.12, min: 0.03, max: 0.4, step: 0.01 },// gap between fruits taking off
  maxFlying: { value: 6, min: 1, max: 10, step: 1 },           // fruits flown per right answer at most
  afterRight: { value: 1.6, min: 0.6, max: 4, step: 0.1 },     // pause after a right answer before the next question (longer if the voice is still talking)
  voiceGap: { value: 0.04, min: 0, max: 0.3, step: 0.01 },     // silence between joined voice pieces
  fingerHintDelay: { value: 1.2, min: 0, max: 5, step: 0.1 },  // first question of the first round: when the finger hint moves
};
