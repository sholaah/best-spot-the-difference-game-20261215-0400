// The night market itself: 12 stalls over 4 nights, 6 named regulars,
// 63 trinkets (21 kinds x 3 variants), 8 ways Jaka can swap a thing, 24 feats.
export const CHARACTERS = [
  { id: 'sari', name: 'Bu Sari', role: 'sate grill queen', skin: '#b97a4e', hair: '#241612', cloth: '#c73e54', accent: '#ffd166',
    lines: { find: 'That is not my skewer count!', miss: 'Careful, the coals bite.', blink: 'The lamps again — hold your purse!' } },
  { id: 'darto', name: 'Pak Darto', role: 'toy maker', skin: '#8d5a33', hair: '#3a3a3a', cloth: '#2a7f8f', accent: '#f4a261',
    lines: { find: 'My spinning top never had that stripe.', miss: 'That toy is exactly where I left it.', blink: 'Jaka! I saw a sleeve move…' } },
  { id: 'rani', name: 'Mbak Rani', role: 'lantern seller', skin: '#c98a5a', hair: '#160d0a', cloth: '#7b2d8b', accent: '#ffe66d',
    lines: { find: 'One lantern changed its glow!', miss: 'No, that light is honest.', blink: 'When the lights blink, count everything.' } },
  { id: 'lim', name: 'Koh Lim', role: 'herb & jar keeper', skin: '#d9a066', hair: '#555', cloth: '#386641', accent: '#f2cc8f',
    lines: { find: 'That jar label is not my handwriting.', miss: 'My jars do not move. Usually.', blink: 'A blink, a swap. He is quick.' } },
  { id: 'wulan', name: 'Nenek Wulan', role: 'batik & fan auntie', skin: '#a66a3f', hair: '#ddd6c9', cloth: '#9d4edd', accent: '#ffcf56',
    lines: { find: 'That batik motif grew a flower.', miss: 'Grandma sees all, dear. Not that one.', blink: 'Hold your breath, stop his hands.' } },
  { id: 'jaka', name: 'Jaka', role: 'the pickpocket', skin: '#9c6642', hair: '#0d0d0d', cloth: '#22223b', accent: '#e63946',
    lines: { find: 'Tch. Lucky eyes.', miss: 'Heh. Blink and miss it.', blink: 'Every blink, I swap one thing…' } },
];
export const characterById = (id) => CHARACTERS.find((c) => c.id === id);

