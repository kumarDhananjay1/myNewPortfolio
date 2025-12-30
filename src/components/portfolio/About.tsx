import { Code, Palette, Layout } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="section-container bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          <span className="text-primary">About</span>
        </h2>
        <p className="section-subtitle">My Introduction</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-card rounded-xl p-6 text-center card-hover border border-border">
            <Code className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Experience</h3>
            <p className="text-muted-foreground text-sm">3+ Years</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center card-hover border border-border">
            <Palette className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Projects</h3>
            <p className="text-muted-foreground text-sm">15+ Completed</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center card-hover border border-border">
            <Layout className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Companies</h3>
            <p className="text-muted-foreground text-sm">3+ Worked</p>
          </div>
        </div>

        <p className="text-muted-foreground text-center leading-relaxed">
          Hello, My name is Dhananjay Tiwari. I am a full time SDE & Front End
          Engineer. I make website Front End using set of technologies like
          HTML, CSS, JavaScript, TypeScript, SASS/SCSS, Bootstrap, Tailwind CSS,
          CSS Modules, Styled Components, ReactJS. I'm passionate about
          creating beautiful, responsive, and user-friendly web experiences that
          leave a lasting impression.
        </p>
      </div>
    </section>
  );
};
