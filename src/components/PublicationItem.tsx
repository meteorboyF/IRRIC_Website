import { Link } from 'react-router';
import { projectBySlug } from '../data/projects';
import type { Publication } from '../data/types';
import { Icon } from './Icon';
import { SmartLink } from './SmartLink';

function authorLine({ authors, authorCount }: Publication): string {
	if (authorCount && authorCount > authors.length) return `${authors.join(', ')} and ${authorCount - authors.length} others`;
	return authors.join(', ');
}

/** One paper: linked title, authors, venue, and the projects it belongs to. */
export function PublicationItem({ item, showYear = false, showProjects = true, headingLevel = 'h3' }: { item: Publication; showYear?: boolean; showProjects?: boolean; headingLevel?: 'h3' | 'h4' }) {
	const Heading = headingLevel;
	const related = showProjects ? (item.projects ?? []).map((slug) => projectBySlug.get(slug)).filter((project) => project !== undefined) : [];
	return (
		<article className="flex gap-4">
			<span className={`theme-dot theme-${item.theme} mt-2`} aria-hidden="true" />
			<div className="min-w-0">
				<Heading className="font-display text-lg leading-snug font-semibold tracking-tight text-ink-900">
					{item.url ? (
						<SmartLink href={item.url} className="underline decoration-ocean-700/25 decoration-1 underline-offset-4 hover:text-ocean-700 hover:decoration-current">
							{item.title}
							<Icon name="arrow-up-right" className="ml-1 inline h-4 w-4 align-baseline text-ocean-700" />
						</SmartLink>
					) : (
						item.title
					)}
				</Heading>
				<p className="mt-1.5 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-600">{authorLine(item)}</p>
				<p className="mt-1 text-[0.9375rem] text-ink-700">
					<cite className="font-medium">{item.venue}</cite>
					{showYear && `, ${item.year}`}
					<span className="text-ink-600"> · {item.kind}</span>
				</p>
				{related.length > 0 && (
					<ul className="mt-2.5 flex flex-wrap gap-2" aria-label="Related projects">
						{related.map((project) => (
							<li key={project.slug}>
								<Link to={`/projects/${project.slug}/`} className="tag hover:bg-ocean-200">
									{project.title}
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</article>
	);
}
