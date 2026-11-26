import type { IconType } from "react-icons";
import {
  SiClaude,
  SiCss,
  SiExpress,
  SiMapbox,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbApi, TbCode, TbSql } from "react-icons/tb";

// Skill name (as written in src/data/portfolio.ts) → logo + brand colour.
// To add a new skill, find its icon at https://react-icons.github.io/react-icons/icons/si/
// and add a line here. Unknown skills fall back to a generic code icon.
const icons: Record<string, { icon: IconType; color: string }> = {
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#663399" },
  SQL: { icon: TbSql, color: "#E38C00" },
  Python: { icon: SiPython, color: "#3776AB" },
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Framer Motion": { icon: SiFramer, color: "#0055FF" },
  Redux: { icon: SiRedux, color: "#764ABC" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Express: { icon: SiExpress, color: "#FFFFFF" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Prisma: { icon: SiPrisma, color: "#FFFFFF" },
  "REST APIs": { icon: TbApi, color: "#34D399" },
  Git: { icon: SiGit, color: "#F05032" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  Vercel: { icon: SiVercel, color: "#FFFFFF" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
  Jest: { icon: SiJest, color: "#C21325" },
  Mapbox: { icon: SiMapbox, color: "#FFFFFF" },
  AI: { icon: SiClaude, color: "#D97757" },
};

export default function SkillIcon({ name, className = "h-7 w-7" }: { name: string; className?: string }) {
  const entry = icons[name] ?? { icon: TbCode, color: "#A1A1AA" };
  const Icon = entry.icon;
  return <Icon className={className} style={{ color: entry.color }} aria-hidden="true" />;
}
