// The marbles. Each figure is a list of marbles and lines in 3D, roughly between -1 and 1, y up.
// `at(t)` returns the figure at a moment in seconds, so parts of it can move.
export type Marble = [x: number, y: number, z: number, r: number, colour: number];
export type Line = { points: [number, number, number][]; width: number; colour: number; flat?: boolean; front?: boolean };   // flat = always faces the visitor, front = drawn over the marbles
export type Figure = { at: (t: number) => Marble[]; lines?: Line[] | ((t: number) => Line[]); turn: (t: number) => number; tilt?: number; lean?: number; shade?: number };
export type RGB = [number, number, number];

// Navy, blue, sky, mist, pearl
export const colours: RGB[] = [[25, 44, 82], [44, 98, 172], [124, 170, 219], [186, 209, 232], [233, 238, 243]];

const { PI, sin, cos, sqrt, round, max, min, abs, floor } = Math, TAU = PI * 2;
const sway = (size: number, middle = 0) => (t: number) => middle + sin(t * .45) * size;
const random = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

const network = (): Figure => {
  const layers = [3, 5, 6, 5, 2], nodes: Marble[][] = layers.map((n, l) => [...Array(n)].map((_, k) =>
    [(l - 2) * .53, (k - (n - 1) / 2) * .36, sin(k * 2.4 + l * 1.7) * .3, l === 4 ? .105 : .085, [0, 1, 2, 1, 0][l]]));
  const pairs = nodes.slice(1).flatMap((next, l) => nodes[l].flatMap((a) => next.map((b) => [a, b] as const)));
  const all = nodes.flat(), pick = random(7), signals = [...Array(26)].map(() => [floor(pick() * pairs.length), pick()]);
  return {
    turn: sway(.45, .25), tilt: .12,
    lines: pairs.map(([a, b]) => ({ points: [[a[0], a[1], a[2]], [b[0], b[1], b[2]]], width: .009, colour: 3 })),
    at: (t) => [...all, ...signals.map(([k, s]): Marble => {
      const [a, b] = pairs[k], p = (t * .28 + s) % 1;
      return [mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p), .026 * sin(p * PI), 1];
    })],
  };
};

// A ring of n marbles that just touch each other
const ring = (n: number, radius: number, y: number, colour: number, start = 0): Marble[] =>
  [...Array(n)].map((_, k) => { const a = (k + start) / n * TAU; return [radius * cos(a), y, radius * sin(a), radius * sin(PI / n) * 1.02, colour]; });

// As few marbles as a pawn needs: one for the head, then rings that grow towards the foot
const pawn = (): Figure => {
  const inside: Marble[] = [[0, .1, 0, .24, 0], [0, -.2, 0, .24, 0], [0, -.48, 0, .33, 0], [0, -.66, 0, .4, 0]];   // so you cannot see through it
  const all: Marble[] = [[0, .62, 0, .4, 1], ...ring(11, .36, .2, 0), ...ring(7, .235, 0, 1, .5), ...ring(7, .29, -.21, 1), ...ring(8, .4, -.47, 1, .5), ...ring(10, .59, -.8, 0), ...inside];
  return { at: () => all, turn: (t) => t * .22, tilt: .2 };
};

// A cradle of hanging marbles: one swings in, and the one at the other end answers
const cradle = (): Figure => {
  const n = 5, r = .168, top = .84, long = 1.12, w = 1.03, low = -.9, deep = .36, bar = .024;
  const swing = (t: number) => { const a = .34 * cos(t * 2); return [...Array(n)].map((_, k) => {
    const x = (k - 2) * r * 2.01, s = k === 0 ? min(0, a) : k === n - 1 ? max(0, a) : 0;
    return [x, x + sin(s) * long, top - cos(s) * long]; }); };
  const frame: Line[] = [-deep, deep].map((d) => ({ points: [[-w, low, d], [-w, top, d], [w, top, d], [w, low, d]], width: bar, colour: 0, front: d > 0 }));
  frame.push(...[-w, w].map((x): Line => ({ points: [[x, low, -deep], [x, low, deep]], width: bar, colour: 0 })));
  return {
    turn: sway(.16, -.42), tilt: .27, shade: 4,
    at: (t) => swing(t).map(([, x, y], k): Marble => [x, y, 0, r, k === 0 ? 0 : k === n - 1 ? 2 : 1]),
    lines: (t) => [...swing(t).flatMap(([x, bx, by]) => [-deep, deep].map((d): Line => ({ points: [[x, top, d], [bx, by, 0]], width: .012, colour: 3 }))), ...frame],
  };
};

