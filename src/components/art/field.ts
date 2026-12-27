import type { Glyph, Motion } from './glyphs';

/**
 * The dot field behind every project artwork: a regular grid of dots whose
 * size depends on the distance to the project's drawing, plus a slow motion
 * across the grid. Everything is computed; there are no image files.
 */

interface Cell {
	x: number;
	y: number;
	/** Position in the drawing's own 100-unit space, centred on 0. */
	u: number;
	v: number;
	/** Closeness to the main and accent lines, 0 to 1. */
	main: number;
	accent: number;
	/** Distance to the nearest line, and how strongly the ambient field shows. */
	distance: number;
	ambient: number;
	angle: number;
}

export interface Field {
	cells: Cell[];
	/** Largest dot radius, in CSS pixels. */
	radius: number;
	motion: Motion;
	phase: number;
}

export interface Palette {
	dot: string;
	accent: string;
}

export interface Pointer {
	x: number;
	y: number;
}

/** Points along a path, one per 100-unit step of about 1.2. */
function sample(path: string): Float32Array {
	const node = document.createElementNS('http://www.w3.org/2000/svg', 'path');
	node.setAttribute('d', path);
	const length = node.getTotalLength();
	const count = Math.max(2, Math.ceil(length / 1.2));
	const points = new Float32Array(count * 2);
	for (let i = 0; i < count; i++) {
		const point = node.getPointAtLength((length * i) / (count - 1));
		points[i * 2] = point.x - 50;
		points[i * 2 + 1] = point.y - 50;
	}
	return points;
}

function nearest(points: Float32Array, u: number, v: number): number {
	let best = Infinity;
	for (let i = 0; i < points.length; i += 2) {
		const du = (points[i] ?? 0) - u;
		const dv = (points[i + 1] ?? 0) - v;
		const squared = du * du + dv * dv;
		if (squared < best) best = squared;
	}
	return Math.sqrt(best);
}

/** Stable number from a slug, so each project keeps its own rhythm. */
function seed(text: string): number {
	let hash = 7;
	for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 9973;
	return hash;
}

export function buildField(slug: string, glyph: Glyph, width: number, height: number, gap: number): Field {
	const main = sample(glyph.main);
	const accent = sample(glyph.accent);
	const scale = (Math.min(width, height) * 0.76) / 100;
	// Line weight in drawing units: never thinner than the grid can show.
	const weight = Math.max(2.1, (gap * 0.62) / scale);
	const cells: Cell[] = [];
	const columns = Math.ceil(width / gap);
	const rows = Math.ceil(height / gap);
	const left = (width - (columns - 1) * gap) / 2;
	const top = (height - (rows - 1) * gap) / 2;
	for (let row = 0; row < rows; row++) {
		for (let column = 0; column < columns; column++) {
			const x = left + column * gap;
			const y = top + row * gap;
			const u = (x - width / 2) / scale;
			const v = (y - height / 2) / scale;
			const toMain = nearest(main, u, v);
			const toAccent = nearest(accent, u, v);
			const distance = Math.min(toMain, toAccent);
			cells.push({ x, y, u, v, main: Math.exp(-((toMain / weight) ** 2)), accent: Math.exp(-((toAccent / weight) ** 2)), distance, ambient: Math.exp(-distance / 34), angle: Math.atan2(v, u) });
		}
	}
	return { cells, radius: gap * 0.47, motion: glyph.motion, phase: (seed(slug) % 628) / 100 };
}

/** The moving part of the field, 0 to 1, at time `t` in seconds. */
function movement(motion: Motion, cell: Cell, t: number): number {
	switch (motion) {
		case 'ripple':
			return 0.5 + 0.5 * Math.sin(cell.distance * 0.34 - t * 1.5);
		case 'beat': {
			// Two quick beats, then a rest, spreading outwards from the drawing.
			const cycle = (((t * 0.8 - cell.distance * 0.018) % 1) + 1) % 1;
			return Math.exp(-(((cycle - 0.12) / 0.07) ** 2)) + 0.65 * Math.exp(-(((cycle - 0.34) / 0.08) ** 2));
		}
		case 'wave':
			return 0.5 + 0.5 * Math.sin(cell.u * 0.16 + Math.sin(cell.v * 0.07 + t * 0.5) * 1.6 - t * 2);
		case 'scan': {
			const line = Math.sin(t * 0.75) * 72;
			return Math.exp(-(((cell.u - line) / 13) ** 2)) * 1.25;
		}
		case 'orbit':
			return 0.5 + 0.5 * Math.sin(cell.angle * 3 + cell.distance * 0.14 - t * 1.3);
		case 'rise':
			return 0.5 + 0.5 * Math.sin(cell.v * 0.2 + Math.sin(cell.u * 0.13) * 1.8 + t * 1.8);
	}
}

export function drawField(context: CanvasRenderingContext2D, field: Field, palette: Palette, width: number, height: number, time: number, pointer: Pointer | null) {
	context.clearRect(0, 0, width, height);
	const t = time + field.phase;
	const ambient = new Path2D();
	const main = new Path2D();
	const accent = new Path2D();
	for (const cell of field.cells) {
		const move = movement(field.motion, cell, t);
		let lift = 0;
		if (pointer) {
			const dx = cell.x - pointer.x;
			const dy = cell.y - pointer.y;
			lift = Math.exp(-(dx * dx + dy * dy) / 5200);
		}
		const line = Math.max(cell.main, cell.accent);
		const isLine = line > 0.3;
		const size = isLine ? line * (0.78 + 0.24 * move) + lift * 0.2 : cell.ambient * (0.1 + 0.4 * move) + lift * 0.55;
		const r = Math.min(1.08, size) * field.radius;
		if (r < 0.35) continue;
		const target = !isLine ? ambient : cell.accent >= cell.main ? accent : main;
		target.moveTo(cell.x + r, cell.y);
		target.arc(cell.x, cell.y, r, 0, Math.PI * 2);
	}
	context.fillStyle = palette.dot;
	context.globalAlpha = 0.42;
	context.fill(ambient);
	context.globalAlpha = 1;
	context.fill(main);
	context.fillStyle = palette.accent;
	context.fill(accent);
}
