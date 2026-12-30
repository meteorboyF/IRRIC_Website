/**
 * The diagrams on research project pages, as data. Drawn by components/diagrams.
 * Written from IRIIC's project video kit; the wording there is illustrative,
 * so quoted lines are examples of what people say, not real quotations.
 */
import type { DiagramData } from './types';

export const diagrams: Record<string, DiagramData[]> = {
	'mindwave-analytics': [
		{
			title: 'The say-do gap',
			kind: 'gap',
			cells: [
				{ label: 'What we say', note: '“Yes, it’s nice”', icon: 'i1' },
				{ label: 'Being polite' },
				{ label: 'Forgetting' },
				{ label: 'Guessing' },
				{ label: 'What we do', note: 'Leave it on the shelf', icon: 'i2' }
			]
		},
		{
			title: 'How MindWave works',
			kind: 'steps',
			cells: [
				{ label: 'Wear', note: 'A headset with small sensors', icon: 'i3' },
				{ label: 'Watch', note: 'Adverts and packaging', icon: 'i4' },
				{ label: 'Record', note: 'Signals from the brain', icon: 'i5' },
				{ label: 'Predict', note: 'Which one people choose', icon: 'i6' }
			]
		},
		{
			title: 'Two ways to ask',
			kind: 'compare',
			cells: [
				{ label: 'A survey', note: 'People say what sounds right', icon: 'i7' },
				{ label: 'MindWave', note: 'Signals show how they respond', icon: 'i3' }
			]
		}
	],
	'deep-depression': [
		{
			title: 'Hard to see, hard to say',
			kind: 'hub',
			cells: [
				{ label: 'One person', note: 'A short appointment', icon: 'i8' },
				{ label: 'Finding the words', icon: 'i9' },
				{ label: 'Remembering it all', icon: 'i10' },
				{ label: 'Worry about judgement', icon: 'i11' }
			]
		},
		{
			title: 'How Deep Depression works',
			kind: 'steps',
			cells: [
				{ label: 'Record', note: 'A cap reads brain signals', icon: 'i5' },
				{ label: 'Clean', note: 'Remove the noise', icon: 'i12' },
				{ label: 'Find patterns', note: 'Linked with depression', icon: 'i13' },
				{ label: 'Doctor decides', note: 'With more to go on', icon: 'i14' }
			]
		},
		{
			title: 'More for the doctor to go on',
			kind: 'parts',
			cells: [
				{ label: 'Talking', note: 'What the person shares', icon: 'i15' },
				{ label: 'Observing', note: 'What the doctor sees', icon: 'i4' },
				{ label: 'Signals', note: 'What the cap records', icon: 'i3' },
				{ label: 'Fuller view', note: 'For the doctor’s decision', icon: 'i14' }
			]
		}
	],
	neuropilot: [
		{
			title: 'How a lesson slips away',
			kind: 'moments',
			cells: [
				{ label: 'Minute 1', note: 'Watching closely', icon: 'i16' },
				{ label: 'Minute 9', note: 'Mind drifts off', icon: 'i17' },
				{ label: 'The end', note: 'Video finished, lesson missed', icon: 'i18' }
			]
		},
		{
			title: 'How NeuroPilot works',
			kind: 'steps',
			cells: [
				{ label: 'Watch', note: 'A video lesson', icon: 'i19' },
				{ label: 'Notice', note: 'When focus drops', icon: 'i3' },
				{ label: 'Pause', note: 'And ask a question', icon: 'i20' },
				{ label: 'Carry on', note: 'When focus returns', icon: 'i21' }
			]
		},
		{
			title: 'A video that notices',
			kind: 'compare',
			cells: [
				{ label: 'Ordinary video', note: 'Keeps playing. Student falls behind', icon: 'i16' },
				{ label: 'NeuroPilot', note: 'Stops and asks. Student rejoins', icon: 'i20' }
			]
		}
	],
	'content-attractiveness': [
		{
			title: 'What teachers can’t see',
			kind: 'gap',
			cells: [
				{ label: 'The lesson', note: 'Hours of work', icon: 'i22' },
				{ label: 'Polite feedback' },
				{ label: 'Click counts' },
				{ label: 'Late exam results' },
				{ label: 'The class', note: 'What they really felt', icon: 'i23' }
			]
		},
		{
			title: 'How the study works',
			kind: 'steps',
			cells: [
				{ label: 'Show', note: 'A piece of a lesson', icon: 'i16' },
				{ label: 'Sense', note: 'Brain, eyes, face and pulse', icon: 'i3' },
				{ label: 'Combine', note: 'Into one picture', icon: 'i24' },
				{ label: 'Improve', note: 'Fix the weak parts', icon: 'i25' }
			]
		},
		{
			title: 'What makes content attractive?',
			kind: 'parts',
			cells: [
				{ label: 'Thinking', note: 'Does it click?', icon: 'i3' },
				{ label: 'Seeing', note: 'Is it easy to follow?', icon: 'i4' },
				{ label: 'Feeling', note: 'Does it connect?', icon: 'i26' },
				{ label: 'Attractive', note: 'It holds the class', icon: 'i27' }
			]
		}
	],
	'mental-health-ai': [
		{
			title: 'The first step is the hardest',
			kind: 'gap',
			cells: [
				{ label: 'Someone', note: 'Not feeling like themselves', icon: 'i8' },
				{ label: 'Fear of judgement' },
				{ label: 'Few specialists' },
				{ label: 'Too far away' },
				{ label: 'Support', note: 'Someone who can help', icon: 'i28' }
			]
		},
		{
			title: 'How it is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Chat', note: 'In Bangla, English or both', icon: 'i15' },
				{ label: 'Check', note: 'How much support is needed', icon: 'i13' },
				{ label: 'Guide', note: 'To the right next step', icon: 'i29' },
				{ label: 'Real people', note: 'Clinicians review it', icon: 'i14' }
			]
		},
		{
			title: 'The right next step',
			kind: 'routes',
			cells: [
				{ label: 'After the chat', icon: 'i15' },
				{ label: 'Self-help resources', icon: 'i30' },
				{ label: 'Counselling', icon: 'i15' },
				{ label: 'Urgent referral to a clinician', icon: 'i14' }
			]
		}
	],
	'deception-detection': [
		{
			title: 'A hard judgement to make',
			kind: 'hub',
			cells: [
				{ label: 'An investigator', note: 'Many cases, little time', icon: 'i31' },
				{ label: 'Nerves can look like guilt', icon: 'i5' },
				{ label: 'People judge differently', icon: 'i32' },
				{ label: 'Files keep piling up', icon: 'i33' }
			]
		},
		{
			title: 'What the research explores',
			kind: 'steps',
			cells: [
				{ label: 'Signals', note: 'From brain and eyes', icon: 'i3' },
				{ label: 'Behaviour', note: 'From voice and video', icon: 'i34' },
				{ label: 'Combine', note: 'AI studies them together', icon: 'i35' },
				{ label: 'People judge', note: 'A signal isn’t proof', icon: 'i32' }
			]
		},
		{
			title: 'What the research hopes for',
			kind: 'compare',
			cells: [
				{ label: 'Pressure', note: 'Hunches and long questioning', icon: 'i36' },
				{ label: 'Evidence', note: 'Fairer questions and respect for rights', icon: 'i13' }
			]
		}
	],
	aimscribe: [
		{
			title: 'One short visit, three jobs',
			kind: 'hub',
			cells: [
				{ label: 'One doctor', note: 'Not much time', icon: 'i14' },
				{ label: 'Listen to the patient', icon: 'i37' },
				{ label: 'Write the notes', note: 'by hand', icon: 'i25' },
				{ label: 'Write prescription', note: 'by hand', icon: 'i38' }
			]
		},
		{
			title: 'How AIMScribe works',
			kind: 'steps',
			cells: [
				{ label: 'Listens', note: 'Hears the visit in Bangla', icon: 'i34' },
				{ label: 'Sorts', note: 'Symptoms and medicines', icon: 'i7' },
				{ label: 'Drafts', note: 'Record and prescription', icon: 'i39' },
				{ label: 'Doctor checks', note: 'Edits, then approves', icon: 'i40' }
			]
		},
		{
			title: 'What it aims to change',
			kind: 'compare',
			cells: [
				{ label: 'Today', note: 'Doctor writes. Patient waits', icon: 'i25' },
				{ label: 'The goal', note: 'AI drafts the notes. Doctor explains', icon: 'i39' }
			]
		}
	],
	'prescription-audit-system': [
		{
			title: 'So much to check, so fast',
			kind: 'hub',
			cells: [
				{ label: 'One prescription', note: 'Written in a hurry', icon: 'i14' },
				{ label: 'Is the dose right?', icon: 'i41' },
				{ label: 'Do these medicines clash?', icon: 'i42' },
				{ label: 'Is it safe for this patient?', icon: 'i8' }
			]
		},
		{
			title: 'How AIMed is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Write', note: 'Doctor enters the medicines', icon: 'i25' },
				{ label: 'Check', note: 'Against medical guidelines', icon: 'i30' },
				{ label: 'Flag', note: 'Possible risks appear', icon: 'i42' },
				{ label: 'Doctor decides', note: 'Accept or override', icon: 'i40' }
			]
		},
		{
			title: 'When the check happens',
			kind: 'compare',
			cells: [
				{ label: 'Today', note: 'Audits by hand, after the visit', icon: 'i39' },
				{ label: 'The goal', note: 'A check on screen before it’s printed', icon: 'i19' }
			]
		}
	],
	prescriptiongpt: [
		{
			title: 'Where a prescription goes wrong',
			kind: 'moments',
			cells: [
				{ label: 'Hard to read', note: 'Handwriting, mixed languages', icon: 'i39' },
				{ label: 'Guessing', note: 'How many? How long?', icon: 'i18' },
				{ label: 'Stopping early', note: 'Feeling better, so they quit', icon: 'i41' }
			]
		},
		{
			title: 'How PrescriptionGPT would work',
			kind: 'steps',
			cells: [
				{ label: 'Photo', note: 'Of the prescription', icon: 'i43' },
				{ label: 'Read', note: 'Printed or handwritten', icon: 'i44' },
				{ label: 'Check', note: 'For risky mixes', icon: 'i45' },
				{ label: 'Explain', note: 'In Bangla or English', icon: 'i15' }
			]
		},
		{
			title: 'From paper to plain words',
			kind: 'compare',
			cells: [
				{ label: 'Paper alone', note: 'Hard to read. Easy to forget', icon: 'i39' },
				{ label: 'The goal', note: 'Clear answers. Any time you ask', icon: 'i46' }
			]
		}
	],
	'symptom-checker': [
		{
			title: 'A fever. Now what?',
			kind: 'routes',
			cells: [
				{ label: 'A sick child, no doctor nearby', icon: 'i47' },
				{ label: 'Wait and hope?', icon: 'i36' },
				{ label: 'Buy antibiotics, just in case?', icon: 'i41' },
				{ label: 'Travel for hours?', icon: 'i48' }
			]
		},
		{
			title: 'How the Symptom Checker works',
			kind: 'steps',
			cells: [
				{ label: 'Tell it', note: 'Age, symptoms, how long', icon: 'i46' },
				{ label: 'Compare', note: 'With past patient cases', icon: 'i49' },
				{ label: 'Advise', note: 'Pharmacy or doctor', icon: 'i29' }
			]
		},
		{
			title: 'One clear recommendation',
			kind: 'routes',
			cells: [
				{ label: 'After a few questions', icon: 'i46' },
				{ label: 'Pharmacy care may be enough', icon: 'i50' },
				{ label: 'See a doctor', icon: 'i14' }
			]
		}
	],
	'bolte-chai': [
		{
			title: 'Something to say',
			kind: 'gap',
			cells: [
				{ label: 'A child', note: 'Knows what they want', icon: 'i26' },
				{ label: 'Few tools in Bangla' },
				{ label: 'Therapy far away' },
				{ label: 'One size for all' },
				{ label: 'Family', note: 'Wants to understand', icon: 'i51' }
			]
		},
		{
			title: 'How Bolte Chai works',
			kind: 'steps',
			cells: [
				{ label: 'Tap', note: 'Choose a picture', icon: 'i52' },
				{ label: 'Speak', note: 'The app says it aloud', icon: 'i53' },
				{ label: 'Share', note: 'Parents, teacher, therapist', icon: 'i23' },
				{ label: 'Grow', note: 'See progress over time', icon: 'i54' }
			]
		},
		{
			title: 'What Bolte Chai+ adds',
			kind: 'parts',
			cells: [
				{ label: 'Personal', note: 'Adapts to each child', icon: 'i49' },
				{ label: 'Play', note: 'Interactive 3D scenes', icon: 'i55' },
				{ label: 'Reports', note: 'For parents and therapists', icon: 'i7' },
				{ label: 'Bolte Chai+', note: 'More ways to speak', icon: 'i1' }
			]
		}
	],
	'smart-nda': [
		{
			title: '“Let’s wait and see”',
			kind: 'moments',
			cells: [
				{ label: 'A small worry', note: 'Something seems different', icon: 'i4' },
				{ label: 'Waiting', note: 'Until the next visit', icon: 'i36' },
				{ label: 'Months pass', note: 'Early help is delayed', icon: 'i56' }
			]
		},
		{
			title: 'How Tiny Tracker is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Note', note: 'Small daily moments', icon: 'i46' },
				{ label: 'Follow', note: 'Steps from birth to five', icon: 'i54' },
				{ label: 'Notice', note: 'When to ask for advice', icon: 'i57' },
				{ label: 'Share', note: 'A summary for the doctor', icon: 'i14' }
			]
		},
		{
			title: 'Between doctor visits',
			kind: 'compare',
			cells: [
				{ label: 'Today', note: 'Trying to remember months of moments', icon: 'i58' },
				{ label: 'The goal', note: 'A clear record, ready to share', icon: 'i46' }
			]
		}
	],
	'susastho-ai': [
		{
			title: 'The question nobody hears',
			kind: 'gap',
			cells: [
				{ label: 'A teenager', note: 'Has a real question', icon: 'i8' },
				{ label: 'Embarrassment' },
				{ label: 'Cost' },
				{ label: 'Little help in Bangla' },
				{ label: 'Good answers', note: 'From trusted sources', icon: 'i28' }
			]
		},
		{
			title: 'How SuSastho.AI works',
			kind: 'steps',
			cells: [
				{ label: 'Ask', note: 'Type or speak in Bangla', icon: 'i34' },
				{ label: 'Look up', note: 'Checked health information', icon: 'i30' },
				{ label: 'Answer', note: 'Privately, in Bangla', icon: 'i1' },
				{ label: 'Refer', note: 'To care when it’s needed', icon: 'i14' }
			]
		},
		{
			title: 'Where questions go',
			kind: 'compare',
			cells: [
				{ label: 'Before', note: 'Random searches or silence', icon: 'i59' },
				{ label: 'With SuSastho.AI', note: 'A private answer in Bangla', icon: 'i60' }
			]
		}
	],
	'virtual-hospital': [
		{
			title: 'After the hospital door',
			kind: 'gap',
			cells: [
				{ label: 'At home', note: 'Still recovering', icon: 'i61' },
				{ label: 'Costly trips back' },
				{ label: 'No beds to spare' },
				{ label: 'Specialists far away' },
				{ label: 'Hospital', note: 'Can’t see how you are', icon: 'i62' }
			]
		},
		{
			title: 'How Virtual Hospital works',
			kind: 'steps',
			cells: [
				{ label: 'Health kit', note: 'Simple devices at home', icon: 'i63' },
				{ label: 'Send', note: 'Readings go to the cloud', icon: 'i17' },
				{ label: 'Watch', note: 'AI looks for warning signs', icon: 'i5' },
				{ label: 'Call', note: 'A health worker follows up', icon: 'i64' }
			]
		},
		{
			title: 'After going home',
			kind: 'compare',
			cells: [
				{ label: 'Usually', note: 'Home alone, hoping for the best', icon: 'i61' },
				{ label: 'The goal', note: 'Home, with someone watching over', icon: 'i61' }
			]
		}
	],
	ckd: [
		{
			title: 'The quiet illness',
			kind: 'moments',
			cells: [
				{ label: 'Feeling fine', note: 'No pain, no signs', icon: 'i26' },
				{ label: 'Years go by', note: 'Nobody checks', icon: 'i36' },
				{ label: 'Found late', note: 'Treatment is harder', icon: 'i62' }
			]
		},
		{
			title: 'How iCKD is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Answer', note: 'Questions about your health', icon: 'i46' },
				{ label: 'Estimate', note: 'AI works out the risk', icon: 'i65' },
				{ label: 'Sort', note: 'Low, medium or high', icon: 'i29' },
				{ label: 'Act', note: 'Advice, or a clinic visit', icon: 'i14' }
			]
		},
		{
			title: 'What happens next',
			kind: 'routes',
			cells: [
				{ label: 'Your risk level', icon: 'i65' },
				{ label: 'Low: keep healthy habits', icon: 'i66' },
				{ label: 'Medium: change some habits', icon: 'i67' },
				{ label: 'High: visit a clinic', icon: 'i14' }
			]
		}
	],
	'igp-model': [
		{
			title: 'Care that waits for illness',
			kind: 'hub',
			cells: [
				{ label: 'The hospital', note: 'Crowded and far away', icon: 'i62' },
				{ label: 'Too few health workers', icon: 'i23' },
				{ label: 'Families pay from their pockets', icon: 'i68' },
				{ label: 'Health records are missing', icon: 'i69' }
			]
		},
		{
			title: 'How the iGP model works',
			kind: 'steps',
			cells: [
				{ label: 'Visit', note: 'A health worker comes home', icon: 'i61' },
				{ label: 'Check', note: 'With connected devices', icon: 'i5' },
				{ label: 'Assess', note: 'AI helps judge the risk', icon: 'i49' },
				{ label: 'Refer', note: 'Doctor by video, or hospital', icon: 'i16' }
			]
		},
		{
			title: 'From late to early',
			kind: 'compare',
			cells: [
				{ label: 'Before', note: 'Wait until ill, then rush to hospital', icon: 'i70' },
				{ label: 'With iGP', note: 'Checked at home, before it gets serious', icon: 'i61' }
			]
		}
	],
	nutritiongpt: [
		{
			title: 'Advice that doesn’t fit',
			kind: 'hub',
			cells: [
				{ label: 'Dinner at home', note: 'Rice, dal, vegetables', icon: 'i71' },
				{ label: 'Written for other kitchens', icon: 'i59' },
				{ label: 'Foods we can’t easily buy', icon: 'i68' },
				{ label: 'The same plan for everyone', icon: 'i23' }
			]
		},
		{
			title: 'How NutritionGPT is meant to work',
			kind: 'steps',
			cells: [
				{ label: 'Tell it', note: 'What you eat', icon: 'i1' },
				{ label: 'Look', note: 'What’s missing?', icon: 'i13' },
				{ label: 'Suggest', note: 'Meals you know', icon: 'i71' },
				{ label: 'Keep going', note: 'See your progress', icon: 'i54' }
			]
		},
		{
			title: 'Two kinds of advice',
			kind: 'compare',
			cells: [
				{ label: 'Copied advice', note: 'Strange foods, hard to follow', icon: 'i59' },
				{ label: 'The goal', note: 'Familiar meals, made for you', icon: 'i71' }
			]
		}
	],
	'ai-reception': [
		{
			title: 'One desk, everyone’s questions',
			kind: 'hub',
			cells: [
				{ label: 'The front desk', note: 'One person, long queue', icon: 'i72' },
				{ label: 'Open only certain hours', icon: 'i73' },
				{ label: 'The same questions all day', icon: 'i9' },
				{ label: 'Bangla, English and both', icon: 'i74' }
			]
		},
		{
			title: 'How the receptionist works',
			kind: 'steps',
			cells: [
				{ label: 'Greet', note: 'Knows returning visitors', icon: 'i75' },
				{ label: 'Listen', note: 'You speak in Bangla', icon: 'i34' },
				{ label: 'Find', note: 'Looks up the answer', icon: 'i49' },
				{ label: 'Reply', note: 'Answers out loud', icon: 'i53' }
			]
		},
		{
			title: 'At the front desk',
			kind: 'compare',
			cells: [
				{ label: 'Today', note: 'Queue first, then ask', icon: 'i23' },
				{ label: 'The goal', note: 'Just ask, at any hour', icon: 'i34' }
			]
		}
	],
	'smart-governance-kiosk': [
		{
			title: 'Between you and the service',
			kind: 'gap',
			cells: [
				{ label: 'A citizen', note: 'Needs one paper', icon: 'i8' },
				{ label: 'Difficult forms' },
				{ label: 'Paying a middleman' },
				{ label: 'Long queues' },
				{ label: 'The office', note: 'Has the service', icon: 'i76' }
			]
		},
		{
			title: 'How the kiosk is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Speak', note: 'In your own dialect', icon: 'i34' },
				{ label: 'Confirm', note: 'With your national ID', icon: 'i77' },
				{ label: 'Fill in', note: 'Your words become a form', icon: 'i38' },
				{ label: 'Submit', note: 'And know what’s next', icon: 'i40' }
			]
		},
		{
			title: 'Asking for a service',
			kind: 'compare',
			cells: [
				{ label: 'Today', note: 'Read, queue, pay someone to help', icon: 'i39' },
				{ label: 'The goal', note: 'Speak, and do it yourself', icon: 'i34' }
			]
		}
	],
	'i-power': [
		{
			title: 'When everyone switches on at once',
			kind: 'peak',
			cells: []
		},
		{
			title: 'How iPower is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Clues', note: 'Weather, past use, sensors', icon: 'i79' },
				{ label: 'Forecast', note: 'Whole country to one home', icon: 'i49' },
				{ label: 'Plan', note: 'Prepare supply, trim waste', icon: 'i80' },
				{ label: 'The aim', note: 'Fewer cuts, lower bills', icon: 'i81' }
			]
		},
		{
			title: 'Smoothing out the peak',
			kind: 'peak-flat',
			cells: [
				{ label: 'Without a forecast Need shoots past supply', note: 'Available' },
				{ label: 'The goal Need stays within supply', note: 'Available' }
			]
		}
	],
	'whats-next': [
		{
			title: 'So many voices',
			kind: 'hub',
			cells: [
				{ label: 'After HSC', note: 'One big decision', icon: 'i21' },
				{ label: '“Be a doctor”', icon: 'i61' },
				{ label: '“Come with us”', icon: 'i23' },
				{ label: '“Think of the salary”', icon: 'i63' }
			]
		},
		{
			title: 'How What’s Next works',
			kind: 'steps',
			cells: [
				{ label: 'Your studies', note: 'Subjects and results', icon: 'i30' },
				{ label: 'Your self', note: 'Interests and personality', icon: 'i26' },
				{ label: 'Match', note: 'AI compares the two', icon: 'i82' },
				{ label: 'Your options', note: 'Including new ones', icon: 'i29' }
			]
		},
		{
			title: 'Two ways to choose',
			kind: 'compare',
			cells: [
				{ label: 'By guessing', note: 'What others want for you', icon: 'i23' },
				{ label: 'By knowing', note: 'What suits you, and why', icon: 'i83' }
			]
		}
	],
	islamicgpt: [
		{
			title: 'One question, many voices',
			kind: 'hub',
			cells: [
				{ label: 'A question', note: 'Asked online, late at night', icon: 'i46' },
				{ label: 'Who wrote this?', icon: 'i18' },
				{ label: 'Where is it from?', icon: 'i30' },
				{ label: 'Why do they disagree?', icon: 'i15' }
			]
		},
		{
			title: 'How IslamicGPT works',
			kind: 'steps',
			cells: [
				{ label: 'Ask', note: 'A question in your words', icon: 'i1' },
				{ label: 'Search', note: 'The Quran and Hadith', icon: 'i30' },
				{ label: 'Match', note: 'Find related passages', icon: 'i13' },
				{ label: 'Answer', note: 'With its sources shown', icon: 'i84' }
			]
		},
		{
			title: 'Can you check it?',
			kind: 'compare',
			cells: [
				{ label: 'Ordinary chatbot', note: 'An answer with no source', icon: 'i85' },
				{ label: 'IslamicGPT', note: 'An answer you can look up', icon: 'i30' }
			]
		}
	],
	legalgpt: [
		{
			title: 'Why a case takes so long',
			kind: 'hub',
			cells: [
				{ label: 'One judge', note: 'Hundreds of files', icon: 'i86' },
				{ label: 'Files kept on paper', note: 'by hand', icon: 'i33' },
				{ label: 'Finding the right law', note: 'by hand', icon: 'i87' },
				{ label: 'Writing the draft', note: 'by hand', icon: 'i25' }
			]
		},
		{
			title: 'How LegalGPT is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Summarise', note: 'The evidence', icon: 'i39' },
				{ label: 'Find', note: 'Laws and past cases', icon: 'i30' },
				{ label: 'Draft', note: 'A structured first version', icon: 'i38' },
				{ label: 'Judge decides', note: 'Always', icon: 'i86' }
			]
		},
		{
			title: 'Where the time goes',
			kind: 'compare',
			cells: [
				{ label: 'Today', note: 'Sorting papers by hand', icon: 'i33' },
				{ label: 'The goal', note: 'Weighing the case with care', icon: 'i32' }
			]
		}
	],
	cmed: [
		{
			title: 'When checks don’t happen',
			kind: 'moments',
			cells: [
				{ label: 'Clinic far away', note: 'A day’s journey', icon: 'i88' },
				{ label: 'Check skipped', note: '“I feel all right”', icon: 'i58' },
				{ label: 'Emergency', note: 'The first warning', icon: 'i89' }
			]
		},
		{
			title: 'How CMED works',
			kind: 'steps',
			cells: [
				{ label: 'Visit', note: 'A health worker calls', icon: 'i61' },
				{ label: 'Measure', note: 'With portable devices', icon: 'i5' },
				{ label: 'Sort', note: 'The system rates each reading', icon: 'i17' },
				{ label: 'Care', note: 'Advice or a specialist', icon: 'i14' }
			]
		},
		{
			title: 'Every reading gets an answer',
			kind: 'routes',
			cells: [
				{ label: 'Today’s reading', icon: 'i5' },
				{ label: 'Healthy', icon: 'i26' },
				{ label: 'Alarming', icon: 'i42' },
				{ label: 'Emergency', icon: 'i64' }
			]
		}
	],
	smartendo: [
		{
			title: 'Pain that goes unheard',
			kind: 'gap',
			cells: [
				{ label: 'A woman', note: 'In pain every month', icon: 'i8' },
				{ label: '“It’s normal”' },
				{ label: 'Embarrassment' },
				{ label: 'Care is far away' },
				{ label: 'A doctor', note: 'Who could help', icon: 'i14' }
			]
		},
		{
			title: 'How SmartEndo works',
			kind: 'steps',
			cells: [
				{ label: 'Answer', note: 'Questions, in private', icon: 'i46' },
				{ label: 'Assess', note: 'AI estimates the risk', icon: 'i49' },
				{ label: 'Refer', note: 'Higher risk: see a doctor', icon: 'i29' },
				{ label: 'Follow up', note: 'So nobody is forgotten', icon: 'i90' }
			]
		}
	],
	smartamr: [
		{
			title: 'How a medicine stops working',
			kind: 'moments',
			cells: [
				{ label: 'Used too often', note: 'Or not finished', icon: 'i41' },
				{ label: 'Germs adapt', note: 'The strong ones survive', icon: 'i91' },
				{ label: 'It stops working', note: 'For everyone', icon: 'i92' }
			]
		},
		{
			title: 'How SmartAMR is designed to help',
			kind: 'steps',
			cells: [
				{ label: 'Write', note: 'A doctor prescribes', icon: 'i25' },
				{ label: 'Check', note: 'Dose and drug mix', icon: 'i45' },
				{ label: 'Alert', note: 'If something looks wrong', icon: 'i57' },
				{ label: 'Take well', note: 'Support for the patient', icon: 'i93' }
			]
		}
	],
	'virtual-eye-doc': [
		{
			title: 'How sight slips away',
			kind: 'moments',
			cells: [
				{ label: 'A little blur', note: 'Easy to ignore', icon: 'i4' },
				{ label: 'Getting used to it', note: '“It’s just my age”', icon: 'i55' },
				{ label: 'Found late', note: 'Harder to treat', icon: 'i94' }
			]
		},
		{
			title: 'How Virtual Eye Doc works',
			kind: 'steps',
			cells: [
				{ label: 'Visit', note: 'A volunteer comes by', icon: 'i23' },
				{ label: 'Test', note: 'Simple checks on a phone', icon: 'i95' },
				{ label: 'Explain', note: 'In Bangla or English', icon: 'i1' },
				{ label: 'Refer', note: 'To an eye specialist', icon: 'i14' }
			]
		}
	],
	'autism-barta': [
		{
			title: 'Questions with nowhere to go',
			kind: 'hub',
			cells: [
				{ label: 'A family', note: 'Noticing small things', icon: 'i96' },
				{ label: 'Is this something?', icon: 'i18' },
				{ label: 'Who can we ask?', icon: 'i23' },
				{ label: 'Where do we go?', icon: 'i88' }
			]
		},
		{
			title: 'How Autism Barta works',
			kind: 'steps',
			cells: [
				{ label: 'Answer', note: 'Questions about the child', icon: 'i80' },
				{ label: 'See', note: 'Whether to look further', icon: 'i65' },
				{ label: 'Find', note: 'Services nearby', icon: 'i88' },
				{ label: 'Learn', note: 'What to do next', icon: 'i30' }
			]
		}
	],
	pvdoctor: [
		{
			title: 'Small signs, easily missed',
			kind: 'hub',
			cells: [
				{ label: 'Getting older?', note: 'Or something more', icon: 'i8' },
				{ label: 'A softer voice', icon: 'i34' },
				{ label: 'A shaking hand', icon: 'i52' },
				{ label: 'No specialist nearby', icon: 'i88' }
			]
		},
		{
			title: 'How PVDoctor works',
			kind: 'steps',
			cells: [
				{ label: 'Hold', note: 'The phone in your hand', icon: 'i46' },
				{ label: 'Read aloud', note: 'A short passage', icon: 'i34' },
				{ label: 'Analyse', note: 'Voice and tremor', icon: 'i5' },
				{ label: 'Next step', note: 'Health centres nearby', icon: 'i29' }
			]
		}
	],
	'focus-mind': [
		{
			title: 'A lesson, minute by minute',
			kind: 'compare',
			cells: [
				{ label: 'What we see', note: 'Everyone’s looking at the board', icon: 'i23' },
				{ label: 'What we don’t', note: 'Who’s following? Who has drifted off?', icon: 'i3' }
			]
		},
		{
			title: 'How Focus Mind works',
			kind: 'steps',
			cells: [
				{ label: 'Wear', note: 'A headband with sensors', icon: 'i3' },
				{ label: 'Measure', note: 'Attention and stress', icon: 'i5' },
				{ label: 'Show', note: 'On a simple dashboard', icon: 'i54' },
				{ label: 'Adjust', note: 'Change the pace or rest', icon: 'i97' }
			]
		}
	],
	'concentrate-today': [
		{
			title: 'Where did the hour go?',
			kind: 'moments',
			cells: [
				{ label: 'Start to study', note: '7:00', icon: 'i30' },
				{ label: 'One quick look', note: '7:04', icon: 'i57' },
				{ label: 'Still scrolling', note: '8:10', icon: 'i46' }
			]
		},
		{
			title: 'How Concentrate Today works',
			kind: 'steps',
			cells: [
				{ label: 'Wear', note: 'A sensor headset', icon: 'i3' },
				{ label: 'Focus', note: 'Aim for your own target', icon: 'i98' },
				{ label: 'See', note: 'Feedback every 5 seconds', icon: 'i65' },
				{ label: 'Repeat', note: 'For at least 30 days', icon: 'i90' }
			]
		}
	],
	icrp: [
		{
			title: 'Small things add up',
			kind: 'parts',
			cells: [
				{ label: 'Smoking', note: 'A few a day', icon: 'i99' },
				{ label: 'Salty food', note: 'At every meal', icon: 'i71' },
				{ label: 'Little exercise', note: 'No time', icon: 'i100' },
				{ label: 'Higher risk', note: 'For heart and brain', icon: 'i101' }
			]
		},
		{
			title: 'How iCRP is designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Collect', note: 'Age, habits, readings', icon: 'i7' },
				{ label: 'Estimate', note: 'AI works out the risk', icon: 'i49' },
				{ label: 'Warn', note: 'And show what to change', icon: 'i57' },
				{ label: 'Plan', note: 'Map where help is needed', icon: 'i102' }
			]
		}
	],
	'cog-i': [
		{
			title: 'Just getting old?',
			kind: 'hub',
			cells: [
				{ label: 'A parent', note: 'Forgetting more often', icon: 'i8' },
				{ label: '“It’s only age”', icon: 'i36' },
				{ label: 'Few people know the signs', icon: 'i18' },
				{ label: 'Specialists are far away', icon: 'i88' }
			]
		},
		{
			title: 'How Cog-i works',
			kind: 'steps',
			cells: [
				{ label: 'Ask', note: 'A set of questions', icon: 'i80' },
				{ label: 'Result', note: 'Shows the level of risk', icon: 'i65' },
				{ label: 'Refer', note: 'To a doctor, if needed', icon: 'i14' },
				{ label: 'Support', note: 'Guidance for families', icon: 'i51' }
			]
		}
	],
	canaware: [
		{
			title: 'A worry kept quiet',
			kind: 'gap',
			cells: [
				{ label: 'A woman', note: 'Has noticed a change', icon: 'i8' },
				{ label: 'Fear' },
				{ label: 'Shyness' },
				{ label: 'Not knowing' },
				{ label: 'A doctor', note: 'Could check it early', icon: 'i14' }
			]
		},
		{
			title: 'How BScan works',
			kind: 'steps',
			cells: [
				{ label: 'Answer', note: 'Questions, in private', icon: 'i46' },
				{ label: 'Risk', note: 'Family, age, early signs', icon: 'i65' },
				{ label: 'Refer', note: 'To a doctor or clinic', icon: 'i29' },
				{ label: 'Learn', note: 'Clear cancer information', icon: 'i30' }
			]
		}
	],
	'access-teledentistry': [
		{
			title: 'Why the dentist can wait',
			kind: 'hub',
			cells: [
				{ label: 'A sore tooth', note: 'Weeks of putting it off', icon: 'i103' },
				{ label: 'It costs too much', icon: 'i68' },
				{ label: 'There’s no dentist nearby', icon: 'i88' },
				{ label: '“It isn’t serious”', icon: 'i18' }
			]
		},
		{
			title: 'How it’s designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Show', note: 'Photos of teeth and gums', icon: 'i46' },
				{ label: 'Send', note: 'Online, to a dentist', icon: 'i17' },
				{ label: 'Advise', note: 'The dentist responds', icon: 'i16' },
				{ label: 'Refer', note: 'To a clinic, if needed', icon: 'i62' }
			]
		}
	],
	screen4splds: [
		{
			title: 'How a child gets a label',
			kind: 'moments',
			cells: [
				{ label: 'Reading is hard', note: 'Letters won’t settle', icon: 'i30' },
				{ label: '“Try harder”', note: 'Again and again', icon: 'i1' },
				{ label: 'Giving up', note: 'Before getting help', icon: 'i103' }
			]
		},
		{
			title: 'What Screen4SpLDs aims to do',
			kind: 'steps',
			cells: [
				{ label: 'Screen', note: 'A first check for children', icon: 'i104' },
				{ label: 'Notice', note: 'Who may need a closer look', icon: 'i13' },
				{ label: 'Support', note: 'Help can start sooner', icon: 'i51' }
			]
		}
	],
	jotno: [
		{
			title: 'When do we get help?',
			kind: 'compare',
			cells: [
				{ label: 'Usually', note: 'After a crisis, when it hurts most', icon: 'i105' },
				{ label: 'The aim', note: 'Early on, while it’s still small', icon: 'i106' }
			]
		},
		{
			title: 'The idea behind Jotno',
			kind: 'steps',
			cells: [
				{ label: 'Signals', note: 'A sensor reads brain activity', icon: 'i3' },
				{ label: 'Words', note: 'AI that works with language', icon: 'i15' },
				{ label: 'Early care', note: 'Support before a crisis', icon: 'i106' }
			]
		}
	],
	'srh-care': [
		{
			title: 'Grown up, still shy',
			kind: 'gap',
			cells: [
				{ label: 'A couple', note: 'With a real question', icon: 'i23' },
				{ label: 'Embarrassment' },
				{ label: 'Bad advice' },
				{ label: 'No time to ask' },
				{ label: 'Good information', note: 'Clear and respectful', icon: 'i30' }
			]
		},
		{
			title: 'What SRH Care is for',
			kind: 'steps',
			cells: [
				{ label: 'Ask', note: 'A private question', icon: 'i1' },
				{ label: 'AI tool', note: 'Made for adults here', icon: 'i49' },
				{ label: 'Care', note: 'Better-informed choices', icon: 'i51' }
			]
		}
	],
	'ar-autism-literacy': [
		{
			title: 'Same word, two ways',
			kind: 'compare',
			cells: [
				{ label: 'On paper', note: 'C-A-T. Flat and still', icon: 'i30' },
				{ label: 'With AR', note: 'A cat appears on the page', icon: 'i46' }
			]
		},
		{
			title: 'How AR can bring words to life',
			kind: 'steps',
			cells: [
				{ label: 'Point', note: 'A phone at the page', icon: 'i46' },
				{ label: 'See', note: 'A 3D picture appears', icon: 'i27' },
				{ label: 'Connect', note: 'The word and its meaning', icon: 'i30' }
			]
		}
	],
	'assistive-bci': [
		{
			title: 'Everything to say, no way to say it',
			kind: 'gap',
			cells: [
				{ label: 'Inside', note: 'Thoughts, jokes, wishes', icon: 'i3' },
				{ label: 'No speech' },
				{ label: 'No writing' },
				{ label: 'No movement' },
				{ label: 'Family', note: 'Waiting to hear', icon: 'i23' }
			]
		},
		{
			title: 'How it’s designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Sense', note: 'One small sensor', icon: 'i3' },
				{ label: 'Interpret', note: 'AI reads the pattern', icon: 'i49' },
				{ label: 'Communicate', note: 'A message gets through', icon: 'i1' }
			]
		}
	],
	'fetal-health-monitoring': [
		{
			title: 'Listening for a kick',
			kind: 'compare',
			cells: [
				{ label: 'Between visits', note: 'What she feels. Is that enough?', icon: 'i52' },
				{ label: 'The aim', note: 'What a sensor picks up. More to go on', icon: 'i107' }
			]
		},
		{
			title: 'How the wearable works',
			kind: 'steps',
			cells: [
				{ label: 'Wear', note: 'Sensors on the belly', icon: 'i108' },
				{ label: 'Sense', note: 'Vibration and sound', icon: 'i12' },
				{ label: 'Recognise', note: 'AI looks for movement', icon: 'i49' }
			]
		}
	],
	'covid-19-surveillance': [
		{
			title: '2020: a cough in the village',
			kind: 'gap',
			cells: [
				{ label: 'At home', note: 'Is it COVID?', icon: 'i61' },
				{ label: 'No lab nearby' },
				{ label: 'Fear' },
				{ label: 'Nobody to ask' },
				{ label: 'Health service', note: 'Where is it spreading?', icon: 'i62' }
			]
		},
		{
			title: 'How the system worked',
			kind: 'steps',
			cells: [
				{ label: 'Contact', note: 'A visit or a phone call', icon: 'i64' },
				{ label: 'Ask', note: 'Questions in an app', icon: 'i80' },
				{ label: 'Decide', note: 'Clear rules for what’s next', icon: 'i109' },
				{ label: 'Share', note: 'With the national system', icon: 'i110' }
			]
		}
	],
	'medical-oxygen': [
		{
			title: 'Two hospitals, one morning',
			kind: 'compare',
			cells: [
				{ label: 'Hospital A', note: 'Spare supply. Nobody knows', icon: 'i111' },
				{ label: 'Hospital B', note: 'Running out. Patients waiting', icon: 'i111' }
			]
		},
		{
			title: 'How the platform was designed to work',
			kind: 'steps',
			cells: [
				{ label: 'Gather', note: 'Oxygen data', icon: 'i110' },
				{ label: 'Predict', note: 'Need and supply', icon: 'i54' },
				{ label: 'Plan', note: 'Send it where it’s needed', icon: 'i112' }
			]
		}
	],
	'central-cancer-registry': [
		{
			title: 'Where are the numbers?',
			kind: 'hub',
			cells: [
				{ label: 'Cancer records', note: 'Kept in many places', icon: 'i33' },
				{ label: 'How many people?', icon: 'i62' },
				{ label: 'Where do they live?', icon: 'i88' },
				{ label: 'Which kinds of cancer?', icon: 'i113' }
			]
		},
		{
			title: 'How the registry works',
			kind: 'steps',
			cells: [
				{ label: 'Record', note: 'A case is registered', icon: 'i38' },
				{ label: 'Match', note: 'To one of 84 cancer types', icon: 'i24' },
				{ label: 'Plan', note: 'Reliable numbers for care', icon: 'i114' }
			]
		}
	],
	'enriched-sastho': [
		{
			title: 'Why a check-up can wait',
			kind: 'hub',
			cells: [
				{ label: 'A busy home', note: 'Work, children, animals', icon: 'i61' },
				{ label: 'No time to travel', icon: 'i73' },
				{ label: 'A trip costs money', icon: 'i68' },
				{ label: '“I’m not ill”', icon: 'i26' }
			]
		},
		{
			title: 'How Enriched Sastho works',
			kind: 'steps',
			cells: [
				{ label: 'Come', note: 'To the family’s door', icon: 'i61' },
				{ label: 'Check', note: 'With small smart devices', icon: 'i5' },
				{ label: 'Care', note: 'Advice before illness', icon: 'i66' }
			]
		}
	],
	'tottho-apa': [
		{
			title: 'Left out of health care',
			kind: 'gap',
			cells: [
				{ label: 'A woman', note: 'With a health worry', icon: 'i8' },
				{ label: 'Money' },
				{ label: 'Distance' },
				{ label: 'Shyness' },
				{ label: 'Health care', note: 'Basic and early', icon: 'i14' }
			]
		},
		{
			title: 'How the service works',
			kind: 'steps',
			cells: [
				{ label: 'Provider', note: 'A woman from the programme', icon: 'i93' },
				{ label: 'App', note: 'Guides the health service', icon: 'i104' },
				{ label: 'Care', note: 'Early, basic, close by', icon: 'i51' }
			]
		}
	],
	'garment-worker-health': [
		{
			title: 'No time to be ill',
			kind: 'moments',
			cells: [
				{ label: 'A long shift', note: 'On the sewing line', icon: 'i115' },
				{ label: 'Skip the clinic', note: 'A day off costs pay', icon: 'i58' },
				{ label: 'Feeling worse', note: 'And still at work', icon: 'i47' }
			]
		},
		{
			title: 'How the scheme was designed',
			kind: 'steps',
			cells: [
				{ label: 'Check', note: 'Connected health devices', icon: 'i5' },
				{ label: 'Connect', note: 'A digital health platform', icon: 'i17' },
				{ label: 'Care', note: 'Built around the worker', icon: 'i66' }
			]
		}
	]
};
