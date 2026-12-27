import { Link } from 'react-router';
import { projectBySlug } from '../../data/projects';
import { ProjectArt } from './ProjectArt';

/** A block of project artworks, each a link to its project. */
export function ArtWall({ slugs }: { slugs: string[] }) {
	return (
		<ul className="rise rise-2 grid grid-cols-3 gap-2 sm:gap-3">
			{slugs.map((slug) => {
				const project = projectBySlug.get(slug);
				if (!project?.theme) return null;
				return (
					<li key={slug}>
						<Link to={`/projects/${slug}/`} aria-label={project.title} className="group relative block overflow-hidden rounded-2xl">
							<ProjectArt slug={slug} theme={project.theme} className="aspect-[4/3] w-full" gap={4.5} interactive />
							<span className={`theme-${project.theme} theme-ground absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full px-2.5 py-1 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none max-sm:hidden`} aria-hidden="true">
								{project.title}
							</span>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
