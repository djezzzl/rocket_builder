import { enemyScale } from './enemies.js';

const rand = (a, b) => a + Math.random() * (b - a);

// Bosses take half damage from skills so fights still need weapons.
function blast(w, t, dmg) {
  w.hurt(t, (t.owner ? 0.5 : 1) * dmg);
}

function uniqueTargets(w) {
  const seen = new Set();
  return w.targets().filter(t => { const o = t.owner || t; if (seen.has(o)) return false; seen.add(o); return true; });
}

export const SKILLS = {
  warp: {
    name: 'Warp Dash', icon: '🌀', cooldown: 7,
    run(w) {
      const r = w.rocket, fx = Math.sin(r.a), fy = -Math.cos(r.a);
      r.vx = fx * 1300; r.vy = fy * 1300;
      r.inv = Math.max(r.inv, 1.2);
      w.warpT = 0.6;
      w.puff(r.x, r.y, '#b388ff', 30, 260);
    },
  },
  bomb: {
    name: 'Mega Bomb', icon: '💣', cooldown: 18,
    run(w, power) {
      const r = w.rocket, R = 420 + w.stats.radius;
      for (const t of uniqueTargets(w)) if (Math.hypot(t.x - r.x, t.y - r.y) < R + t.r) blast(w, t, 100 * power);
      for (const s of w.enemyShots) if (Math.hypot(s.x - r.x, s.y - r.y) < R) s.life = 0;
      w.rings.push({ x: r.x, y: r.y, from: 20, to: R, life: 0.6, max: 0.6, color: '#ff9100' });
      w.puff(r.x, r.y, '#ff6d00', 60, 500);
      w.puff(r.x, r.y, '#ffee58', 40, 400);
      w.shake = 22;
    },
  },
  swarm: {
    name: 'Missile Swarm', icon: '🐝', cooldown: 20,
    run(w, power) {
      const r = w.rocket;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        w.shots.push({ x: r.x, y: r.y, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, type: 'swarm', life: 3, target: null, mult: power });
      }
    },
  },
  freeze: {
    name: 'Time Freeze', icon: '🧊', cooldown: 30,
    run(w) {
      w.freezeT = 5;
      w.rings.push({ x: w.rocket.x, y: w.rocket.y, from: 20, to: w.viewRadius(), life: 0.7, max: 0.7, color: '#b3e5fc' });
    },
  },
  storm: {
    name: 'Laser Storm', icon: '🌠', cooldown: 25,
    run(w, power) {
      const r = w.rocket, vr = w.viewRadius();
      for (const t of uniqueTargets(w)) {
        if (Math.hypot(t.x - r.x, t.y - r.y) > vr) continue;
        blast(w, t, 70 * power);
        w.beams.push({ pts: [[t.x + rand(-80, 80), t.y - vr * 1.5], [t.x, t.y]], color: '#448aff', width: 10, life: 0.5, max: 0.5 });
        w.puff(t.x, t.y, '#82b1ff', 10, 150);
      }
      w.shake = 12;
    },
  },
  blackhole: {
    name: 'Black Hole', icon: '🕳️', cooldown: 35,
    run(w, power) {
      const r = w.rocket, fx = Math.sin(r.a), fy = -Math.cos(r.a);
      w.holes.push({ x: r.x + fx * 300, y: r.y + fy * 300, t: 4, dps: 50 * power });
    },
  },
};

export function skillCooldown(id, count) {
  return SKILLS[id].cooldown * Math.max(0.5, 1 - 0.15 * (count - 1));
}

export function skillPower(threat) {
  return enemyScale(threat).hp;
}

// Pulls targets into black holes and grinds them.
export function updateHoles(w, dt) {
  for (const h of w.holes) {
    h.t -= dt;
    for (const t of [...w.meteors, ...w.enemies]) {
      const dx = h.x - t.x, dy = h.y - t.y, d = Math.hypot(dx, dy) || 1;
      if (d > 450) continue;
      const pull = 420 * (1 - d / 450) + 60;
      t.vx += (dx / d) * pull * dt * 3; t.vy += (dy / d) * pull * dt * 3;
      if (d < 70 + t.r) blast(w, t, h.dps * dt);
    }
    if (w.boss) for (const p of w.boss.parts) if (Math.hypot(h.x - p.x, h.y - p.y) < 90 + p.r) { blast(w, p, h.dps * dt); break; }
    for (const s of w.enemyShots) if (Math.hypot(h.x - s.x, h.y - s.y) < 200) s.life = 0;
  }
  w.holes = w.holes.filter(h => h.t > 0);
}

export function drawHoles(ctx, w) {
  for (const h of w.holes) {
    const k = Math.min(1, h.t);
    ctx.save(); ctx.translate(h.x, h.y); ctx.globalAlpha = k;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(w.time * 3 + i);
      ctx.strokeStyle = i % 2 ? '#7c4dff' : '#e040fb'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, 60 + i * 18, 0, Math.PI * 1.2); ctx.stroke();
    }
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.arc(0, 0, 55, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b388ff'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
  }
}
