import type { ThemeId } from './types.ts';

/** The six research themes that sort every research project and paper. */
export const themes: { id: ThemeId; label: string; detail: string }[] = [
	{ id: 'health', label: 'Digital health', detail: 'Screening, risk prediction and safer prescribing' },
	{ id: 'population', label: 'Population health', detail: 'Primary care, surveillance and registries at national scale' },
	{ id: 'language', label: 'Language and generative AI', detail: 'Bangla speech, chat and clinical language models' },
	{ id: 'neuro', label: 'Brain–computer interfaces', detail: 'EEG, neurofeedback and neural decoding' },
	{ id: 'assistive', label: 'Assistive technology', detail: 'Autism, communication, dementia and disability' },
	{ id: 'society', label: 'Education, energy and computing', detail: 'Student guidance, power systems and core algorithms' }
];

export const themeById = new Map(themes.map((theme) => [theme.id, theme]));
