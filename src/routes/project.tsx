import { useRef, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { PageIntro } from '../components/PageIntro';
import { Link, useParams } from 'react-router';
import { pressByProject } from '../data/press';
import { projectBySlug, projects } from '../data/projects';
import { filedPatents } from '../data/patents';
import { publicationsByProject } from '../data/publications';
import { themeById } from '../data/themes';
import type { ImageRef, Project } from '../data/types';
import { ProjectHero } from '../components/art/ProjectHero';
import { PublicationItem } from '../components/PublicationItem';
import { CtaBand } from '../components/CtaBand';
import { Icon } from '../components/Icon';
import { Lightbox } from '../components/Lightbox';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectSidebar } from '../components/ProjectSidebar';
import { ProjectStory } from '../components/ProjectStory';
import { ProjectImage } from '../components/ProjectImage';
import { Reveal } from '../components/Reveal';
import { SmartLink } from '../components/SmartLink';
import { StatusTag } from '../components/StatusTag';
import { NAV } from '../components/nav';
import { hasImage, img, imageSize } from '../lib/img';
import { seo } from '../lib/seo';
import { NotFoundContent } from '../components/NotFoundContent';
import type { Route } from './+types/project';

export function meta({ params }: Route.MetaArgs) {
	const project = projectBySlug.get(params.slug);
	if (!project) return seo({ title: 'Page not found', description: 'This page does not exist.', path: '/404/', noindex: true });
	return seo({ title: project.title, description: project.tagline.endsWith('.') ? project.tagline : `${project.tagline}. ${project.summary.split('. ')[0]}.`, path: `/projects/${project.slug}/`, image: project.image?.name, type: 'article' });
}

const PREVIEW = 12;

const PLURAL: Record<string, string> = {
	'Research and innovation': 'research and innovation projects',
	Incubation: 'incubation programmes',
	Competition: 'competitions',
	Event: 'events',
	Training: 'training programmes',
	Partnership: 'partnership agreements',
	Visit: 'visits'
};

export default function ProjectDetail() {
	const { slug = '' } = useParams();
	const project = projectBySlug.get(slug);
	if (!project) return <NotFoundContent />;

	return (
		<div className="project-layout">
			<ProjectSidebar current={project} />
			{/* Keyed, so the gallery and artwork start afresh for each project. */}
			<div key={project.slug} className="min-w-0">
				<ProjectContent project={project} />
			</div>
		</div>
	);
}

