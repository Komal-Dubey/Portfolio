import {
  siAxios,
  siBootstrap,
  siCss,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMui,
  siNextdotjs,
  siReact,
  siRedux,
  siShadcnui,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

// color is left out for black logos, so they follow the text colour
export type Skill = { name: string; path?: string; color?: string };

export type SkillGroup = { name: string; skills: Skill[] };

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React", path: siReact.path, color: "#22b8e0" },
      { name: "Next.js", path: siNextdotjs.path },
      { name: "TypeScript", path: siTypescript.path, color: "#3178c6" },
      { name: "JavaScript", path: siJavascript.path, color: "#e0b400" },
      { name: "HTML", path: siHtml5.path, color: "#e34f26" },
      { name: "CSS", path: siCss.path, color: "#8a4fd0" },
    ],
  },
  {
    name: "Styling",
    skills: [
      { name: "Tailwind CSS", path: siTailwindcss.path, color: "#06b6d4" },
      { name: "Material UI", path: siMui.path, color: "#007fff" },
      { name: "shadcn/ui", path: siShadcnui.path },
      { name: "Bootstrap", path: siBootstrap.path, color: "#8a4fff" },
    ],
  },
  {
    name: "State and data",
    skills: [
      { name: "Redux Toolkit", path: siRedux.path, color: "#8a5cd0" },
      { name: "Zustand" },
      { name: "REST APIs" },
      { name: "Axios", path: siAxios.path, color: "#7a4ff0" },
      { name: "MongoDB", path: siMongodb.path, color: "#47a248" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", path: siGit.path, color: "#f05032" },
      { name: "GitHub", path: siGithub.path },
      { name: "Figma", path: siFigma.path, color: "#f24e1e" },
      { name: "VS Code" },
    ],
  },
];
