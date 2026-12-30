import { Link } from 'react-router';
import { partners } from '../data/partners';
import { publications } from '../data/publications';
import { themes } from '../data/themes';
import { press } from '../data/press';
import { projectBySlug, projects } from '../data/projects';
import { formatDeadline, openVacancies } from '../data/vacancies';
import { CentresShowcase } from '../components/CentresShowcase';
import { CtaBand } from '../components/CtaBand';
import { HeroShowcase } from '../components/HeroShowcase';
import { Icon, type IconName } from '../components/Icon';
import { PaperConstellation } from '../components/PaperConstellation';
import { PartnerLogo } from '../components/PartnerLogo';
import { PhotoMosaic, type MosaicItem } from '../components/PhotoMosaic';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SmartLink } from '../components/SmartLink';
import { Traces } from '../components/Traces';
import { NAV } from '../components/nav';
import { BUILD_DATE } from '../lib/config';
import { img, imageSize, srcSet } from '../lib/img';
import { seo } from '../lib/seo';

export const meta = () =>
	seo({
		title: 'Home',
		description: 'IRIIC, the Institute of Research, Innovation, Incubation and Commercialization at United International University, Dhaka, turns research in AI, digital health and brain–computer interfaces into products and startups.',
		path: '/'
	});

/** The four parts of IRIIC's name, given equal room, each with work that shows it. */
const PARTS: { title: string; text: string; icon: IconName; photo: string; alt: string; slugs: string[]; more: { label: string; to: string } }[] = [
	{
		title: 'Research',
		text: 'Applied work in AI, digital health, brain–computer interfaces and IoT, often with universities abroad.',
		icon: 'flask',
		photo: 'projects/aston-university-visit-2025/1',
		alt: 'An IRIIC researcher explaining project posters to a visitor',
		slugs: ['aimscribe', 'smartendo', 'i-power'],
		more: NAV.projects
	},
	{
		title: 'Innovation',
		text: 'Hackathons, demonstrations and events where new ideas are built, tested and shown to the people who could use them.',
		icon: 'chip',
		photo: 'projects/innovation-conclave-2025/cover',
		alt: 'A presenter showing IRIIC projects on a screen to Innovation Conclave guests',
		slugs: ['harvard-hsil-hackathon-2026', 'innovation-conclave-2025', 'world-ip-day-2025'],
		more: NAV.news
	},
	{
		title: 'Incubation',
		text: 'LaunchPad cohorts give student and early-stage teams mentors, prototype support and a pitch for seed funding.',
		icon: 'rocket',
		photo: 'projects/launchpad-cycle-1/3',
		alt: 'A LaunchPad team receiving an award on stage',
		slugs: ['launchpad-cycle-1', 'launchpad-cycle-2'],
		more: NAV.programmes
	},
	{
		title: 'Commercialisation',
		text: 'Taking work to market with industry and government. CMED became CMED Health, and more products are being prepared for release.',
		icon: 'handshake',
		photo: 'projects/world-bank-delegation-2025/cover',
		alt: 'World Bank delegation being welcomed at UIU',
		slugs: ['cmed', 'mindwave-analytics', 'mou-lankabangla-finance'],
		more: NAV.partners
	}
];

/** Equal cards, chosen from different kinds of work. */
const FEATURED = ['susastho-ai', 'endometriosis-ai-workshop-2025', 'ai-reception', 'cmed'];
const bySlug = (slugs: string[]) => slugs.map((slug) => projectBySlug.get(slug)).filter((item) => item !== undefined);

