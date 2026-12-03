const rand = (a, b) => a + Math.random() * (b - a);

// Each event lasts `duration` seconds; surviving it pays coins (except reward events).
export const EVENTS = {
  meteorStorm: {
    name: 'Meteor Storm', icon: '☄️', duration: 20, text: 'Survive the meteor rain!',
    start(w, ev) { ev.dir = rand(0, Math.PI * 2); },
    update(w, ev, dt, k) {
      ev.acc = (ev.acc || 0) + dt * 5 * k;
      const r = w.rocket, vr = w.viewRadius();
      while (ev.acc > 1) {
        ev.acc -= 1;
        const a = ev.dir + rand(-0.6, 0.6), side = rand(-vr, vr);
        const x = r.x + Math.cos(a) * vr * 1.1 - Math.sin(a) * side;
        const y = r.y + Math.sin(a) * vr * 1.1 + Math.cos(a) * side;
        const sp = rand(160, 260);
        w.addMeteor(x, y, rand(12, 34), -Math.cos(ev.dir) * sp, -Math.sin(ev.dir) * sp);
      }
    },
  },
  invasion: {
    name: 'Alien Invasion', icon: '👽', duration: 25, text: 'Hold off the alien waves!',
    update(w, ev, dt, k) {
      ev.acc = (ev.acc || 0) + dt * 1.1 * k;
      while (ev.acc > 1 && w.enemies.length < 40) {
        ev.acc -= 1;
        const [x, y] = w.ringPoint();
        w.spawnEnemy(w.pickEnemyType(), x, y);
      }
    },
  },
  comets: {
    name: 'Comet Swarm', icon: '🔥', duration: 18, text: 'Dodge the speedy comets!',
    update(w, ev, dt, k) {
      ev.acc = (ev.acc || 0) + dt * 4 * k;
      const r = w.rocket;
      while (ev.acc > 1) {
        ev.acc -= 1;
        const [x, y] = w.ringPoint();
        const a = Math.atan2(r.y - y, r.x - x) + rand(-0.25, 0.25), sp = rand(380, 520);
        w.addMeteor(x, y, rand(8, 14), Math.cos(a) * sp, Math.sin(a) * sp);
        w.meteors[w.meteors.length - 1].comet = true;
      }
    },
  },
  mines: {
    name: 'Mine Field', icon: '🧨', duration: 20, text: 'Watch out for the mines!',
    start(w, ev, k) {
      const r = w.rocket, n = Math.round(14 * k);
      for (let i = 0; i < n; i++) {
        const a = rand(0, Math.PI * 2), d = rand(320, w.viewRadius() * 1.4);
        w.spawnEnemy('mine', r.x + Math.cos(a) * d, r.y + Math.sin(a) * d);
      }
    },
    update(w, ev, dt, k) {
      ev.acc = (ev.acc || 0) + dt * 0.8 * k;
      while (ev.acc > 1) { ev.acc -= 1; const [x, y] = w.ringPoint(); w.spawnEnemy('mine', x, y); }
    },
  },
  goldRush: {
    name: 'Gold Rush', icon: '🤑', duration: 15, text: 'Grab all the coins!', reward: true,
    update(w, ev, dt) {
      ev.acc = (ev.acc || 0) + dt * 9;
      while (ev.acc > 1) {
        ev.acc -= 1;
        const [x, y] = w.ringPoint();
        w.pickups.push({ x, y, vx: rand(-20, 20), vy: rand(-20, 20), type: 'coin', value: 4, t: 0 });
      }
    },
  },
};

export const EVENT_IDS = Object.keys(EVENTS);

export function eventReward(threat) {
  return Math.round(40 + 12 * threat);
}

// More danger means busier events, but not so busy that kids can't survive.
export function eventIntensity(threat) {
  return Math.min(3, 1 + threat * 0.06);
}
