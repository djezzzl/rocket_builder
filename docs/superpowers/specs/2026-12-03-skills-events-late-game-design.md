# Brick Rocket – skills, events and late game

## More room
The garage now starts at 4×5 and grows through 6×7, 8×9, 10×11, 12×13, 14×15 and 16×17. Existing saves keep their garage level, so everyone gets a slightly bigger garage.

## New parts
| Part | Price | Effect |
|---|---|---|
| Repair Bot 🔧 | 80 | heals 1.5 HP/s |
| Reactor ⚛️ | 160 | lots of energy and fast recharge |
| Turbo Booster 💨 | 200 | counts as 2 boosters |
| Flak Turret 🎆 | 110 | short-range shotgun |
| Frost Ray ❄️ | 260 | icy shots that slow targets |
| Skill bricks | 180–400 | add a skill button (see below) |
| Crystal Armor 💎 | 300 | boss reward, huge HP |
| Black Hole 🕳️ | 700 | boss reward, a skill |
| Hyperdrive 💫 | 800 | boss reward, huge thrust and 2 boosters |

**Boosters stack.** Boost strength grows with the number of booster levels, up to 6. A new 💨 Nitro pickup gives 6 seconds of free boost, even to rockets with no booster.

## Skills (tap buttons with a cooldown, or keys 1–6)
| Skill | Brick price | Cooldown | Effect |
|---|---|---|---|
| Mega Bomb 💣 | 250 | 18 s | blast around the rocket |
| Laser Storm 🌠 | 400 | 25 s | sky beams hit everything on screen |
| Time Freeze 🧊 | 350 | 30 s | enemies, bullets and meteors stop for 5 s |
| Missile Swarm 🐝 | 300 | 20 s | 16 homing missiles |
| Warp Dash 🌀 | 180 | 7 s | dash forward, invulnerable for a moment |
| Black Hole 🕳️ | boss reward | 35 s | sucks in and grinds enemies for 4 s |

Each extra copy of the same skill brick cuts that skill's cooldown by 15%, down to at most half. Skill damage scales with the danger level, and bosses take half damage from skills.

## Danger keeps growing
`threat = clamp(1 + time/90 + power/80 + max(0, sqrt(rocketValue) − 10)/6, 1, 60)`

Expensive late-game rockets now always meet tougher, richer enemies and bosses.

## New bosses (appended to the boss order)
- **Crystal Golem** 💎: rings of crystal shards that get denser when it's hurt. Reward: Crystal Armor.
- **Void Eye** 👁️: pulls the rocket toward itself and fires a telegraphed laser sweep. Reward: Black Hole.
- **Robo Titan** 🤖: missile volleys, launches fighters, and a shockwave ring when it's hurt. Reward: Hyperdrive.

## Random events
An event can start after 25 s of flight, with a random gap of 35–60 s between events, and never during a boss fight. The boss timer pauses while an event runs. A banner shows the event name and a countdown. Surviving to the end pays `40 + 12 × threat` coins and counts toward achievements.

- **Meteor Storm** ☄️: heavy meteor rain from one direction for 20 s
- **Alien Invasion** 👽: alien waves for 25 s
- **Comet Swarm** 🔥: fast small comets for 18 s
- **Mine Field** 🧨: mines all around you for 20 s
- **Gold Rush** 🤑: a coin shower for 15 s (a reward event)

Event intensity scales with the danger level.

## Achievements
New ones: Crystal Breaker, Void Walker, Titan Toppler, Storm Survivor (first event), Event Legend (25 events), Skill Master (50 skills used). Boss Master now needs every boss.