const abacus = (): Figure => {
  const rows = [7, 3, 8, 5, 2], w = 1.02, h = .92, r = .086, y = (j: number) => .68 - j * .34;
  const box: [number, number, number][] = [[-w, -h, 0], [-w, h, 0], [w, h, 0], [w, -h, 0], [-w, -h, 0], [-w, h, 0]];
  return {
    turn: sway(.32, -.35), tilt: .16,
    lines: [...rows.map((_, j): Line => ({ points: [[-w, y(j), 0], [w, y(j), 0]], width: .018, colour: 3 })), { points: box, width: .036, colour: 0 }],
    at: (t) => rows.flatMap((n, j) => [...Array(10)].map((_, k): Marble => {
      // Now and then, one bead is counted across
      const go = k === n ? min(1, max(0, sin(t * .7 - j * 1.25) * 2.2)) : 0, ease = go * go * (3 - 2 * go);
      const from = w - .13 - (9 - k) * r * 2.02, to = -w + .13 + k * r * 2.02;
      return [k < n ? to : mix(from, to, ease), y(j), 0, r, [1, 0, 2, 1, 0][j]];
    })),
  };
};

// A puzzle cube that keeps turning a layer, then finds its way back
const cube = (): Figure => {
  const steps = [-.585, -.195, .195, .585], all: Marble[] = [];
  for (const x of steps) for (const y of steps) for (const z of steps) if (max(abs(x), abs(y), abs(z)) > .3) all.push([x, y, z, .172, [0, 1, 1, 2][+(x > 0) + +(y > 0) + +(z > 0)]]);
  const there = [[1, 3, 1], [0, 0, 1], [2, 3, -1], [1, 0, -1], [0, 3, 1]], moves = [...there, ...[...there].reverse().map(([axis, layer, way]) => [axis, layer, -way])];
  return {
    turn: (t) => .6 + t * .16, tilt: .42,
    at: (t) => {
      const time = (t / 1.7) % moves.length, done = floor(time), part = min(1, (time - done) * 1.5), ease = part * part * (3 - 2 * part);
      return all.map((m) => {
        const p = [m[0], m[1], m[2]];
        for (let i = 0; i <= done; i++) {
          const [axis, layer, way] = moves[i];
          if (abs(p[axis] - steps[layer]) > .1) continue;
          const u = (axis + 1) % 3, v = (axis + 2) % 3, a = way * PI / 2 * (i < done ? 1 : ease), pu = p[u], pv = p[v];
          p[u] = pu * cos(a) - pv * sin(a); p[v] = pu * sin(a) + pv * cos(a);
        }
        return [p[0], p[1], p[2], m[3], m[4]];
      });
    },
  };
};

const gears = (): Figure => {
  const gear = (cx: number, cy: number, teeth: number, a: number, colour: number): Marble[] => {
    const R = teeth * .052, ring = (d: number, n: number, r: number, c: number) => [...Array(n)].map((_, k): Marble => [cx + d * cos(a + k / n * TAU), cy + d * sin(a + k / n * TAU), 0, r, c]);
    return [...ring(R + .035, teeth, .07, colour), ...ring(R - .1, round((R - .1) * 48), .066, colour), [cx, cy, 0, .1, colour] as Marble];
  };
  return {
    turn: sway(.3, -.35), tilt: .12,
    at: (t) => { const a = t * .25, way = .72, far = 20 * .052 + .05; return [...gear(-.36, -.3, 12, a, 1), ...gear(-.36 + far * cos(way), -.3 + far * sin(way), 8, PI + way + PI / 8 - (a - way) * 1.5, 0)]; },
  };
};