const MOMENTS: MosaicItem[] = [
	{ photo: 'projects/world-bank-delegation-2025/4', alt: 'World Bank delegation members talking with IRIIC hosts', caption: 'A World Bank delegation tours IRIIC’s flagship projects', slug: 'world-bank-delegation-2025' },
	{ photo: 'projects/focus-mind/cover', alt: 'Adults in a meeting room, some wearing EEG headbands, during a Focus Mind session', caption: 'An EEG session for Focus Mind', slug: 'focus-mind' },
	{ photo: 'projects/endometriosis-ai-workshop-2025/1', alt: 'Panel of speakers under the endometriosis and AI workshop banner', caption: 'Endometriosis and AI workshop', slug: 'endometriosis-ai-workshop-2025' },
	{ photo: 'projects/innovation-conclave-2025/cover', alt: 'A presenter showing IRIIC projects on a screen to Innovation Conclave guests', caption: 'Innovation Conclave 2025', slug: 'innovation-conclave-2025' },
	{ photo: 'projects/launchpad-cycle-1/2', alt: 'A LaunchPad team with judges and their seed funding cheque', caption: 'LaunchPad seed funding', slug: 'launchpad-cycle-1' },
	{ photo: 'projects/world-ip-day-2025/2', alt: 'Two speakers in conversation on stage at the World IP Day seminar', caption: 'World IP Day seminar', slug: 'world-ip-day-2025' },
	{ photo: 'projects/research-innovation-week-2024/cover', alt: 'Audience at the opening seminar of UIU Research and Innovation Week', caption: 'Research and Innovation Week 2024', slug: 'research-innovation-week-2024' }
];

