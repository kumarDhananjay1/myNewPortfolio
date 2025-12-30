import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiSass,
  SiBootstrap,
  SiTailwindcss,
  SiReact,
  SiRedux,
  SiNextdotjs,
  SiPhp,
  SiFigma,
  SiGit,
} from "react-icons/si";

const skills = [
  { icon: SiHtml5, name: "HTML5" },
  { icon: SiCss3, name: "CSS3" },
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiSass, name: "Sass" },
  { icon: SiBootstrap, name: "Bootstrap" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiReact, name: "React.js" },
    { icon: SiFigma, name: "Figma" },
  { icon: SiGit, name: "Git" },
  
];

export const Skills = () => {
  return (
    <section id="skills" className="section-container bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          <span className="text-primary">Skills</span>
        </h2>
        <p className="section-subtitle">My Technical Skills</p>
      </div>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
  {skills.map((skill, index) => (
    <div
      key={index}
      className="bg-card border border-border rounded-xl p-8 flex flex-col items-center justify-center card-hover group"
    >
      <skill.icon className="text-5xl text-muted-foreground group-hover:text-primary transition-colors duration-300" />
      <span className="mt-4 text-sm font-medium text-muted-foreground group-hover:text-white transition-colors">
        {skill.name}
      </span>
    </div>
  ))}
</div>

    </section>
  );
};
