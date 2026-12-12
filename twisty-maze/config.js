// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세 아이가 계속 새로 나오는 미로를 '한 판 더!' 하며 여러 판 즐겁게 풀까? 초 기록이 동기가 될까?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // checks use this seed; players get a fresh seed each visit so mazes never repeat
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // Maze size ramp: the size of maze number n (0 = first) is
  // cols = startCols + n * colsPerLevel, rows = startRows + floor(n * rowsPerLevel), capped.
  startCols: { value: 5, min: 3, max: 10, step: 1 },        // cells across, first maze
  startRows: { value: 4, min: 3, max: 8, step: 1 },         // cells down, first maze
  colsPerLevel: { value: 1, min: 0, max: 3, step: 0.5 },    // cells added across per maze solved
  rowsPerLevel: { value: 0.6, min: 0, max: 2, step: 0.1 },  // cells added down per maze solved
  maxCols: { value: 13, min: 5, max: 20, step: 1 },         // the biggest maze across
  maxRows: { value: 9, min: 4, max: 14, step: 1 },          // the biggest maze down
  minCellCss: { value: 64, min: 44, max: 120, step: 2 },    // a cell is never smaller than this on screen (CSS px); caps the size on small screens
  maxCell: { value: 130, min: 60, max: 200, step: 5 },      // the biggest a cell gets (logical px), for tiny mazes
  sidePanel: { value: 180, min: 140, max: 260, step: 5 },   // width of each side panel (logical px)
  warmupBack: { value: 2, min: 0, max: 5, step: 1 },        // a returning player starts this many mazes back, as a warm-up

  // Moving the hedgehog
  moveSpeed: { value: 7, min: 2, max: 14, step: 0.5 },      // cells per second while following the finger
  deadzone: { value: 0.45, min: 0.1, max: 1, step: 0.05 },  // finger this close to the hedgehog (in cells): stand still
  sideTry: { value: 0.25, min: 0, max: 1, step: 0.05 },     // finger this far off the main axis (cells): try the side way when the main way is a hedge
  bumpCooldown: { value: 0.6, min: 0.1, max: 2, step: 0.1 },// seconds between "bonk" sounds

  // Help, never pressure
  hintAfter: { value: 40, min: 10, max: 120, step: 5 },     // seconds on one maze before the way to the apple sparkles
  hintCells: { value: 6, min: 2, max: 20, step: 1 },        // how many cells of the way sparkle
  handUntilMove: { value: 1, min: 0, max: 1, step: 1 },     // 1: the "drag me" hand shows on the first maze until the first move

  // After the apple
  eatTime: { value: 0.9, min: 0.3, max: 2, step: 0.1 },     // seconds of the eating hop before the time card
  autoNext: { value: 4, min: 2, max: 10, step: 0.5 },       // seconds the time card stays before the next maze
  tapNextAfter: { value: 0.8, min: 0.2, max: 3, step: 0.1 },// a tap moves on only after this many seconds of the card
  mazesPerSticker: { value: 5, min: 1, max: 10, step: 1 },  // mazes solved per sticker

  // Voice (browser Korean speech)
  voiceRate: { value: 1.0, min: 0.6, max: 1.4, step: 0.05 },
  voicePitch: { value: 1.15, min: 0.6, max: 1.6, step: 0.05 },
};