function FramedPhoto({ name, alt, sizes, className, priority = false }: { name: string; alt: string; sizes: string; className: string; priority?: boolean }) {
	const [width, height] = imageSize(name);
	return (
		<div className={`frame ${className}`}>
			<img src={img(name, 'sm')} srcSet={srcSet(name)} sizes={sizes} alt={alt} width={width} height={height} fetchPriority={priority ? 'high' : 'auto'} loading={priority ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" />
		</div>
	);
}

export default function Home() {
	const featured = bySlug(FEATURED);
	const research = projects.filter((project) => project.type === 'Research and innovation').length;
	const agreements = projects.filter((project) => project.type === 'Partnership').length;
	const hackathons = projects.filter((project) => project.slug.startsWith('harvard-hsil-hackathon')).length;
	const open = openVacancies(BUILD_DATE);
	const latestPress = [...press].sort((a, b) => b.sortKey - a.sortKey).slice(0, 3);
	const hsil = projectBySlug.get('harvard-hsil-hackathon-2025');
	const hsilLinks = bySlug(['harvard-hsil-hackathon-2026', 'harvard-hsil-hackathon-2025']);
	const launchpadLinks = bySlug(['launchpad-cycle-1', 'launchpad-cycle-2']);
	const logos = partners.filter((partner) => partner.logo);

	return (
		<>
			{/* ---------- hero ---------- */}
			<section className="surface-sky relative overflow-hidden" aria-labelledby="hero-title">
				<Traces className="pointer-events-none absolute top-4 right-[-4rem] hidden w-[52rem] max-w-none text-ocean-300/70 xl:block" />
				<HeroShowcase />
			</section>

			<CentresShowcase />

			{/* ---------- the four parts of IRIIC ---------- */}
			<section className="surface-sky relative overflow-hidden py-24 lg:py-28" aria-labelledby="how-it-works">
				<div className="container-page">
					<SectionHead id="how-it-works" eyebrow="How IRIIC works" title="From research to commercialisation" lede="The four parts of IRIIC’s name, from a first idea to something people use." />
					<ol className="mt-12 grid gap-6 md:grid-cols-2">
						{PARTS.map((part, index) => (
							<Reveal as="li" key={part.title} delay={(index % 2) as 0 | 1} className="card flex flex-col overflow-hidden">
								<FramedPhoto name={part.photo} alt={part.alt} sizes="(min-width: 768px) 45vw, 100vw" className="relative aspect-[2/1] rounded-none!" />
								<div className="flex flex-1 flex-col p-6 lg:p-8">
									<div className="flex items-center gap-3">
										<span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ember-100 text-ember-700">
											<Icon name={part.icon} className="h-5 w-5" />
										</span>
										<h3 className="text-2xl lg:text-3xl">{part.title}</h3>
									</div>
									<p className="mt-4 leading-relaxed text-ink-700">{part.text}</p>
									<ul className="mt-5 border-t border-ink-900/10">
										{bySlug(part.slugs).map((project) => (
											<li key={project.slug} className="border-b border-ink-900/10">
												<Link to={`/projects/${project.slug}/`} className="group flex items-center justify-between gap-4 py-3 font-semibold hover:text-ocean-700">
													{project.title}
													<Icon name="arrow-right" className="h-4 w-4 shrink-0 text-ocean-700 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
												</Link>
											</li>
										))}
									</ul>
									<div className="mt-auto pt-6">
										<Link to={part.more.to} className="btn btn-ghost btn-sm">
											{part.more.label}
										</Link>
									</div>
								</div>
							</Reveal>
						))}
					</ol>
				</div>
			</section>

			{/* ---------- documented work, counted from the data ---------- */}
			<section aria-label="IRIIC in numbers" className="bg-paper">
				<dl className="container-page grid grid-cols-2 gap-y-8 py-14 lg:grid-cols-4">
					{[
						{ value: research, label: 'research and innovation projects' },
						{ value: hackathons, label: 'Harvard HSIL Hackathons hosted as Bangladesh’s hub' },
						{ value: 18, label: 'winning teams in the first LaunchPad cohort' },
						{ value: agreements, label: 'signed partnership agreements' }
					].map((item, index) => (
						<div key={item.label} className={`flex flex-col border-ocean-700/15 px-3 sm:px-6 ${index > 0 ? 'border-l' : ''} ${index === 2 ? 'max-lg:border-l-0' : ''}`}>
							<dt className="mt-2 max-w-[14rem] text-[0.9375rem] leading-snug text-ink-600">{item.label}</dt>
							<dd className="order-first font-display text-5xl font-bold tracking-tight text-ocean-800">{item.value}</dd>
						</div>
					))}
				</dl>
			</section>

			{/* ---------- LaunchPad spotlight ---------- */}
			<section className="bg-white py-24 lg:py-28" aria-labelledby="launchpad-spotlight">
				<div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<Reveal>
						<h2 id="launchpad-spotlight" className="text-[clamp(2rem,4.2vw,3.25rem)] text-balance">
							LaunchPad takes student teams from idea to pitch
						</h2>
						<p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">
							The startup incubation programme of UIU’s University Innovation Hub is open to every university in Bangladesh. In the first cycle, shortlisted teams had about 16 weeks of mentorship before pitching for seed funding.
						</p>
						<dl className="mt-8 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
							{[
								{ value: '45', label: 'Teams nominated' },
								{ value: '18', label: 'Winning teams' },
								{ value: '7.5 lakh', label: 'Taka in seed funding' }
							].map((item) => (
								<div key={item.label} className="card flex flex-col p-5">
									<dt className="text-sm text-ink-600">{item.label}</dt>
									<dd className="order-first font-display text-3xl font-bold whitespace-nowrap text-ocean-800">{item.value}</dd>
								</div>
							))}
						</dl>
						<div className="mt-8 flex flex-wrap gap-3">
							{launchpadLinks.map((item) => (
								<Link key={item.slug} to={`/projects/${item.slug}/`} className="btn btn-ghost btn-sm">
									{item.title}
								</Link>
							))}
						</div>
					</Reveal>
					<Reveal delay={1} className="relative max-lg:order-first">
						<div className="absolute -right-4 -bottom-4 h-full w-full rounded-[1.75rem] bg-ocean-200" aria-hidden="true" />
						<FramedPhoto name="projects/launchpad-cycle-1/5" alt="Audience at the LaunchPad final pitch day" sizes="(min-width: 1024px) 45vw, 100vw" className="relative aspect-[4/3] shadow-card-lg" />
					</Reveal>
				</div>
			</section>

			{/* ---------- HSIL spotlight ---------- */}
			{hsil?.image && (
				<section className="surface-sky relative overflow-hidden py-24 lg:py-28" aria-labelledby="hsil-spotlight">
					<div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
						<Reveal className="relative">
							<div className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.75rem] bg-ember-200" aria-hidden="true" />
							<FramedPhoto name={hsil.image.name} alt={hsil.image.alt} sizes="(min-width: 1024px) 45vw, 100vw" className="relative aspect-[4/3] shadow-card-lg" />
						</Reveal>
						<Reveal delay={1}>
							<p className="node-label mb-4">Spotlight</p>
							<h2 id="hsil-spotlight" className="text-[clamp(2rem,4.2vw,3.25rem)] text-balance">
								Bangladesh’s hub for Harvard’s health systems hackathon
							</h2>
							<p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">
								Since 2025 IRIIC has hosted the only Bangladesh hub of the Health Systems Innovation Lab Hackathon run by the Harvard T.H. Chan School of Public Health, where teams build AI solutions for real health system problems.
							</p>
							<dl className="mt-8 grid max-w-md grid-cols-2 gap-4">
								<div className="card flex flex-col p-5">
									<dt className="text-sm text-ink-600">Applications in 2026</dt>
									<dd className="order-first font-display text-3xl font-bold text-ocean-800">650+</dd>
								</div>
								<div className="card flex flex-col p-5">
									<dt className="text-sm text-ink-600">Participants selected</dt>
									<dd className="order-first font-display text-3xl font-bold text-ocean-800">98</dd>
								</div>
							</dl>
							<div className="mt-8 flex flex-wrap gap-3">
								{hsilLinks.map((item) => (
									<Link key={item.slug} to={`/projects/${item.slug}/`} className="btn btn-ghost btn-sm">
										{item.title}
									</Link>
								))}
							</div>
						</Reveal>
					</div>
				</section>
			)}

			{/* ---------- featured work: four equal cards ---------- */}
			<section className="bg-white py-24 lg:py-28" aria-labelledby="featured">
				<div className="container-page">
					<div className="flex flex-wrap items-end justify-between gap-6">
						<SectionHead id="featured" eyebrow="Featured work" title="Products, events and research in progress" />
						<Link to={NAV.projects.to} className="btn btn-ghost">
							{NAV.projects.label}
							<Icon name="arrow-right" className="h-4 w-4" />
						</Link>
					</div>
					<ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{featured.map((project, index) => (
							<Reveal as="li" key={project.slug} delay={(index % 4) as 0 | 1 | 2 | 3}>
								<ProjectCard project={project} />
							</Reveal>
						))}
					</ul>
				</div>
			</section>

			{/* ---------- publications by theme ---------- */}
			<section className="on-dark surface-deep relative overflow-hidden" aria-labelledby="research-heading">
				<PaperConstellation className="absolute inset-x-0 top-0 h-[22rem] lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[52%]" />
				<div className="container-page relative grid pt-[23rem] pb-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
					<div className="lg:col-start-2">
						<h2 id="research-heading" className="text-[clamp(2rem,4.2vw,3.25rem)] text-balance text-white">
							{publications.length} papers across six research themes
						</h2>
						<p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">Each point is one paper by Prof. Khondaker A. Mamun and co-authors, from early research to today’s work at AIMS Lab and IRIIC.</p>
						<ul className="mt-8 border-t border-white/15">
							{themes.map((theme) => (
								<li key={theme.id} className="border-b border-white/15">
									<Link to={`${NAV.publications.to}?theme=${theme.id}`} className="group flex items-baseline justify-between gap-6 py-3.5">
										<span>
											<span className="flex items-center gap-3 font-display text-xl font-semibold text-white group-hover:text-ember-300">
												<span className={`theme-dot theme-${theme.id}`} aria-hidden="true" />
												{theme.label}
											</span>
											<span className="block pl-6 text-[0.9375rem] text-white/70">{theme.detail}</span>
										</span>
										<span className="font-display text-xl font-semibold text-white/85 tabular-nums">
											{publications.filter((item) => item.theme === theme.id).length}
											<span className="sr-only"> papers</span>
										</span>
									</Link>
								</li>
							))}
						</ul>
						<Link to={NAV.publications.to} className="btn btn-ghost-dark mt-9">
							{NAV.publications.label}
							<Icon name="arrow-right" className="h-4 w-4" />
						</Link>
					</div>
				</div>
			</section>

			{/* ---------- IRIIC in pictures ---------- */}
			<section className="bg-paper py-24 lg:py-28" aria-labelledby="moments">
				<div className="container-page">
					<div className="flex flex-wrap items-end justify-between gap-6">
						<SectionHead id="moments" eyebrow="IRIIC in pictures" title="Workshops, visits, cohorts and talks" />
						<Link to={NAV.news.to} className="btn btn-ghost">
							{NAV.news.label}
							<Icon name="arrow-right" className="h-4 w-4" />
						</Link>
					</div>
					<div className="mt-12">
						<PhotoMosaic items={MOMENTS} label="Photos from IRIIC events" />
					</div>
				</div>
			</section>

			{/* ---------- partners: logo wall ---------- */}
			<section className="bg-white py-24 lg:py-28" aria-labelledby="partners-heading">
				<div className="container-page">
					<div className="flex flex-wrap items-end justify-between gap-6">
						<SectionHead id="partners-heading" eyebrow="Partners" title="Universities, hospitals, industry and government" />
						<Link to={NAV.partners.to} className="btn btn-ghost">
							{NAV.partners.label}
							<Icon name="arrow-right" className="h-4 w-4" />
						</Link>
					</div>
					<ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-ocean-700/12 bg-ocean-700/12 sm:grid-cols-3 lg:grid-cols-6">
						{logos.slice(0, 18).map((partner) => (
							<li key={partner.name} className="grid place-items-center bg-white px-4 py-6">
								<PartnerLogo partner={partner} compact />
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* ---------- careers + news ---------- */}
			<section className="bg-paper py-24 lg:py-28">
				<div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
					<Reveal>
						<p className="node-label mb-4">Careers</p>
						<h2 className="text-[clamp(1.8rem,3.4vw,2.5rem)]">{open.length > 0 ? `${open.length} open ${open.length === 1 ? 'role' : 'roles'}` : 'No open positions right now'}</h2>
						{open.length > 0 ? (
							<ul className="mt-6 space-y-3">
								{open.slice(0, 4).map((vacancy) => (
									<li key={vacancy.slug}>
										<Link to={`/careers/${vacancy.slug}/`} className="card group flex items-center justify-between gap-4 p-5 transition-shadow hover:shadow-card-lg">
											<span>
												<span className="block font-display text-lg font-bold text-ink-900">{vacancy.title}</span>
												<span className="text-sm text-ink-600">
													{vacancy.project}
													{vacancy.deadline && ` · Apply by ${formatDeadline(vacancy.deadline)}`}
												</span>
											</span>
											<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ocean-50 text-ocean-700 transition-colors group-hover:bg-ocean-700 group-hover:text-white motion-reduce:transition-none">
												<Icon name="arrow-right" className="h-5 w-5" />
											</span>
										</Link>
									</li>
								))}
							</ul>
						) : (
							<p className="mt-4 max-w-md leading-relaxed text-ink-600">New roles are announced on IRIIC’s Facebook page. Past roles are kept on the careers page.</p>
						)}
						<Link to={NAV.careers.to} className="link mt-6 inline-flex items-center gap-1.5">
							{NAV.careers.label}
							<Icon name="arrow-right" className="h-4 w-4" />
						</Link>
					</Reveal>
					<Reveal delay={2}>
						<p className="node-label mb-4">In the news</p>
						<h2 className="text-[clamp(1.8rem,3.4vw,2.5rem)]">Latest coverage</h2>
						<ul className="mt-6 space-y-3">
							{latestPress.map((item) => (
								<li key={item.slug} className="card p-5">
									<p className="text-sm font-semibold text-ink-600">
										{item.outlet}
										{item.dateLabel && ` · ${item.dateLabel}`}
									</p>
									<SmartLink href={item.url} className="link mt-1 inline-block font-display text-lg leading-snug">
										{item.headline}
									</SmartLink>
								</li>
							))}
						</ul>
						<Link to={NAV.news.to} className="link mt-6 inline-flex items-center gap-1.5">
							{NAV.news.label}
							<Icon name="arrow-right" className="h-4 w-4" />
						</Link>
					</Reveal>
				</div>
			</section>

			<CtaBand />
		</>
	);
}
