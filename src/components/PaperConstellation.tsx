import type { Container } from '@tsparticles/engine';
import { useEffect, useRef } from 'react';
import { publications } from '../data/publications';
import { themes } from '../data/themes';
import type { ThemeId } from '../data/types';
import { prefersReducedMotion } from '../lib/motion';

/** A theme's point colour, from the --art-star value in app.css. */
function starColour(host: HTMLElement, theme: ThemeId): string {
	const probe = document.createElement('span');
	probe.className = `theme-${theme}`;
	host.append(probe);
	const colour = getComputedStyle(probe).getPropertyValue('--art-star').trim();
	probe.remove();
	return colour;
}

/**
 * Every published paper as one drifting point, coloured by research theme and
 * linked to its neighbours. Built with tsParticles, which loads only when the
 * section nears the screen. Decorative: the figures are given in text beside it.
 */
export function PaperConstellation({ className = '' }: { className?: string }) {
	const host = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const element = host.current;
		if (!element) return;
		let container: Container | undefined;
		let cancelled = false;
		const still = prefersReducedMotion();

		async function start(target: HTMLElement) {
			const { startConstellation } = await import('../lib/constellation');
			if (cancelled) return;
			const groups = themes.map((theme) => ({ id: theme.id, colour: starColour(target, theme.id), count: publications.filter((item) => item.theme === theme.id).length }));
			const loaded = await startConstellation(target, groups, still);
			if (cancelled) loaded?.destroy();
			else container = loaded;
		}

		const watch = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				watch.disconnect();
				// The page reads fine without it, so a failed load is left alone.
				start(element).catch(() => undefined);
			},
			{ rootMargin: '200px' }
		);
		watch.observe(element);
		return () => {
			cancelled = true;
			watch.disconnect();
			container?.destroy();
		};
	}, []);

	return <div ref={host} className={className} aria-hidden="true" />;
}
