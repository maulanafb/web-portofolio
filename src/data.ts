export const email = 'gagas112212@gmail.com';
export const github = 'https://github.com/maulanafb';
export const linkedin = 'https://www.linkedin.com/in/maulana-fatih-b52390195/';

import type { ImageMetadata } from 'astro';

export type Product = {
	slug: string;
	name: string;
	url?: string;
	kind: string;
	blurb: string;
	stack: string[];
	tone: string;
	fg?: string; // text colour on the tone panel, defaults to white
	facts: { v: string; l: string }[];
	story: string[];
	piecesTitle?: string;
	pieces: { part: string; tech: string; job: string }[];
};

// real screenshots of each live landing page: <slug>-full.jpg (desktop, full page) and <slug>-mfull.jpg (phone)
const shots = import.meta.glob<{ default: ImageMetadata }>('./assets/shots/*.jpg', { eager: true });
export const shot = (slug: string, kind: 'full' | 'mfull') => shots[`./assets/shots/${slug}-${kind}.jpg`]?.default;

export const products: Product[] = [
	{
		slug: 'kelolalaundry',
		name: 'KelolaLaundry',
		url: 'https://kelolalaundry.com',
		kind: 'SaaS · Laundry operations',
		blurb:
			'Runs a laundry business from one place: orders, outlets, staff, customer balances, invoices and a tracking link for every customer. Includes an AI customer-service bot that answers from the product docs.',
		stack: ['Go Fiber', 'Flutter', 'Vue', 'Laravel Filament', 'MySQL', 'Redis'],
		tone: '#1f6bff',
		facts: [
			{ v: '2,000+', l: 'laundries use it' },
			{ v: '5.0', l: 'from 67 Google Play reviews' },
			{ v: 'Rp25k', l: 'a month, every feature' },
		],
		story: [
			'Laundry owners run the whole counter from one phone. Clothes come in and get an order number and a finish time on the spot, the receipt lands in the customer’s WhatsApp, and the day’s takings are counted before the shutters come down.',
			'Underneath is one Go API shared by the Flutter app, the Vue web app and a Laravel admin. Thermal printing at 58 and 80 mm, several outlets per owner and an AI assistant that answers from the product docs all sit on the same system.',
		],
		pieces: [
			{ part: 'API', tech: 'Go Fiber · MySQL · Redis', job: 'One API behind the phone and web apps: orders, outlets, balances, packages and billing.' },
			{ part: 'Mobile app', tech: 'Flutter · BLoC', job: 'Day-to-day operations for owners and staff, right at the counter.' },
			{ part: 'Web app', tech: 'Vue', job: 'The same operations in the browser, plus the public order-tracking page customers open.' },
			{ part: 'Admin', tech: 'Laravel · Filament', job: 'Internal panel. Owns every migration and seeder for the shared database.' },
			{ part: 'AI customer service', tech: 'Go · embedded Markdown', job: 'Answers product questions from docs embedded at build time, on the landing page and inside the app.' },
			{ part: 'Landing & guides', tech: 'Astro', job: 'Marketing site and how-to guides written for laundry owners.' },
		],
	},
	{
		slug: 'juraganrental',
		name: 'JuraganRental',
		url: 'https://www.juraganrental.com',
		kind: 'B2B SaaS · Rental businesses',
		blurb:
			'Point of sale and back office for rental shops in Indonesia. One Go API serves a Vue web app for owners and cashiers, the same app in Flutter, and a Filament panel for internal ops.',
		stack: ['Go', 'Laravel 12', 'Filament 4', 'Vue 3', 'Flutter', 'Astro'],
		tone: '#0f5c5e',
		facts: [
			{ v: 'Rp35k', l: 'a month per shop' },
			{ v: '14 days', l: 'free trial, no card' },
			{ v: 'Per plate', l: 'schedule for every vehicle' },
		],
		story: [
			'Built for car and motorbike rental shops. Every vehicle has its own schedule by licence plate, so the same Avanza can’t be promised to two renters. Handover photos, deposits and late fees by the hour are recorded on the rental itself.',
			'When the shop closes, its booking page stays open. Owners and cashiers use the Vue web app or the Flutter app, both on one Go API, while a Filament panel runs internal operations.',
		],
		pieces: [
			{ part: 'API', tech: 'Go · MySQL', job: 'Business logic for rentals, cashiers and owners. Schema is owned by the admin, so the API ships no migrations.' },
			{ part: 'Admin', tech: 'Laravel 12 · Filament 4', job: 'Internal panel and the single owner of migrations and seeders.' },
			{ part: 'Web app', tech: 'Vue 3 · Tailwind v4 · Reka UI', job: 'Owner and cashier app in the browser.' },
			{ part: 'Mobile app', tech: 'Flutter · BLoC', job: 'The same app on the phone.' },
			{ part: 'Landing', tech: 'Astro', job: 'Marketing site, written in Indonesian.' },
		],
	},
	{
		slug: 'cpnspro',
		name: 'CPNSPro',
		url: 'https://cpnspro.id',
		kind: 'EdTech · Civil-service exam prep',
		blurb:
			'Study platform for the Indonesian civil-service exam, built on the official Kemenpan-RB syllabus. TWK, TIU and TKP drills, timed CAT tryouts and up-to-date material.',
		stack: ['Go Gin', 'Vue', 'Flutter', 'Laravel', 'Astro'],
		tone: '#f2b01e',
		fg: '#121110',
		facts: [
			{ v: '5,000+', l: 'learners' },
			{ v: 'CAT', l: 'timed tryouts, like the real test' },
			{ v: '3 tests', l: 'TWK, TIU and TKP drills' },
		],
		story: [
			'A study platform for the Indonesian civil-service exam. Questions follow the official Kemenpan-RB syllabus, tryouts run on a timer like the real CAT test, and every explanation says why the other answers are wrong.',
			'Scores are split by section, so learners can see whether TIU or TKP needs the work, and their progress is kept over time. A Go Gin API with Prometheus metrics serves the Vue web app and the Android app.',
		],
		pieces: [
			{ part: 'API', tech: 'Go Gin · Prometheus', job: 'Questions, tryouts and scoring, with metrics exported for monitoring.' },
			{ part: 'Student web app', tech: 'Vue', job: 'Drills, CAT-style timed tryouts and study material at app.cpnspro.id.' },
			{ part: 'Mobile app', tech: 'Flutter', job: 'Study on the go, released for Android.' },
			{ part: 'Admin', tech: 'Laravel', job: 'Question bank and content management.' },
			{ part: 'Landing', tech: 'Astro', job: 'Marketing site and SEO pages.' },
		],
	},
	{
		slug: 'kosflow',
		name: 'KosFlow',
		url: 'https://kosflow.id',
		kind: 'PropTech · Boarding houses',
		blurb:
			'Management app for boarding-house owners. Occupancy and payments on one screen, automatic rent reminders for late tenants, and Excel or PDF reports in one click.',
		stack: ['Go Fiber', 'Laravel', 'Flutter', 'React'],
		tone: '#c2185b',
		facts: [
			{ v: 'Rp39k', l: 'a month, unlimited rooms' },
			{ v: '1 tap', l: 'WhatsApp rent reminder' },
			{ v: '14 days', l: 'free trial' },
		],
		story: [
			'Two sides in one product. Owners watch occupancy and payments on a live dashboard, nudge a late tenant on WhatsApp with one tap, and export reports to Excel or PDF, across as many properties as they run.',
			'Tenants get a marketplace: search boarding houses by city or campus, compare price and facilities, then chat the owner directly. Go Fiber API with Sentry, a Flutter app, a Laravel admin and a React front end.',
		],
		pieces: [
			{ part: 'API', tech: 'Go Fiber · Sentry', job: 'Rooms, tenants, payments and reminder scheduling, with error tracking.' },
			{ part: 'Mobile app', tech: 'Flutter', job: 'Owners see occupancy and incoming payments at a glance.' },
			{ part: 'Admin', tech: 'Laravel', job: 'Internal management panel.' },
			{ part: 'Landing', tech: 'React', job: 'Marketing site at kosflow.id.' },
		],
	},
	{
		slug: 'masjid-enterprise',
		name: 'Masjid Enterprise',
		kind: 'Incubator venture · IBT UNTAN',
		blurb:
			'Helps mosques run like well-managed institutions, through research, training, consulting and networking. A tenant of IBT, the technology business incubator of Universitas Tanjungpura, in the digital track.',
		stack: ['Incubator', 'Digital track', 'Mosque management', 'Education'],
		tone: '#0d3b2e',
		facts: [
			{ v: 'IBT', l: 'Universitas Tanjungpura incubator' },
			{ v: 'Digital', l: 'incubation track' },
			{ v: '4', l: 'service lines' },
		],
		story: [
			'Many mosques are run by volunteers with no real system for money, programs or members. Masjid Enterprise works on that gap: education and literacy about running a mosque, delivered as research, training, consulting and a network between mosques.',
			'I am on the team, listed by the incubator under the digital track.',
		],
		piecesTitle: 'What it does.',
		pieces: [
			{ part: 'Research', tech: 'Field work', job: 'Looks at how mosques are run today and what works.' },
			{ part: 'Training', tech: 'Programs', job: 'Teaches mosque managers how to run the institution.' },
			{ part: 'Consulting', tech: 'Hands-on', job: 'Works with a mosque’s own team on its problems.' },
			{ part: 'Networking', tech: 'Community', job: 'Connects mosques so they learn from each other.' },
		],
	},
];

