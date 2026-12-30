import { diagrams } from '../data/project-diagrams';
import { projectDetails } from '../data/project-details';
import type { ThemeId } from '../data/types';
import { Diagram } from './diagrams/Diagram';
import { Reveal } from './Reveal';

/** The problem, how the project answers it, what should change and what it is built from. */
export function ProjectStory({ slug, theme }: { slug: string; theme: ThemeId }) {
	const detail = projectDetails[slug];
	const [problem, solution, change] = diagrams[slug] ?? [];
	if (!detail || !problem || !solution) return null;

	return (
		<div className={`theme-${theme}`}>
			<section className="border-t border-ink-900/8 bg-white py-16 lg:py-24" aria-labelledby="problem-heading">
				<div className="container-page">
					<Reveal className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
						<h2 id="problem-heading" className="text-3xl font-bold lg:text-4xl">
							The problem
						</h2>
						<p className="max-w-2xl text-lg leading-relaxed text-ink-700">{detail.problem}</p>
					</Reveal>
					<h3 className="mt-12 font-display text-xl font-bold">{problem.title}</h3>
					<Diagram data={problem} className="mt-6" />
				</div>
			</section>

			<section className="theme-ground py-16 lg:py-24" aria-labelledby="solution-heading">
				<div className="container-page">
					<Reveal className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
						<h2 id="solution-heading" className="text-3xl font-bold text-balance lg:text-4xl">
							{solution.title}
						</h2>
						<p className="max-w-2xl text-lg leading-relaxed">{detail.solution}</p>
					</Reveal>
					<Diagram data={solution} className="diagram-on-ground mt-12" />
				</div>
			</section>

			{change && detail.change && (
				<section className="bg-paper py-16 lg:py-24" aria-labelledby="change-heading">
					<div className="container-page">
						<Reveal className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
							<h2 id="change-heading" className="text-3xl font-bold text-balance lg:text-4xl">
								{change.title}
							</h2>
							<p className="max-w-2xl text-lg leading-relaxed text-ink-700">{detail.change}</p>
						</Reveal>
						<Diagram data={change} className="mt-12" />
					</div>
				</section>
			)}

			{detail.technology && (
				<section className="border-t border-ink-900/8 bg-white py-16 lg:py-24" aria-labelledby="technology-heading">
					<div className="container-page grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
						<h2 id="technology-heading" className="text-3xl font-bold lg:text-4xl">
							The technology
						</h2>
						<dl className="technology-list">
							{detail.technology.map((item) => (
								<div key={item.name}>
									<dt>{item.name}</dt>
									<dd>{item.detail}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>
			)}
		</div>
	);
}
