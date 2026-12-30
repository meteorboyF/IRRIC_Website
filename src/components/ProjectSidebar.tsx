import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { projects } from '../data/projects';
import { themes } from '../data/themes';
import type { Project, ProjectType } from '../data/types';
import { lockScroll } from '../lib/scrollLock';
import { Icon } from './Icon';

const OTHER_TYPES: { type: ProjectType; label: string }[] = [
	{ type: 'Incubation', label: 'Incubation' },
	{ type: 'Competition', label: 'Competitions' },
	{ type: 'Event', label: 'Events' },
	{ type: 'Training', label: 'Training' },
	{ type: 'Partnership', label: 'Partnerships' },
	{ type: 'Visit', label: 'Visits' }
];

/** Research projects by theme, then everything else by type. */
const GROUPS: { id: string; label: string; themeClass?: string; items: Project[] }[] = [
	...themes.map((theme) => ({ id: theme.id, label: theme.label, themeClass: `theme-${theme.id}`, items: projects.filter((project) => project.theme === theme.id) })),
	...OTHER_TYPES.map(({ type, label }) => ({ id: type, label, items: projects.filter((project) => !project.theme && project.type === type) }))
].filter((group) => group.items.length > 0);

const found = (project: Project, words: string[]) => {
	const text = `${project.title} ${project.alsoKnownAs ?? ''} ${project.tagline}`.toLocaleLowerCase('en-GB');
	return words.every((word) => text.includes(word));
};

/**
 * Every project, one click away from any project page: a column beside the
 * page on wide screens, and a bar that opens the same list on smaller ones.
 */
export function ProjectSidebar({ current }: { current: Project }) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const list = useRef<HTMLDivElement>(null);
	const toggle = useRef<HTMLButtonElement>(null);
	const panelId = useId();
	const inputId = useId();

	// Close the small-screen list after choosing a project.
	const [lastSlug, setLastSlug] = useState(current.slug);
	if (lastSlug !== current.slug) {
		setLastSlug(current.slug);
		setOpen(false);
	}

	// Bring the current project into view inside the list, without moving the page.
	useEffect(() => {
		const box = list.current;
		const link = box?.querySelector<HTMLElement>('[aria-current="page"]');
		if (!box || !link) return;
		const offset = link.getBoundingClientRect().top - box.getBoundingClientRect().top;
		if (offset < 48 || offset > box.clientHeight - 48) box.scrollTop += offset - box.clientHeight / 3;
	}, [current.slug, open]);

	useEffect(() => {
		if (!open) return;
		const unlock = lockScroll();
		const wide = window.matchMedia('(min-width: 80rem)');
		const onKey = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			setOpen(false);
			toggle.current?.focus();
		};
		const onWide = () => setOpen(false);
		window.addEventListener('keydown', onKey);
		wide.addEventListener('change', onWide);
		return () => {
			unlock();
			window.removeEventListener('keydown', onKey);
			wide.removeEventListener('change', onWide);
		};
	}, [open]);

	const words = query.trim().toLocaleLowerCase('en-GB').split(/\s+/).filter(Boolean);
	const groups = GROUPS.map((group) => ({ ...group, items: group.items.filter((project) => found(project, words)) })).filter((group) => group.items.length > 0);

	return (
		<nav className="project-sidebar" aria-label="All projects">
			<button ref={toggle} type="button" className="project-sidebar-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
				<Icon name={open ? 'close' : 'menu'} className="h-5 w-5 shrink-0" strokeWidth={2} />
				All projects
				<span className="ml-auto min-w-0 truncate font-medium text-ink-600">{current.title}</span>
			</button>

			<div id={panelId} className={`project-sidebar-panel ${open ? 'is-open' : ''}`}>
				<div className="border-b border-ink-900/8 p-4">
					<label htmlFor={inputId} className="block text-sm font-semibold">
						Find a project
					</label>
					<div className="relative mt-2">
						<Icon name="search" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-600" />
						<input id={inputId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" className="h-11 w-full rounded-full border border-ink-900/20 bg-white pr-3 pl-9 text-base xl:text-sm" />
					</div>
				</div>
				<div ref={list} className="project-sidebar-list">
					{groups.map((group) => (
						<div key={group.id} className={group.themeClass} role="group" aria-labelledby={`${panelId}-${group.id}`}>
							<p id={`${panelId}-${group.id}`}>
								{group.themeClass && <span className="theme-dot" aria-hidden="true" />}
								{group.label}
							</p>
							<ul>
								{group.items.map((project) => (
									<li key={project.slug}>
										<Link to={`/projects/${project.slug}/`} aria-current={project.slug === current.slug ? 'page' : undefined}>
											{project.title}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
					<p role="status" className={groups.length ? 'sr-only' : 'p-4 text-sm text-ink-700'}>
						{groups.length ? '' : 'No project matches that search.'}
					</p>
				</div>
			</div>
		</nav>
	);
}