function ProjectContent({ project }: { project: Project }) {
	const [lightbox, setLightbox] = useState<number | null>(null);
	const [showAll, setShowAll] = useState(false);
	const grid = useRef<HTMLUListElement>(null);

	const photos: ImageRef[] = [...(project.image ? [project.image] : []), ...(project.gallery ?? [])];
	const visible = showAll ? photos : photos.slice(0, PREVIEW);
	const coverage = pressByProject(project.slug);
	const others = projects.filter((other) => other.slug !== project.slug && other.type === project.type);
	// Same theme first, then the rest of the same type.
	const related = [...others.filter((other) => other.theme === project.theme), ...others.filter((other) => other.theme !== project.theme)].slice(0, 3);
	const papers = publicationsByProject(project.slug);
	const theme = project.theme && themeById.get(project.theme);
	const heroPhoto = project.image && project.image.fit !== 'contain' ? project.image : null;
	// A second photograph from the same event, when there is one.
	const insetPhoto = heroPhoto ? project.gallery?.find((photo) => photo.fit === 'cover' && photo.name !== heroPhoto.name) : undefined;

	const logo = `projects/${project.slug}/logo`;
	const [logoWidth, logoHeight] = hasImage(logo) ? imageSize(logo) : [0, 0];

	const eyebrow = `${project.type}${project.dateLabel ? ` · ${project.dateLabel}` : ''}`;
	const backLink = (
		<Link to={NAV.projects.to} className={`inline-flex items-center gap-2 text-sm font-semibold ${project.theme ? 'underline-offset-4 hover:underline' : 'text-ocean-800 hover:text-ink-900'}`}>
			<Icon name="arrow-left" className="h-4 w-4" />
			{NAV.projects.label}
		</Link>
	);

	function showEverything() {
		setShowAll(true);
		// Keep keyboard users anchored: move focus to the first newly shown photo.
		requestAnimationFrame(() => grid.current?.querySelectorAll<HTMLButtonElement>('button')[PREVIEW]?.focus());
	}

	return (
		<>
			{project.theme ? (
				<ProjectHero project={project} theme={project.theme} before={backLink} />
			) : heroPhoto ? (
				<PageIntro eyebrow={eyebrow} title={project.title} lede={project.tagline} photo={heroPhoto.name} photoAlt={heroPhoto.alt} inset={insetPhoto ? { photo: insetPhoto.name, alt: insetPhoto.alt } : undefined} before={backLink} />
			) : (
				<PageHeader eyebrow={eyebrow} title={project.title} lede={project.tagline} before={backLink} />
			)}

			<section className="bg-paper py-16 lg:py-24">
				<div className="container-page grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
					<Reveal>
						{logoWidth > 0 && (
							<div className="card mb-6 grid min-h-36 place-items-center p-6">
								<img src={img(logo)} width={logoWidth} height={logoHeight} alt={`${project.title} logo`} className="h-auto max-h-44 w-auto max-w-full" />
							</div>
						)}
						<dl className="card grid gap-5 p-6">
							<div>
								<dt className="eyebrow">Type</dt>
								<dd className="mt-1.5 font-semibold">{project.type}</dd>
							</div>
							{project.alsoKnownAs && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Also known as</dt>
									<dd className="mt-1.5 font-semibold">{project.alsoKnownAs}</dd>
								</div>
							)}
							{project.status && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Status</dt>
									<dd className="mt-2">
										<StatusTag status={project.status} />
									</dd>
								</div>
							)}
							{theme && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Research theme</dt>
									<dd className="mt-1.5 flex items-center gap-2 font-semibold">
										<span className={`theme-dot theme-${theme.id}`} aria-hidden="true" />
										{theme.label}
									</dd>
								</div>
							)}
							{project.funding && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Funding</dt>
									{project.funding.map((grant) => (
										<dd key={`${grant.funder}-${grant.year}`} className="mt-1.5 leading-snug">
											<span className="font-semibold">{grant.funder}</span>, {grant.year}
										</dd>
									))}
								</div>
							)}
							{filedPatents.includes(project.slug) && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Intellectual property</dt>
									<dd className="mt-1.5 font-semibold">Patent or copyright application in process</dd>
								</div>
							)}
							{project.dateLabel && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Date</dt>
									<dd className="mt-1.5 font-semibold">{project.dateLabel}</dd>
								</div>
							)}
							{project.areas && project.areas.length > 0 && (
								<div className="border-t border-ink-900/8 pt-5">
									<dt className="eyebrow">Research areas</dt>
									<dd className="mt-2 flex flex-wrap gap-2">
										{project.areas.map((area) => (
											<span key={area} className="tag tag-muted">
												{area}
											</span>
										))}
									</dd>
								</div>
							)}
						</dl>
						{project.image && (project.theme || project.image.fit === 'contain') && <ProjectImage image={project.image} sizes="(min-width: 1024px) 35vw, 100vw" className="card mt-6 aspect-[4/3]" priority />}
					</Reveal>

					<Reveal delay={1}>
						<p className="text-lg leading-relaxed text-ink-700">{project.summary}</p>
						{project.highlights && project.highlights.length > 0 && (
							<>
								<h2 className="mt-10 font-display text-2xl font-bold">Highlights</h2>
								<ul className="mt-5 grid gap-3">
									{project.highlights.map((item) => (
										<li key={item} className="flex gap-3">
											<Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-ocean-700" strokeWidth={2} />
											<span className="leading-relaxed text-ink-700">{item}</span>
										</li>
									))}
								</ul>
							</>
						)}
						{project.outcomes && project.outcomes.length > 0 && (
							<>
								<h2 className="mt-10 font-display text-2xl font-bold">Outcomes and recognition</h2>
								<ul className="mt-5 grid gap-3">
									{project.outcomes.map((item) => (
										<li key={item} className="flex gap-3">
											<Icon name="trophy" className="mt-0.5 h-5 w-5 shrink-0 text-ocean-700" />
											<span className="leading-relaxed text-ink-700">{item}</span>
										</li>
									))}
								</ul>
							</>
						)}
						{project.partners && project.partners.length > 0 && (
							<>
								<h2 className="mt-10 font-display text-2xl font-bold">Partners</h2>
								<ul className="mt-5 flex flex-wrap gap-2">
									{project.partners.map((partner) => (
										<li key={partner} className="tag tag-muted px-3 py-1.5 text-sm">
											{partner}
										</li>
									))}
								</ul>
							</>
						)}
					</Reveal>
				</div>
			</section>

			{project.theme && <ProjectStory slug={project.slug} theme={project.theme} />}

			{papers.length > 0 && (
				<section className="border-t border-ink-900/8 bg-white py-16 lg:py-24" aria-labelledby="papers-heading">
					<div className="container-page grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
						<div>
							<h2 id="papers-heading" className="font-display text-3xl font-bold">
								{papers.length === 1 ? 'One paper' : `${papers.length} papers`}
							</h2>
							<Link to={NAV.publications.to} className="link mt-4 inline-flex items-center gap-1.5">
								{NAV.publications.label}
								<Icon name="arrow-right" className="h-4 w-4" />
							</Link>
						</div>
						<ul className="paper-list">
							{papers.map((item, index) => (
								<li key={item.id}>
									<PublicationItem item={item} index={index} showYear showProjects={false} />
								</li>
							))}
						</ul>
					</div>
				</section>
			)}

			{photos.length > 1 && (
				<section className="border-y border-ink-900/8 bg-white py-16 lg:py-24" aria-labelledby="photos-heading">
					<div className="container-page">
						<p className="eyebrow">Gallery</p>
						<h2 id="photos-heading" className="mt-2 font-display text-3xl font-bold">
							{photos.length} images
						</h2>
						<ul ref={grid} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
							{visible.map((photo, index) => (
								<li key={photo.name}>
									<button type="button" onClick={() => setLightbox(index)} className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-ink-900/8 bg-paper" aria-label={`Open image ${index + 1} of ${photos.length}: ${photo.alt}`}>
										<img src={img(photo.name, 'sm')} alt="" loading="lazy" decoding="async" className={`aspect-[4/3] w-full ${photo.fit === 'contain' ? 'object-contain p-2' : 'object-cover'}`} />
									</button>
								</li>
							))}
						</ul>
						{photos.length > PREVIEW && !showAll && (
							<button type="button" className="btn btn-primary mt-8" onClick={showEverything}>
								Show all {photos.length} images
							</button>
						)}
					</div>
				</section>
			)}

			{lightbox !== null && <Lightbox photos={photos} index={lightbox} onIndexChange={setLightbox} title={project.title} onClose={() => setLightbox(null)} />}

			{(project.links.length > 0 || coverage.length > 0) && (
				<section className="bg-paper py-16 lg:py-20" aria-labelledby="links-heading">
					<div className="container-page">
						<h2 id="links-heading" className="font-display text-2xl font-bold">
							Links and coverage
						</h2>
						{coverage.length > 0 && (
							<ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
								{coverage.map((item) => (
									<li key={item.slug} className="card p-5">
										<p className="text-xs font-semibold text-ink-600">
											{item.outlet}
											{item.dateLabel && ` · ${item.dateLabel}`}
										</p>
										<SmartLink href={item.url} className="link mt-1.5 inline-block">
											{item.headline}
										</SmartLink>
									</li>
								))}
							</ul>
						)}
						<ul className="mt-6 flex flex-wrap gap-3">
							{project.links.map((link) => (
								<li key={link.url}>
									<SmartLink href={link.url} className="btn btn-ghost btn-sm">
										{link.label}
										<Icon name={link.url.startsWith('/') ? 'arrow-right' : 'arrow-up-right'} className="h-4 w-4" />
									</SmartLink>
								</li>
							))}
						</ul>
					</div>
				</section>
			)}

			{related.length > 0 && (
				<section className="border-t border-ink-900/8 bg-white py-16 lg:py-20" aria-labelledby="related-heading">
					<div className="container-page">
						<h2 id="related-heading" className="font-display text-2xl font-bold">
							More {PLURAL[project.type] ?? 'work'}
						</h2>
						<ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{related.map((other) => (
								<li key={other.slug}>
									<ProjectCard project={other} />
								</li>
							))}
						</ul>
					</div>
				</section>
			)}

			<CtaBand />
		</>
	);
}
