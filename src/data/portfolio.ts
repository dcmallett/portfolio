// ─────────────────────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
//  Everything on the site (text, links, projects, jobs) comes from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
	name: "Dan Mallett",
	role: "Full-Stack Developer",
	location: "Your City, Country",
	tagline:
		"I build fast, accessible web applications with React, Next.js and TypeScript — and I care about the details that make software feel good to use.",
	about: [
		"I'm a developer who enjoys turning ideas into polished, working products. I like owning features end to end: from sketching the data model to shipping the UI and watching real people use it.",
		"Lately I've been exploring location-aware apps, mapping APIs and AI integrations. When I'm not coding, you'll find me travelling, reading or tinkering with side projects.",
	],
	email: "you@example.com",
	resumeUrl: "/resume.pdf", // drop your CV into /public/resume.pdf
	availableForWork: false,
	socials: {
		github: "https://github.com/dcmallett",
		linkedin: "https://www.linkedin.com/in/daniel-mallett-1777975b/",
	},
};

export const skills: { group: string; items: string[] }[] = [
	{
		group: "Languages",
		items: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL", "Python"],
	},
	{
		group: "Frontend",
		items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Redux"],
	},
	{
		group: "Backend",
		items: ["Node.js", "Express", "PostgreSQL", "Prisma", "REST APIs"],
	},
	{
		group: "Tools",
		items: ["Git", "GitHub Actions", "Vercel", "Figma", "Jest"],
	},
];

export type Project = {
	slug: string;
	title: string;
	summary: string; // one-liner shown on the card
	description: string[]; // paragraphs on the project page
	highlights: string[]; // bullet points: what you did / what you're proud of
	tags: string[];
	image?: string; // e.g. "/projects/travel-quiz.png" (put files in /public/projects)
	liveUrl?: string;
	repoUrl?: string;
	featured?: boolean;
	status?: "Live" | "In progress" | "Archived";
	year: string;
};

export const projects: Project[] = [
	{
		slug: "ai-travel-quiz",
		title: "AI Travel Quiz",
		summary:
			"A location-aware quiz app that generates trivia and walking routes about the places around you.",
		description: [
			"AI Travel Quiz turns any city into a game. It uses your location to find nearby landmarks, then generates quiz questions about them and stitches the answers into a walkable route.",
			"Maps are rendered with Mapbox, points of interest come from OpenTripMap, and Claude generates questions tailored to each location.",
		],
		highlights: [
			"Interactive map with live user location and route drawing",
			"AI-generated questions grounded in real point-of-interest data",
			"Responsive, mobile-first UI built with Tailwind CSS",
		],
		tags: ["Next.js", "TypeScript", "Mapbox", "AI", "Tailwind CSS"],
		featured: true,
		status: "In progress",
		year: "2026",
		repoUrl: "https://github.com/your-username/ai-travel-quiz",
	},
	{
		slug: "task-manager",
		title: "Team Task Manager",
		summary:
			"A Kanban-style project board with drag-and-drop, real-time updates and authentication.",
		description: [
			"A collaborative task board where teams can create projects, organise tasks into columns and see each other's changes instantly.",
			"Replace this text with the problem your project solves, how you built it, and what you learned.",
		],
		highlights: [
			"Drag-and-drop columns and cards",
			"Auth and per-user workspaces",
			"PostgreSQL + Prisma data layer",
		],
		tags: ["React", "Node.js", "PostgreSQL", "Prisma"],
		featured: true,
		status: "Live",
		year: "2025",
		liveUrl: "https://example.com",
		repoUrl: "https://github.com/your-username/task-manager",
	},
	{
		slug: "weather-dashboard",
		title: "Weather Dashboard",
		summary:
			"A clean weather app with 7-day forecasts, city search and charts of temperature trends.",
		description: [
			"Search any city to see current conditions and a 7-day forecast, with charts that make trends easy to read.",
			"Replace this text with your own project details.",
		],
		highlights: [
			"Debounced city search with autocomplete",
			"Charts of temperature and rainfall",
			"Saved favourite locations",
		],
		tags: ["React", "JavaScript", "REST APIs"],
		status: "Live",
		year: "2025",
		liveUrl: "https://example.com",
		repoUrl: "https://github.com/your-username/weather-dashboard",
	},
];

export const experience: {
	role: string;
	company: string;
	period: string;
	points: string[];
}[] = [
	{
		role: "Junior Developer",
		company: "Company Name",
		period: "2025 — Present",
		points: [
			"Built and shipped customer-facing features in React and TypeScript.",
			"Improved page load times by optimising images and code-splitting.",
		],
	},
	{
		role: "Freelance Web Developer",
		company: "Self-employed",
		period: "2024 — 2025",
		points: [
			"Designed and built websites for small businesses.",
			"Handled everything from requirements to deployment on Vercel.",
		],
	},
];