// Each stall: a scene theme, its vendor, palette, and how hard Jaka plays there.
export const STALLS = [
  { name: 'Sate Smoke Corner', sign: 'SATE BU SARI', vendor: 'sari', night: 1, diffs: 5, time: 150, blinkEvery: 34,
    sky: ['#2b1055', '#7597de'], awning: ['#c73e54', '#f7ede2'], glow: '#ffb703', kinds: ['skewer', 'lantern', 'jar', 'cup', 'fruit', 'bulb'] },
  { name: 'Spinning Top Alley', sign: 'MAINAN DARTO', vendor: 'darto', night: 1, diffs: 6, time: 150, blinkEvery: 32,
    sky: ['#1d3557', '#e07a5f'], awning: ['#2a7f8f', '#f1fa8c'], glow: '#ffd166', kinds: ['top', 'kite', 'doll', 'balloon', 'drum', 'star'] },
  { name: 'Lantern Row', sign: 'LENTERA RANI', vendor: 'rani', night: 1, diffs: 6, time: 145, blinkEvery: 30,
    sky: ['#10002b', '#5a189a'], awning: ['#7b2d8b', '#ffe66d'], glow: '#ffe66d', kinds: ['lantern', 'star', 'bulb', 'fan', 'mask', 'flower'] },
  { name: 'Herb Jar Arcade', sign: 'JAMU KOH LIM', vendor: 'lim', night: 2, diffs: 7, time: 145, blinkEvery: 29,
    sky: ['#0b3d2e', '#81b29a'], awning: ['#386641', '#f2cc8f'], glow: '#a7c957', kinds: ['jar', 'bottle', 'fruit', 'flower', 'cup', 'box'] },
  { name: 'Batik Fan Gallery', sign: 'BATIK WULAN', vendor: 'wulan', night: 2, diffs: 7, time: 140, blinkEvery: 28,
    sky: ['#3a0ca3', '#f72585'], awning: ['#9d4edd', '#ffcf56'], glow: '#ffcf56', kinds: ['fan', 'mask', 'umbrella', 'hat', 'flower', 'kite'] },
  { name: 'Balloon Gate', sign: 'BALON TERBANG', vendor: 'darto', night: 2, diffs: 8, time: 140, blinkEvery: 27,
    sky: ['#023e8a', '#ff9770'], awning: ['#e63946', '#f1faee'], glow: '#ffd60a', kinds: ['balloon', 'kite', 'star', 'doll', 'top', 'bulb'] },
  { name: 'Mask & Drum Theatre', sign: 'TOPENG KENDANG', vendor: 'rani', night: 3, diffs: 8, time: 135, blinkEvery: 26,
    sky: ['#370617', '#dc2f02'], awning: ['#9d0208', '#ffba08'], glow: '#ffba08', kinds: ['mask', 'drum', 'hat', 'fan', 'lantern', 'star'] },
  { name: 'Fruit Pyramid Steps', sign: 'BUAH SEGAR', vendor: 'sari', night: 3, diffs: 9, time: 135, blinkEvery: 25,
    sky: ['#184e77', '#ffd60a'], awning: ['#2a9d8f', '#fefae0'], glow: '#ffe66d', kinds: ['fruit', 'jar', 'cup', 'flower', 'box', 'bottle'] },
  { name: 'Cat Nap Bookstall', sign: 'BUKU & KUCING', vendor: 'lim', night: 3, diffs: 9, time: 130, blinkEvery: 24,
    sky: ['#22223b', '#9a8c98'], awning: ['#4a4e69', '#f2e9e4'], glow: '#f2cc8f', kinds: ['box', 'cat', 'cup', 'lantern', 'hat', 'star'] },
  { name: 'Kite Roof Terrace', sign: 'LAYANGAN LANGIT', vendor: 'wulan', night: 4, diffs: 10, time: 130, blinkEvery: 23,
    sky: ['#03045e', '#00b4d8'], awning: ['#0077b6', '#caf0f8'], glow: '#90e0ef', kinds: ['kite', 'balloon', 'star', 'bird', 'umbrella', 'fan'] },
  { name: 'Ferris Wheel Foot', sign: 'KINCIR RIA', vendor: 'rani', night: 4, diffs: 11, time: 125, blinkEvery: 22,
    sky: ['#240046', '#ff6d00'], awning: ['#5a189a', '#ffd60a'], glow: '#ffd60a', kinds: ['lantern', 'balloon', 'doll', 'drum', 'star', 'bulb'] },
  { name: "Jaka's Last Stall", sign: '??? JAKA ???', vendor: 'jaka', night: 4, diffs: 12, time: 120, blinkEvery: 20,
    sky: ['#0d0221', '#e63946'], awning: ['#22223b', '#e63946'], glow: '#e63946', kinds: ['mask', 'top', 'jar', 'kite', 'cat', 'lantern'] },
];

// 16 trinket kinds, each with 3 named variants = 48 collectable trinkets.
export const TRINKET_KINDS = {
  lantern: ['Paper Moon', 'Firefly Jar', 'Star Cage'], balloon: ['Chili Red', 'Mango Gold', 'Sea Teal'],
  jar: ['Turmeric', 'Tamarind', 'Chili Paste'], top: ['Coconut Spin', 'Teak Whirl', 'Bamboo Buzz'],
  kite: ['Dragon Kite', 'Leaf Kite', 'Moon Kite'], doll: ['Wayang Mini', 'Cloth Sari', 'Wooden Jaka'],
  drum: ['Kendang Kecil', 'Rain Drum', 'Festival Beat'], mask: ['Barong Smile', 'Owl Mask', 'Tiger Grin'],
  fan: ['Batik Bloom', 'Peacock Fan', 'Sun Fan'], hat: ['Peci Black', 'Straw Wide', 'Festival Cap'],
  fruit: ['Mangosteen', 'Rambutan', 'Starfruit'], flower: ['Frangipani', 'Hibiscus', 'Marigold'],
  cup: ['Teh Glass', 'Coffee Tin', 'Ginger Cup'], box: ['Songket Box', 'Spice Crate', 'Toy Chest'],
  bottle: ['Herb Tonic', 'Rose Syrup', 'Lime Soda'], skewer: ['Sate Ayam', 'Sate Kambing', 'Sate Usus'],
  star: ['Tin Star', 'Glow Star', 'Paper Star'], bulb: ['Festoon Bulb', 'Amber Bulb', 'Carnival Bulb'],
  umbrella: ['Rain Parasol', 'Sun Parasol', 'Paper Parasol'], cat: ['Stall Cat', 'Roof Cat', 'Basket Cat'],
  bird: ['Cage Bird', 'Roof Bird', 'Paper Bird'],
};
export const TRINKET_COUNT = Object.keys(TRINKET_KINDS).length * 3; // 21 kinds x 3 variants = 63

