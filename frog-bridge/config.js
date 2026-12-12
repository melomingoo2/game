// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 구멍 모양을 보고 맞는 조각을 골라 돌려 넣는 일을 즐기는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:          { value: 0.6,  min: 0,    max: 1,   step: 0.05 },
  voiceVolume:     { value: 1.0,  min: 0,    max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:        { value: 0.12, min: 0,    max: 0.6, step: 0.02 }, // seconds between clips in one line
  hintAfterMisses: { value: 2,    min: 1,    max: 5,   step: 1 },    // misfits on a puzzle before the hint glow
  boardSize:       { value: 10,   min: 2,    max: 20,  step: 1 },    // stickers on one sticker board
  snapDist:        { value: 0.6,  min: 0.2,  max: 1.2, step: 0.05 }, // how near a drop must land to snap, in cells
  pickLift:        { value: 70,   min: 0,    max: 160, step: 10 },   // px a picked piece floats above the finger
  tapMove:         { value: 14,   min: 4,    max: 40,  step: 2 },    // px a press may move and still count as a tap
  backTime:        { value: 0.35, min: 0.1,  max: 1,   step: 0.05 }, // seconds a misfit piece takes to fly home
  hopTime:         { value: 0.32, min: 0.15, max: 0.8, step: 0.01 }, // seconds per frog hop
  builtDelay:      { value: 0.8,  min: 0,    max: 2,   step: 0.1 },  // seconds from the last piece to the first hop
  winTime:         { value: 2.0,  min: 0.8,  max: 4,   step: 0.1 },  // seconds of cheering before the next pond
  slideTime:       { value: 0.6,  min: 0.2,  max: 1.5, step: 0.05 }, // seconds the next pond takes to slide in
};

// The ponds, 7 columns × 4 rows; squares are [col, row], row 0 at the top. The frog starts on the
// left bank beside [0, start] and its friend waits on the right bank beside [6, end].
// stones: fixed stepping stones. pieces: the holes, one wooden piece each, as the squares the piece
// covers when it is in; turns: how many quarter turns it lies rotated in the tray (a tap turns it
// back one). Any way of filling every hole counts. hint: the glow is on from the start.
// intro: a voice line said before the puzzle.
window.LEVELS = [
  { start: 1, end: 1, hint: true, intro: 'hello',
    stones: [[0, 1], [1, 1], [2, 1], [5, 1], [6, 1]],
    pieces: [{ cells: [[3, 1], [4, 1]], turns: 0 }] },
  { start: 2, end: 2, hint: true,
    stones: [[0, 2], [2, 2], [3, 2]],
    pieces: [{ cells: [[1, 2]], turns: 0 }, { cells: [[4, 2], [5, 2], [6, 2]], turns: 0 }] },
  { start: 0, end: 2, intro: 'cornerIntro',
    stones: [[0, 0], [1, 0], [2, 0], [3, 0]],
    pieces: [{ cells: [[3, 1], [3, 2], [4, 2]], turns: 0 }, { cells: [[5, 2], [6, 2]], turns: 0 }] },
  { start: 1, end: 2, intro: 'squareIntro',
    stones: [[0, 1], [1, 1], [4, 2], [5, 2]],
    pieces: [{ cells: [[2, 1], [3, 1], [2, 2], [3, 2]], turns: 0 }, { cells: [[6, 2]], turns: 0 }] },
  { start: 1, end: 1, intro: 'turnIntro', turn: true,
    stones: [[0, 1], [1, 1], [2, 1], [5, 1], [6, 1]],
    pieces: [{ cells: [[3, 1], [4, 1]], turns: 1 }] },
  { start: 3, end: 0, turn: true,
    stones: [[0, 3], [1, 3], [5, 0], [6, 0]],
    pieces: [{ cells: [[2, 1], [2, 2], [2, 3]], turns: 1 }, { cells: [[3, 1], [4, 1], [4, 0]], turns: 1 }] },
  { start: 0, end: 3, turn: true, intro: 'bigIntro',
    stones: [[0, 0], [4, 3]],
    pieces: [{ cells: [[1, 0], [1, 1], [1, 2]], turns: 1 }, { cells: [[2, 2], [3, 2], [3, 3]], turns: 2 },
             { cells: [[5, 3], [6, 3]], turns: 0 }] },
  { start: 1, end: 2, turn: true,
    stones: [[0, 1], [6, 2]],
    pieces: [{ cells: [[1, 1], [2, 1], [1, 2], [2, 2]], turns: 0 }, { cells: [[3, 2], [4, 2], [5, 2], [4, 1]], turns: 1 }] },
  { start: 3, end: 0, turn: true,
    stones: [[6, 0]],
    pieces: [{ cells: [[0, 3]], turns: 0 }, { cells: [[1, 3], [2, 3], [2, 2]], turns: 1 },
             { cells: [[2, 1], [3, 1], [4, 1]], turns: 1 }, { cells: [[4, 0], [5, 0]], turns: 1 }] },
  { start: 2, end: 1, turn: true,
    stones: [[0, 2]],
    pieces: [{ cells: [[1, 2], [2, 2], [3, 2]], turns: 1 }, { cells: [[3, 1], [4, 1], [5, 1], [4, 0]], turns: 2 },
             { cells: [[6, 1], [6, 0]], turns: 1 }, { cells: [[4, 2], [5, 2], [4, 3], [5, 3]], turns: 0 }] },
];
