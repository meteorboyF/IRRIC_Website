import { useEffect, useRef, useState } from 'react';
import type { ThemeId } from '../../data/types';
import { prefersReducedMotion } from '../../lib/motion';
import { buildField, drawField, type Field, type Pointer } from './field';
import { glyphs } from './glyphs';

interface Props {
	slug: string;
	theme: ThemeId;
	className?: string;
	/** Grid spacing in pixels: smaller is finer. */
	gap?: number;
	/** Dots swell under the pointer. For large, single pieces. */
	interactive?: boolean;
}

const FRAME = 1000 / 30;

/**
 * A project's own artwork: its drawing in a moving field of dots, in its
 * theme's colours. The prerendered page carries the drawing as a dotted SVG,
 * which the canvas replaces. It only animates while on screen, and holds
 * still for readers who prefer reduced motion. Decorative throughout.
 */
export function ProjectArt({ slug, theme, className = '', gap = 9, interactive = false }: Props) {
	const box = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const [drawn, setDrawn] = useState(false);
	const glyph = glyphs[slug];

	useEffect(() => {
		const host = box.current;
		const surface = canvas.current;
		const context = surface?.getContext('2d');
		if (!host || !surface || !context || !glyph) return;

		const style = getComputedStyle(host);
		const palette = { dot: style.getPropertyValue('--art-dot').trim(), accent: style.getPropertyValue('--art-accent').trim() };
		const still = prefersReducedMotion();
		let field: Field | null = null;
		let width = 0;
		let height = 0;
		let frame = 0;
		let last = 0;
		let visible = false;
		let pointer: Pointer | null = null;

		const paint = (time: number) => {
			if (field) drawField(context, field, palette, width, height, time / 1000, pointer);
		};
		const tick = (time: number) => {
			frame = requestAnimationFrame(tick);
			if (time - last < FRAME) return;
			last = time;
			paint(time);
		};
		const stop = () => {
			cancelAnimationFrame(frame);
			frame = 0;
		};
		const measure = () => {
			const rect = host.getBoundingClientRect();
			if (rect.width < 1 || rect.height < 1) return;
			if (field && Math.abs(rect.width - width) < 1 && Math.abs(rect.height - height) < 1) return;
			width = rect.width;
			height = rect.height;
			const ratio = Math.min(window.devicePixelRatio || 1, 2);
			surface.width = Math.round(width * ratio);
			surface.height = Math.round(height * ratio);
			context.setTransform(ratio, 0, 0, ratio, 0, 0);
			field = buildField(slug, glyph, width, height, gap);
			paint(still ? 0 : performance.now());
			setDrawn(true);
		};

		const resize = new ResizeObserver(() => {
			if (visible) measure();
		});
		const watch = new IntersectionObserver(
			([entry]) => {
				visible = entry?.isIntersecting ?? false;
				if (!visible) return stop();
				measure();
				if (!still && !frame) frame = requestAnimationFrame(tick);
			},
			{ rootMargin: '80px' }
		);
		resize.observe(host);
		watch.observe(host);

		const onMove = (event: PointerEvent) => {
			const rect = host.getBoundingClientRect();
			pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
		};
		const onLeave = () => {
			pointer = null;
		};
		if (interactive && !still) {
			host.addEventListener('pointermove', onMove);
			host.addEventListener('pointerleave', onLeave);
		}

		return () => {
			stop();
			resize.disconnect();
			watch.disconnect();
			host.removeEventListener('pointermove', onMove);
			host.removeEventListener('pointerleave', onLeave);
		};
	}, [slug, glyph, gap, interactive]);

	if (!glyph) return null;
	return (
		<div ref={box} className={`theme-${theme} project-art ${className}`} aria-hidden="true">
			{!drawn && (
				<svg viewBox="0 0 100 100" className="art-outline" focusable="false">
					<path d={glyph.main} />
					<path d={glyph.accent} className="art-outline-accent" />
				</svg>
			)}
			<canvas ref={canvas} className="absolute inset-0 h-full w-full" />
		</div>
	);
}