// The 8 ways a swap can hide. The hint tool names one of these for a live diff.
export const SWAP_KINDS = [
  { id: 'recolor', label: 'changed colour' }, { id: 'vanish', label: 'vanished' },
  { id: 'appear', label: 'appeared from nowhere' }, { id: 'resize', label: 'grew or shrank' },
  { id: 'flip', label: 'flipped over' }, { id: 'pattern', label: 'grew a new pattern' },
  { id: 'label', label: 'its label lies' }, { id: 'move', label: 'moved house' },
];

export const FEATS = [
  ['first-find', 'First Catch', 'Find your first swap'], ['combo-3', 'Warm Eyes', 'Reach a x3 combo'],
  ['combo-5', 'Hawk Streak', 'Reach a x5 combo'], ['combo-8', 'Unblinking', 'Reach a x8 combo'],
  ['no-miss', 'Clean Stall', 'Clear a stall with no misses'], ['hintless', 'No Lantern Needed', 'Clear a stall without hints'],
  ['blink-survivor', 'Blink Survivor', 'Clear a stall after a blink added a swap'],
  ['blink-catcher', 'Caught the Blink', 'Find a blink-added swap within 10 seconds'],
  ['speed-60', 'Sixty-Second Stall', 'Clear a stall in under 60 seconds'],
  ['last-second', 'Last Lantern', 'Clear a stall with under 10 seconds left'],
  ['night-1', 'Night One Done', 'Clear all of night 1'], ['night-2', 'Night Two Done', 'Clear all of night 2'],
  ['night-3', 'Night Three Done', 'Clear all of night 3'], ['night-4', 'Market Saved', 'Clear all of night 4'],
  ['finds-25', '25 Swaps Caught', 'Find 25 swaps in total'], ['finds-50', '50 Swaps Caught', 'Find 50 swaps in total'],
  ['finds-100', '100 Swaps Caught', 'Find 100 swaps in total'], ['three-stars', 'Perfect Stall', 'Earn 3 stars on a stall'],
  ['magnifier', 'Lens Master', 'Find 5 swaps with the magnifier up'], ['freeze', 'Held Breath', 'Freeze a blink with Hold Breath'],
  ['tea', 'Sweet Tea Save', 'Drink teh manis for +15 seconds'], ['ask', 'Ask a Regular', 'Ask a regular what changed'],
  ['jaka-stall', "Jaka's Own Stall", "Reach Jaka's Last Stall"], ['all-feats', 'Legend of the Pasar', 'Earn every other feat'],
].map(([id, name, how]) => ({ id, name, how }));

export const TOOLS = [
  { id: 'hint', key: '1', name: 'Hint Lantern', icon: '◉', charges: 3, blurb: 'ring one unfound swap' },
  { id: 'lens', key: '2', name: 'Magnifier', icon: '◎', charges: Infinity, blurb: 'zoom lens follows mouse' },
  { id: 'freeze', key: '3', name: 'Hold Breath', icon: '❄', charges: 2, blurb: 'freeze the blink 15s' },
  { id: 'tea', key: '4', name: 'Teh Manis', icon: '☕', charges: 2, blurb: '+15 seconds' },
  { id: 'ask', key: '5', name: 'Ask Regular', icon: '?', charges: 2, blurb: 'name a swap kind' },
];
