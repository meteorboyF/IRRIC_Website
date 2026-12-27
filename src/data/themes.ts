import type { ThemeId } from './types.ts';

/** The six research themes that sort every research project and paper. */
export const themes: { id: ThemeId; label: string; detail: string; /** Project drawing that stands for the theme. */ emblem: string }[] = [
	{ id: 'health', label: 'Digital health', detail: 'Screening, risk prediction and safer prescribing', emblem: 'virtual-hospital' },
	{ id: 'population', label: 'Population health', detail: 'Primary care, surveillance and registries at national scale', emblem: 'enriched-sastho' },
	{ id: 'language', label: 'Language and generative AI', detail: 'Bangla speech, chat and clinical language models', emblem: 'susastho-ai' },
	{ id: 'neuro', label: 'Brain–computer interfaces', detail: 'EEG, neurofeedback and neural decoding', emblem: 'mindwave-analytics' },
	{ id: 'assistive', label: 'Assistive technology', detail: 'Autism, communication, dementia and disability', emblem: 'autism-barta' },
	{ id: 'society', label: 'Education, energy and computing', detail: 'Student guidance, power systems and core algorithms', emblem: 'whats-next' }
];

export const themeById = new Map(themes.map((theme) => [theme.id, theme]));
