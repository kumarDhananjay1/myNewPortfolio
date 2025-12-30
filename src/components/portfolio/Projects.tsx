import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import ultraImg from "@/assets/ultra.png";
import shaktiImg from "@/assets/shaktiTechnical.png";
import plasticImg from "@/assets/plastic.png";
import troologyImg from "@/assets/Troology.png";
import focusImg from "@/assets/focus.png";





const categories = ["All", "Professional", "Personal"];

const projects = [
  {
    title: "UltraViral",
    description:
      "UltraViral is a digital media platform focused on viral content, branding, and audience engagement.",
    tech: ["HTML", "CSS", "ReactJS", "Tailwind CSS"],
    category: "Professional",
    image: ultraImg,
    url: "https://ultraviral.com/",
  },
  {
    title: "India Plastics Pact",
    description:
      "An initiative driving a circular economy for plastics by uniting businesses and policymakers in India.",
    tech: ["HTML", "CSS", "JavaScript", "WordPress"],
    category: "Professional",
    image:
      plasticImg,
    url: "https://www.indiaplasticspact.org/",
  },
  {
    title: "Troology",
    description:
      "Corporate website offering digital solutions, consulting, and technology-driven services.",
    tech: ["HTML", "CSS", "JavaScript", "ReactJS"],
    category: "Professional",
    image:
      troologyImg,
    url: "https://www.troology.com/",
  },
  {
    title: "SSF Professionals",
    description:
      "A professional consultancy platform providing strategic and business advisory services.",
    tech: ["HTML", "CSS", "WordPress", "Elementor"],
    category: "Professional",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=300&fit=crop",
    url: "https://www.ssfprofessionals.com/",
  },
  {
    title: "Saarte",
    description:
      "A creative and branding-focused business website with a modern and minimal design approach.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Professional",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop",
    url: "https://www.saarte.in/",
  },
  {
    title: "Shakti Technical",
    description:
      "Shakti Technical provides industrial training, technical education, and skill development programs.",
    tech: ["HTML", "CSS", "JavaScript", "WordPress"],
    category: "Professional",
  image: shaktiImg,
  url: "https://shaktitechnical.com/",
  },
  {
    title: "Focus IT Solutions",
    description:
      "Focus IT delivers IT services, software solutions, and digital transformation for businesses.",
    tech: ["HTML", "CSS", "JavaScript", "ReactJS"],
    category: "Professional",
    image:
      focusImg,
    url: "https://www.focusite.in/",
  },

  // Personal Projects
  {
    title: "DropHeat",
    description:
      "A modern dark-themed, fully responsive and interactive gaming website landing page.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Personal",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&h=300&fit=crop",
  },
  {
    title: "Brain Game",
    description:
      "A JavaScript-based memory card game where players match pairs of cards.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Personal",
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=500&h=300&fit=crop",
  },
  {
    title: "Tic Tac Toe",
    description:
      "A classic Tic Tac Toe game where players alternate turns on a 3x3 grid.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Personal",
    image:
      "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=500&h=300&fit=crop",
  },
];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-container bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          <span className="text-primary">Projects</span>
        </h2>
        <p className="section-subtitle">My Recent Works</p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-4 mb-10">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            onClick={() => setActiveCategory(category)}
            className={activeCategory === category ? "gradient-bg" : ""}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {filteredProjects.map((project, index) => (
          <div
            key={index}
            className="bg-card rounded-xl overflow-hidden card-hover border border-border group"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {project.url && (
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="gradient-bg">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Project
                    </Button>
                  </a>
                </div>
              )}
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 3).map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
