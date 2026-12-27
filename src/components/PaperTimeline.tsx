import { useState } from 'react';
import type { Publication } from '../data/types';

interface Props {
	papers: Publication[];
	/** Ids left after filtering; the rest are dimmed. */
	shown: ReadonlySet<string>;
}

/** One block per paper, stacked by year. A year's column jumps to its list. */
export function PaperTimeline({ papers, shown }: Props) {
	const [active, setActive] = useState<Publication | null>(null);
	const newest = Math.max(...papers.map((item) => item.year));
	const oldest = Math.min(...papers.map((item) => item.year));
	const years = Array.from({ length: newest - oldest + 1 }, (_, offset) => oldest + offset);

	return (
		<div>
			<ol className="flex items-end gap-1 sm:gap-1.5" onPointerLeave={() => setActive(null)}>
				{years.map((year) => {
					// Grouped by theme, so each column reads as bands of colour.
					const stack = papers.filter((item) => item.year === year).sort((a, b) => a.theme.localeCompare(b.theme));
					const count = stack.filter((item) => shown.has(item.id)).length;
					const column = (
						<>
							<span className="flex flex-col-reverse gap-0.5" aria-hidden="true">
								{stack.map((item) => (
									<span key={item.id} data-paper={item.id} className={`timeline-cell theme-${item.theme} ${shown.has(item.id) ? '' : 'is-dim'} ${active?.id === item.id ? 'is-active' : ''}`} />
								))}
							</span>
							<span className="mt-2 block text-center text-xs font-semibold text-ink-600 tabular-nums" aria-hidden="true">
								<span className="max-md:hidden">{year}</span>
								<span className="md:hidden">{String(year).slice(2)}</span>
							</span>
						</>
					);
					return (
						<li key={year} className="min-w-0 flex-1">
							{count > 0 ? (
								<a
									href={`#year-${year}`}
									aria-label={`${year}: ${count} ${count === 1 ? 'paper' : 'papers'}`}
									className="timeline-year block"
									onPointerOver={(event) => {
										const id = event.target instanceof HTMLElement ? event.target.dataset.paper : undefined;
										if (id) setActive(papers.find((item) => item.id === id) ?? null);
									}}
								>
									{column}
								</a>
							) : (
								column
							)}
						</li>
					);
				})}
			</ol>
			<p className="mt-5 flex min-h-12 items-start gap-3 text-[0.9375rem] text-ink-700 max-md:hidden" aria-hidden="true">
				{active ? (
					<>
						<span className={`theme-dot theme-${active.theme} mt-1.5`} />
						<span>
							<span className="font-semibold text-ink-900">{active.title}</span>, {active.year}
						</span>
					</>
				) : (
					'One block is one paper. Choose a year to jump to its list.'
				)}
			</p>
		</div>
	);
}
