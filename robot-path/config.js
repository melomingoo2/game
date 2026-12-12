// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 카드를 미리 순서대로 짜는 일을 즐기고 틀린 곳을 찾아 고칠 수 있는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.6, min: 0, max: 1, step: 0.05 },          // master volume (sounds and voice)
  voiceVolume: { value: 1.0, min: 0, max: 1.5, step: 0.05 },    // voice clips relative to sounds
  voiceGap: { value: 0.05, min: 0, max: 0.3, step: 0.01 },      // silence between joined voice pieces (s)

  // ---- Help, never a penalty ------------------------------------------------------------
  hintAfterMisses: { value: 2, min: 1, max: 4, step: 1 },       // tries that miss on one puzzle before the hint glow comes on
  boardSize: { value: 10, min: 3, max: 20, step: 1 },           // stickers on one sticker board; a full board gives a reward line

  // ---- Timing (seconds) ------------------------------------------------------------------
  stepTime: { value: 0.5, min: 0.25, max: 1.2, step: 0.05 },    // the robot walking one square
  startDelay: { value: 0.5, min: 0, max: 1.5, step: 0.05 },     // after "go" before the first step
  oopsTime: { value: 1.3, min: 0.5, max: 3, step: 0.1 },        // the robot standing puzzled where it went wrong
  returnTime: { value: 0.7, min: 0.3, max: 2, step: 0.1 },      // the robot popping back to the start
  winTime: { value: 2.0, min: 0.8, max: 4, step: 0.1 },         // eating the carrot before the next puzzle
  slideTime: { value: 0.6, min: 0.2, max: 1.5, step: 0.05 },    // one board sliding out, the next in
};

// One round: ten puzzles. Squares are [column, row], row 0 at the top.
// block: things the robot cannot walk into (kind rock | tree | puddle). stars: picked up on the way,
// all needed before the carrot counts. max: card spaces. repeat: the "two times" card is offered.
// hint: the next card glows from the start. intro: a voice line said before the puzzle.
window.LEVELS = [
  { cols: 5, rows: 4, start: [0, 1], goal: [2, 1], max: 4, hint: true, intro: 'hello' },
  { cols: 5, rows: 4, start: [0, 2], goal: [4, 2], max: 6, hint: true },
  { cols: 5, rows: 4, start: [0, 3], goal: [3, 1], max: 7, intro: 'turnIntro' },
  { cols: 5, rows: 4, start: [1, 0], goal: [4, 3], max: 8 },
  { cols: 6, rows: 5, start: [0, 2], goal: [5, 2], max: 9, intro: 'rockIntro',
    block: [[2, 2, 'rock'], [3, 2, 'tree']] },
  { cols: 6, rows: 5, start: [0, 4], goal: [4, 0], max: 10,
    block: [[0, 2, 'rock'], [1, 2, 'puddle'], [2, 2, 'tree'], [4, 3, 'rock']] },
  { cols: 6, rows: 5, start: [0, 0], goal: [5, 4], max: 10, intro: 'starIntro',
    block: [[3, 1, 'rock'], [1, 2, 'tree']], stars: [[2, 0], [2, 3]] },
  { cols: 6, rows: 5, start: [1, 4], goal: [1, 0], max: 10,
    block: [[1, 2, 'puddle'], [2, 2, 'rock']], stars: [[3, 3]] },
  { cols: 6, rows: 5, start: [0, 2], goal: [5, 2], max: 3, repeat: true, intro: 'repeatIntro' },
  { cols: 6, rows: 5, start: [0, 4], goal: [4, 0], max: 4, repeat: true,
    block: [[2, 2, 'tree'], [3, 3, 'rock']] },
];
