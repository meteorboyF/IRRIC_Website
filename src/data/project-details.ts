import type { ProjectDetail } from './types';

/**
 * The longer story on each research project page: the problem, how the work
 * answers it, what should change and what it is built from. The diagrams that
 * go with each part are in project-diagrams.ts, in the same order.
 *
 * Written from IRIIC's one-page project slides and project video kit. Figures
 * that appear on the slides without a published source are left out; see
 * CONTENT-TODO.md, section 10.
 */
export const projectDetails: Record<string, ProjectDetail> = {
	'mindwave-analytics': {
		problem: 'Businesses spend on adverts and packaging, then ask people whether they like them. The answers are often polite, half remembered or guessed, so a product that did well in a survey can still be left on the shelf.',
		solution: 'MindWave measures the response as it happens. A volunteer wears an EEG headset while looking at adverts or packaging, and a model learns which patterns of brain activity go with the products people go on to choose.',
		change: 'Measured signals add to what people say in a survey. They do not replace asking.',
		technology: [
			{ name: 'EEG', detail: 'Frontal alpha asymmetry, a difference in activity between the two sides of the brain that is linked with approach and avoidance.' },
			{ name: 'Eye tracking', detail: 'Shows which parts of an advert or package hold a person’s gaze.' },
			{ name: 'Reaction-time tests', detail: 'Implicit association tests look at the links people make before they have time to think.' },
			{ name: 'Machine learning', detail: 'Models trained on the combined signals predict a person’s choice.' }
		]
	},
	'deep-depression': {
		problem: 'A person living with depression may have one short appointment to explain how they feel. Finding the words is hard, remembering weeks of symptoms is harder, and worry about being judged can keep people quiet.',
		solution: 'Deep Depression records brain activity with an EEG cap, both at rest and during a task with emotional words. The signals are cleaned, the most telling features are selected, and a model looks for patterns linked with depression. A psychiatrist reviews the result and makes the decision.',
		change: 'The recording is one more source of information, set beside what the person says and what the doctor observes. It supports a clinical decision and does not make one.',
		technology: [
			{ name: '64-channel EEG', detail: 'Recorded at rest and during an emotional Stroop task.' },
			{ name: 'Signal cleaning', detail: 'Filtering, artefact removal and common average referencing.' },
			{ name: 'Feature selection', detail: 'Time and frequency features, narrowed down with recursive feature elimination.' },
			{ name: 'Classification', detail: 'A support vector machine, with expert review by a psychiatrist.' }
		]
	},
	neuropilot: {
		problem: 'Recorded lessons do not know when a student has stopped following. Attention drifts a few minutes in, the video plays on, and the student reaches the end having missed the part that mattered.',
		solution: 'NeuroPilot watches for the moment attention drops, using brain signals and gaze. It then pauses the lesson and a language model asks a question about what was just covered, so the student is back in the lesson before it carries on.',
		change: 'The lesson responds to the learner, and teachers can see which parts of a video lose people.',
		technology: [
			{ name: 'EEG and gaze', detail: 'Attention is estimated from brain activity and from where the student is looking.' },
			{ name: 'Analytics engine', detail: 'Classifies engagement and builds heatmaps of a lesson.' },
			{ name: 'Language model', detail: 'Writes a question from the lesson content and responds to the answer.' }
		]
	},
	'content-attractiveness': {
		problem: 'A teacher can spend hours on a lesson and learn very little about how it was received. Feedback forms are polite, click counts say little, and exam results arrive too late to change anything.',
		solution: 'The study shows people a piece of learning content and records how their brain, eyes, face and pulse respond. Putting those signals together points to the parts of a lesson that work and the parts that need another look.',
		change: 'The study treats attractive content as three things at once: it makes sense, it is easy to follow, and it connects.',
		technology: [
			{ name: 'Cognitive resonance', detail: 'Measured with EEG: does the idea click?' },
			{ name: 'Perceptual fluency', detail: 'Measured with an eye tracker: is it easy to look at and follow?' },
			{ name: 'Affective connection', detail: 'Measured with facial expression and pulse (PPG): does it move people?' }
		]
	},
	'mental-health-ai': {
		problem: 'Asking for help with mental health often means getting past the fear of being judged, a shortage of specialists and a long journey, all at a time when a person feels least able to.',
		solution: 'The project is designing a chat service that people can use in Bangla, English or a mix of the two. It checks how much support someone seems to need and guides them to a suitable next step, with clinicians involved in reviewing how it works.',
		change: 'Each conversation is meant to lead somewhere: self-help material, counselling, or an urgent referral to a clinician.',
		technology: [
			{ name: 'Code-mixed language', detail: 'Understands Bangla, English and the way people combine them in everyday messages.' },
			{ name: 'Cultural knowledge graph', detail: 'Connects local ways of describing distress with clinical concepts.' },
			{ name: 'Triage', detail: 'Low, medium and high levels, each with its own route to support.' },
			{ name: 'Clinicians in the loop', detail: 'Professionals review the system and take over when it matters.' }
		]
	},
	'deception-detection': {
		problem: 'Judging whether someone is telling the truth is hard, and people are not good at it. Nerves can look like guilt, two investigators can read the same person differently, and heavy caseloads leave little time.',
		solution: 'This research asks whether brain signals, eye movements, voice and video, studied together, carry useful information about deception. It is a study of what the signals can and cannot show. A signal is not proof, and any judgement stays with people.',
		change: 'The hope is for questioning that relies less on pressure and more on evidence, with respect for people’s rights.',
		technology: [
			{ name: 'Single-channel EEG', detail: 'A light headband instead of a full laboratory cap.' },
			{ name: 'Eye tracking', detail: 'Follows gaze while questions are answered.' },
			{ name: 'Audio and video', detail: 'Voice and facial behaviour recorded alongside the brain signals.' },
			{ name: 'Data fusion', detail: 'Models that study all the signals together instead of one at a time.' }
		]
	},
	aimscribe: {
		problem: 'In one short consultation a doctor has to listen, take notes and write a prescription. The writing is done by hand, and it takes time away from the patient.',
		solution: 'AIMScribe listens to the conversation in Bangla, works out who is speaking, and picks out symptoms, medicines and other clinical details. It then drafts a record and a prescription. The doctor checks and edits the draft before approving it.',
		change: 'The aim is for the doctor to spend the visit explaining and listening while the notes are drafted in the background.',
		technology: [
			{ name: 'Bangla medical speech recognition', detail: 'Trained for clinical conversation, not general dictation.' },
			{ name: 'Speaker diarisation', detail: 'Separates the doctor’s words from the patient’s.' },
			{ name: 'Named-entity recognition', detail: 'Finds symptoms, medicines and doses in the text.' },
			{ name: 'Structured record', detail: 'A digital prescription and record, with counselling instructions for the patient.' }
		]
	},
	'prescription-audit-system': {
		problem: 'Every prescription raises the same questions. Is the dose right? Do the medicines clash? Are they safe for this patient? In a busy clinic there is little time to check, and audits usually happen long after the patient has left.',
		solution: 'AIMed is designed to sit inside the software a hospital already uses for prescribing. As the doctor enters medicines it checks them against medical guidelines and flags possible risks. The doctor can accept a suggestion or override it.',
		change: 'Checking moves from an audit after the visit to a prompt on screen before the prescription is printed.',
		technology: [
			{ name: 'Dose verification', detail: 'Includes adjustment for patients with reduced kidney function.' },
			{ name: 'Interaction alerts', detail: 'Flags drug pairs that should not be taken together.' },
			{ name: 'Patient-specific checks', detail: 'Warnings for side effects and existing conditions.' },
			{ name: 'Guideline sources', detail: 'Designed to draw on WHO and FDA guidance and the medical literature.' }
		]
	},
	prescriptiongpt: {
		problem: 'A prescription can go wrong after the patient leaves the clinic. Handwriting in a mix of Bangla and English is hard to read, instructions get guessed at, and many people stop their medicine as soon as they feel better.',
		solution: 'PrescriptionGPT is a proposed assistant that would read a photo of a prescription, printed or handwritten, check it for risky combinations and explain it in plain Bangla or English. Patients could come back with questions at any time.',
		change: 'The goal is for instructions to stay clear long after the visit. The assistant would explain a prescription, not change it.',
		technology: [
			{ name: 'Text recognition', detail: 'Reads printed and handwritten prescriptions that mix Bangla and English.' },
			{ name: 'Interaction checking', detail: 'Looks for medicines that should not be combined.' },
			{ name: 'Bilingual counselling', detail: 'Answers questions about when and how to take each medicine.' }
		]
	},
	'symptom-checker': {
		problem: 'When a child has a fever and there is no doctor nearby, families have to choose between waiting, travelling for hours or buying medicine themselves. Antibiotics are often bought just in case.',
		solution: 'The Symptom Checker asks for age, gender, symptoms, how long they have lasted and how severe they are. It compares the answers with past patient cases and gives one recommendation: pharmacy care may be enough, or see a doctor.',
		change: 'The answer is deliberately simple. It guides the next step and does not name a disease.',
		technology: [
			{ name: 'Ensemble model', detail: 'Five classifiers vote together: gradient boosting, random forest, logistic regression, naive Bayes and a support vector machine.' },
			{ name: 'Clinical language models', detail: 'Fine-tuned BERT, ClinicalBERT and DeBERTa models read the symptoms.' },
			{ name: 'Physician review', detail: 'Real cases were checked against the judgement of doctors.' }
		]
	},
	'bolte-chai': {
		problem: 'A child who does not speak still knows what they want, and their family wants to understand. Few communication tools work in Bangla, therapy can be far away, and most tools treat every child the same way.',
		solution: 'The child taps a picture and the app says it aloud. Parents, teachers and therapists share the same platform, so everyone can see what the child is using and how they are progressing.',
		change: 'Bolte Chai+ is the next version. It is designed to adapt to each child, add interactive scenes to practise in, and give families and therapists clearer reports.',
		technology: [
			{ name: 'Personalisation', detail: 'Designed to respond to speech attempts and eye gaze.' },
			{ name: 'Augmented and virtual reality', detail: 'Interactive scenes for practising everyday situations.' },
			{ name: 'Cloud sync', detail: 'One record shared by home, school and therapist.' },
			{ name: 'Progress reports', detail: 'Usage and development over time, in a form families can read.' }
		]
	},
	'smart-nda': {
		problem: 'Parents are often the first to notice that something seems different. They are told to wait and see, the next visit is months away, and the early years when support helps most go by.',
		solution: 'Also called Tiny Tracker, the tool is designed for parents to note small daily moments and follow developmental steps from birth to five. It suggests when to ask for advice and prepares a summary to take to the doctor.',
		change: 'The goal is for a family to arrive with a clear record instead of trying to remember months of moments. A doctor makes any assessment.',
		technology: [
			{ name: 'Daily logs', detail: 'Short notes and developmental steps for children aged 0 to 5.' },
			{ name: 'Retrieval-grounded assistant', detail: 'Answers parents’ questions from a reviewed knowledge base.' },
			{ name: 'Report reading', detail: 'Text recognition brings in specialists’ paper reports.' },
			{ name: 'Health-data standards', detail: 'HL7 and FHIR, so a summary can be shared with a clinic.' }
		]
	},
	'susastho-ai': {
		problem: 'A teenager with a real question about their body or their feelings may have nobody to ask. Embarrassment, cost and the lack of good material in Bangla all stand in the way.',
		solution: 'SuSastho.AI lets them type or speak the question in Bangla. The system looks up reviewed health information, answers privately in Bangla, and points to care when it is needed.',
		change: 'Questions that used to end in a random search, or in silence, get a private answer from checked sources.',
		technology: [
			{ name: 'Language model', detail: 'A fine-tuned Llama 3 model.' },
			{ name: 'Retrieval', detail: 'Answers draw on a library of validated Bangla health documents.' },
			{ name: 'Speech recognition', detail: 'Wav2Vec turns spoken Bangla into text.' },
			{ name: 'Speech synthesis', detail: 'VITS reads answers aloud in Bangla.' }
		]
	},
	'virtual-hospital': {
		problem: 'Going home is not the end of an illness. Trips back are costly, beds are short and specialists are far away, so the hospital cannot see how a recovering patient is doing.',
		solution: 'Patients keep a kit of simple connected devices at home and take their own readings, or a health worker takes them. The readings go to the cloud, where an algorithm looks for warning signs and alerts health staff, who follow up by phone.',
		change: 'The goal is to recover at home with someone watching over, and to be called back in only when it is needed.',
		technology: [
			{ name: 'Home kit', detail: 'Connected devices in one bag, used by the patient or a health worker.' },
			{ name: 'Cloud monitoring', detail: 'Readings are checked against what is expected for that patient.' },
			{ name: 'Alerts', detail: 'Health staff are notified and call the patient.' },
			{ name: 'Conditions in view', detail: 'Stroke, transient ischaemic attack, chronic kidney disease and ischaemic heart disease.' }
		]
	},
	ckd: {
		problem: 'Chronic kidney disease is quiet. There is often no pain and no sign for years, nobody checks, and by the time it is found treatment is harder.',
		solution: 'The system, also called iCKD, is designed to start with questions about a person’s health. A model estimates their risk and sorts it into low, medium or high, and each level comes with something to do next.',
		change: 'Low risk brings advice on healthy habits, medium risk a plan to change some of them, and high risk a visit to a clinic, with follow-up afterwards.',
		technology: [
			{ name: 'Risk model', detail: 'Uses demographic, clinical, physiological and behavioural data.' },
			{ name: 'Health education', detail: 'Information is part of the assessment, not an extra.' },
			{ name: 'Triage and follow-up', detail: 'A route for each level of risk.' }
		]
	},
	'igp-model': {
		problem: 'When care is centred on the hospital, it waits for people to fall ill. Health workers are few, families pay from their own pockets, and records are often missing.',
		solution: 'In the iGP model a community health worker visits people at home and checks them with connected devices. AI helps to assess the risk, and anyone who needs more is referred to a doctor by video or to a hospital.',
		change: 'People are checked before a problem becomes serious, and the hospital sees those who need it.',
		technology: [
			{ name: 'Community health worker and app', detail: 'The first point of contact, at home, at work or in the community.' },
			{ name: 'Connected devices', detail: 'Readings are captured directly, without paper forms.' },
			{ name: 'Risk assessment', detail: 'AI supports screening, risk assessment and referral.' },
			{ name: 'Electronic health record', detail: 'One record links the health worker, the general practice centre, telemedicine, the hospital and the laboratory.' }
		]
	},
	nutritiongpt: {
		problem: 'Most nutrition advice online was written for other kitchens. It lists foods that are hard to find or afford in Bangladesh, and offers the same plan to everyone.',
		solution: 'NutritionGPT is a proposed assistant that would start from what a person already eats, look at what is missing and suggest meals they know. It would then help them keep track of their progress.',
		change: 'The goal is advice built around familiar, affordable meals and a person’s own needs.',
		technology: [
			{ name: 'Local food data', detail: 'Food databases, nutrition research and dietary surveys.' },
			{ name: 'Dietary analysis', detail: 'Compares what a person eats with what they need.' },
			{ name: 'Conversational guidance', detail: 'Meal suggestions and progress tracking through a chatbot.' }
		]
	},
	'ai-reception': {
		problem: 'One person at a front desk answers the same questions all day, in Bangla, English and a mix of both, while the queue grows. When the desk closes, nobody answers at all.',
		solution: 'The receptionist greets returning visitors, listens to spoken Bangla, looks up the answer in the organisation’s own information and replies aloud. It can run on a kiosk or a robot.',
		change: 'The goal is for visitors to ask and be answered at any hour, leaving staff free for the questions that need a person.',
		technology: [
			{ name: 'Speech recognition', detail: 'Built on Whisper, with work on regional dialects.' },
			{ name: 'Router and expert models', detail: 'One language model passes each question to a model suited to it.' },
			{ name: 'Graph-based retrieval', detail: 'Finds answers in the organisation’s linked information.' },
			{ name: 'Face and speaker recognition', detail: 'Recognises returning visitors.' },
			{ name: 'Expressive speech', detail: 'Replies in a natural Bangla voice.' }
		]
	},
	'smart-governance-kiosk': {
		problem: 'A citizen may need a single document, and the office may have it ready to give. Difficult forms, long queues and paying someone to help stand between the two.',
		solution: 'The kiosk is designed to let people say what they need in their own dialect. It confirms who they are with their national ID, turns their words into a completed form and explains what happens next.',
		change: 'The goal is for people to do it themselves by speaking, including those who find reading or typing difficult.',
		technology: [
			{ name: 'Dialect speech', detail: 'Bangla, English and regional dialects such as Sylheti.' },
			{ name: 'Identity check', detail: 'National ID with a fingerprint.' },
			{ name: 'Speech to form', detail: 'Spoken answers fill in the fields of an official form.' },
			{ name: 'Plain language', detail: 'Explains official circulars simply and helps to draft a complaint.' }
		]
	},
	'i-power': {
		problem: 'When everyone switches on at once in the evening, demand can rise above the power available and the result is a cut. Planning for that peak depends on knowing it is coming.',
		solution: 'iPower is designed to combine weather, past use and sensor readings into a forecast that runs from the whole country down to a single home. Utilities could then prepare supply, and consumers could see where to trim waste.',
		change: 'With a good forecast, demand can be spread out and kept within supply. Fewer cuts and lower bills are what the project hopes for.',
		technology: [
			{ name: 'Forecasting models', detail: 'LSTM networks, transformers and ensembles are proposed.' },
			{ name: 'Concept-drift handling', detail: 'Lets the models adjust as patterns of use change.' },
			{ name: 'Explainable AI', detail: 'Shows planners why a forecast looks the way it does.' },
			{ name: 'Federated learning', detail: 'Models can learn from many sites without pooling the raw data.' }
		]
	},
	'whats-next': {
		problem: 'After the Higher Secondary Certificate, students hear from everyone: family, friends and relatives each have a career in mind. What suits the student can get lost.',
		solution: 'What’s Next brings together a student’s subjects and results with their interests and personality. It compares the two and suggests study options, including ones they may not have considered.',
		change: 'A choice based on what suits the student, with the reasons shown, instead of a guess or someone else’s wish.',
		technology: [
			{ name: 'Personality profile', detail: 'Based on the Big Five personality traits.' },
			{ name: 'Matching', detail: 'Machine learning and language models compare a student’s profile with study options.' },
			{ name: 'Web and mobile', detail: 'Recommendations are available on both.' }
		]
	},
	islamicgpt: {
		problem: 'People ask religious questions online at any hour and get many answers. It is often unclear who wrote them, where they come from, or why they disagree.',
		solution: 'IslamicGPT takes a question in everyday words, searches the Quran and Hadith for related passages and answers with its sources shown.',
		change: 'The difference is that a reader can look up the passages behind an answer. It is a way to find sources, and does not take the place of a scholar.',
		technology: [
			{ name: 'Source search', detail: 'Scans the Quran and Hadith collections for each question.' },
			{ name: 'Matching and referencing', detail: 'Links each part of an answer to the passage it came from.' },
			{ name: 'Cited answers', detail: 'References are shown with every answer.' }
		]
	},
	legalgpt: {
		problem: 'A judge may have hundreds of files, kept on paper. Sorting them, finding the right law and writing a draft are all done by hand, and cases wait.',
		solution: 'LegalGPT is designed to summarise the evidence in a case, find relevant laws and past decisions, and prepare a structured first draft. The judge decides, always.',
		change: 'The goal is to spend less time sorting papers and more time weighing the case.',
		technology: [
			{ name: 'Language models', detail: 'Summarise evidence and draft in the structure a court uses.' },
			{ name: 'Retrieval', detail: 'Finds statutes and precedents, so a draft can point to its sources.' },
			{ name: 'Digital case files', detail: 'Document management in place of paper records.' }
		]
	},
	cmed: {
		problem: 'When a clinic is a day’s journey away, routine checks get skipped. For many people the first warning of high blood pressure or diabetes is an emergency.',
		solution: 'A community health worker visits with portable devices and measures blood pressure, blood sugar and other vital signs. The system rates every reading and leads to advice or to a specialist.',
		change: 'Nobody is left holding a number they cannot interpret. Each reading is marked healthy, alarming or emergency, with something to do next.'
	},
	smartendo: {
		problem: 'Severe period pain is often dismissed as normal. Embarrassment and distance keep many women from a doctor who could help, and endometriosis can go unrecognised for years.',
		solution: 'A woman answers questions in private, in Bangla or English. AI estimates her risk, a higher risk leads to a referral, and follow-up makes sure she is not forgotten.'
	},
	smartamr: {
		problem: 'When antibiotics are used too often, or stopped too early, the germs that survive are the ones the medicine cannot kill. In time it stops working for everyone.',
		solution: 'SmartAMR is designed to check the dose and drug combination while the doctor is prescribing and to alert them if something looks wrong. It also supports patients to take their medicine as directed.'
	},
	'virtual-eye-doc': {
		problem: 'Sight often fades slowly. A little blur is easy to ignore or put down to age, and by the time a problem is found it can be harder to treat.',
		solution: 'A trained volunteer visits with a phone, runs simple sight checks, explains the result in Bangla or English and refers anyone who needs it to an eye specialist.'
	},
	'autism-barta': {
		problem: 'A family may notice small things about their child and not know whether they matter, who to ask or where to go.',
		solution: 'Autism Barta asks simple questions about the child and shows whether it is worth looking further. It then lists services nearby and explains what to do next. It screens for early signs; a professional makes any diagnosis.'
	},
	pvdoctor: {
		problem: 'A softer voice or a shaking hand can be put down to getting older. Where there is no specialist nearby, early signs of Parkinson’s disease are easily missed.',
		solution: 'The person holds the phone and reads a short passage aloud. The app analyses voice and tremor, and shows health centres nearby if a check would be sensible.'
	},
	'focus-mind': {
		problem: 'From the front of a classroom, everyone looks as if they are paying attention. A teacher cannot see who is following and who drifted off some time ago.',
		solution: 'Students wear a headband with sensors that estimate attention and stress. A dashboard shows how the group is doing, so the teacher can change the pace or take a break.'
	},
	'concentrate-today': {
		problem: 'One quick look at a phone can cost an hour of study. Most people notice only afterwards that their attention has gone.',
		solution: 'Concentrate Today shows attention while it is happening. The user aims for a personal target, gets feedback every five seconds, and repeats the practice for at least 30 days.'
	},
	icrp: {
		problem: 'A few cigarettes, salty food and too little exercise seem harmless one at a time. Together they raise the risk of heart attack and stroke, usually without any warning.',
		solution: 'iCRP is designed to collect a person’s age, habits and readings, estimate their risk and show what they could change. Mapped across an area, the same results show planners where help is needed.'
	},
	'cog-i': {
		problem: 'When a parent begins to forget things, families often put it down to age. Few people know the signs of Alzheimer’s disease, and specialists are far away.',
		solution: 'Cog-i asks a set of screening questions and shows a level of risk. It can refer the person to a doctor and gives families guidance on how to care for them.'
	},
	canaware: {
		problem: 'A woman who notices a change in her breast may tell nobody. Fear, shyness and not knowing what it means can delay a check that is most useful early.',
		solution: 'With the BScan app she answers questions in private about family history, age and early signs. The app shows her level of risk, refers her to a doctor or clinic when needed, and explains cancer in clear language.'
	},
	'access-teledentistry': {
		problem: 'A sore tooth is easy to put off when treatment costs money, there is no dentist nearby and it does not seem serious. Some of what gets put off is serious.',
		solution: 'The service is designed to send photos of teeth and gums to a dentist online. The dentist advises, and refers the patient to a clinic if one is needed.'
	},
	screen4splds: {
		problem: 'A child who struggles to read is often told to try harder. Hearing it again and again, many give up before anyone looks for the cause.',
		solution: 'Screen4SpLDs aims to give children a first check that shows who may need a closer look, so that support can start sooner.'
	},
	jotno: {
		problem: 'Most people reach mental health care after a crisis, when things are at their worst. Smaller signs earlier on tend to go unnoticed.',
		solution: 'Jotno looks at two kinds of information together: brain activity from a sensor, and what a person says to an AI that works with language. The idea is to offer support before a crisis.'
	},
	'srh-care': {
		problem: 'Adults have questions about sexual and reproductive health too. Embarrassment, poor advice and lack of time mean many never ask.',
		solution: 'SRH Care offers a private place to ask, with an AI tool made for adults in Bangladesh, so people can make better-informed choices.'
	},
	'ar-autism-literacy': {
		problem: 'A printed word is flat and still. For some autistic children, connecting it to the thing it stands for is difficult.',
		solution: 'With augmented reality, pointing a phone at the page brings up a 3D picture beside the word, linking the word to its meaning. The project studied whether this can help children learn to read.'
	},
	'assistive-bci': {
		problem: 'Paralysis can take away speech, writing and movement while leaving a person’s thoughts intact. Their family is waiting to hear from them.',
		solution: 'The system is designed around one small EEG sensor. Machine learning interprets the pattern of brain activity and turns it into a simple message.'
	},
	'fetal-health-monitoring': {
		problem: 'Between check-ups, a mother has only what she can feel to judge whether her baby is moving as usual.',
		solution: 'Sensors worn on the belly pick up vibration and sound, and AI learns to recognise movement. The aim is to give mothers and clinicians more to go on.'
	},
	'covid-19-surveillance': {
		problem: 'In 2020, people in villages with a cough had no laboratory nearby and nobody to ask, and many were afraid. The health service could not see where the disease was spreading.',
		solution: 'People were contacted by a visit or a phone call and asked questions in an app. Clear rules decided the next step, and the information was shared with the national system.'
	},
	'medical-oxygen': {
		problem: 'On the same morning one hospital can have oxygen to spare while another is running out, and neither knows about the other.',
		solution: 'The platform was designed to gather oxygen data from hospitals, predict need and supply, and help send oxygen where it is needed.'
	},
	'central-cancer-registry': {
		problem: 'Planning cancer care starts with knowing how many people have it, where they live and which kinds they have. When records are kept in many places, those questions are hard to answer.',
		solution: 'Each case is registered and matched to one of 84 cancer types. Together the records give planners reliable numbers to work from.'
	},
	'enriched-sastho': {
		problem: 'In a busy home with work, children and animals, a check-up can always wait. The trip takes time and money, and nobody feels ill.',
		solution: 'Enriched Sastho brings the check-up to the family’s door, with small smart devices and advice before illness sets in.'
	},
	'tottho-apa': {
		problem: 'Money, distance and shyness keep many women from basic health care, even when they are worried.',
		solution: 'A woman from the programme brings the service to them. An app guides her through basic, early care close to home.'
	},
	'garment-worker-health': {
		problem: 'For someone on a long shift at the sewing line, a day at the clinic means a day without pay. Many keep working while they get worse.',
		solution: 'The scheme was designed around the worker, with checks on connected health devices and a digital platform that links the results to care.'
	}
};