const helix = (): Figure => {
  const all: Marble[] = [], lines: Line[] = [], n = 30, R = .44;
  for (let i = 0; i < n; i++) {
    const y = -1.12 + i / (n - 1) * 2.24, a = i / (n - 1) * TAU * 1.55, x = R * cos(a), z = R * sin(a);
    all.push([x, y, z, .078, 0], [-x, y, -z, .078, 1]);
    if (i % 2 === 0) { lines.push({ points: [[x, y, z], [-x, y, -z]], width: .016, colour: 3 }); all.push([x * .3, y, z * .3, .05, 3], [-x * .3, y, -z * .3, .05, 2]); }
  }
  return { at: () => all, lines, turn: (t) => t * .4, tilt: .08, lean: -.3 };
};

const page = (): Figure => {
  const w = .74, h = .98, fold = .26, words = [[5], [], [3, 4, 2], [2, 5, 3], [4, 3, 3], [3, 2, 4], [], [2, 4, 3], [5, 2]], text: Marble[] = [];
  words.forEach((row, j) => { let x = -.56; row.forEach((n) => { for (let k = 0; k < n; k++) { text.push([x, .74 - j * .19, 0, j ? .042 : .064, j ? (k + j) % 3 ? 1 : 2 : 0]); x += j ? .094 : .14; } x += .075; }); });
  const last = 7;   // the last line is still being written
  return {
    turn: sway(.3, .3), tilt: .1,
    lines: [
      { points: [[-w, -h, 0], [-w, h, 0], [w - fold, h, 0], [w, h - fold, 0], [w, -h, 0], [-w, -h, 0], [-w, h, 0]], width: .02, colour: 0 },
      { points: [[w - fold, h, 0], [w - fold, h - fold, 0], [w, h - fold, 0]], width: .02, colour: 0 },
    ],
    at: (t) => text.map((m, i): Marble => { const k = i - (text.length - last); return k < 0 ? m : [m[0], m[1], m[2], m[3] * min(1, max(0, (t * .9 % 11 - k * .7) * 4)) * min(1, max(0, (11 - t * .9 % 11) * 2)), m[4]]; }),
  };
};

const marble = (): Figure => ({ at: () => [[0, -.25, 0, .42, 1]], turn: () => 0, tilt: .2, shade: 13 });

export const figures = { network: network(), pawn: pawn(), cradle: cradle(), abacus: abacus(), cube: cube(), gears: gears(), helix: helix(), page: page(), marble: marble() };
export type FigureName = keyof typeof figures;

// A marble's colour is one of the ready-made shades: from `a` to `b` (blend), then paler with distance (fog)
export const blends = 6, fogs = 12, hues = colours.length;
export const shade = (a: number, b: number, blend: number, fog: number) => ((a * hues + b) * blends + blend) * fogs + fog;
export const shadeColour = (s: number): RGB => {
  const fog = s % fogs, blend = floor(s / fogs) % blends, pair = floor(s / fogs / blends), ca = colours[floor(pair / hues)], cb = colours[pair % hues];
  return [0, 1, 2].map((c) => mix(mix(ca[c], cb[c], blend / blends), [216, 229, 243][c], fog / (fogs - 1) * .3)) as RGB;
};

export type Ball = { x: number; y: number; r: number; depth: number; shade: number };
export type Stroke = { points: [number, number][]; width: number; colour: RGB; alpha: number; front?: boolean };
export type Shadow = { x: number; y: number; r: number; alpha: number };

const smooth = (p: number) => { p = min(1, max(0, p)); return p * p * (3 - 2 * p); };
const near = 5.2;

