// Catalog of every brick. Each brick is 1x1 on the build grid.
export const PARTS = {
  cockpit:  { name: 'Cockpit',    icon: '👨‍🚀', price: 0,   hp: 30, mass: 2, color: '#f2f2f2', unlocked: true,  desc: 'Your pilot. Exactly one!' },
  hull:     { name: 'Hull',       icon: '🧱', price: 5,   hp: 15, mass: 1, color: '#d01012', unlocked: true,  desc: 'Cheap brick to connect parts' },
  engine:   { name: 'Engine',     icon: '🔥', price: 15,  hp: 10, mass: 1, color: '#6d6e70', unlocked: true,  thrust: 260, desc: 'Pushes you forward' },
  wing:     { name: 'Wing',       icon: '🪽', price: 10,  hp: 8,  mass: 0.5, color: '#0055bf', unlocked: true,  turn: 1.2, desc: 'Turn faster' },
  armor:    { name: 'Armor',      icon: '🛡️', price: 25,  hp: 45, mass: 2.5, color: '#5a5a5a', unlocked: false, desc: 'Tough but heavy' },
  battery:  { name: 'Battery',    icon: '🔋', price: 30,  hp: 8,  mass: 1, color: '#4b9f4a', unlocked: false, energy: 40, recharge: 6, desc: 'More energy for boost & barrier' },
  booster:  { name: 'Booster',    icon: '🚀', price: 45,  hp: 8,  mass: 1, color: '#fe8a18', unlocked: false, boost: 1, desc: 'BOOST button: super speed' },
  shield:   { name: 'Barrier',    icon: '🔵', price: 70,  hp: 8,  mass: 1, color: '#36aebf', unlocked: false, shield: 1, desc: 'BARRIER button: smash meteors' },
  laser:    { name: 'Laser',      icon: '⚡', price: 40,  hp: 8,  mass: 1, color: '#c91a09', unlocked: false, weapon: 'laser',   desc: 'Zaps meteors automatically' },
  blaster:  { name: 'Blaster',    icon: '💥', price: 60,  hp: 8,  mass: 1, color: '#ffcd03', unlocked: false, weapon: 'blaster', desc: 'Shoots 3 balls at once' },
  missile:  { name: 'Missile',    icon: '🎯', price: 90,  hp: 8,  mass: 1.5, color: '#923978', unlocked: false, weapon: 'missile', desc: 'Homing rockets, big boom' },
  magnet:   { name: 'Magnet',     icon: '🧲', price: 30,  hp: 8,  mass: 1, color: '#a0a5a9', unlocked: false, magnet: 60, desc: 'Grab items from far away' },
  bigengine:{ name: 'Mega Engine',icon: '☄️', price: 120, hp: 15, mass: 2, color: '#1b2a34', unlocked: false, thrust: 700, desc: 'Huge push!' },
  plasma:   { name: 'Plasma Cannon', icon: '🟣', price: 150, hp: 10, mass: 1.5, color: '#6a1b9a', unlocked: false, weapon: 'plasma',  desc: 'Big orb that smashes through everything' },
  tesla:    { name: 'Tesla Coil', icon: '🌩️', price: 220, hp: 10, mass: 1.5, color: '#00838f', unlocked: false, weapon: 'tesla',   desc: 'Lightning jumps between enemies' },
  railgun:  { name: 'Railgun',    icon: '📡', price: 320, hp: 12, mass: 2, color: '#263238', unlocked: false, weapon: 'railgun', desc: 'Super beam hits everything in a line' },
  nova:     { name: 'Nova Core',  icon: '🌟', price: 450, hp: 15, mass: 2, color: '#ad1457', unlocked: false, weapon: 'nova',    desc: 'Blasts everything around you' },
  repair:   { name: 'Repair Bot', icon: '🔧', price: 80,  hp: 10, mass: 1, color: '#2e7d32', unlocked: false, regen: 1.5, desc: 'Slowly fixes your rocket while flying' },
  reactor:  { name: 'Reactor',    icon: '⚛️', price: 160, hp: 12, mass: 1.5, color: '#00acc1', unlocked: false, energy: 90, recharge: 14, desc: 'Tons of energy for boost, barrier & skills' },
  turbo:    { name: 'Turbo Booster', icon: '💨', price: 200, hp: 10, mass: 1, color: '#ff6d00', unlocked: false, boost: 2, desc: 'Double boost power! Boosters stack' },
  flak:     { name: 'Flak Turret', icon: '🎆', price: 110, hp: 10, mass: 1, color: '#e65100', unlocked: false, weapon: 'flak', desc: 'Shotgun blast at close enemies' },
  frost:    { name: 'Frost Ray',  icon: '❄️', price: 260, hp: 10, mass: 1, color: '#4fc3f7', unlocked: false, weapon: 'frost', desc: 'Icy shots slow enemies down' },
  warp:     { name: 'Warp Dash',  icon: '🌀', price: 180, hp: 8,  mass: 1, color: '#5e35b1', unlocked: false, skill: 'warp',   desc: 'SKILL: zoom forward, can’t be hurt' },
  bomb:     { name: 'Mega Bomb',  icon: '💣', price: 250, hp: 8,  mass: 1.5, color: '#37474f', unlocked: false, skill: 'bomb',   desc: 'SKILL: huge boom all around you' },
  swarm:    { name: 'Missile Swarm', icon: '🐝', price: 300, hp: 8, mass: 1.5, color: '#f9a825', unlocked: false, skill: 'swarm', desc: 'SKILL: 16 homing missiles' },
  freeze:   { name: 'Time Freeze', icon: '🧊', price: 350, hp: 8, mass: 1, color: '#b3e5fc', unlocked: false, skill: 'freeze', desc: 'SKILL: stop all enemies for 5 seconds' },
  storm:    { name: 'Laser Storm', icon: '🌠', price: 400, hp: 8, mass: 1, color: '#1a237e', unlocked: false, skill: 'storm',  desc: 'SKILL: beams from the sky hit everything' },
  crystal:  { name: 'Crystal Armor', icon: '💎', price: 300, hp: 150, mass: 1.5, color: '#80deea', unlocked: false, bossOnly: true, desc: 'Super tough! Beat the Crystal Golem to get it' },
  blackhole:{ name: 'Black Hole', icon: '🕳️', price: 700, hp: 10, mass: 2, color: '#212121', unlocked: false, skill: 'blackhole', bossOnly: true, desc: 'SKILL: swallow enemies! Beat the Void Eye to get it' },
  hyperdrive:{ name: 'Hyperdrive', icon: '💫', price: 800, hp: 20, mass: 2, color: '#6200ea', unlocked: false, thrust: 1300, boost: 2, bossOnly: true, desc: 'Insane speed! Beat the Robo Titan to get it' },
  star:     { name: 'Star Cannon',icon: '⭐', price: 900, hp: 20, mass: 2, color: '#ffd600', unlocked: false, weapon: 'star', bossOnly: true, desc: 'Rain of homing stars! Beat the Star Dragon to get it' },
};

