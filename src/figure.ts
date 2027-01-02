// The marbles. Each figure is a list of marbles and lines in 3D, roughly between -1 and 1, y up.
// `at(t)` returns the figure at a moment in seconds, so parts of it can move.
export type Marble = [x: number, y: number, z: number, r: number, colour: number];
export type Line = { points: [number, number, number][]; width: number; colour: number; flat?: boolean };   // flat = always faces the visitor
export type Figure = { at: (t: number) => Marble[]; lines?: Line[] | ((t: number) => Line[]); turn: (t: number) => number; tilt?: number; lean?: number; shade?: number };
export type RGB = [number, number, number];

// Navy, blue, sky, mist, pearl
export const colours: RGB[] = [[25, 44, 82], [44, 98, 172], [124, 170, 219], [186, 209, 232], [233, 238, 243]];

const { PI, sin, cos, sqrt, round, max, min, abs, floor } = Math, TAU = PI * 2;
const near = 5.2;   // how far away the visitor stands
const sway = (size: number, middle = 0) => (t: number) => middle + sin(t * .45) * size;
const random = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

// What the figures on the site share, so they read as one set: navy, blue and sky marbles of about .08, pale links
// of one thickness from marble to marble, and small sparks travelling along them.
const thin = .012;
const link = (a: readonly number[], b: readonly number[]): Line => ({ points: [[a[0], a[1], a[2]], [b[0], b[1], b[2]]], width: thin, colour: 3 });
const spark = (a: readonly number[], b: readonly number[], p: number): Marble => [mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p), .027 * sin(p * PI), 1];

const network = (): Figure => {
  const layers = [3, 5, 6, 5, 2], nodes: Marble[][] = layers.map((n, l) => [...Array(n)].map((_, k) =>
    [(l - 2) * .53, (k - (n - 1) / 2) * .39, sin(k * 2.4 + l * 1.7) * .3, .085, [0, 1, 2, 1, 0][l]]));
  const pairs = nodes.slice(1).flatMap((next, l) => nodes[l].flatMap((a) => next.map((b) => [a, b] as const)));
  const all = nodes.flat(), pick = random(7), signals = [...Array(26)].map(() => [floor(pick() * pairs.length), pick()]);
  return {
    turn: sway(.4, .25), tilt: .12, shade: 1.7, lines: pairs.map(([a, b]) => link(a, b)),
    at: (t) => [...all, ...signals.map(([k, s]) => spark(pairs[k][0], pairs[k][1], (t * .28 + s) % 1))],
  };
};

