import type { PatentRecord } from './types.ts';

const CV = 'Prof. Khondaker A. Mamun, curriculum vitae (2026), Patents and Copyrights';

/** Patents and copyrights listed as accepted. */
export const acceptedPatents: PatentRecord[] = [
	{ title: 'Cloud Based Medical System for Health Monitoring (CMED)', reference: 'File BD/P/2016/302, registration 1006017', project: 'cmed', sources: [CV] },
	{ title: 'A System and Method for Smart Irrigation', reference: 'File BD/P/2016/324, registration 1006043', sources: [CV] },
	{ title: 'Smart Autism Barta: a smartphone app for screening autism in Bangladesh', project: 'autism-barta', sources: [CV] }
];

/** Projects with a patent or copyright application in process. */
export const filedPatents: string[] = ['igp-model', 'susastho-ai', 'canaware', 'cog-i', 'ai-reception', 'bolte-chai', 'symptom-checker', 'aimscribe', 'prescription-audit-system', 'mindwave-analytics', 'focus-mind', 'concentrate-today'];