export const WEAPONS = {
  laser:   { cooldown: 0.35, speed: 900, damage: 6,  range: 520, color: '#ff3b3b', radius: 3 },
  blaster: { cooldown: 0.8,  speed: 600, damage: 8,  range: 460, color: '#ffd400', radius: 5, spread: 0.25, count: 3 },
  missile: { cooldown: 1.6,  speed: 380, damage: 30, range: 700, color: '#ff8c00', radius: 6, homing: 4, splash: 70 },
  plasma:  { cooldown: 1.1,  speed: 420, damage: 28, range: 600, color: '#c77dff', radius: 11, pierce: true },
  tesla:   { kind: 'chain', cooldown: 0.9, damage: 12, range: 380, color: '#9ffcff', chains: 4, chainRange: 200 },
  railgun: { kind: 'beam',  cooldown: 2.0, damage: 60, range: 950, color: '#00e5ff', width: 8 },
  nova:    { kind: 'pulse', cooldown: 2.6, damage: 35, range: 230, color: '#ff66cc' },
  flak:    { cooldown: 0.7,  speed: 700, damage: 7,  range: 300, color: '#ffab40', radius: 4, spread: 0.16, count: 6 },
  frost:   { cooldown: 0.6,  speed: 650, damage: 10, range: 520, color: '#81d4fa', radius: 6, slow: 2.5 },
  swarm:   { speed: 460, damage: 25, range: 900, color: '#ffca28', radius: 6, homing: 7, splash: 50 },
  star:    { cooldown: 1.6,  speed: 430, damage: 14, range: 750, color: '#fff36b', radius: 7, homing: 6, count: 6, spread: 0.35 },
};

export function weaponDps(type) {
  const w = WEAPONS[type];
  const hits = w.kind === 'chain' ? w.chains : w.count || 1;
  return (w.damage * hits) / w.cooldown;
}

export const PART_IDS = Object.keys(PARTS);

export const GARAGE_SIZES = [
  { w: 4,  h: 5,  price: 0 },
  { w: 6,  h: 7,  price: 150 },
  { w: 8,  h: 9,  price: 400 },
  { w: 10, h: 11, price: 900 },
  { w: 12, h: 13, price: 2000 },
  { w: 14, h: 15, price: 4500 },
  { w: 16, h: 17, price: 9000 },
];

export const PAINTS = ['auto', '#d01012', '#0055bf', '#ffcd03', '#4b9f4a', '#fe8a18', '#f2f2f2', '#1b2a34', '#923978', '#36aebf', '#ff9ecd'];

export const CELL = 18; // world units per brick