// A puzzle cube of four by four marbles on every side, in blocks of two by two. Two rows turn together, in all
// directions, and then it finds its way back. Links between the halves let go, and take hold of the next marble afterwards.
type Point = [number, number, number];
const cube = (): Figure => {
  type Bead = { at: Point; out: Point[]; colour: number };   // its place, and the sides of the cube it belongs to
  const step = .405, tilt = .5, turn = sway(.2, .62), pace = 1.8, rows = [-1.5, -.5, .5, 1.5], beads: Bead[] = [];
  for (const x of rows) for (const y of rows) for (const z of rows) {
    const at: Point = [x, y, z], out = [0, 1, 2].filter((i) => abs(at[i]) > 1).map((i) => [0, 1, 2].map((k) => k === i ? Math.sign(at[i]) : 0) as Point);
    if (out.length) beads.push({ at, out, colour: [[[0, 1], [1, 2]], [[1, 2], [2, 0]]][+(x > 0)][+(y > 0)][+(z > 0)] });   // one colour for each block, never the same as its neighbours
  }
  const spin = (p: Point, i: number, a: number) => { const o = [...p] as Point, j = (i + 1) % 3, k = (i + 2) % 3; o[j] = p[j] * cos(a) - p[k] * sin(a); o[k] = p[j] * sin(a) + p[k] * cos(a); return o; };
  const moved = (m: Bead, [i, half]: number[]) => m.at[i] * half > 0;
  const twist = (all: Bead[], move: number[], part: number) => all.map((m): Bead => { const a = move[2] * part * PI / 2; return moved(m, move) ? { at: spin(m.at, move[0], a), out: m.out.map((o) => spin(o, move[0], a)), colour: m.colour } : m; });
  const there = [[1, 1, 1], [0, -1, 1], [2, 1, -1], [1, -1, -1], [0, 1, 1], [2, 1, 1]], moves = [...there, ...[...there].reverse().map(([i, half, way]) => [i, half, -way])];
  const states = [beads]; for (const m of moves) states.push(twist(states[states.length - 1], m, 1));
  const pairs = states.map((all) => all.flatMap((a, i) => all.flatMap((b, j) => j > i && Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1], a.at[2] - b.at[2]) < 1.1 ? [[i, j]] : [])));
  const now = (t: number) => { const c = (t / pace) % (moves.length + 1), k = floor(c), q = smooth((c - k) * 1.4); return k < moves.length ? { k, q, all: twist(states[k], moves[k], q) } : { k: 0, q: 0, all: beads }; };   // rests for a moment when it is back
  const spot = (m: Bead) => m.at.map((c) => c * step) as Point;
  // How much a marble faces the visitor: those on the far side are left out
  const facing = (m: Bead, t: number) => {
    const a = turn(t), see = ([x, y, z]: Point) => { const Z = z * cos(a) - x * sin(a); return [x * cos(a) + z * sin(a), y * cos(tilt) - Z * sin(tilt), Z * cos(tilt) + y * sin(tilt)]; }, p = see(spot(m));
    return max(...m.out.map((o) => { const n = see(o); return n[2] * (near - p[2]) - n[0] * p[0] - n[1] * p[1]; }));
  };
  return {
    turn, tilt,
    at: (t) => {
      const { k, all } = now(t), c = (t / pace) % 1, round = floor(t / pace), move = moves[k];
      const sparks = [...Array(28)].map((_, n): Marble => {   // each one travels within a half, so it is never cut off by a turn
        const [i, j] = pairs[k][(n * 37 + round * 11) % pairs[k].length], a = all[i], b = all[j], on = moved(states[k][i], move) === moved(states[k][j], move) && facing(a, t) > .25 && facing(b, t) > .25;
        return on ? spark(spot(a), spot(b), min(1, max(0, (c - n % 7 * .07) / .55))) : [0, 0, 0, 0, 1];
      });
      return [...all.map((m): Marble => [...spot(m), .086 * smooth(facing(m, t) / .9), m.colour]), ...sparks];
    },
    lines: (t) => {
      const { k, q, all } = now(t), seen = all.map((m) => facing(m, t) > .25), spots = all.map(spot), hold = smooth(max(1 - q * 6, q * 6 - 5));
      return pairs[q < .5 ? k : k + 1].filter(([i, j]) => seen[i] && seen[j]).flatMap(([i, j]): Line[] => {
        const a = spots[i], b = spots[j];
        if (moved(states[k][i], moves[k]) === moved(states[k][j], moves[k])) return [link(a, b)];
        const reach = (from: Point, to: Point) => [0, 1, 2].map((c) => mix(from[c], to[c], hold / 2)) as Point;
        return hold > .02 ? [link(a, reach(a, b)), link(b, reach(b, a))] : [];
      });
    },
  };
};