export const experiments = [
	{ year: '2025', name: 'forum_golang', note: 'Discussion forum backend', tag: 'Go', stack: 'Go', url: `${github}/forum_golang` },
	{ year: '2025', name: 'pdf-kelaside-test', note: 'PDF generation for an online course platform', tag: 'JS', stack: 'TypeScript', url: 'https://pdf-kelaside-test.vercel.app' },
	{ year: '2025', name: 'backend_desa', note: 'Village administration backend', tag: 'PHP', stack: 'PHP', url: `${github}/backend_desa` },
	{ year: '2024', name: 'filament-asset-management', note: 'Asset tracking admin panel', tag: 'PHP', stack: 'Laravel · Filament', url: `${github}/filament-asset-management` },
	{ year: '2024', name: 'filament-it-support', note: 'IT support ticketing panel', tag: 'PHP', stack: 'Laravel · Filament', url: `${github}/filament-it-support` },
	{ year: '2024', name: 'backend-pos-cafe', note: 'Point-of-sale API for a café', tag: 'JS', stack: 'Node.js', url: `${github}/backend-pos-cafe` },
	{ year: '2024', name: 'golang-simple-bank', note: 'Banking API with transactions', tag: 'Go', stack: 'Go', url: `${github}/golang-simple-bank` },
	{ year: '2024', name: 'be-crowdfunding', note: 'Crowdfunding API with payments', tag: 'Go', stack: 'Go', url: `${github}/be-crowdfunding` },
	{ year: '2024', name: 'nextjs-chat', note: 'Chat app', tag: 'JS', stack: 'Next.js', url: 'https://nextjs-chat-beryl-ten.vercel.app' },
	{ year: '2024', name: 'e-course-shadcn', note: 'Course storefront UI', tag: 'JS', stack: 'Next.js · shadcn/ui', url: 'https://e-course-shadcn.vercel.app' },
	{ year: '2024', name: 'brainwave-mfb', note: 'Animated AI landing page', tag: 'JS', stack: 'React', url: 'https://brainwave-mfb.vercel.app' },
	{ year: '2024', name: 'DotNetMySqlEFRestAPI', note: 'REST API with Entity Framework', tag: '.NET', stack: 'ASP.NET · MySQL', url: `${github}/DotNetMySqlEFRestAPI` },
	{ year: '2024', name: 'finshark', note: 'Finance API', tag: '.NET', stack: 'C# · ASP.NET', url: `${github}/finshark` },
	{ year: '2024', name: 'be-e-wallet', note: 'E-wallet backend', tag: 'PHP', stack: 'Laravel', url: `${github}/be-e-wallet` },
	{ year: '2024', name: 'react-midtrans', note: 'Midtrans payment integration', tag: 'JS', stack: 'React', url: `${github}/react-midtrans` },
	{ year: '2024', name: 'fe-online-course', note: 'Online course frontend', tag: 'JS', stack: 'Next.js', url: 'https://fe-online-course.vercel.app' },
	{ year: '2023', name: 'be-nestjs-auth', note: 'Auth service with JWT', tag: 'JS', stack: 'NestJS', url: `${github}/be-nestjs-auth` },
	{ year: '2023', name: 'simple-dashboard-next14', note: 'Admin dashboard', tag: 'JS', stack: 'Next.js 14', url: 'https://simple-dashboard-next14.vercel.app' },
];

