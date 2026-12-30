import { useId, useMemo, useState } from 'react';
import { projectTypes, projectYear, projects } from '../data/projects';
import { themes } from '../data/themes';
import type { Project, ProjectStatus, ProjectType, ThemeId } from '../data/types';
import { ArtWall } from '../components/art/ArtWall';
import { CtaBand } from '../components/CtaBand';
import { GalleryModal } from '../components/GalleryModal';
import { Icon } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { seo } from '../lib/seo';

export const meta = () =>
	seo({
		title: 'Projects',
		description: 'Research projects, incubation cohorts, hackathons, events and partnerships from IRIIC at United International University, searchable by type, research theme, year and status.',
		path: '/projects/',
		image: 'hero/projects'
	});

type Sort = 'featured' | 'newest' | 'oldest' | 'az';
const STATUSES: Exclude<ProjectStatus, null>[] = ['Ongoing', 'Commercialised', 'Completed'];
const YEARS = [...new Set(projects.map(projectYear).filter((year): year is number => year !== null))].sort((a, b) => b - a);

const RESEARCH: ProjectType = 'Research and innovation';
/** The index's own short names for each type of work. */
const TYPE_NAMES: Record<ProjectType, string> = { 'Research and innovation': 'Research', Incubation: 'Incubation', Competition: 'Hackathons', Event: 'Events', Training: 'Training', Partnership: 'Agreements', Visit: 'Visits' };
const themeCount = (id: ThemeId) => projects.filter((project) => project.theme === id).length;

function matches(project: Project, query: string): boolean {
	if (!query) return true;
	const haystack = [project.title, project.alsoKnownAs, project.tagline, project.type, project.summary, project.dateLabel, themes.find((theme) => theme.id === project.theme)?.label, ...(project.funding ?? []).map((grant) => grant.funder), ...(project.areas ?? []), ...(project.partners ?? [])].filter(Boolean).join(' ').toLocaleLowerCase('en-GB');
	return query
		.toLocaleLowerCase('en-GB')
		.split(/\s+/)
		.every((word) => haystack.includes(word));
}

function sortProjects(list: Project[], sort: Sort): Project[] {
	if (sort === 'featured') return list;
	const copy = [...list];
	if (sort === 'az') return copy.sort((a, b) => a.title.localeCompare(b.title, 'en-GB'));
	return copy.sort((a, b) => {
		// Undated items sink to the end in both date orders.
		if (a.sortKey === 0 && b.sortKey === 0) return a.title.localeCompare(b.title, 'en-GB');
		if (a.sortKey === 0) return 1;
		if (b.sortKey === 0) return -1;
		return sort === 'newest' ? b.sortKey - a.sortKey : a.sortKey - b.sortKey;
	});
}

function FilterGroup<T extends string | number>({ label, options, value, onChange, format = String }: { label: string; options: readonly T[]; value: T | null; onChange: (value: T | null) => void; format?: (value: T) => string }) {
	return (
		<fieldset className="min-w-0">
			<legend className="mb-2 text-xs font-semibold text-ink-700">{label}</legend>
			<div className="flex flex-wrap gap-2">
				<button type="button" className="chip" aria-pressed={value === null} onClick={() => onChange(null)}>
					All
				</button>
				{options.map((option) => (
					<button key={option} type="button" className="chip" aria-pressed={value === option} onClick={() => onChange(value === option ? null : option)}>
						{format(option)}
					</button>
				))}
			</div>
		</fieldset>
	);
}

