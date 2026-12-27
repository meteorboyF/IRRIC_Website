import { useState } from 'react';
import { Link } from 'react-router';
import { projectBySlug } from '../data/projects';
import { themeById } from '../data/themes';
import type { Publication } from '../data/types';
import { ProjectArt } from './art/ProjectArt';
import { Icon } from './Icon';
import { SmartLink } from './SmartLink';

export function authorLine({ authors, authorCount }: Publication): string {
	if (authorCount && authorCount > authors.length) return `${authors.join(', ')} and ${authorCount - authors.length} others`;
	return authors.join(', ');
}

/** The drawing shown with a paper: its project's own, or its theme's emblem. */
export function paperArt(item: Publication): string {
	return item.projects?.find((slug) => projectBySlug.get(slug)?.theme) ?? themeById.get(item.theme)?.emblem ?? '';
}

interface Props {
	item: Publication;
	/** Place in its list. Picks one of the theme's three tones, so neighbours differ. */
	index: number;
	showYear?: boolean;
	showProjects?: boolean;
	headingLevel?: 'h3' | 'h4';
}

/**
 * One paper: linked title, authors, venue, and the projects it belongs to.
 * Under the pointer or keyboard focus the row fills with its own colour and
 * its artwork appears; the canvas exists only for that moment.
 */
export function PublicationItem({ item, index, showYear = false, showProjects = true, headingLevel = 'h3' }: Props) {
	const [lit, setLit] = useState(false);
	const Heading = headingLevel;
	const tone = `tone-${index % 3}`;
	const related = showProjects ? (item.projects ?? []).map((slug) => projectBySlug.get(slug)).filter((project) => project !== undefined) : [];
	return (
		// The handlers only show decoration; the links inside do the work.
		// eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
		<article
			className={`paper theme-${item.theme} ${tone}`}
			onPointerEnter={(event) => setLit(event.pointerType === 'mouse')}
			onPointerLeave={() => setLit(false)}
			onFocus={() => setLit(true)}
			onBlur={() => setLit(false)}
		>
			{lit && <ProjectArt slug={paperArt(item)} theme={item.theme} className={`paper-art ${tone}`} gap={4.5} />}
			<span className={`theme-dot theme-${item.theme} ${tone} paper-dot mt-2`} aria-hidden="true" />
			<div className="min-w-0">
				<Heading className="font-display text-lg leading-snug font-semibold tracking-tight">
					{item.url ? (
						<SmartLink href={item.url} className="paper-link">
							{item.title}
							<Icon name="arrow-up-right" className="ml-1 inline h-4 w-4 align-baseline" />
						</SmartLink>
					) : (
						item.title
					)}
				</Heading>
				<p className="paper-detail mt-1.5 max-w-3xl leading-relaxed">{authorLine(item)}</p>
				<p className="paper-detail mt-1">
					<cite className="font-medium">{item.venue}</cite>
					{showYear && `, ${item.year}`} · {item.kind}
				</p>
				{related.length > 0 && (
					<ul className="mt-2.5 flex flex-wrap gap-2" aria-label="Related projects">
						{related.map((project) => (
							<li key={project.slug} className="relative z-10">
								<Link to={`/projects/${project.slug}/`} className="paper-tag">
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