export const stack = [
	{ group: 'Backend', items: ['Go (Fiber, Gin)', 'PHP & Laravel', 'Spring Boot', 'NestJS', 'ASP.NET'] },
	{ group: 'Web', items: ['Vue 3', 'Next.js', 'React', 'Astro', 'Tailwind'] },
	{ group: 'Mobile', items: ['Flutter', 'BLoC', 'Dart'] },
	{ group: 'Data & ops', items: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB', 'Docker'] },
];

export const experience = [
	{
		when: '2020 — Dec 2026',
		role: 'Freelance full-stack developer',
		org: 'Digital agency',
		text: 'Six years of client work. Mostly PHP and Laravel for government websites and information systems, plus many projects for companies.',
	},
	{
		when: 'Incubator',
		role: 'Team, digital track',
		org: 'Masjid Enterprise · IBT UNTAN tenant',
		href: '/work/masjid-enterprise',
		text: 'A venture that teaches mosques how to run well, through research, training, consulting and networking. Incubated at the technology business incubator of Universitas Tanjungpura.',
	},
	{
		when: 'Now',
		role: 'Product builder',
		org: 'KelolaLaundry · JuraganRental · CPNSPro · KosFlow',
		text: 'Four SaaS products in production, each with a Go API, a Laravel admin, a web app, a Flutter app and a landing page.',
	},
];

export const journey = [
	{ when: '2020', title: 'First paid work, through an agency', text: 'Started freelancing for a digital agency. PHP first: government websites and information systems, then a steady run of client projects.' },
	{ when: '2023', title: 'Started building in public', text: 'Alongside client work: landing pages, dashboards and to-do apps in Next.js 14, then a NestJS backend to go with them.' },
	{ when: '2024', title: 'Went deep on backends', text: 'Go, Laravel and ASP.NET APIs: crowdfunding, banking, e-wallet, Midtrans payments. Filament admin panels for asset and IT-support teams.' },
	{ when: '2025', title: 'Java and bigger systems', text: 'Spring Boot services, a village administration backend and a Go forum. The groundwork for running products, not demos.' },
	{ when: 'Now', title: 'Building SaaS end to end', text: 'Four live products. Each one has a Go API, a Laravel admin, a web app, a Flutter app and a landing page, all built by me.' },
];
