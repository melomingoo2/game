// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 3D 주방을 직접 걸어다니며 재료를 모으고 굽고 꾸미는 케이크 만들기를 끝까지 즐기는가?
// Date: 2026-12-12
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:       { value: 0.6,  min: 0,    max: 1,    step: 0.05 },
  voiceVolume:  { value: 1.0,  min: 0,    max: 1.5,  step: 0.05 }, // the voice clips, on top of volume
  voiceGap:     { value: 0.12, min: 0,    max: 0.6,  step: 0.02 }, // seconds between clips in one line
  boardSize:    { value: 10,   min: 2,    max: 20,   step: 1 },    // stickers on one sticker board (one cake = one sticker)
  // Walking.
  walkSpeed:    { value: 2.8,  min: 1,    max: 6,    step: 0.1 },  // metres per second
  turnSpeed:    { value: 12,   min: 2,    max: 30,   step: 1 },    // how fast the chef turns to face the way it walks (1/s)
  reach:        { value: 1.3,  min: 0.6,  max: 2.5,  step: 0.05 }, // metres from a station's front spot where the hand button lights up
  padDead:      { value: 0.2,  min: 0,    max: 0.6,  step: 0.02 }, // share of the pad's radius that is "not pressing"
  camFollow:    { value: 3.0,  min: 0.5,  max: 10,   step: 0.5 },  // how fast the walking camera follows the chef (1/s)
  camZoom:      { value: 2.6,  min: 0.5,  max: 8,    step: 0.1 },  // how fast the camera flies to a close-up (1/s)
  doorTime:     { value: 0.55, min: 0.2,  max: 1.5,  step: 0.05 }, // seconds a door takes to swing open
  // Finding the ingredients.
  hintAfter:    { value: 7,    min: 2,    max: 30,   step: 1 },    // seconds with no right pick before the needed things sparkle (from round 2)
  // Mixing.
  whiskTurns:   { value: 3,    min: 1,    max: 8,    step: 0.5 },  // full circles of the finger round the bowl to make the batter
  // The oven.
  bakeTime:     { value: 6,    min: 2,    max: 20,   step: 0.5 },  // seconds in the oven (it never burns)
  // The cream.
  brush:        { value: 0.12, min: 0.04, max: 0.3,  step: 0.01 }, // the spatula's width, as a share of the cream picture
  creamDone:    { value: 0.8,  min: 0.4,  max: 1,    step: 0.02 }, // share of the cake covered before the cream is smoothed and done
  spinSpeed:    { value: 0.6,  min: 0,    max: 2,    step: 0.05 }, // radians per second the turntable turns while creaming
  // Decorating.
  minToppings:  { value: 3,    min: 1,    max: 10,   step: 1 },    // toppings before the done button glows
  maxToppings:  { value: 60,   min: 10,   max: 150,  step: 5 },    // toppings a cake can hold (the oldest goes)
  // The order (from this round on).
  orderFrom:    { value: 2,    min: 1,    max: 6,    step: 1 },    // first round where the bear asks for a cream colour and a topping
};

// The ingredients and where each lives. cake: true for things that can go in a cake (picking one
// this recipe does not need says "not this time"; any other says "that doesn't go in a cake").
window.INGREDIENTS = {
  flour:      { at: 'pantry', cake: true },
  sugar:      { at: 'pantry', cake: true },
  cocoa:      { at: 'pantry', cake: true },
  noodles:    { at: 'pantry', cake: false },
  potato:     { at: 'pantry', cake: false },
  ketchup:    { at: 'pantry', cake: false },
  egg:        { at: 'fridge', cake: true },
  milk:       { at: 'fridge', cake: true },
  butter:     { at: 'fridge', cake: true },
  strawberry: { at: 'fridge', cake: true },
  carrot:     { at: 'fridge', cake: false },
  fish:       { at: 'fridge', cake: false },
  broccoli:   { at: 'fridge', cake: false },
};

// The recipes, in the order the rounds go (round 4 starts again at the first, with the order on).
// extra: the wrong things also put on the shelves this round (more each round).
window.RECIPES = [
  { key: 'vanilla',    needs: ['flour', 'sugar', 'egg', 'milk', 'butter'],               batter: '#F7E3A0', sponge: '#EDB45A', extra: ['potato', 'carrot'] },
  { key: 'strawberry', needs: ['flour', 'sugar', 'egg', 'milk', 'butter', 'strawberry'], batter: '#F7B8C8', sponge: '#EBA08C', extra: ['potato', 'noodles', 'cocoa', 'carrot', 'fish'] },
  { key: 'choco',      needs: ['flour', 'sugar', 'cocoa', 'egg', 'milk', 'butter'],      batter: '#9A6040', sponge: '#7A4A30', extra: ['potato', 'noodles', 'ketchup', 'carrot', 'fish', 'broccoli', 'strawberry'] },
];

window.CREAMS = { white: '#FFFDF7', pink: '#FFC4D6', choco: '#A86E4E', mint: '#C8F0DC', lemon: '#FFF0A8', sky: '#CDE6FF' };
// The cake shapes to pick from at the decorating table.
window.CAKE_SHAPES = ['round', 'heart', 'square', 'flower'];
// The toppings, in tabs. The first of each tab is the tab's picture.
window.TOPPING_TABS = {
  fruit:  ['strawberry', 'halfberry', 'blueberry', 'raspberry', 'cherry', 'kiwi', 'orange', 'mint'],
  sweets: ['macaron', 'meringue', 'choco', 'heartchoco', 'chocostick', 'cookie', 'pearl', 'sprinkle'],
  xmas:   ['santa', 'snowman', 'tree', 'candycane', 'gingerbread', 'holly', 'snow', 'star'],
  party:  ['crown', 'candle', 'flower', 'drip', 'butterfly', 'bow'],
};
window.TOPPINGS = [].concat(...Object.values(window.TOPPING_TABS));
window.ORDER_TOPPINGS = ['strawberry', 'blueberry', 'cherry', 'choco', 'star', 'flower'];