export default function Projects() {
	const searchId = useId();
	const sortId = useId();
	const [query, setQuery] = useState('');
	const [sort, setSort] = useState<Sort>('featured');
	const [type, setType] = useState<ProjectType | null>(null);
	const [theme, setTheme] = useState<ThemeId | null>(null);
	const [year, setYear] = useState<number | null>(null);
	const [status, setStatus] = useState<Exclude<ProjectStatus, null> | null>(null);
	const [gallery, setGallery] = useState<Project | null>(null);

	const results = useMemo(() => {
		const query_ = query.trim();
		const filtered = projects.filter((project) => (type === null || project.type === type) && (theme === null || project.theme === theme) && (year === null || projectYear(project) === year) && (status === null || project.status === status) && matches(project, query_));
		return sortProjects(filtered, sort);
	}, [query, sort, type, theme, year, status]);

	const filtersActive = query.trim() !== '' || type !== null || theme !== null || year !== null || status !== null;
	function clearFilters() {
		setQuery('');
		setType(null);
		setTheme(null);
		setYear(null);
		setStatus(null);
	}

	function chooseType(next: ProjectType | null) {
		setType(next);
		// Themes only sort research, so they leave with it.
		if (next !== null && next !== RESEARCH) setTheme(null);
	}

	return (
		<>
			<section className="surface-sky overflow-hidden">
				<div className="container-page grid items-center gap-10 pt-12 pb-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:pt-16 lg:pb-20">
					<div className="rise">
						<h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] text-balance">Everything IRIIC has built, run and signed</h1>
						<p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700">Research projects, incubation cohorts, hackathons, events, visits and partnership agreements.</p>
					</div>
					<ArtWall slugs={['virtual-eye-doc', 'susastho-ai', 'mindwave-analytics', 'cmed', 'bolte-chai', 'i-power', 'covid-19-surveillance', 'ckd', 'aimscribe']} />
				</div>
			</section>

			<section className="bg-white py-20 lg:py-24" aria-labelledby="index-heading">
				<div className="container-page">
					<h2 id="index-heading" className="sr-only">
						Project index
					</h2>
					<div role="group" aria-label="Type of work" className="flex flex-wrap gap-x-7 gap-y-2">
						<button type="button" className="index-tab" aria-pressed={type === null} onClick={() => chooseType(null)}>
							Everything<sup>{projects.length}</sup>
						</button>
						{projectTypes.map((option) => (
							<button key={option} type="button" className="index-tab" aria-pressed={type === option} onClick={() => chooseType(type === option ? null : option)}>
								{TYPE_NAMES[option]}
								<sup>{projects.filter((project) => project.type === option).length}</sup>
							</button>
						))}
					</div>

					{(type === null || type === RESEARCH) && (
						<div role="group" aria-label="Research theme" className="mt-8 flex flex-wrap gap-2">
							{themes.map((option) => (
								<button key={option.id} type="button" className="chip" aria-pressed={theme === option.id} onClick={() => setTheme(theme === option.id ? null : option.id)}>
									<span className={`theme-dot theme-${option.id}`} aria-hidden="true" />
									{option.label}
									<span className="font-medium opacity-70">{themeCount(option.id)}</span>
								</button>
							))}
						</div>
					)}

					<div className="mt-10 grid gap-6 border-t border-ink-900/10 pt-8">
						<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
							<div className="w-full sm:max-w-md">
								<label htmlFor={searchId} className="mb-1.5 block text-sm font-semibold text-ink-800">
									Search projects
								</label>
								<div className="relative">
									<input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value.slice(0, 80))} maxLength={80} placeholder="Try ‘endometriosis’, ‘BCI’ or ‘Toronto’" className="field pr-10" autoComplete="off" />
									<Icon name="search" className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-ink-500" />
								</div>
							</div>
							<div>
								<label htmlFor={sortId} className="mb-1.5 block text-sm font-semibold text-ink-800">
									Sort
								</label>
								<select id={sortId} value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="field sm:w-48">
									<option value="featured">Featured</option>
									<option value="newest">Newest first</option>
									<option value="oldest">Oldest first</option>
									<option value="az">A to Z</option>
								</select>
							</div>
						</div>
						<div className="grid gap-6 lg:grid-cols-2">
							<FilterGroup label="Year" options={YEARS} value={year} onChange={setYear} />
							<FilterGroup label="Status" options={STATUSES} value={status} onChange={setStatus} />
						</div>
					</div>

					<div className="mt-6 flex flex-wrap items-center justify-between gap-3">
						<p className="text-sm font-medium text-ink-700" aria-live="polite" aria-atomic="true">
							{results.length} of {projects.length} {projects.length === 1 ? 'item' : 'items'}
						</p>
						{filtersActive && (
							<button type="button" className="link text-sm" onClick={clearFilters}>
								Clear filters
							</button>
						)}
					</div>

					{results.length > 0 ? (
						<ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{results.map((project) => (
								<li key={project.slug}>
									<ProjectCard project={project} onOpenGallery={setGallery} />
								</li>
							))}
						</ul>
					) : (
						<div className="mt-8 rounded-2xl border border-dashed border-ink-900/20 bg-paper p-10 text-center">
							<p className="font-display text-xl font-bold text-ink-900">Nothing matches those filters</p>
							<p className="mt-2 text-sm text-ink-600">Try a broader search, or clear the filters to see everything.</p>
							<button type="button" className="btn btn-ghost btn-sm mt-5" onClick={clearFilters}>
								Clear filters
							</button>
						</div>
					)}
				</div>
			</section>

			{gallery && <GalleryModal project={gallery} onClose={() => setGallery(null)} />}

			<CtaBand />
		</>
	);
}
