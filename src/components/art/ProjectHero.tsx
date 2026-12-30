import type { ReactNode } from 'react';
import type { Project, ThemeId } from '../../data/types';
import { themeById } from '../../data/themes';
import { ProjectArt } from './ProjectArt';

/** Full-width header for a research project: its artwork, live, on its theme's ground. */
export function ProjectHero({ project, theme, before }: { project: Project; theme: ThemeId; before: ReactNode }) {
	return (
		<section className={`theme-${theme} theme-ground relative overflow-hidden`}>
			<div className="container-page relative grid lg:min-h-[36rem] lg:grid-cols-[1fr_1fr]">
				<div className="rise relative z-10 flex flex-col pt-10 pb-8 lg:py-16">
					<div>{before}</div>
					<div className="mt-10 lg:mt-auto">
						<h1 className="text-[clamp(2.5rem,6.2vw,5rem)] leading-none xl:text-6xl xl:leading-none 2xl:text-7xl 2xl:leading-none text-balance">{project.title}</h1>
						<p className="mt-5 max-w-lg text-xl leading-snug font-medium">{project.tagline}</p>
						<p className="mt-6 font-display font-semibold">{themeById.get(theme)?.label}</p>
					</div>
				</div>
				<div className="relative -mx-5 h-[19rem] sm:-mx-8 sm:h-[24rem] lg:mx-0 lg:h-auto">
					<ProjectArt slug={project.slug} theme={theme} className="absolute! inset-0 lg:-right-[calc((var(--page,100vw)-min(var(--page,100vw),84rem))/2+3rem)]" gap={9} interactive />
				</div>
			</div>
		</section>
	);
}
