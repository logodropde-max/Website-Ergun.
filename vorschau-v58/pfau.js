/* v58 = Original v49, nur ohne Pfau und ohne Prozentzaehler: stattdessen steht „ERGUN.“ gross und deutlich in einer Zeile mit „WEBDESIGN“ darunter, danach Flug genau in den Punkt (wie v49). */
(function(){
"use strict";
const clamp01 = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x);
/** Seeded so every mount paints the same train. */
function pplRng(seed) {
    let s = (Math.floor(seed) || 1) >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
/** Smoothstep between a and b. */
function pplSmooth(a, b, x) {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
}
function pplOutQuart(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u * u;
}
// The simulated load surges and stalls like a real one. [time, progress] knots.
const KNOTS = [
    [0, 0],
    [0.14, 0.17],
    [0.3, 0.36],
    [0.4, 0.39],
    [0.66, 0.74],
    [0.78, 0.78],
    [1, 1],
];
/** Simulated progress 0–100 at normalised time t. Monotonic. */
function pplSimulated(t) {
    if (t <= 0)
        return 0;
    if (t >= 1)
        return 100;
    for (let i = 0; i < KNOTS.length - 1; i++) {
        const a = KNOTS[i];
        const b = KNOTS[i + 1];
        if (t <= b[0]) {
            const local = (t - a[0]) / (b[0] - a[0]);
            const eased = 1 - Math.pow(1 - local, 3);
            return (a[1] + (b[1] - a[1]) * eased) * 100;
        }
    }
    return 100;
}
/**
 * The rows of the train, inside out, in units of the clean circle's radius:
 * where each row's quills sit, how long its feathers are, and what kind of
 * feather it carries. Two serrated collar rows, four scalloped rows, two rows
 * of pale halo feathers.
 */
const ROWS = [
    { base: 0.9, len: 0.44, kind: "collar", aspect: 0.36 },
    { base: 1.06, len: 0.6, kind: "collar", aspect: 0.4 },
    { base: 1.3, len: 0.78, kind: "scallop", aspect: 0.5 },
    { base: 1.64, len: 1.0, kind: "scallop", aspect: 0.52 },
    { base: 2.08, len: 1.24, kind: "scallop", aspect: 0.54 },
    { base: 2.62, len: 1.5, kind: "scallop", aspect: 0.54 },
    { base: 3.24, len: 1.78, kind: "halo", aspect: 0.46 },
    { base: 3.9, len: 1.95, kind: "halo", aspect: 0.42 },
];
/** The train's furthest reach, in units of the circle's radius. */
const PPL_REACH = ROWS[ROWS.length - 1].base + ROWS[ROWS.length - 1].len;
/** Row geometry for a density and a spread. Denser trains carry narrower, more numerous feathers. */
function pplRows(density, spread) {
    const s = Math.max(120, Math.min(340, spread || 300));
    const k = density === "sparse" ? 1.32 : density === "lush" ? 0.78 : 1;
    const out = [];
    for (const r of ROWS) {
        const arc = (Math.PI * 2 * (r.base + r.len * 0.6) * s) / 360;
        const count = Math.max(5, Math.round(arc / (r.len * r.aspect * k)) + 1);
        out.push({ base: r.base, len: r.len, kind: r.kind, count, half: (arc / (count - 1)) * 0.5 * 1.38 });
    }
    return out;
}
/** How far row `row` of `rows` has opened at progress p (0–1). Inner rows lead. */
function pplOpen(p, row, rows) {
    const n = Math.max(1, rows);
    const width = 0.26; /* v52: Reihen öffnen nacheinander, jede braucht eigenes Scrollen */
    const start = n > 1 ? ((1 - width) * Math.max(0, Math.min(n - 1, row))) / (n - 1) : 0;
    return pplSmooth(start, start + width, p);
}
/**
 * Lay out every feather: symmetric about straight-up, alternate rows offset by
 * half a feather like scales, sorted back to front (outer rows first, and within
 * a row the lowest feathers under the highest).
 */
function pplBuild(rows, spread, seed) {
    const s = Math.max(120, Math.min(340, spread || 300));
    const out = [];
    for (let r = 0; r < rows.length; r++) {
        const n = rows[r].count;
        const step = s / (n - 1);
        const offset = r % 2 === 1;
        const m = offset ? n - 1 : n;
        for (let k = 0; k < m; k++) {
            const theta = -s / 2 + step * (k + (offset ? 0.5 : 0));
            // Traits come from the mirrored index, so both sides match.
            const j = Math.min(k, m - 1 - k);
            const rng = pplRng(seed * 7919 + r * 131 + j * 17 + 1);
            out.push({
                row: r,
                theta,
                len: rows[r].len * (0.96 + rng() * 0.08),
                variant: Math.floor(rng() * 3),
                phase: rng() * Math.PI * 2,
                tilt: (rng() - 0.5) * 2,
                mirror: theta < 0,
            });
        }
    }
    out.sort((a, b) => (a.row !== b.row ? b.row - a.row : Math.abs(b.theta) - Math.abs(a.theta)));
    return out;
}
/**
 * The angle a feather sits at while the train rises: closed, every feather
 * hangs straight down behind the bird; open, it rests at its own angle.
 */
function pplFan(theta, open) {
    const closed = theta < 0 ? -180 : 180;
    return closed + (theta - closed) * pplOutQuart(open);
}
/** Shortest signed difference between two angles, degrees. */
function pplAngleDiff(a, b) {
    let d = (a - b) % 360;
    if (d > 180)
        d -= 360;
    if (d <= -180)
        d += 360;
    return d;
}
/**
 * The gate: how far the train has rushed toward the viewer at t (0–1), as a
 * scale on the train, and the radius of the window cut in the paper. The
 * window ends past the viewport's corner so the paper leaves entirely.
 */
function pplGate(t, r0, w, h) {
    const k = clamp01(t);
    const need = Math.hypot(w, h) * 0.56;
    const top = Math.max(1.5, need / (r0 * 0.88));
    const e = k * k * (0.3 + 0.7 * k);
    const scale = 1 + (top - 1) * e;
    return { scale, hole: r0 * scale * 0.88 };
}
/**
 * Watercolour edge: split every edge of a closed polygon and nudge the new
 * point by an amount scaled to the edge's length, `depth` times. Layering many
 * such deformations at low alpha is what makes a wash bleed.
 */
function pplDeform(pts, depth, amp, rng) {
    let cur = pts;
    for (let d = 0; d < depth; d++) {
        const next = [];
        for (let i = 0; i < cur.length; i++) {
            const a = cur[i];
            const b = cur[(i + 1) % cur.length];
            next.push(a);
            const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
            const g = (rng() + rng() + rng() - 1.5) * amp * len;
            const ang = rng() * Math.PI * 2;
            next.push([(a[0] + b[0]) / 2 + Math.cos(ang) * g, (a[1] + b[1]) / 2 + Math.sin(ang) * g]);
        }
        cur = next;
    }
    return cur;
}
/** Hex (#rgb, #rrggbb) or rgb()/rgba() → [r, g, b], or a fallback. */
function pplHex(color, fallback) {
    const s = (color || "").trim();
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
    if (m) {
        const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    const r = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(s);
    if (r)
        return [+r[1], +r[2], +r[3]];
    return fallback;
}
/** Mix two colours, t from a to b, returning rgb(). */
function pplMix(a, b, t) {
    const x = pplHex(a, [128, 128, 128]);
    const y = pplHex(b, [128, 128, 128]);
    const k = clamp01(t);
    return "rgb(" + Math.round(x[0] + (y[0] - x[0]) * k) + "," + Math.round(x[1] + (y[1] - x[1]) * k) + "," + Math.round(x[2] + (y[2] - x[2]) * k) + ")";
}
/** A colour with alpha, as rgba(). */
function pplRgba(color, alpha) {
    const c = pplHex(color, [128, 128, 128]);
    return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + clamp01(alpha) + ")";
}
/** Perceived lightness 0–255, to pick type and shading against the paper. */
function pplLuma(color) {
    const c = pplHex(color, [128, 128, 128]);
    return c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114;
}
// #endregion
/** A small tile of grey noise, multiplied over the washes for granulation. */
function paintNoise(rng) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    if (!ctx)
        return c;
    const img = ctx.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) {
        const v = 175 + Math.floor(Math.pow(rng(), 0.7) * 80);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
}
/**
 * A graded wash: deformed layers filled with an elliptical gradient centred at
 * (fx, fy) with radii (rx, ry), so the colour runs smoothly from the middle out
 * and only the outer edge bleeds.
 */
function gradWash(ctx, base, rng, stops, alpha, layers, amp, fx, fy, rx, ry) {
    const k = rx / ry;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(k, 1);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, ry);
    for (const st of stops)
        g.addColorStop(st[0], st[1]);
    ctx.fillStyle = g;
    ctx.globalAlpha = alpha;
    for (let l = 0; l < layers; l++) {
        const poly = pplDeform(base, 4, amp * (0.55 + rng() * 0.9), rng);
        ctx.beginPath();
        for (let i = 0; i < poly.length; i++) {
            const x = (poly[i][0] - fx) / k;
            const y = poly[i][1] - fy;
            if (i)
                ctx.lineTo(x, y);
            else
                ctx.moveTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
}
/** Fill `layers` deformations of a polygon at low alpha, scaled about (fx, fy): one watercolour wash. */
function wash(ctx, base, rng, color, alpha, layers, amp, scale, fx, fy) {
    ctx.fillStyle = pplRgba(color, alpha);
    for (let l = 0; l < layers; l++) {
        const poly = pplDeform(base, 4, amp * (0.55 + rng() * 0.9), rng);
        ctx.beginPath();
        for (let i = 0; i < poly.length; i++) {
            const x = fx + (poly[i][0] - fx) * scale;
            const y = fy + (poly[i][1] - fy) * scale;
            if (i)
                ctx.lineTo(x, y);
            else
                ctx.moveTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }
}
function tracePath(ctx, pts) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
        if (i)
            ctx.lineTo(pts[i][0], pts[i][1]);
        else
            ctx.moveTo(pts[i][0], pts[i][1]);
    }
    ctx.closePath();
}
/** A teardrop pointing up, centred at (x, y). */
function teardrop(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.moveTo(x, y - h * 0.62);
    ctx.bezierCurveTo(x + w * 0.56, y - h * 0.22, x + w * 0.62, y + h * 0.38, x, y + h * 0.38);
    ctx.bezierCurveTo(x - w * 0.62, y + h * 0.38, x - w * 0.56, y - h * 0.22, x, y - h * 0.62);
    ctx.closePath();
}
/** The colours a row's feathers are painted in. */
function lookFor(kind, row, rows, c, ornament, variant) {
    if (kind === "collar") {
        return {
            kind,
            rim: c.edge,
            band: pplMix(c.rim, c.body, 0.35),
            mid: c.body,
            core: pplMix(c.body, c.core, row === 0 ? 0.2 : 0.42),
            tip: c.tip,
            tipAlpha: 0.13,
            glitter: 0.3,
            strands: false,
            eye: false,
            beads: false,
        };
    }
    if (kind === "halo") {
        const coral = ornament && variant === 2;
        return {
            kind,
            rim: coral ? c.accent : c.haloRim,
            band: pplMix(coral ? c.accent : c.haloRim, c.halo, 0.5),
            mid: c.halo,
            core: pplMix(c.halo, c.core, 0.32),
            tip: coral ? pplMix(c.accent, c.tip, 0.3) : c.edge,
            tipAlpha: 0.06,
            glitter: 0.9,
            strands: true,
            eye: false,
            beads: ornament,
        };
    }
    // Scalloped rows warm outward: the inner ones green, the outer ones chartreuse.
    const k = clamp01((row - 2) / Math.max(1, rows - 5));
    return {
        kind,
        rim: c.edge,
        band: c.rim,
        mid: pplMix(c.body, c.rim, 0.12 - k * 0.12),
        core: pplMix(c.body, c.core, 0.45 + 0.55 * k),
        tip: c.tip,
        tipAlpha: 0.12,
        glitter: 0.55 + 0.45 * k,
        strands: false,
        eye: ornament,
        beads: false,
    };
}
/** One feather, painted upright: quill at the bottom, tip at the top. */
function paintFeather(half, len, look, c, px, noise, rng, dark) {
    const W = half * px;
    const L = len * px;
    const collar = look.kind === "collar";
    const halo = look.kind === "halo";
    const padX = Math.ceil(W * 0.45 + 6);
    const padTop = Math.ceil(halo ? L * 0.3 : L * 0.18 + 6);
    const padBot = Math.ceil(collar ? L * 0.35 : 6);
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(W * 2 + padX * 2);
    canvas.height = Math.ceil(L + padTop + padBot);
    const ox = canvas.width / 2;
    const oy = canvas.height - padBot;
    const ctx = canvas.getContext("2d");
    if (!ctx)
        return { canvas, px, ox, oy };
    ctx.lineCap = "round";
    const lw = Math.max(0.5, px / 150);
    // Shape: narrow at the quill, widest past the middle, a soft ogive at the tip.
    const k1 = collar ? 1.2 : 1.4;
    const k2 = collar ? 1.0 : 0.72;
    const bow = (rng() - 0.5) * W * 0.3;
    const sx = (u) => ox + bow * 4 * u * (1 - u);
    const sy = (u) => oy - L * u;
    const hw = (u) => W * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(clamp01(u), k1))), k2);
    const outline = [];
    const N = 20;
    for (let i = 0; i <= N; i++)
        outline.push([sx(i / N) + hw(i / N), sy(i / N)]);
    for (let i = N - 1; i >= 1; i--)
        outline.push([sx(i / N) - hw(i / N), sy(i / N)]);
    const base = pplDeform(outline, 1, 0.08, rng);
    // The wash: warm core, through the body and the bright band, out to the rim.
    const a = dark ? 1.15 : 1;
    const gx = sx(0.56);
    const gy = sy(0.56);
    const stops = halo
        ? [
            [0, pplRgba(look.core, 1)],
            [0.42, pplRgba(look.mid, 1)],
            [0.72, pplRgba(look.band, 1)],
            [1, pplRgba(look.rim, 1)],
        ]
        : [
            [0, pplRgba(look.core, 1)],
            [0.4, pplRgba(look.core, 1)],
            [0.6, pplRgba(look.mid, 1)],
            [0.78, pplRgba(look.band, 1)],
            [0.92, pplRgba(look.rim, 1)],
            [1, pplRgba(pplMix(look.rim, look.tip, 0.5), 1)],
        ];
    gradWash(ctx, base, rng, stops, (halo ? 0.085 : 0.1) * a, 11, 0.42, gx, gy, W * 1.02, L * 0.6);
    // A second, smaller bloom of the core colour, for depth.
    gradWash(ctx, base.map((p) => [gx + (p[0] - gx) * 0.62, gy + (p[1] - gy) * 0.6]), rng, [[0, pplRgba(look.core, 1)], [1, pplRgba(look.core, 0)]], 0.08 * a, 5, 0.5, gx, sy(0.6), W * 0.7, L * 0.38);
    // Pigment pooled at the tip, drawn out past it in a dark point: the crown
    // spikes that poke out between the feathers of the row beyond.
    const spike = [];
    const spikeW = W * (collar ? 0.26 : halo ? 0.07 : 0.17);
    const sp = (u) => (u < 0.93 ? Math.sin((Math.PI / 2) * ((u - 0.84) / 0.09)) : Math.pow(1 - (u - 0.93) / 0.2, 1.5));
    for (let i = 0; i <= 14; i++) {
        const u = 0.84 + (0.29 * i) / 14;
        spike.push([sx(Math.min(1, u)) + spikeW * sp(u), oy - L * u]);
    }
    for (let i = 13; i >= 1; i--) {
        const u = 0.84 + (0.29 * i) / 14;
        spike.push([sx(Math.min(1, u)) - spikeW * sp(u), oy - L * u]);
    }
    wash(ctx, spike, rng, look.tip, look.tipAlpha, 7, 0.28, 1, sx(1), sy(1));
    // The rim darkens toward the tip as the pigment runs there.
    gradWash(ctx, base, rng, [[0, pplRgba(look.tip, 0.9)], [1, pplRgba(look.tip, 0)]], look.tipAlpha * 0.35, 4, 0.4, sx(1), sy(0.98), W * 0.9, L * 0.28);
    if (collar) {
        // And at the base, round the circle.
        wash(ctx, base, rng, look.tip, 0.08, 6, 0.4, 0.36, sx(0), sy(0));
    }
    ctx.save();
    tracePath(ctx, base);
    ctx.clip();
    // Wet edge: colour that crept to the margin while the wash dried.
    for (let i = 0; i < 3; i++) {
        tracePath(ctx, pplDeform(base, 2, 0.25, rng));
        ctx.strokeStyle = pplRgba(halo ? look.rim : pplMix(look.rim, look.tip, 0.3), halo ? 0.1 : 0.12);
        ctx.lineWidth = W * (0.05 + i * 0.05);
        ctx.stroke();
    }
    // Dry-brush streaks running from the quill out to the edge.
    const streaks = Math.floor(W * (halo ? 2.2 : 1.6));
    for (let i = 0; i < streaks; i++) {
        const side = rng() < 0.5 ? -1 : 1;
        const u1 = 0.3 + 0.7 * Math.pow(rng(), 0.7);
        const ex = sx(u1) + side * hw(u1) * (0.55 + 0.5 * rng());
        const ey = sy(u1);
        const bx = sx(0.04) + side * W * 0.06 * rng();
        const by = sy(0.04 + 0.1 * rng());
        const light = rng() < (halo ? 0.62 : 0.5);
        ctx.strokeStyle = light ? "rgba(255,255,255," + (0.08 + rng() * (dark ? 0.1 : 0.22)) + ")" : pplRgba(halo ? look.rim : look.band, 0.05 + rng() * 0.12);
        ctx.lineWidth = lw * (0.6 + rng() * 1.1);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + (ex - bx) * 0.2, by + (ey - by) * 0.6, ex, ey);
        ctx.stroke();
    }
    // Granulation.
    const pat = ctx.createPattern(noise, "repeat");
    if (pat) {
        ctx.globalCompositeOperation = "multiply";
        ctx.globalAlpha = dark ? 0.1 : 0.16;
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
    }
    // Glitter in the warm part of the feather.
    const flecks = Math.floor(((W * L) / 160) * look.glitter);
    for (let i = 0; i < flecks; i++) {
        const u = 0.22 + 0.7 * rng();
        const x = sx(u) + (rng() * 2 - 1) * hw(u) * 0.78;
        const y = sy(u);
        const r = lw * (0.35 + 0.9 * rng() * rng());
        ctx.fillStyle = rng() < 0.7 ? pplRgba(pplMix(c.glitter, "#ffffff", rng() * 0.4), 0.45 + rng() * 0.5) : "rgba(255,255,255," + (0.5 + rng() * 0.4) + ")";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
    // Serrations round the circle: dark barbs poking inward past the quill.
    if (collar) {
        const barbs = Math.floor(W * 0.7);
        for (let i = 0; i < barbs; i++) {
            const x = sx(0.05) + (rng() * 2 - 1) * W * 0.55;
            const y = sy(0.06 + rng() * 0.12);
            const l = L * (0.1 + rng() * 0.22);
            ctx.strokeStyle = pplRgba(pplMix(c.tip, c.edge, rng() * 0.5), 0.25 + rng() * 0.4);
            ctx.lineWidth = lw * (0.6 + rng() * 1.2);
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.quadraticCurveTo(x + (x - ox) * 0.2, y + l * 0.5, x + (x - ox) * 0.35 + (rng() - 0.5) * l * 0.3, y + l);
            ctx.stroke();
        }
    }
    // Fibres past the edge toward the tip, where a wash feathers out into the paper.
    if (look.strands) {
        const hairs = Math.floor(W * 1.2);
        for (let i = 0; i < hairs; i++) {
            const u = 0.45 + Math.pow(rng(), 0.55) * 0.55;
            const side = rng() < 0.5 ? -1 : 1;
            const x0 = sx(u) + side * hw(u) * (0.75 + 0.2 * rng());
            const y0 = sy(u);
            const out = W * (0.06 + rng() * 0.22) * (0.4 + (1 - u));
            const up = L * (0.02 + rng() * 0.12) * u;
            ctx.strokeStyle = rng() < 0.45 ? "rgba(255,255,255," + (0.25 + rng() * 0.4) + ")" : pplRgba(look.rim, 0.12 + rng() * 0.26);
            ctx.lineWidth = lw * (0.5 + rng() * 0.9);
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.quadraticCurveTo(x0 + side * out * 0.4, y0 - up * 0.7, x0 + side * out, y0 - up);
            ctx.stroke();
        }
    }
    // Ornament: a painted eye-spot and a string of beads.
    if (look.eye) {
        const ex = sx(0.66);
        const ey = sy(0.66);
        const ew = W * 0.62;
        const eh = ew * 1.55;
        const layer = (s, col, al) => {
            for (let i = 0; i < 2; i++) {
                teardrop(ctx, ex + (rng() - 0.5) * ew * 0.03, ey + (rng() - 0.5) * eh * 0.03 + eh * (1 - s) * 0.1, ew * s, eh * s);
                ctx.fillStyle = pplRgba(col, al);
                ctx.fill();
            }
        };
        layer(1, c.body, 0.55);
        layer(0.8, c.accent, 0.6);
        layer(0.64, c.rim, 0.7);
        layer(0.42, c.tip, 0.75);
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.beginPath();
        ctx.arc(ex - ew * 0.06, ey - eh * 0.06, Math.max(0.8, ew * 0.06), 0, Math.PI * 2);
        ctx.fill();
    }
    if (look.beads) {
        const spacing = Math.max(5, W * 0.2);
        for (let side = -1; side <= 1; side += 2) {
            let acc = 0;
            let prev = [sx(0.25), sy(0.25)];
            for (let i = 1; i <= 160; i++) {
                const u = 0.25 + (0.72 * i) / 160;
                const p = [sx(u) + side * hw(u) * 0.82, sy(u)];
                acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
                prev = p;
                if (acc < spacing)
                    continue;
                acc = 0;
                ctx.fillStyle = pplRgba(look.rim, 0.85);
                ctx.beginPath();
                ctx.arc(p[0], p[1], Math.max(1, W * 0.032), 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "rgba(255,255,255,0.95)";
                ctx.beginPath();
                ctx.arc(p[0], p[1], Math.max(0.6, W * 0.017), 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
    return { canvas, px, ox, oy };
}
/** The bird, painted in circle-radius units with (0, 0) at the circle's centre. */
function paintBird(c, px, noise, rng, dark) {
    const X0 = -0.75;
    const X1 = 0.75;
    const Y0 = -0.2;
    const Y1 = 2.6;
    const pad = 4;
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil((X1 - X0) * px + pad * 2);
    canvas.height = Math.ceil((Y1 - Y0) * px + pad * 2);
    const X = (x) => pad + (x - X0) * px;
    const Y = (y) => pad + (y - Y0) * px;
    const ox = X(0);
    const oy = Y(0);
    const ctx = canvas.getContext("2d");
    if (!ctx)
        return { canvas, px, ox, oy };
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const lw = Math.max(0.5, px / 150);
    const white = dark ? pplMix(c.paper, "#ffffff", 0.78) : "#ffffff";
    // Train coverts trailing down from the body, melting into the paper.
    for (let i = 0; i < 7; i++) {
        const t = (i / 6) * 2 - 1;
        const ang = t * 0.5;
        const L = 0.55 + (1 - Math.abs(t)) * 0.35;
        const W = 0.11;
        const x0 = 0.02 + t * 0.08;
        const y0 = 1.45;
        const pts = [];
        for (let j = 0; j <= 12; j++) {
            const u = j / 12;
            const hw = W * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.2)), 0.7);
            pts.push([x0 + Math.sin(ang) * L * u + Math.cos(ang) * hw, y0 + Math.cos(ang) * L * u - Math.sin(ang) * hw]);
        }
        for (let j = 11; j >= 1; j--) {
            const u = j / 12;
            const hw = W * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.2)), 0.7);
            pts.push([x0 + Math.sin(ang) * L * u - Math.cos(ang) * hw, y0 + Math.cos(ang) * L * u + Math.sin(ang) * hw]);
        }
        const base = pts.map((p) => [X(p[0]), Y(p[1])]);
        wash(ctx, base, rng, c.haloRim, 0.05, 5, 0.35, 1, X(x0), Y(y0 + 0.4));
        wash(ctx, base, rng, white, 0.12, 5, 0.35, 0.75, X(x0), Y(y0 + 0.3));
    }
    // Body: a white breast with blue in its shadows.
    const body = [];
    const BN = 16;
    const bhw = (u) => 0.27 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 0.78))), 0.62);
    for (let i = 0; i <= BN; i++)
        body.push([X(0.03 + bhw(i / BN)), Y(0.8 + (i / BN) * 1.0)]);
    for (let i = BN - 1; i >= 1; i--)
        body.push([X(0.03 - bhw(i / BN) * 0.92), Y(0.8 + (i / BN) * 1.0)]);
    const bodyBase = pplDeform(body, 1, 0.08, rng);
    wash(ctx, bodyBase, rng, white, 0.2, 10, 0.5, 1.05, X(0.03), Y(1.3));
    wash(ctx, bodyBase, rng, white, 0.25, 6, 0.4, 0.8, X(0.03), Y(1.2));
    wash(ctx, bodyBase, rng, c.haloRim, 0.04, 6, 0.5, 0.75, X(0.2), Y(1.45));
    wash(ctx, bodyBase, rng, c.bird, 0.05, 6, 0.5, 0.3, X(0.03), Y(0.84));
    ctx.save();
    tracePath(ctx, bodyBase);
    ctx.clip();
    for (let i = 0; i < 70; i++) {
        const x = 0.03 + (rng() * 2 - 1) * 0.24;
        const y = 0.9 + rng() * 0.8;
        const l = 0.08 + rng() * 0.16;
        ctx.strokeStyle = rng() < 0.5 ? pplRgba(c.haloRim, 0.1 + rng() * 0.14) : "rgba(255,255,255," + (0.3 + rng() * 0.4) + ")";
        ctx.lineWidth = lw * (0.6 + rng());
        ctx.beginPath();
        ctx.moveTo(X(x), Y(y));
        ctx.quadraticCurveTo(X(x + (x - 0.03) * 0.15), Y(y + l * 0.5), X(x + (x - 0.03) * 0.3), Y(y + l));
        ctx.stroke();
    }
    ctx.restore();
    // Wing shoulders: short blue-green strokes where the neck meets the body.
    for (let i = 0; i < 40; i++) {
        const side = rng() < 0.5 ? -1 : 1;
        const x = 0.03 + side * (0.06 + rng() * 0.14);
        const y = 0.92 + rng() * 0.28;
        const l = 0.05 + rng() * 0.08;
        ctx.strokeStyle = pplRgba(rng() < 0.6 ? c.bird : c.rim, 0.12 + rng() * 0.22);
        ctx.lineWidth = lw * (0.8 + rng());
        ctx.beginPath();
        ctx.moveTo(X(x), Y(y));
        ctx.lineTo(X(x + side * l * 0.35), Y(y + l));
        ctx.stroke();
    }
    // Neck: a slender S, cobalt, lit along the front.
    const P = [
        [0.0, 0.36],
        [-0.1, 0.6],
        [0.08, 0.8],
        [0.03, 1.02],
    ];
    const bez = (t, i) => {
        const u = 1 - t;
        return u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i];
    };
    const neckW = (t) => 0.04 + 0.075 * Math.pow(t, 1.7);
    const neckSide = (shift, widthK) => {
        const left = [];
        const right = [];
        for (let i = 0; i <= 24; i++) {
            const t = i / 24;
            const x = bez(t, 0);
            const y = bez(t, 1);
            const dx = bez(Math.min(1, t + 0.01), 0) - bez(Math.max(0, t - 0.01), 0);
            const dy = bez(Math.min(1, t + 0.01), 1) - bez(Math.max(0, t - 0.01), 1);
            const n = Math.hypot(dx, dy) || 1;
            const nx = dy / n;
            const ny = -dx / n;
            const w = neckW(t);
            const cxp = x + nx * w * shift;
            const cyp = y + ny * w * shift;
            left.push([X(cxp - nx * w * widthK), Y(cyp - ny * w * widthK)]);
            right.push([X(cxp + nx * w * widthK), Y(cyp + ny * w * widthK)]);
        }
        return right.concat(left.reverse());
    };
    const neck = neckSide(0, 1);
    wash(ctx, neck, rng, c.bird, 0.3, 7, 0.08, 1, X(0), Y(0.7));
    wash(ctx, neckSide(-0.45, 0.45), rng, pplMix(c.bird, c.rim, 0.55), 0.14, 5, 0.1, 1, X(0), Y(0.7));
    wash(ctx, neckSide(0.55, 0.4), rng, pplMix(c.bird, c.tip, 0.6), 0.16, 5, 0.1, 1, X(0), Y(0.7));
    ctx.save();
    tracePath(ctx, neck);
    ctx.clip();
    for (let i = 0; i < 90; i++) {
        const t = rng();
        const x = bez(t, 0) + (rng() - 0.5) * neckW(t) * 1.6;
        const y = bez(t, 1);
        ctx.strokeStyle = pplRgba(rng() < 0.6 ? pplMix(c.bird, c.rim, 0.6) : pplMix(c.bird, c.tip, 0.5), 0.3 + rng() * 0.3);
        ctx.lineWidth = lw * 0.8;
        ctx.beginPath();
        ctx.arc(X(x), Y(y), lw * (2 + rng() * 2), 0.2, Math.PI - 0.2);
        ctx.stroke();
    }
    ctx.restore();
    // Head.
    const head = [];
    for (let i = 0; i < 22; i++) {
        const a = (i / 22) * Math.PI * 2;
        head.push([X(-0.005 + Math.cos(a) * 0.085), Y(0.305 + Math.sin(a) * 0.072)]);
    }
    wash(ctx, head, rng, c.bird, 0.34, 7, 0.08, 1, X(0), Y(0.3));
    wash(ctx, head, rng, pplMix(c.bird, c.rim, 0.5), 0.12, 4, 0.1, 0.6, X(-0.03), Y(0.28));
    // The white stripes above and below the eye.
    ctx.strokeStyle = pplRgba(white, 0.92);
    ctx.lineWidth = Math.max(0.8, px * 0.012);
    ctx.beginPath();
    ctx.moveTo(X(-0.074), Y(0.29));
    ctx.quadraticCurveTo(X(-0.03), Y(0.268), X(0.03), Y(0.29));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(X(-0.07), Y(0.327));
    ctx.quadraticCurveTo(X(-0.02), Y(0.345), X(0.03), Y(0.33));
    ctx.stroke();
    ctx.fillStyle = pplMix(c.tip, "#000000", 0.4);
    ctx.beginPath();
    ctx.arc(X(-0.035), Y(0.304), Math.max(1, px * 0.016), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    ctx.arc(X(-0.039), Y(0.299), Math.max(0.5, px * 0.005), 0, Math.PI * 2);
    ctx.fill();
    // Beak.
    ctx.fillStyle = pplMix(c.glitter, c.ink, 0.5);
    ctx.beginPath();
    ctx.moveTo(X(-0.078), Y(0.296));
    ctx.quadraticCurveTo(X(-0.13), Y(0.302), X(-0.168), Y(0.318));
    ctx.quadraticCurveTo(X(-0.13), Y(0.328), X(-0.076), Y(0.33));
    ctx.closePath();
    ctx.fill();
    // Crest: a fan of fine shafts, each tipped with a small plume.
    for (let j = 0; j < 7; j++) {
        const a = ((-34 + j * 10.5) * Math.PI) / 180;
        const l = 0.17 + 0.03 * Math.sin(j * 1.7);
        const bx = 0.0;
        const by = 0.245;
        const tx = bx + Math.sin(a) * l;
        const ty = by - Math.cos(a) * l;
        ctx.strokeStyle = pplRgba(pplMix(c.bird, c.tip, 0.5), 0.85);
        ctx.lineWidth = Math.max(0.6, px * 0.0055);
        ctx.beginPath();
        ctx.moveTo(X(bx), Y(by));
        ctx.quadraticCurveTo(X(bx + Math.sin(a) * l * 0.5), Y(by - Math.cos(a) * l * 0.55), X(tx), Y(ty));
        ctx.stroke();
        ctx.save();
        ctx.translate(X(tx), Y(ty));
        ctx.rotate(a);
        // A tiny fan of barbs rather than a bead.
        for (let b = -2; b <= 2; b++) {
            ctx.strokeStyle = pplRgba(b === 0 ? pplMix(c.bird, c.rim, 0.4) : c.bird, 0.9);
            ctx.lineWidth = Math.max(0.6, px * 0.006);
            ctx.beginPath();
            ctx.moveTo(0, px * 0.008);
            ctx.lineTo(b * px * 0.007, -px * 0.022);
            ctx.stroke();
        }
        ctx.restore();
    }
    // Granulation over the bird's blues.
    const pat = ctx.createPattern(noise, "repeat");
    if (pat) {
        ctx.globalCompositeOperation = "source-atop";
        ctx.globalAlpha = dark ? 0.05 : 0.08;
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
    }
    return { canvas, px, ox, oy };
}
(function () {
    const C = { paper: "#ffffff", ink: "#141c2b", core: "#dfe35b", body: "#3fae6a", rim: "#2db4d8", edge: "#1d5cd2", tip: "#0b2687", halo: "#f8f3d2", haloRim: "#78b4ec", glitter: "#e8bd52", bird: "#1b4cc0", accent: "#3aa8c8", glow: "#ffffff" };
    const SEED = 3, SPREAD = 300;
    const k01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const rows = pplRows("full", SPREAD);
    const feathers = pplBuild(rows, SPREAD, SEED);
    const nf = feathers.length;
    const fc = new Float32Array(nf), fs = new Float32Array(nf), fbx = new Float32Array(nf), fby = new Float32Array(nf), fk = new Float32Array(nf), fa = new Float32Array(nf);
    const rowIdx = rows.map(() => []);
    for (let i = 0; i < nf; i++)
        rowIdx[feathers[i].row].push(i);
    let rowCache = [], rowHalf = [], rowScale = [];
    const srng = pplRng(SEED * 31 + 5);
    const sparkF = [], sparkU = [], sparkL = [], sparkP = [], sparkS = [], sparkZ = [];
    for (let i = 0; i < nf; i++) {
        const f = feathers[i];
        if (f.row < 1)
            continue;
        const n = rows[f.row].kind === "halo" ? 3 : 2;
        for (let j = 0; j < n; j++) {
            sparkF.push(i);
            sparkU.push(0.3 + srng() * 0.62);
            sparkL.push((srng() * 2 - 1) * 0.62);
            sparkP.push(srng() * Math.PI * 2);
            sparkS.push(0.0011 + srng() * 0.0024);
            sparkZ.push(0.6 + srng() * 0.9);
        }
    }
    const noise = paintNoise(pplRng(SEED + 11));
    let paint = null;
    let ringA, ringK, buehneRef = null, altRef = null, root, canvas, ctx, zahl, regel;
    let w = 1, h = 1, dpr = 1, cx = 0, cy = 0, r0 = 60, paper = null, textCy = 0, textRx = 0, textRy = 0;
    let lean = 0, leanT = 0, parX = 0, parY = 0, parXT = 0, parYT = 0, pointer = null;
    let pS = 0, hS = 0, gS = 0, gebaut = false, altW = 0, altH = 0, tMax = 0, elter = null;
    /* v52: mehr Scrollweg im Hero, damit der Pfau Feder für Feder mit dem Scrollen kommt */
    (function () { const st = document.createElement("style"); st.textContent = "html body .ac-hero{height:calc(var(--h) * 5.1)!important}.pfau-titel span{transform:none!important;transition:none!important}.pfau .pfau-sub{transition:none!important;color:#0b0d12;font-size:11px;font-weight:600}"; document.head.appendChild(st);
        const auf = () => { try { window.ScrollTrigger && window.ScrollTrigger.refresh(); } catch (e) { } }; setTimeout(auf, 60); addEventListener("load", auf); })();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function paintAll() {
        const want = Math.round(r0 * Math.max(1.5, dpr * 1.25));
        if (paint && paint.px >= want * 0.8 && paint.px <= want * 1.6)
            return;
        const out = [];
        for (let r = 0; r < rows.length; r++) {
            out[r] = [];
            for (let v = 0; v < 3; v++) {
                const rng = pplRng(SEED * 1013 + r * 97 + v * 7 + 5);
                const look = lookFor(rows[r].kind, r, rows.length, C, false, v);
                out[r][v] = paintFeather(rows[r].half, rows[r].len, look, C, want, noise, rng, false);
            }
        }
        paint = { px: want, feathers: out, bird: paintBird(C, want, noise, pplRng(SEED * 17 + 3), false) };
        rowCache = [];
    }
    function buildRow(r) {
        if (!paint)
            return;
        const half = (rows[r].base + rows[r].len * 1.42) * r0, cs = Math.min(dpr, 1.5), size = Math.ceil(half * 2 * cs);
        const cv = document.createElement("canvas");
        cv.width = size;
        cv.height = size;
        const g = cv.getContext("2d");
        if (!g)
            return;
        for (const i of rowIdx[r]) {
            const f = feathers[i], sp = paint.feathers[r][f.variant], rad = ((f.theta + f.tilt) * Math.PI) / 180, co = Math.cos(rad), sn = Math.sin(rad);
            const kk = (r0 * (f.len / rows[r].len)) / sp.px, baseR = rows[r].base * r0, m = f.mirror ? -1 : 1;
            g.setTransform(cs * kk * co * m, cs * kk * sn * m, -cs * kk * sn, cs * kk * co, cs * (half + sn * baseR), cs * (half - co * baseR));
            g.drawImage(sp.canvas, -sp.ox, -sp.oy);
        }
        rowCache[r] = cv;
        rowHalf[r] = half;
        rowScale[r] = cs;
    }
    function layout() {
        w = innerWidth;
        h = innerHeight;
        dpr = Math.min(devicePixelRatio || 1, 1.5); /* v53: weniger Pixel je Bild = flüssiger */
        rowCache = [];
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        const textH = Math.min(170, h * 0.2), top = Math.max(10, h * 0.03), avail = Math.max(120, h - textH - top);
        /* v56: Rad füllt das ganze Bild – reicht bis in die Ecken, Mitte leicht unter der Bildmitte */
        /* v57: ganzes Rad auf einem Bildschirm (alle Federn sichtbar) */
        cx = w / 2;
        cy = h * 0.56;
        const R = Math.min(w * 0.47, h * 0.44);
        r0 = R / PPL_REACH;
        const pb = Math.max(18, Math.min(48, h * 0.045));
        root.style.setProperty("--ppl-poster-bottom", pb + "px");
        textCy = h - pb - textH * 0.5;
        textRx = Math.min(w * 0.42, 420);
        textRy = 0; /* v57: ERGUN. steht im Kreis, kein Lichtfleck unten mehr */
        paper = document.createElement("canvas");
        paper.width = canvas.width;
        paper.height = canvas.height;
        const p = paper.getContext("2d");
        if (p) {
            p.setTransform(dpr, 0, 0, dpr, 0, 0);
            p.fillStyle = C.paper;
            p.fillRect(0, 0, w, h);
            const sun = p.createRadialGradient(cx, cy, r0 * 0.6, cx, cy, r0 * 1.5);
            sun.addColorStop(0, pplRgba(C.glow, 1));
            sun.addColorStop(0.55, pplRgba(C.glow, 0.7));
            sun.addColorStop(1, pplRgba(C.glow, 0));
            p.fillStyle = sun;
            p.fillRect(0, 0, w, h);
            const pat = p.createPattern(noise, "repeat");
            if (pat) {
                p.globalCompositeOperation = "multiply";
                p.globalAlpha = 0.035;
                p.fillStyle = pat;
                p.fillRect(0, 0, w, h);
                p.globalCompositeOperation = "source-over";
                p.globalAlpha = 1;
            }
        }
        if (gebaut)
            paintAll();
    }
    /* v58: Himmel ueber den Wolken statt reinem Weiss – zartes Blau oben, Wolken unten, die beim Scrollen weiter aufsteigen */
    const _m = matchMedia("(pointer: coarse), (max-width: 820px)").matches ? "-m" : "";
    const wolkeA = new Image(), wolkeB = new Image();
    wolkeA.src = "bilder/berg/wolke-vorn3" + _m + ".webp"; wolkeB.src = "bilder/berg/wolke-mitte2" + _m + ".webp";
    let wolkeBoden = null;
    function himmel(t, now) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#a8c8ea"); g.addColorStop(0.45, "#d3e3f3"); g.addColorStop(0.8, "#eaf1f8"); g.addColorStop(1, "#f4f7fb");
        ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        const k = Math.min(3.5, Math.max(0, t - 1.85)), drift = reduced ? 0 : Math.sin(now / 9000) * w * 0.02;
        /* mittlere Schicht: ruhig, leicht durchsichtig, hinter dem Wolkenmeer */
        if (wolkeB.complete && wolkeB.naturalWidth) { const cw = w * 1.9, ch = cw * wolkeB.naturalHeight / wolkeB.naturalWidth, y = h * 0.6 - k * h * 0.045;
            ctx.globalAlpha = 0.6; ctx.drawImage(wolkeB, w / 2 - cw / 2 - drift, y, cw, ch); }
        /* Wolkenmeer vorne: bis ganz unten dicht, steigt mit dem Scrollen weiter auf */
        if (wolkeA.complete && wolkeA.naturalWidth) { const cw = Math.max(w * 2.2, h * 0.62 * wolkeA.naturalWidth / wolkeA.naturalHeight), ch = cw * wolkeA.naturalHeight / wolkeA.naturalWidth, y = h * 0.68 - k * h * 0.07; /* reicht immer bis ganz unten */
            ctx.globalAlpha = 1; ctx.drawImage(wolkeA, w / 2 - cw / 2 + drift, y, cw, ch); }
        ctx.globalAlpha = 1;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    function bau() {
        if (!document.querySelector(".ac-hero-stage"))
            return false;
        root = document.createElement("div");
        root.className = "pfau";
        root.setAttribute("aria-hidden", "true");
        canvas = document.createElement("canvas");
        root.appendChild(canvas);
        /* Große Prozentzahl über dem Pfau, läuft weiter bis 100 – bei 100 ist das Rad fertig */
        const tl = document.createElement("div");
        tl.className = "pfau-gross";
        tl.innerHTML = '<span class="pfau-label">Ihre Website</span><span class="pfau-zahl">40<small>%</small></span><span class="pfau-regel"><i></i></span>';
        const tr = document.createElement("div");
        const poster = document.createElement("div");
        poster.className = "pfau-poster";
        poster.innerHTML = '<p class="pfau-titel">' + "ERGUN.".split("").map((c, i) => '<span style="--i:' + i + '">' + c + "</span>").join("") + '</p><p class="pfau-sub">WEBDESIGN</p>';
        root.appendChild(poster);
        /* v49r: der Pfau liegt in der Hero-Bühne unter der Prozentanzeige – so bleibt es dieselbe Anzeige wie bei den Wolken */
        const buehne = document.querySelector(".ac-hero-stage");
        const alt = buehne && buehne.querySelector(".ac-alt-cap");
        if (buehne && alt)
            buehne.insertBefore(root, alt);
        else
            document.body.appendChild(root);
        buehneRef = buehne;
        altRef = alt;
        zahl = tl.querySelector(".pfau-zahl");
        regel = tl.querySelector(".pfau-regel i");
        const c2 = canvas.getContext("2d");
        if (!c2)
            return false;
        ctx = c2;
        addEventListener("pointermove", (e) => {
            if (root.style.display === "none" || e.pointerType !== "mouse")
                return; /* v58: am Handy keine Parallaxe – Wischen liess den Schriftzug zittern */
            const x = e.clientX, y = e.clientY;
            pointer = { x, y };
            leanT = ((x - cx) / Math.max(1, w)) * 2 * 1.8;
            parXT = ((x - cx) / Math.max(1, w)) * 2 * r0 * 0.16;
            parYT = ((y - cy) / Math.max(1, h)) * 2 * r0 * 0.12;
        }, { passive: true });
        layout();
        /* Malen kostet einen Moment: in Ruhe nach dem Laden, nicht mitten im Scrollen */
        const male = () => { if (gebaut)
            return; gebaut = true; paintAll(); };
        setTimeout(() => { const wi = window; wi.requestIdleCallback ? wi.requestIdleCallback(male, { timeout: 2500 }) : male(); }, 1500);
        return true;
    }
    let szene = null, buch = [], fontK = "";
    /* v57: „ERGUN.“ steht im Halbkreis innen am oberen Rand des Kreises über dem Pfau; der Punkt sitzt am Ende des Bogens */
    function messeTitel() {
        /* v58: „ERGUN.“ in einer Zeile, gross und deutlich (ca. 80 % der Breite), Punkt direkt hinter dem N */
        /* v58: Hoehe nur bei echter Aenderung (Drehen/Fenster) neu nehmen – das Ein-/Ausklappen der Safari-Leiste verschiebt ERGUN. nicht */
        if (!window.__wHf || window.__wHw !== w || Math.abs(h - window.__wHf) > 180) { window.__wHf = h; window.__wHw = w; }
        const hf = window.__wHf;
        const k = w + "|" + hf;
        if (k === fontK && buch.length)
            return;
        fontK = k;
        const fam = 'Satoshi, "Inter Tight", Inter, system-ui, sans-serif';
        const m = document.createElement("canvas").getContext("2d");
        m.font = "700 100px " + fam;
        const roh = m.measureText("ERGUN").width + 100 * (0.04 + 0.17);
        const fs = Math.min((Math.min(w * 0.82, 980) / roh) * 100, hf * 0.24);
        const font = "700 " + fs.toFixed(2) + "px " + fam;
        m.font = font;
        const cap = (m.measureText("E").actualBoundingBoxAscent || fs * 0.7);
        const dotR = fs * 0.085, gap = fs * 0.04;
        const zs = "ERGUN".split("").map((ch) => ({ ch, cw: m.measureText(ch).width }));
        const total = zs.reduce((a2, z) => a2 + z.cw, 0) + gap + dotR * 2;
        const base = hf * 0.47 + cap / 2;
        let x = w / 2 - total / 2;
        buch = zs.map((z) => { const o = { ch: z.ch, cw: z.cw, font, fs, phi: 0, px: x + z.cw / 2, py: base, dot: false }; x += z.cw; return o; });
        buch.push({ ch: ".", font, fs, phi: 0, dot: true, cx: x + gap + dotR, cy: base - dotR, rr: dotR });
        /* „WEBDESIGN“ mittig darunter */
        const poster = root.querySelector(".pfau-poster"), sub = root.querySelector(".pfau-sub");
        if (poster) { poster.style.bottom = "auto"; poster.__top = base + fs * 0.42; poster.style.top = poster.__top.toFixed(1) + "px"; }
        if (sub) { sub.style.fontFamily = fam; sub.style.fontWeight = "600"; sub.style.fontSize = Math.max(13, Math.min(24, fs * 0.145)).toFixed(1) + "px"; sub.style.color = "#141c2b"; }
    }
    /* zeichnet einen Buchstaben auf dem Bogen; hoch = Versatz nach innen beim Auftauchen */
    function zeichneZeichen(c, b, hoch) {
        c.save();
        c.translate(b.px, b.py);
        c.rotate(b.phi);
        c.font = b.font;
        c.textBaseline = "alphabetic";
        c.fillText(b.ch, -b.cw / 2, hoch || 0);
        c.restore();
    }
    /* v49v: „ERGUN.“ zeigt von Anfang an live das All – derselbe Sternenflug wie danach, nur in den Buchstaben */
    let tc = null;
    let plus = null;
    let tZeit = 0, mess = null;
    /* v56: Ist ERGUN. fertig und man scrollt weiter, fliegt die Seite von allein in den Punkt (1,7 s), Eingaben sind solange gesperrt */
    let flug = null, scharf = true, vorY = scrollY;
    const sperre = (e) => { if (flug) e.preventDefault(); };
    addEventListener("wheel", sperre, { passive: false });
    addEventListener("touchmove", sperre, { passive: false });
    addEventListener("keydown", (e) => { if (flug && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(e.key)) e.preventDefault(); });
    function flugSchritt(now) {
        const k = Math.min(1, (now - flug.t0) / flug.dauer), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        window.scrollTo({ top: flug.von + (flug.bis - flug.von) * e, behavior: "instant" });
        if (k >= 1) flug = null;
    }
    function titelSterne(al) {
        messeTitel();
        if (!buch.length)
            return;
        const sv = document.querySelector(".sterne-cv");
        if (!sv || !sv.width)
            return;
        if (!tc || tc.width !== canvas.width || tc.height !== canvas.height) {
            tc = document.createElement("canvas");
            tc.width = canvas.width;
            tc.height = canvas.height;
        }
        const t2 = tc.getContext("2d");
        if (!t2)
            return;
        t2.setTransform(1, 0, 0, 1, 0, 0);
        t2.globalCompositeOperation = "source-over";
        t2.clearRect(0, 0, tc.width, tc.height);
        t2.setTransform(dpr, 0, 0, dpr, 0, 0);
        t2.fillStyle = "#000";
        const fsz = parseFloat((buch[0].font.match(/([\d.]+)px/) || [0, "60"])[1]) || 60;
        /* v52: jeder Buchstabe steigt einzeln mit dem Scrollen hoch (statt Zeit-Animation) – sauber auf derselben Linie wie WEBDESIGN */
        t2.translate(parX * 1.15, parY * 1.15);
        { const W0 = window.__wGrow || 1, mx = window.__wMx || 0, my = window.__wMy || 0; t2.translate(mx, my); t2.scale(W0, W0); t2.translate(-mx, -my); }
        buch.forEach((b, i) => {
            const a = pplSmooth(2.35 + i * 0.03, 3.25 + i * 0.03, tZeit); /* v58: ERGUN. gleitet ruhig als Ganzes herein */
            if (a <= 0.002) { b.a = 0; return; }
            b.a = a;
            if (b.dot)
                return;
            t2.globalAlpha = a;
            zeichneZeichen(t2, b, (1 - a) * fsz * 0.18);
        });
        t2.globalAlpha = 1;
        const P = buch.find((b) => b.dot);
        if (P && P.a > 0) {
            t2.globalAlpha = P.a;
            t2.beginPath();
            t2.arc(P.cx, P.cy, Math.max(2, P.rr) * 1.02 * (0.4 + 0.6 * P.a), 0, Math.PI * 2);
            t2.fill();
            t2.globalAlpha = 1;
        }
        t2.setTransform(dpr, 0, 0, dpr, 0, 0);
        t2.globalCompositeOperation = "source-in";
        t2.fillStyle = "#0b0f1a"; t2.fillRect(0, 0, w, h); /* v58: ruhige, klare Schrift */
        const ins = pplSmooth(4.85, 5.3, window.__altoT || 0); /* kurz vor dem Flug: Buchstaben werden zu Fenstern ins All */
        if (ins > 0.001) { t2.globalCompositeOperation = "source-atop"; t2.globalAlpha = ins; t2.drawImage(sv, 0, 0, w, h); t2.globalAlpha = 1; }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = al;
        ctx.drawImage(tc, 0, 0);
        ctx.globalAlpha = 1;
    }
    function fenster(fen, g) {
        messeTitel();
        if (!buch.length)
            return;
        if (!szene || szene.width !== canvas.width || szene.height !== canvas.height) {
            szene = document.createElement("canvas");
            szene.width = canvas.width;
            szene.height = canvas.height;
        }
        const sc = szene.getContext("2d");
        if (!sc)
            return;
        sc.setTransform(1, 0, 0, 1, 0, 0);
        sc.clearRect(0, 0, szene.width, szene.height);
        sc.drawImage(canvas, 0, 0);
        const P = buch.find((b) => b.dot) || buch[buch.length - 1], ox = parX * 1.15, oy = parY * 1.15;
        const F = { x: P.cx + ox, y: P.cy + oy, r: Math.max(2, P.rr) };
        /* v57: kein Zwischenschritt mehr – vom Bogen aus geht es direkt in den Punkt von ERGUN. (wo er gerade am Kreis sitzt) */
        const ea = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
        const Y = ea(pplSmooth(0.02, 1, g)), Zm = (Math.hypot(w, h) / F.r) * 1.04, Z = Math.exp(Math.log(Zm) * Y);
        const J = Zm === 1 ? 0 : (1 / Z - 1) / (1 / Zm - 1), Px = F.x + (w / 2 - F.x) * J, Py = F.y + (h / 2 - F.y) * J;
        const T = (c) => { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.translate(Px, Py); c.scale(Z, Z); c.translate(-F.x, -F.y); };
        window.__sternPunkt = { x: Px, y: Py };
        if (plus)
            plus.style.display = "none";
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#dce9f5";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        /* der Pfau fliegt mit in den Punkt und blendet dabei weich aus */
        const pa = 1 - pplSmooth(0.08, 0.5, g);
        if (pa > 0.002) {
            T(ctx);
            ctx.globalAlpha = pa;
            ctx.drawImage(szene, 0, 0, w, h);
            ctx.globalAlpha = 1;
        }
        ctx.save();
        T(ctx);
        ctx.translate(ox, oy);
        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = fen;
        ctx.fillStyle = "#000";
        if (Z < 40)
            for (const b of buch) {
                if (!b.dot)
                    zeichneZeichen(ctx, b, 0);
            }
        ctx.beginPath();
        ctx.arc(P.cx, P.cy, P.rr * 1.02, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
    }
    function frame(now) {
        requestAnimationFrame(frame);
        if (!root && !bau())
            return;
        if (innerWidth !== altW || innerHeight !== altH) {
            altW = innerWidth;
            altH = innerHeight;
            layout();
        }
        const t = window.__altoT || 0;
        if (scrollY < 5) tMax = 0; else if (t > tMax) tMax = t;
        const tp = Math.max(t, tMax); /* v50s: Aufgebautes bleibt beim Zurückscrollen stehen */
        /* Hero-Zeit: Weiß ab ~2,6 (= 40 %), Rad öffnet bis 5,0 (= 100 %), Zittern 5,0–5,4, dann rauscht das Rad davon bis 6,2 */
        const heroEl = document.querySelector(".ac-hero"), uPx = heroEl ? (heroEl.offsetHeight - innerHeight) / 7 : innerHeight * 0.43;
        /* v49w: Portal hat eigene Scrollstrecke (1,6 Bildschirme ab Zeit 5,3), damit man in Ruhe in die Buchstaben und den Punkt fliegt – wie im Glyph-Portal-Template */
        const gP = k01((scrollY - uPx * 5.3) / (innerHeight * 1.15)); /* v53: kurzer Weg in den Punkt */
        if (flug) flugSchritt(now);
        else {
            if (gP <= 0.005) scharf = true;
            if (scharf && !window.__szenen && t >= 5.3 && gP > 0.01 && gP < 0.9 && scrollY > vorY && !reduced) {
                scharf = false;
                flug = { t0: now, dauer: 1700, von: scrollY, bis: uPx * 5.3 + innerHeight * 1.15 + 4 };
            }
        }
        vorY = scrollY;
        const pT = k01((t - 2.6) / 2.4), hT = k01((t - 5.0) / 0.3) /* v54: Federn folgen dem Scrollen in beide Richtungen, erste Reihe erst kurz nach dem Pfau */, gT = k01((gP - 0.04) / 0.96);
        const sicht = t > 1.85 && gP < 1;
        const trk = document.querySelector(".ic-track");
        if (trk) {
            const o = gP >= 0.93 ? "1" : "0";
            if (trk.style.opacity !== o)
                trk.style.opacity = o;
        }
        root.style.display = sicht ? "block" : "none";
        /* v58: Weiss blendet weich ueber die Wolken ein statt hart umzuschalten */
        { const ein = t >= 5.3 ? 1 : pplSmooth(1.85, 2.55, t), eo = ein.toFixed(3); if (root.__eo !== eo) { root.__eo = eo; root.style.opacity = eo; } }
        if (!sicht) {
            window.__sterneTitel = false;
            return;
        }
        const pct = Math.round(Math.max(0, Math.min(100, ((tp - 1) / 4) * 100)));
        if (zahl.__p !== pct) {
            zahl.__p = pct;
            zahl.innerHTML = pct + "<small>%</small>";
            regel.style.setProperty("--ppl-p", String(pct / 100));
        }
        root.dataset.hud = t > 2.25 && gT <= 0.02 ? "1" : "0";
        root.dataset.bereit = t > 2.9 ? "1" : "0";
        if (!gebaut) {
            gebaut = true;
            paintAll();
        }
        if (!paint)
            return;
        pS += (pT - pS) * 0.18;
        hS += (hT - hS) * 0.2;
        gS += (gT - gS) * 0.16;
        if (Math.abs(pT - pS) < 0.0005)
            pS = pT;
        if (Math.abs(gT - gS) < 0.0005)
            gS = gT;
        const p01 = pS;
        lean += (leanT - lean) * 0.045;
        parX += (parXT - parX) * 0.06;
        parY += (parYT - parY) * 0.06;
        const intro = pplSmooth(2.15, 2.45, t);
        const breath = reduced ? 1 : 1 + 0.005 * Math.sin(now / 2400);
        const gate = null;
        const zoom = 1;
        const rattleEnv = reduced ? 0 : pplSmooth(0, 0.15, hS) * (1 - pplSmooth(0, 0.35, gS)); /* v50n: bei 100 % wackelt er dauerhaft weiter, bis man in den Punkt fliegt */
        const sweepK = hS <= 0 ? -1 : gS > 0 ? 1 : pplSmooth(0.3, 0.95, hS);
        /* v49v: „ERGUN.“ unter dem Pfau wird zum Fenster: ab 5,3 sind die Buchstaben Löcher ins All, dann Flug durch den Punkt (wie Glyph Portal) */
        const fen = t < 5.3 ? 0 : pplSmooth(0.0, 0.06, gP);
        if (t >= 5.3 && root.parentElement !== document.body)
            document.body.appendChild(root);
        if (t < 5.3 && buehneRef && root.parentElement === document.body)
            buehneRef.insertBefore(root, altRef);
        if (root.parentElement !== elter) { elter = root.parentElement; fontK = ""; }
        window.__sterneTor = t >= 5.3 ? 1 : 0;
        root.dataset.tor = fen > 0.5 ? "1" : "0";
        if (root.dataset.m !== "none") {
            root.dataset.m = "none";
            root.style.removeProperty("-webkit-mask-image");
            root.style.removeProperty("mask-image");
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        himmel(t, now); /* v58: statt weissem Papier */
        const nr = 0, zb = zoom * breath; /* v58: kein Pfau */
        for (let r = nr - 1; r >= 0; r--) {
            const open = pplOpen(p01, r, nr), idx = rowIdx[r];
            if (open <= 0.001) {
                for (const i of idx)
                    fa[i] = 0;
                continue;
            }
            const sway = reduced ? 0 : Math.sin(now / 1700 + r * 1.3) * (0.25 + 0.1 * r);
            const rattle = rattleEnv * Math.sin(now * 0.075 + r * 1.9) * (0.7 + r * 0.12);
            const rowAng = sway + rattle + lean * (0.5 + 0.12 * r);
            const depth = (nr - r) / nr, ox = cx + parX * depth, oy = cy + parY * depth, settled = open >= 1;
            if (settled && !rowCache[r])
                buildRow(r);
            const cache = settled ? rowCache[r] : null;
            if (cache) {
                const rad = (rowAng * Math.PI) / 180, q = zb / rowScale[r], co = Math.cos(rad) * q, sn = Math.sin(rad) * q;
                ctx.globalAlpha = intro;
                ctx.setTransform(dpr * co, dpr * sn, -dpr * sn, dpr * co, dpr * ox, dpr * oy);
                ctx.drawImage(cache, -rowHalf[r] * rowScale[r], -rowHalf[r] * rowScale[r]);
            }
            const alpha = pplSmooth(0, 0.22, open) * intro, grow = reduced ? 1 : 0.55 + 0.45 * pplOutQuart(open), baseR = rows[r].base * r0 * zb;
            for (const i of idx) {
                const f = feathers[i], ang = (reduced || settled ? f.theta : pplFan(f.theta, open)) + f.tilt * open + rowAng, rad = (ang * Math.PI) / 180, cs = Math.cos(rad), sn = Math.sin(rad);
                const sc = zb * grow * (f.len / rows[r].len), bx = ox + sn * baseR, by = oy - cs * baseR;
                fc[i] = cs;
                fs[i] = sn;
                fbx[i] = bx;
                fby[i] = by;
                fk[i] = r0 * sc;
                fa[i] = alpha * pplSmooth(0.6, 1, open);
                if (cache || alpha <= 0.003)
                    continue;
                const sp = paint.feathers[r][f.variant], kk = (r0 * sc) / sp.px, mm = f.mirror ? -1 : 1;
                ctx.globalAlpha = alpha;
                ctx.setTransform(dpr * kk * cs * mm, dpr * kk * sn * mm, -dpr * kk * sn, dpr * kk * cs, dpr * bx, dpr * by);
                ctx.drawImage(sp.canvas, -sp.ox, -sp.oy);
            }
        }
        if (textRy > 0) {
            ctx.save();
            ctx.setTransform(dpr * (textRx / textRy), 0, 0, dpr, dpr * cx, dpr * textCy);
            const clear = ctx.createRadialGradient(0, 0, 0, 0, 0, textRy);
            clear.addColorStop(0, pplRgba(C.paper, 0.93));
            clear.addColorStop(0.55, pplRgba(C.paper, 0.8));
            clear.addColorStop(1, pplRgba(C.paper, 0));
            ctx.globalAlpha = 1 - (gS > 0 ? 1 : 0);
            ctx.fillStyle = clear;
            ctx.fillRect(-textRy, -textRy, textRy * 2, textRy * 2);
            ctx.restore();
        }
        if (!reduced) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const sweep = -SPREAD / 2 - 40 + (SPREAD + 80) * sweepK, gl = pplHex(C.glitter, [230, 190, 80]), pr2 = Math.pow(r0 * 1.4, 2), unit = Math.max(0.8, r0 / 55);
            for (let s = 0; s < sparkF.length; s++) {
                const i = sparkF[s];
                if (fa[i] <= 0.01)
                    continue;
                const f = feathers[i], yu = -sparkU[s] * f.len, xu = sparkL[s] * rows[f.row].half * (f.mirror ? -1 : 1), x = fbx[i] + fk[i] * (fc[i] * xu - fs[i] * yu), yy = fby[i] + fk[i] * (fs[i] * xu + fc[i] * yu);
                let a = Math.pow(Math.max(0, Math.sin(now * sparkS[s] + sparkP[s])), 16);
                if (pointer) {
                    const d2 = (x - pointer.x) ** 2 + (yy - pointer.y) ** 2;
                    if (d2 < pr2 * 4)
                        a = Math.max(a, Math.exp(-d2 / pr2) * (0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(now * 0.012 + sparkP[s] * 5), 3)));
                }
                if (rattleEnv > 0)
                    a = Math.max(a, rattleEnv * 0.8 * Math.pow(0.5 + 0.5 * Math.sin(now * 0.03 + sparkP[s] * 7), 9));
                if (sweepK >= 0 && sweepK < 1) {
                    const an = (Math.atan2(x - cx, cy - yy) * 180) / Math.PI;
                    a = Math.max(a, Math.exp(-Math.pow(pplAngleDiff(an, sweep) / 9, 2)));
                }
                a *= fa[i];
                if (a < 0.03)
                    continue;
                const z = sparkZ[s] * unit;
                ctx.globalAlpha = Math.min(1, a);
                ctx.fillStyle = "rgb(" + Math.round(gl[0] + (255 - gl[0]) * a * 0.7) + "," + Math.round(gl[1] + (255 - gl[1]) * a * 0.7) + "," + Math.round(gl[2] + (255 - gl[2]) * a * 0.7) + ")";
                ctx.beginPath();
                ctx.arc(x, yy, z * (0.7 + a * 0.6), 0, Math.PI * 2);
                ctx.fill();
                if (a > 0.4) {
                    const arm = z * (2 + a * 4);
                    ctx.globalAlpha = Math.min(1, a) * 0.75;
                    ctx.fillRect(x - arm, yy - 0.35 * unit, arm * 2, 0.7 * unit);
                    ctx.fillRect(x - 0.35 * unit, yy - arm, 0.7 * unit, arm * 2);
                }
            }
        }
        const bird = paint.bird, bk = gate ? Math.min(1, gS / 0.5) : 0, balpha = intro * (1 - pplSmooth(0.05, 0.85, bk));
        if (false && balpha > 0.003) { /* v58: kein Vogel */
            const bs = 1.32 * (1 + bk * bk * 0.7) * breath, kb = (r0 * bs) / bird.px, bx = cx + parX * 1.15, by = cy + 0.3 * r0 * (1 - bs) + parY * 1.15 - bk * r0 * 0.35;
            ctx.globalAlpha = balpha;
            ctx.setTransform(dpr * kb, 0, 0, dpr * kb, dpr * bx, dpr * by);
            ctx.drawImage(bird.canvas, -bird.ox, -bird.oy);
        }
        ctx.globalAlpha = 1;
        tZeit = tp;
        /* v58: Wachstum ERGUN. (eased), bei 5,0 fertig = Groesse fuer den Flug in den Punkt */
        { messeTitel(); const gg = pplSmooth(2.45, 5.0, t), gw = 0.8 + 0.2 * gg; window.__wGrow = gw;
          const Pd = buch.find((b) => b.dot); if (Pd) { window.__wMx = w / 2; window.__wMy = Pd.cy - Pd.rr * 0 - (Pd.rr / 0.085) * 0.35; }
          const po = root.querySelector(".pfau-poster"); if (po && po.__top != null) { const tt = window.__wMy + (po.__top - window.__wMy) * gw; po.style.top = tt.toFixed(1) + "px"; } }
        const tal = pplSmooth(2.3, 2.35, tp);
        window.__sterneTitel = tal > 0;
        if (fen > 0.001)
            fenster(fen, gS);
        else if (plus)
            plus.style.display = "none";
        /* v49z: „WEBDESIGN“ verschwindet weich (Abstand wächst, wird unscharf) statt hart weg */
        const sub = root.querySelector(".pfau-sub");
        if (sub) {
            const rein = pplSmooth(3.0, 3.6, tp), v = Math.max(pplSmooth(4.85, 5.3, t), fen);
            const ls = 0.55 + (1 - rein) * 0.5 + v * 0.6;
            sub.style.opacity = (0.9 * rein * (1 - v)).toFixed(3);
            sub.style.letterSpacing = ls.toFixed(3) + "em";
            sub.style.textIndent = ls.toFixed(3) + "em"; /* gleicher Einzug wie Abstand: bleibt genau mittig unter ERGUN. */
            sub.style.filter = "blur(" + ((1 - rein) * 4 + v * 5).toFixed(2) + "px)";
            sub.style.transform = "translateY(" + ((1 - rein) * 8 + v * 6).toFixed(1) + "px)";
        }
        if (tal > 0 && fen < 0.999) {
            titelSterne(tal * (1 - fen));
            const P = buch.find((b) => b.dot);
            if (P && fen <= 0.001)
                window.__sternPunkt = { x: (window.__wMx || 0) + (P.cx - (window.__wMx || 0)) * (window.__wGrow || 1) + parX * 1.15, y: (window.__wMy || 0) + (P.cy - (window.__wMy || 0)) * (window.__wGrow || 1) + parY * 1.15 };
        }
    }
    requestAnimationFrame(frame);
})();

})();
