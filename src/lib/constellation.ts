import { loadBasic } from '@tsparticles/basic';
import { tsParticles, type Container, type ISourceOptions } from '@tsparticles/engine';
import { loadExternalGrabInteraction } from '@tsparticles/interaction-external-grab';
import { loadParticlesLinksInteraction } from '@tsparticles/interaction-particles-links';
import { loadInteractivityPlugin } from '@tsparticles/plugin-interactivity';

export interface ConstellationGroup {
	id: string;
	colour: string;
	count: number;
}

let ready: Promise<void> | undefined;

/** Registers only the tsParticles features this site uses, once. */
function prepare(): Promise<void> {
	ready ??= tsParticles.pluginManager.register(async (engine) => {
		await loadBasic(engine);
		await loadInteractivityPlugin(engine);
		await loadParticlesLinksInteraction(engine);
		await loadExternalGrabInteraction(engine);
	});
	return ready;
}

/** Draws exactly `count` points per group inside `element`. */
export async function startConstellation(element: HTMLElement, groups: ConstellationGroup[], still: boolean): Promise<Container | undefined> {
	await prepare();
	const options: ISourceOptions = {
		fullScreen: { enable: false },
		fpsLimit: 40,
		detectRetina: true,
		pauseOnOutsideViewport: true,
		particles: {
			number: { value: 0 },
			opacity: { value: { min: 0.65, max: 1 } },
			size: { value: { min: 1.6, max: 4 } },
			links: { enable: true, distance: 105, color: '#79afd6', opacity: 0.22, width: 1 },
			move: { enable: !still, speed: 0.35, outModes: { default: 'bounce' } }
		},
		interactivity: {
			detectsOn: 'window',
			events: { onHover: { enable: !still, mode: 'grab' } },
			modes: { grab: { distance: 170, links: { opacity: 0.6, color: '#ffaf63' } } }
		}
	};
	const container = await tsParticles.load({ element, options });
	// Added by hand: the library fills `groups` only when it scales counts to
	// the canvas area, and here every point must stand for one paper.
	for (const group of groups) container?.particles.push(group.count, undefined, { paint: { color: { value: group.colour }, fill: { enable: true } } }, group.id);
	if (still) container?.draw(false);
	return container;
}
