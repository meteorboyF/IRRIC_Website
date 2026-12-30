import type { DiagramCell, DiagramData } from '../../data/types';
import { Reveal } from '../Reveal';
import { diagramIcons } from './icons';

const STAGGER = [0, 1, 2, 3, 4] as const;
const step = (index: number) => STAGGER[index] ?? 4;

function DiagramIcon({ name }: { name?: string }) {
	const path = name && diagramIcons[name];
	if (!path) return null;
	return (
		<span className="diagram-icon" aria-hidden="true">
			<svg viewBox="0 0 24 24">
				<path d={path} />
			</svg>
		</span>
	);
}

function Cell({ cell }: { cell: DiagramCell }) {
	return (
		<>
			<DiagramIcon name={cell.icon} />
			<div>
				<p className="diagram-label">{cell.label}</p>
				{cell.note && <p className="diagram-note">{cell.note}</p>}
			</div>
		</>
	);
}

/** Two people or things on either side, and what stands between them. */
function Gap({ cells }: { cells: DiagramCell[] }) {
	const from = cells[0];
	const to = cells.at(-1);
	if (!from || !to) return null;
	return (
		<div className="diagram-gap">
			<Reveal className="diagram-card">
				<Cell cell={from} />
			</Reveal>
			<ul className="diagram-barriers" aria-label="What stands between them">
				{cells.slice(1, -1).map((cell, index) => (
					<Reveal as="li" key={cell.label} delay={step(index + 1)}>
						{cell.label}
					</Reveal>
				))}
			</ul>
			<Reveal delay={4} className="diagram-card">
				<Cell cell={to} />
			</Reveal>
		</div>
	);
}

/** One subject and the three things it leads to. Routes are ranked, so they deepen in tone. */
function Branch({ cells, ranked }: { cells: DiagramCell[]; ranked: boolean }) {
	const [subject, ...rest] = cells;
	if (!subject) return null;
	return (
		<div className="diagram-branch">
			<Reveal className="diagram-card">
				<Cell cell={subject} />
			</Reveal>
			<ul className={ranked ? 'diagram-ranked' : undefined}>
				{rest.map((cell, index) => (
					<Reveal as="li" key={cell.label} delay={step(index + 1)}>
						<Cell cell={cell} />
					</Reveal>
				))}
			</ul>
		</div>
	);
}

/** Things that happen, or add up, in order. */
function Row({ cells, kind }: { cells: DiagramCell[]; kind: 'moments' | 'steps' | 'parts' }) {
	const items = cells.map((cell, index) => (
		<Reveal as="li" key={cell.label} delay={step(index)}>
			<Cell cell={cell} />
		</Reveal>
	));
	const className = `diagram-row diagram-${kind} ${cells.length === 4 ? 'diagram-four' : ''}`;
	return kind === 'parts' ? <ul className={className}>{items}</ul> : <ol className={className}>{items}</ol>;
}

function Compare({ cells }: { cells: DiagramCell[] }) {
	return (
		<ul className="diagram-compare">
			{cells.map((cell, index) => (
				<Reveal as="li" key={cell.label} delay={step(index * 2)}>
					<Cell cell={cell} />
				</Reveal>
			))}
		</ul>
	);
}

const SPIKE = 'M20 210C120 206 170 170 250 172S380 196 440 150S520 40 570 40S640 130 700 190';
const FLAT = 'M20 196C120 190 170 164 250 160S380 150 440 134S520 116 570 118S640 150 700 180';

/** Demand through a day against the power available. A sketch of the idea, not data. */
function Peak({ flat }: { flat: boolean }) {
	return (
		<Reveal className="diagram-peak">
			<svg viewBox="0 0 720 270" role="img" aria-label={flat ? 'A sketch of demand over a day that stays below the power available, compared with the original peak.' : 'A sketch of demand over a day. In the evening it rises above the power available, and there is a power cut.'}>
				{!flat && (
					<>
						<clipPath id="above-supply">
							<path d="M0 0H720V100H0Z" />
						</clipPath>
						<path className="peak-cut" clipPath="url(#above-supply)" d={`${SPIKE}V270H20Z`} />
					</>
				)}
				{flat && <path className="peak-before" d={SPIKE} />}
				<path className="peak-supply" d="M20 100H700" />
				<path className="peak-demand" d={flat ? FLAT : SPIKE} />
				<text x="20" y="88">
					Power available
				</text>
				<text x="20" y="160">
					Power needed
				</text>
				{!flat && (
					<text x="570" y="26" textAnchor="middle">
						Power cut
					</text>
				)}
				<text x="60" y="258">
					Morning
				</text>
				<text x="570" y="258" textAnchor="middle">
					Evening
				</text>
			</svg>
			<p className="diagram-note">An illustration, not real data.</p>
		</Reveal>
	);
}

/** Draws one project diagram as real text and line icons, in the project's theme colours. */
export function Diagram({ data, className = '' }: { data: DiagramData; className?: string }) {
	const { cells, kind } = data;
	return (
		<div className={`diagram ${className}`}>
			{kind === 'gap' && <Gap cells={cells} />}
			{(kind === 'hub' || kind === 'routes') && <Branch cells={cells} ranked={kind === 'routes'} />}
			{(kind === 'moments' || kind === 'steps' || kind === 'parts') && <Row cells={cells} kind={kind} />}
			{kind === 'compare' && <Compare cells={cells} />}
			{(kind === 'peak' || kind === 'peak-flat') && <Peak flat={kind === 'peak-flat'} />}
		</div>
	);
}
