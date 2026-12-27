import { useId, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { acceptedPatents, filedPatents } from '../data/patents';
import { projectBySlug } from '../data/projects';
import { FIRST_LAB_YEAR, publications } from '../data/publications';
import { themeById, themes } from '../data/themes';
import type { Publication, PublicationKind, ThemeId } from '../data/types';
import { CtaBand } from '../components/CtaBand';
import { Icon } from '../components/Icon';
import { ProjectArt } from '../components/art/ProjectArt';
import { PaperConstellation } from '../components/PaperConstellation';
import { PaperTimeline } from '../components/PaperTimeline';
import { authorLine, paperArt, PublicationItem } from '../components/PublicationItem';
import { SmartLink } from '../components/SmartLink';
import { useHydrated } from '../hooks/useHydrated';
import { seo } from '../lib/seo';

export const meta = () =>
	seo({
		title: 'Publications',
		description: `${publications.length} journal articles, conference papers, book chapters and preprints by Prof. Khondaker A. Mamun and co-authors at AIMS Lab, IRIIC and partner institutions, searchable by research theme, type and project.`,
		path: '/publications/'
	});

const KINDS: PublicationKind[] = ['Journal article', 'Conference paper', 'Book chapter', 'Book', 'Preprint'];
const countFor = (id: ThemeId) => publications.filter((item) => item.theme === id).length;
const FEATURED = publications.filter((item) => item.featured);

function matches(item: Publication, query: string): boolean {
	if (!query) return true;
	const related = (item.projects ?? []).map((slug) => projectBySlug.get(slug)?.title);
	const haystack = [item.title, ...item.authors, item.venue, item.kind, String(item.year), themeById.get(item.theme)?.label, ...related].join(' ').toLocaleLowerCase('en-GB');
	return query
		.toLocaleLowerCase('en-GB')
		.split(/\s+/)
		.every((word) => haystack.includes(word));
}

/** Papers grouped by year, in the order they are given (newest first). */
function byYear(list: Publication[]): [number, Publication[]][] {
	const groups = new Map<number, Publication[]>();
	for (const item of list) groups.set(item.year, [...(groups.get(item.year) ?? []), item]);
	return [...groups];
}

function YearGroup({ year, items }: { year: number; items: Publication[] }) {
	return (
		<section className="grid gap-6 border-t border-ink-900/10 py-10 lg:grid-cols-[10rem_1fr]" aria-labelledby={`year-${year}`}>
			<h3 id={`year-${year}`} className="scroll-mt-28 self-start font-display text-4xl font-bold text-ocean-800 tabular-nums lg:sticky lg:top-24">
				{year}
			</h3>
			<ul className="paper-list">
				{items.map((item, index) => (
					<li key={item.id}>
						<PublicationItem item={item} index={index} headingLevel="h4" />
					</li>
				))}
			</ul>
		</section>
	);
}

export default function Publications() {
	const searchId = useId();
	const kindId = useId();
	const hydrated = useHydrated();
	const [params, setParams] = useSearchParams();
	const [query, setQuery] = useState('');
	const [kind, setKind] = useState<PublicationKind | null>(null);

	// The theme lives in the address, so a filtered list can be linked to. It is
	// read after hydration because the prerendered page has no query string.
	const wanted = hydrated ? params.get('theme') : null;
	const theme = themes.find((option) => option.id === wanted)?.id ?? null;
	const setTheme = (next: ThemeId | null) => setParams(next ? { theme: next } : {}, { replace: true, preventScrollReset: true });

	const results = useMemo(() => publications.filter((item) => (theme === null || item.theme === theme) && (kind === null || item.kind === kind) && matches(item, query.trim())), [theme, kind, query]);
	const shown = useMemo(() => new Set(results.map((item) => item.id)), [results]);
	const recent = byYear(results.filter((item) => item.year >= FIRST_LAB_YEAR));
	const earlier = byYear(results.filter((item) => item.year < FIRST_LAB_YEAR));
	const filtersActive = theme !== null || kind !== null || query.trim() !== '';
	function clearFilters() {
		setQuery('');
		setKind(null);
		setTheme(null);
	}

	return (
		<>
			<section className="on-dark surface-deep relative overflow-hidden">
				<PaperConstellation className="constellation-fade absolute inset-y-0 right-0 w-full lg:w-[70%]" />
				<div className="container-page pointer-events-none relative flex min-h-[26rem] flex-col justify-end pt-24 pb-14 lg:min-h-[34rem] lg:pb-20">
					<div className="rise max-w-2xl">
						<h1 className="text-[clamp(2.75rem,7vw,5.5rem)] leading-none text-white">Publications</h1>
						<p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
							{publications.length} papers by Prof. Khondaker A. Mamun and co-authors, from early research to today’s work at AIMS Lab and IRIIC. Each point is one paper, coloured by research theme.
						</p>
					</div>
				</div>
			</section>

			<section className="bg-white py-20 lg:py-24" aria-labelledby="selected-heading">
				<div className="container-page">
					<h2 id="selected-heading" className="text-[clamp(1.8rem,3.4vw,2.75rem)]">
						Selected papers
					</h2>
					<ul className="mt-10 grid gap-5 lg:grid-cols-3">
						{FEATURED.map((item) => (
							<li key={item.id} className={`theme-${item.theme} theme-ground group relative flex flex-col overflow-hidden rounded-3xl`}>
								<ProjectArt slug={paperArt(item)} theme={item.theme} className="h-56 w-full" gap={6} interactive />
								<div className="flex grow flex-col p-7 pt-3">
									<h3 className="font-display text-2xl leading-tight font-semibold">
										<SmartLink href={item.url ?? ''} className="stretched decoration-2 underline-offset-4 group-hover:underline">
											{item.title}
										</SmartLink>
									</h3>
									<p className="mt-4 text-[0.9375rem] leading-relaxed">{authorLine(item)}</p>
									<p className="mt-auto flex items-end justify-between gap-4 pt-6 font-semibold">
										<span>
											<cite>{item.venue}</cite>, {item.year}
										</span>
										<Icon name="arrow-up-right" className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
									</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-paper py-20 lg:py-24" aria-labelledby="papers-heading">
				<div className="container-page">
					<h2 id="papers-heading" className="text-[clamp(1.8rem,3.4vw,2.75rem)]">
						All papers
					</h2>
					<div role="group" aria-label="Research theme" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
						{themes.map((option) => (
							<button key={option.id} type="button" className={`theme-tile theme-${option.id} theme-ground group ${theme !== null && theme !== option.id ? 'is-dim' : ''}`} aria-pressed={theme === option.id} onClick={() => setTheme(theme === option.id ? null : option.id)}>
								<ProjectArt slug={option.emblem} theme={option.id} className="theme-tile-art" gap={5} />
								<span className="relative font-display text-4xl font-bold tabular-nums sm:text-5xl">
									{countFor(option.id)}
									<span className="sr-only"> papers: </span>
								</span>
								<span className="relative font-display text-base leading-tight font-semibold sm:text-xl">{option.label}</span>
							</button>
						))}
					</div>

					<div className="mt-14">
						<h3 className="mb-6 text-2xl">Papers by year</h3>
						<PaperTimeline papers={publications} shown={shown} />
					</div>

					<div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
						<div className="w-full sm:max-w-md">
							<label htmlFor={searchId} className="mb-1.5 block text-sm font-semibold text-ink-800">
								Search papers
							</label>
							<div className="relative">
								<input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value.slice(0, 80))} maxLength={80} placeholder="Try ‘EEG’, ‘stroke’ or ‘Marzia Zaman’" className="field pr-10" autoComplete="off" />
								<Icon name="search" className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-ink-500" />
							</div>
						</div>
						<div>
							<label htmlFor={kindId} className="mb-1.5 block text-sm font-semibold text-ink-800">
								Type
							</label>
							<select id={kindId} value={kind ?? ''} onChange={(event) => setKind(KINDS.find((option) => option === event.target.value) ?? null)} className="field sm:w-56">
								<option value="">All types</option>
								{KINDS.map((option) => (
									<option key={option} value={option}>
										{option} ({publications.filter((item) => item.kind === option).length})
									</option>
								))}
							</select>
						</div>
					</div>
					<div className="mt-6 mb-8 flex flex-wrap items-center gap-x-6 gap-y-2">
						<p className="text-sm font-medium text-ink-700" aria-live="polite" aria-atomic="true">
							{results.length} of {publications.length} papers
						</p>
						{filtersActive && (
							<button type="button" className="link text-sm" onClick={clearFilters}>
								Clear filters
							</button>
						)}
					</div>

					{recent.map(([year, items]) => (
						<YearGroup key={year} year={year} items={items} />
					))}

					{earlier.length > 0 && (
						<div className="mt-10">
							<p className="max-w-2xl pb-10 text-lg leading-relaxed text-ink-700">Papers before {FIRST_LAB_YEAR} are Prof. Mamun’s earlier work, published before AIMS Lab was founded in December 2014 or in its first weeks.</p>
							{earlier.map(([year, items]) => (
								<YearGroup key={year} year={year} items={items} />
							))}
						</div>
					)}

					{results.length === 0 && (
						<div className="rounded-2xl border border-dashed border-ink-900/20 bg-white p-10 text-center">
							<p className="font-display text-xl font-bold text-ink-900">No papers match those filters</p>
							<p className="mt-2 text-sm text-ink-600">Try fewer words, or clear the filters to see every paper.</p>
							<button type="button" className="btn btn-ghost btn-sm mt-5" onClick={clearFilters}>
								Clear filters
							</button>
						</div>
					)}
				</div>
			</section>

			<section className="bg-white py-20 lg:py-24" aria-labelledby="patents-heading">
				<div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
					<div>
						<h2 id="patents-heading" className="text-[clamp(1.8rem,3.4vw,2.75rem)]">
							Patents and copyrights
						</h2>
						<ul className="mt-8 grid gap-6">
							{acceptedPatents.map((item) => (
								<li key={item.title} className="border-t border-ink-900/12 pt-5">
									<p className="font-display text-lg leading-snug font-semibold">
										{item.project ? (
											<Link to={`/projects/${item.project}/`} className="link">
												{item.title}
											</Link>
										) : (
											item.title
										)}
									</p>
									{item.reference && <p className="mt-1 text-[0.9375rem] text-ink-600">{item.reference}</p>}
								</li>
							))}
						</ul>
					</div>
					<div>
						<h3 className="text-2xl">Applications in process</h3>
						<ul className="mt-6 flex flex-wrap gap-2.5">
							{filedPatents.map((slug) => {
								const project = projectBySlug.get(slug);
								return (
									project && (
										<li key={slug}>
											<Link to={`/projects/${slug}/`} className="chip">
												{project.theme && <span className={`theme-dot theme-${project.theme}`} aria-hidden="true" />}
												{project.title}
											</Link>
										</li>
									)
								);
							})}
						</ul>
					</div>
				</div>
			</section>

			<CtaBand />
		</>
	);
}
