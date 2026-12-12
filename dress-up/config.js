// PROTOTYPE - NOT FOR PRODUCTION
// Question: 만 6세가 공주님·왕자님을 마음대로 예쁘게 꾸미고, 초대받은 축제에 입장시키는 일을 즐기는가?
// Date: 2026-12-11
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html).
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:      { value: 0.6,  min: 0,   max: 1,   step: 0.05 },
  voiceVolume: { value: 1.0,  min: 0,   max: 1.5, step: 0.05 }, // the voice clips, on top of volume
  voiceGap:    { value: 0.12, min: 0,   max: 0.6, step: 0.02 }, // seconds between clips in one line
  boardSize:   { value: 10,   min: 2,   max: 20,  step: 1 },    // stickers on one sticker board
  tapMove:     { value: 14,   min: 4,   max: 40,  step: 2 },    // px a press may move and still count as a tap
  inviteTime:  { value: 3.2,  min: 1,   max: 6,   step: 0.2 },  // seconds the invitation shows before dressing
  walkTime:    { value: 1.4,  min: 0.5, max: 3,   step: 0.1 },  // seconds the walk into the party takes
  twirlTime:   { value: 2.8,  min: 1,   max: 5,   step: 0.1 },  // seconds of twirling and cheering at the party
  photoTime:   { value: 1.8,  min: 0.6, max: 4,   step: 0.1 },  // seconds from the camera flash to the next invitation
  readyAfter:  { value: 3,    min: 1,   max: 10,  step: 1 },    // changes before the star button glows and is named
  wowEvery:    { value: 2,    min: 1,   max: 6,   step: 1 },    // a spoken praise every this many changes
  idleHint:    { value: 12,   min: 4,   max: 40,  step: 1 },    // seconds without a tap before a spoken reminder
};

// The wardrobe: six kinds, the pieces of each (drawn in index.html under the same names).
window.KINDS = ['dress', 'hair', 'crown', 'shoes', 'hand', 'cape'];
window.WARDROBE = {
  dress: ['ballGown', 'puffDress', 'layerGown', 'petalDress', 'princeSuit', 'royalTunic'],
  hair:  ['long', 'twin', 'bun', 'curly', 'braid', 'short'],
  crown: ['tiara', 'crown', 'wreath', 'bow', 'starBand', 'featherHat'],
  shoes: ['sparkle', 'ribbon', 'ballet', 'heart', 'boots'],
  hand:  ['wand', 'bouquet', 'scepter', 'fan', 'kitten', 'heartBalloon'],
  cape:  ['royalCape', 'fairyWings', 'bowBack', 'starCape'],
};
// The paint pots under the clothes: hair has its own. key: voice line c_<key>.
window.DRESS_COLORS = [
  { key: 'pink', col: '#FF8FB8' }, { key: 'purple', col: '#B48CF0' }, { key: 'blue', col: '#7EC4F5' },
  { key: 'mint', col: '#72D9B0' }, { key: 'yellow', col: '#FFD95A' }, { key: 'orange', col: '#FFA05A' },
  { key: 'red', col: '#F0566A' }, { key: 'white', col: '#FFFFFF' },
];
window.HAIR_COLORS = [
  { key: 'black', col: '#3B2B30' }, { key: 'brown', col: '#7B4B2A' }, { key: 'orange', col: '#D27A3E' },
  { key: 'gold', col: '#F4C95D' }, { key: 'pink', col: '#FF9CC8' }, { key: 'purple', col: '#B79CF0' },
  { key: 'blue', col: '#86C3F2' }, { key: 'silver', col: '#E4E4EE' },
];
window.SKINS = ['#FFE0C8', '#EDBA8E', '#B97E55'];
// The parties of one round, in order; each invitation names a colour (drawn with rng, never white).
window.EVENTS = ['ball', 'garden', 'star'];