// A brain seen from the side, as a network: each part has its own colour, and thoughts travel along the links
const brain = (): Figure => {
  const corners = [[-1.05, 0], [-1.03, .28], [-.87, .55], [-.6, .76], [-.25, .87], [.1, .88], [.45, .79], [.75, .6], [.97, .33], [1.05, .03], [.97, -.2], [.78, -.3], [.5, -.3], [.2, -.4], [-.15, -.51], [-.45, -.5], [-.63, -.36], [-.66, -.2], [-.86, -.17]];
  const edge = corners.flatMap((_, i) => {   // a soft curve through the corners
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => corners[(i + k + corners.length) % corners.length]);
    return [...Array(12)].map((_, j) => [0, 1].map((k) => { const s = j / 12; return .5 * (2 * b[k] + (c[k] - a[k]) * s + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * s * s + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * s ** 3); }));
  });
  const inside = (x: number, y: number) => edge.reduce((on, [ax, ay], i) => { const [bx, by] = edge[(i + 1) % edge.length]; return (ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax ? !on : on; }, false);
  const below = (x: number, y: number) => y < -.2 + (x + .66) * .36 && x < .5;   // under the deep fold at the side
  const part = (x: number, y: number) => below(x, y) ? 2 : x < -.05 + y * .25 ? 0 : x < .6 ? 1 : 2;
  const gap = .205, pick = random(11), nodes: Marble[] = [], links: [Marble, Marble][] = [];
  let way = gap; edge.forEach(([x, y], i) => { const [a, b] = edge[(i || edge.length) - 1]; way += i ? Math.hypot(x - a, y - b) : 0; if (way >= gap && (i < edge.length - 6)) { way -= gap; nodes.push([x, y, 0, .07, part(x, y)]); } });
  for (let i = 0; i < 1500; i++) { const x = pick() * 2.2 - 1.1, y = pick() * 1.5 - .55; if (nodes.every((m) => Math.hypot(m[0] - x, m[1] - y) > gap * .95) && inside(x, y)) nodes.push([x, y, (pick() - .5) * .7, .07 + pick() * .01, part(x, y)]); }
  // Neighbours are linked when nothing stands between them, so no links cross
  const join = (set: Marble[], ok: (a: Marble, b: Marble) => boolean) => set.forEach((a, i) => set.slice(i + 1).forEach((b) => {
    const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, r = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2;
    if (r < gap * 1.2 && ok(a, b) && set.every((c) => c === a || c === b || Math.hypot(c[0] - x, c[1] - y) >= r)) links.push([a, b]);
  }));
  join(nodes, (a, b) => inside((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) && (below(a[0], a[1]) === below(b[0], b[1]) || a[0] > .25));
  const small = [[0, 0], ...[...Array(9)].map((_, k) => [cos(k / 9 * TAU) * .29, sin(k / 9 * TAU) * .17])].map(([x, y]): Marble => [.69 + x, -.56 + y, 0, .062, 1]);
  const stem = [[.25, -.55], [.3, -.72], [.35, -.89], [.39, -1.06]].map(([x, y]): Marble => [x, y, 0, .066, 0]);
  join(small, () => true); stem.slice(1).forEach((m, i) => links.push([stem[i], m]));
  const close = (set: Marble[], to: Marble) => set.reduce((a, b) => Math.hypot(a[0] - to[0], a[1] - to[1]) < Math.hypot(b[0] - to[0], b[1] - to[1]) ? a : b);
  links.push([close(nodes, stem[0]), stem[0]], [stem[1], close(small, stem[1])], [close(nodes, small[3]), small[3]]);
  const all = [...nodes, ...small, ...stem], sparks = [...Array(22)].map(() => [floor(pick() * links.length), pick()]);
  return {
    turn: sway(.35, .1), tilt: .08,
    lines: [{ points: [...edge, edge[0]].map(([x, y]) => [x, y, 0]), width: thin, colour: 3 }, ...links.map(([a, b]) => link(a, b))],
    at: (t) => [...all, ...sparks.map(([k, s]) => spark(links[k][0], links[k][1], (t * .28 + s) % 1))],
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
  const n = 23, R = .47, tall = 2.1, all: Marble[] = [], lines: Line[] = [], links: [Marble, Marble][] = [];
  const strand = (side: number, colour: number) => [...Array(n)].map((_, i): Marble => { const a = i / (n - 1) * TAU * 1.5; return [side * R * cos(a), (i / (n - 1) - .5) * tall, side * R * sin(a), .08, colour]; });
  const one = strand(1, 0), two = strand(-1, 1);
  for (const s of [one, two]) { all.push(...s); s.slice(1).forEach((m, i) => links.push([s[i], m])); }
  for (let i = 0; i < n; i += 2) { const a = one[i], b = two[i]; links.push([a, b]); for (const p of [.34, .66]) all.push([mix(a[0], b[0], p), a[1], mix(a[2], b[2], p), .056, 2]); }
  const pick = random(3), sparks = [...Array(20)].map(() => [floor(pick() * (n - 1) * 2), pick()]);
  return {
    turn: (t) => t * .4, tilt: .08, lean: -.3, shade: .75, lines: links.map(([a, b]) => link(a, b)),
    at: (t) => [...all, ...sparks.map(([k, s]) => spark(links[k][0], links[k][1], (t * .28 + s) % 1))],
  };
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

export const figures = { network: network(), cube: cube(), brain: brain(), abacus: abacus(), gears: gears(), helix: helix(), page: page(), marble: marble() };
export type FigureName = keyof typeof figures;

// A marble's colour is one of the ready-made shades: from `a` to `b` (blend), then paler with distance (fog)
export const blends = 6, fogs = 12, hues = colours.length;
export const shade = (a: number, b: number, blend: number, fog: number) => ((a * hues + b) * blends + blend) * fogs + fog;
export const shadeColour = (s: number): RGB => {
  const fog = s % fogs, blend = floor(s / fogs) % blends, pair = floor(s / fogs / blends), ca = colours[floor(pair / hues)], cb = colours[pair % hues];
  return [0, 1, 2].map((c) => mix(mix(ca[c], cb[c], blend / blends), [216, 229, 243][c], fog / (fogs - 1) * .3)) as RGB;
};

export type Ball = { x: number; y: number; r: number; depth: number; shade: number };
export type Stroke = { points: [number, number][]; width: number; colour: RGB; alpha: number };
export type Shadow = { x: number; y: number; r: number; alpha: number };

function smooth(p: number) { p = min(1, max(0, p)); return p * p * (3 - 2 * p); }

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
    strokes.push({ points: l.points.map((s) => { const [x, y, z] = v(s[0], s[1], s[2], l.flat), k = near / (near - z); return [x * k, y * k]; }), width: l.width, colour: colours[l.colour], alpha: smooth(on) });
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