// Everything to draw, for a place between two figures: p = 0 is `a`, p = 1 is `b`.
export const scene = (a: Figure, b: Figure, p: number, t: number) => {
  const view = (f: Figure) => { const y = f.turn(t), x = f.tilt ?? .15, l = f.lean ?? 0, cy = cos(y), sy = sin(y), cx = cos(x), sx = sin(x), cl = cos(l), sl = sin(l);
    return (px: number, py: number, pz: number, flat = false): [number, number, number] => {
      const X = flat ? px : px * cy + pz * sy, Z = flat ? pz : pz * cy - px * sy, x1 = X * cl - py * sl, y1 = X * sl + py * cl;
      return [x1, y1 * cx - Z * sx, Z * cx + y1 * sx];
    }; };
  const va = view(a), vb = view(b), ma = p < 1 ? a.at(t) : [], mb = p > 0 ? b.at(t) : [], n = max(ma.length, mb.length);
  const balls: Ball[] = [], shadows: Shadow[] = [], strokes: Stroke[] = [];
  const ground = -1.28, sa = (a.shade ?? 1), sb = (b.shade ?? 1);
  for (let i = 0; i < n; i++) {
    const A = ma[i % (ma.length || 1)] ?? mb[i], B = mb[i % (mb.length || 1)] ?? A, late = (i * .618034) % 1, q = smooth(p * 1.55 - late * .55);
    const [ax, ay, az] = va(A[0], A[1], A[2]), [bx, by, bz] = vb(B[0], B[1], B[2]), wild = sin(q * PI) * .3, h = i * 2.399963;
    const x = mix(ax, bx, q) + cos(h) * wild, y = mix(ay, by, q) + sin(h) * wild, z = mix(az, bz, q) + cos(h * 1.7) * wild, k = near / (near - z), r = mix(A[3], B[3], q) * k;
    if (r < .002) continue;
    const blend = A[4] === B[4] ? 0 : round(q * blends), fog = round(min(1, max(0, (.3 - z) * .26 / .3)) * (fogs - 1));
    balls.push({ x: x * k, y: y * k, r, depth: z, shade: blend === blends ? shade(B[4], B[4], 0, fog) : shade(A[4], A[4] === B[4] || !blend ? A[4] : B[4], blend, fog) });
    shadows.push({ x: x * k + .1, y: ground - z * .16, r: r * 1.5 + .24, alpha: .02 * min(1, r / .07) * mix(sa, sb, q) * min(1, 1.25 - (y - ground) * .32) });
  }
  balls.sort((m, o) => m.depth - o.depth);
  for (const [f, v, on] of [[a, va, 1 - p * 3], [b, vb, p * 3 - 2]] as const) if (on > 0) for (const l of (typeof f.lines === 'function' ? f.lines(t) : f.lines) ?? [])
    strokes.push({ points: l.points.map((s) => { const [x, y, z] = v(s[0], s[1], s[2], l.flat), k = near / (near - z); return [x * k, y * k]; }), width: l.width, colour: colours[l.colour], alpha: smooth(on), front: l.front });
  return { balls, shadows, strokes };
};

// The finish of a marble: polished, under one large soft lamp at the upper left and a white floor below.
// Returns see-through pixels to lay over a flat disc of any colour.
export const finish = (size: number) => {
  const px = new Uint8ClampedArray(size * size * 4);
  const unit = (v: number[]) => { const l = Math.hypot(...v); return v.map((c) => c / l); }, dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const lamp = unit([-.5, .78, .62]);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    let x = (i + .5) / size * 2 - 1, y = 1 - (j + .5) / size * 2;
    const d = Math.hypot(x, y), cover = min(1, max(0, (1 - d) * size / 2 + .5));
    if (!cover) continue;
    if (d > .999) { x *= .999 / d; y *= .999 / d; }
    const z = sqrt(max(0, 1 - x * x - y * y)), n = [x, y, z], facing = max(0, (dot(n, lamp) + .3) / 1.3);
    const lit = .47 + .13 * y + .62 * facing ** 1.25 + .2 * max(0, -y) ** 2 * (1 - z);
    const mirror = [2 * z * x, 2 * z * y, 2 * z * z - 1], off = 1 - dot(mirror, lamp);
    const glow = .34 * Math.exp(-((off / .1) ** 1.5)) + .16 * Math.exp(-off / .3), edge = (1 - z) ** 4;
    const dark = min(.72, max(0, 1 - lit)), pale = min(.85, max(0, lit - 1) * .75 + glow + edge * (.1 + .16 * (y + 1) / 2));
    const a = 1 - (1 - dark) * (1 - pale), k = (j * size + i) * 4;
    [8, 18, 44].forEach((c, h) => { px[k + h] = a ? (c * dark * (1 - pale) + 255 * pale) / a : 0; });
    px[k + 3] = a * cover * 255;
  }
  return px;
};
