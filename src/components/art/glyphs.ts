/**
 * One drawing per research project, in a 100 × 100 box. `main` is drawn in
 * the theme's dot colour and `accent` in its accent. `motion` picks how the
 * dot field moves, chosen to suit the subject: a heartbeat for CMED, a sound
 * wave for speech projects, a sweep for screening tools.
 */
export type Motion = 'ripple' | 'beat' | 'wave' | 'scan' | 'orbit' | 'rise';

export interface Glyph {
	main: string;
	accent: string;
	motion: Motion;
}

/** A circle as path data. */
const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const HEAD = 'M62 92V78H72C78 78 80 74 80 68V57L88 53L78 39C76 21 62 10 46 10C26 10 14 26 14 44C14 58 22 66 28 74V92';

export const glyphs: Record<string, Glyph> = {
	cmed: { main: 'M50 86C20 64 12 48 12 33A19 19 0 0 1 50 27A19 19 0 0 1 88 33C88 48 80 64 50 86Z', accent: 'M4 52H34L42 36L54 68L62 52H96', motion: 'beat' },
	'igp-model': { main: 'M10 46L50 12L90 46M20 40V88H80V40', accent: 'M50 46V76M35 61H65', motion: 'ripple' },
	smartendo: { main: 'M34 34C34 60 42 64 42 90H58C58 64 66 60 66 34C58 26 42 26 34 34Z', accent: `M34 34C26 18 14 22 12 38M66 34C74 18 86 22 88 38${ring(12, 47, 7)}${ring(88, 47, 7)}`, motion: 'scan' },
	'susastho-ai': { main: 'M12 16H88V70H48L30 88V70H12Z', accent: 'M50 28V58M35 43H65', motion: 'ripple' },
	'srh-care': { main: `${ring(36, 40, 21)}M36 61V92M23 78H49`, accent: `${ring(62, 40, 21)}M77 25L94 8M80 8H94V22`, motion: 'orbit' },
	aimscribe: { main: 'M8 42V58M17 32V68M26 20V80M35 10V90M44 26V74M53 38V62', accent: 'M64 28H94M64 43H94M64 58H94M64 73H82', motion: 'wave' },
	smartamr: { main: 'M22 54L54 22A17 17 0 0 1 78 46L46 78A17 17 0 0 1 22 54ZM38 38L62 62', accent: `${ring(18, 22, 7)}${ring(84, 74, 8)}M18 9V13M18 31V35M5 22H9M27 22H31M84 60V64M84 84V88M70 74H74M94 74H98`, motion: 'orbit' },
	'prescription-audit-system': { main: 'M22 18H78V92H22ZM38 10H62V24H38Z', accent: 'M34 58L46 70L68 42', motion: 'scan' },
	'mindwave-analytics': { main: HEAD, accent: 'M20 46H32L38 32L46 60L54 34L60 46H72', motion: 'wave' },
	'deep-depression': { main: 'M47 14C32 6 16 18 18 34C6 44 10 64 22 68C24 84 40 90 47 82ZM53 14C68 6 84 18 82 34C94 44 90 64 78 68C76 84 60 90 53 82Z', accent: 'M28 38L40 50L28 62M72 38L60 50L72 62', motion: 'ripple' },
	'focus-mind': { main: 'M36 70C24 62 18 52 18 40A32 32 0 0 1 82 40C82 52 76 62 64 70V80H36ZM40 90H60', accent: 'M50 70V48L38 36M50 48L62 36', motion: 'ripple' },
	'concentrate-today': { main: `${ring(50, 50, 40)}${ring(50, 50, 25)}`, accent: `${ring(50, 50, 9)}M50 2V18M50 82V98M2 50H18M82 50H98`, motion: 'ripple' },
	jotno: { main: 'M10 50C10 78 32 92 50 92C68 92 90 78 90 50M10 50L22 60M90 50L78 60', accent: 'M50 70C32 57 27 47 27 37A12 12 0 0 1 50 32A12 12 0 0 1 73 37C73 47 68 57 50 70Z', motion: 'beat' },
	'assistive-bci': { main: HEAD, accent: `${ring(46, 42, 6)}M30 42A16 16 0 0 1 62 42M22 42A24 24 0 0 1 70 42`, motion: 'ripple' },
	'ai-reception': { main: 'M18 32H82V82H18ZM50 32V16M6 48V66M94 48V66', accent: `${ring(50, 11, 5)}${ring(35, 51, 6)}${ring(65, 51, 6)}M34 69H66`, motion: 'wave' },
	'virtual-eye-doc': { main: `M4 50C22 20 78 20 96 50C78 80 22 80 4 50Z${ring(50, 50, 18)}`, accent: ring(50, 50, 8), motion: 'scan' },
	'bolte-chai': { main: 'M8 18H62V62H36L20 78V62H8Z', accent: 'M71 30C79 40 79 50 71 60M81 20C95 34 95 56 81 70', motion: 'wave' },
	'autism-barta': { main: `${ring(36, 20, 11)}M16 90V60C16 40 56 40 56 60V90`, accent: `${ring(75, 48, 8)}M60 90V74C60 60 90 60 90 74V90`, motion: 'ripple' },
	pvdoctor: { main: 'M28 6H72V94H28ZM44 14H56', accent: 'M33 50C36 24 41 24 44 50S51 76 54 50S62 34 67 50', motion: 'wave' },
	'symptom-checker': { main: `${ring(50, 14, 9)}M50 23V42M50 42C50 58 22 50 22 68M50 42C50 58 78 50 78 68`, accent: 'M12 72H32V92H12ZM78 72V94M67 83H89', motion: 'rise' },
	icrp: { main: 'M8 66A42 42 0 0 1 92 66M22 66A28 28 0 0 1 78 66', accent: 'M50 66L70 34M50 94C38 86 33 80 33 74A9 9 0 0 1 50 71A9 9 0 0 1 67 74C67 80 62 86 50 94Z', motion: 'beat' },
	ckd: { main: 'M42 24C26 6 6 24 10 50C12 78 34 88 42 74C47 64 33 60 33 50C33 40 47 36 42 24ZM58 24C74 6 94 24 90 50C88 78 66 88 58 74C53 64 67 60 67 50C67 40 53 36 58 24Z', accent: 'M36 50C47 56 46 76 47 96M64 50C53 56 54 76 53 96', motion: 'rise' },
	'cog-i': { main: 'M30 78C14 78 6 64 12 53C4 40 14 24 29 26C36 11 56 11 62 22C80 18 94 33 87 47C95 60 86 76 72 74C70 86 57 88 51 80C46 87 34 86 30 78Z', accent: 'M28 44C38 36 47 52 38 60M55 32C48 44 64 48 72 40M56 66C60 56 72 56 77 62', motion: 'ripple' },
	canaware: { main: 'M27 90L62 36C71 20 62 8 50 8C38 8 29 20 38 36L73 90', accent: ring(50, 52, 15), motion: 'scan' },
	'access-teledentistry': { main: 'M28 12C10 12 11 34 17 48C21 58 21 92 32 92C43 92 40 64 50 64C60 64 57 92 68 92C79 92 79 58 83 48C89 34 90 12 72 12C62 12 58 19 50 19C42 19 38 12 28 12Z', accent: 'M32 34C42 46 58 46 68 34', motion: 'ripple' },
	'virtual-hospital': { main: 'M8 46L50 10L92 46M18 40V90H82V40', accent: 'M22 66H40L46 50L54 82L60 66H78', motion: 'beat' },
	'i-power': { main: 'M58 4L20 56H46L40 96L82 40H54Z', accent: 'M4 80C12 64 18 64 26 80M74 20C82 4 88 4 96 20', motion: 'rise' },
	'whats-next': { main: 'M50 20L96 42L50 64L4 42ZM24 53V74C34 86 66 86 76 74V53', accent: `M96 42V68${ring(96, 73, 3)}`, motion: 'rise' },
	screen4splds: { main: `M16 8V46${ring(28, 34, 12)}M84 8V46${ring(72, 34, 12)}`, accent: `M16 56V94${ring(28, 68, 12)}M84 56V94${ring(72, 68, 12)}`, motion: 'scan' },
	'smart-nda': { main: 'M8 54H46V92H8ZM54 54H92V92H54ZM31 10H69V48H31Z', accent: `M42 40L50 18L58 40M45 33H55${ring(27, 73, 9)}M64 82L73 64L82 82Z`, motion: 'ripple' },
	'ar-autism-literacy': { main: 'M6 26V6H26M74 6H94V26M94 74V94H74M26 94H6V74', accent: 'M50 22L76 36V64L50 78L24 64V36ZM24 36L50 50L76 36M50 50V78', motion: 'orbit' },
	neuropilot: { main: 'M8 18H92V74H8ZM30 90H70M50 74V90', accent: `M42 32V60L66 46Z`, motion: 'scan' },
	'content-attractiveness': { main: `M4 50C22 20 78 20 96 50C78 80 22 80 4 50Z`, accent: 'M50 68C36 58 32 50 32 43A9 9 0 0 1 50 40A9 9 0 0 1 68 43C68 50 64 58 50 68Z', motion: 'beat' },
	'mental-health-ai': { main: 'M10 14H90V72H52L34 90V72H10Z', accent: 'M50 60C36 51 31 44 31 37A10 10 0 0 1 50 33A10 10 0 0 1 69 37C69 44 64 51 50 60Z', motion: 'beat' },
	'deception-detection': { main: HEAD, accent: 'M20 44H28L32 34L38 54L44 28L50 58L55 44H70', motion: 'scan' },
	prescriptiongpt: { main: 'M18 8H66L82 24V92H18ZM66 8V24H82', accent: 'M34 70V34H46A10 10 0 0 1 46 54H34M46 54L66 78M66 56L46 78', motion: 'scan' },
	nutritiongpt: { main: 'M8 50H92C92 74 74 90 50 90C26 90 8 74 8 50Z', accent: 'M50 42C50 24 62 12 80 12C80 30 68 42 50 42ZM44 42C42 32 34 26 22 26C22 36 32 42 44 42', motion: 'rise' },
	'smart-governance-kiosk': { main: 'M24 6H76V62H24ZM42 62V84H58V62M26 94H74V84H26Z', accent: 'M36 26V42M45 20V48M55 24V44M64 30V38', motion: 'wave' },
	islamicgpt: { main: 'M50 30C38 20 22 18 6 22V80C22 76 38 78 50 88C62 78 78 76 94 80V22C78 18 62 20 50 30ZM50 30V88', accent: 'M18 38C26 37 32 38 38 42M18 54C26 53 32 54 38 58M82 38C74 37 68 38 62 42M82 54C74 53 68 54 62 58', motion: 'ripple' },
	legalgpt: { main: 'M50 10V88M28 90H72M14 26H86', accent: 'M20 26L6 58H34ZM6 58A14 12 0 0 0 34 58M80 26L66 58H94ZM66 58A14 12 0 0 0 94 58', motion: 'orbit' },
	'fetal-health-monitoring': { main: ring(50, 50, 43), accent: `${ring(58, 34, 12)}M46 44C28 50 26 76 48 78C62 79 68 68 61 61C55 56 48 61 51 67`, motion: 'beat' },
	'covid-19-surveillance': { main: `${ring(50, 50, 20)}M50 30V16M50 70V84M30 50H16M70 50H84M36 36L26 26M64 64L74 74M64 36L74 26M36 64L26 74`, accent: `${ring(50, 12, 4)}${ring(50, 88, 4)}${ring(12, 50, 4)}${ring(88, 50, 4)}${ring(23, 23, 4)}${ring(77, 77, 4)}${ring(77, 23, 4)}${ring(23, 77, 4)}`, motion: 'orbit' },
	'medical-oxygen': { main: 'M30 38C30 24 60 24 60 38V94H30ZM39 28V14H51V28M30 60H60', accent: `${ring(76, 72, 9)}${ring(84, 46, 6)}${ring(74, 24, 4)}`, motion: 'rise' },
	'central-cancer-registry': { main: 'M14 20A36 12 0 1 0 86 20A36 12 0 1 0 14 20ZM14 20V80A36 12 0 0 0 86 80V20', accent: `M14 40A36 12 0 0 0 86 40M14 60A36 12 0 0 0 86 60`, motion: 'scan' },
	'enriched-sastho': { main: 'M50 96C50 96 84 60 84 38A34 34 0 1 0 16 38C16 60 50 96 50 96Z', accent: 'M50 22V54M34 38H66', motion: 'ripple' },
	'tottho-apa': { main: `${ring(50, 24, 13)}M34 36C22 8 78 8 66 36M18 94C18 60 32 46 50 46C68 46 82 60 82 94`, accent: 'M36 62H64V86H36Z', motion: 'ripple' },
	'garment-worker-health': { main: 'M18 12H64M18 88H64M26 12V88M56 12V88', accent: 'M26 26L56 34M26 38L56 46M26 50L56 58M26 62L56 70M56 70C92 80 70 30 92 12', motion: 'wave' }
};
