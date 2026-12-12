// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 섞는 손맛과 색이 변하는 순간에 재미를 느끼고 세 가지 혼합색을 기억하게 되는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.6, min: 0, max: 1, step: 0.05 },         // master volume (sounds and voice)
  voiceVolume: { value: 1.0, min: 0, max: 1.5, step: 0.05 },   // voice clips relative to sounds
  voiceGap: { value: 0.05, min: 0, max: 0.3, step: 0.01 },     // silence between joined voice pieces (s)

  // ---- Help, never a penalty ------------------------------------------------------------
  hintAfterMisses: { value: 2, min: 1, max: 4, step: 1 },      // wrong mixes on one order before the hint wiggle comes back
  dropReach: { value: 170, min: 60, max: 300, step: 10 },      // how far outside the beaker a dropped pot still pours (logical px)
  tapSlop: { value: 26, min: 8, max: 60, step: 2 },            // a press that moves less than this is a tap: the pot pours by itself (px)

  // ---- Timing (seconds) ------------------------------------------------------------------
  enterTime: { value: 0.8, min: 0.3, max: 2, step: 0.05 },     // a customer walking in or out
  pourTime: { value: 1.0, min: 0.5, max: 2, step: 0.05 },      // a pot flying over, pouring and going back
  stirTime: { value: 1.6, min: 0.6, max: 3, step: 0.1 },       // the swirl before the "pop"
  paintTime: { value: 1.3, min: 0.5, max: 3, step: 0.1 },      // the brush colouring in the picture
  drainTime: { value: 0.9, min: 0.3, max: 2, step: 0.1 },      // a wrong mix pouring away
  afterVoice: { value: 0.35, min: 0, max: 1.5, step: 0.05 },   // pause after a spoken line before the next step
  leaveDelay: { value: 1.4, min: 0.5, max: 3, step: 0.1 },     // painted picture admired before the customer leaves
  wiggleSpeed: { value: 9, min: 3, max: 16, step: 0.5 },       // hint wiggle of a pot (radians per second)
};

// The paints and what two of them make. Every pair not listed takes the colour itself (red + red = red).
window.PAINTS = ['red', 'yellow', 'blue', 'white', 'black'];
window.COLORS = {
  red: '#E8413B', yellow: '#FFD23F', blue: '#2F7BE0', white: '#FFFFFF', black: '#2E2B36',
  orange: '#FF8A2A', green: '#4DB84A', purple: '#8E4FC8', pink: '#FF9EC4', skyblue: '#8CD3F7',
  lemon: '#FFF0A0', gray: '#A6A4AE', brown: '#8A4B2E', darkgreen: '#4F5E26', navy: '#213C7A',
};
window.MIXES = {
  'red+yellow': 'orange', 'blue+yellow': 'green', 'blue+red': 'purple',
  'red+white': 'pink', 'blue+white': 'skyblue', 'white+yellow': 'lemon',
  'black+white': 'gray', 'black+red': 'brown', 'black+yellow': 'darkgreen', 'black+blue': 'navy',
};

// One round: the customers in order. hint: the next paint to pour wiggles. pots: how many paints
// stand on the table (3 = red, yellow, blue; 5 adds white and black).
window.MISSIONS = [
  { who: 'rabbit', item: 'carrot', color: 'orange', hint: true, pots: 3 },
  { who: 'frog', item: 'leaf', color: 'green', hint: true, pots: 3 },
  { who: 'bear', item: 'grapes', color: 'purple', hint: true, pots: 3 },
  { who: 'cat', item: 'fish', color: 'orange', hint: false, pots: 3 },
  { who: 'frog', item: 'umbrella', color: 'purple', hint: false, pots: 3 },
  { who: 'rabbit', item: 'cabbage', color: 'green', hint: false, pots: 3 },
  { who: 'bear', item: 'flower', color: 'pink', hint: false, pots: 5 },
  { who: 'cat', item: 'yarn', color: 'skyblue', hint: false, pots: 5 },
];
