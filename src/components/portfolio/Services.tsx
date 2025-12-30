import { Code, Palette, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Building responsive and performant web applications using modern technologies like React, Next.js, and TypeScript.",
  },
  {
    icon: Palette,
    title: "Web Design",
    description:
      "Creating beautiful and intuitive user interfaces with attention to detail, using modern design principles.",
  },
  {
    icon: Smartphone,
    title: "UI/UX Design",
    description:
      "Designing user-centered experiences that are both functional and aesthetically pleasing across all devices.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="section-container bg-secondary/30">
      <div className="text-center mb-12">
        <h2 className="section-title">
          <span className="text-primary">Services</span>
        </h2>
        <p className="section-subtitle">What I Love to do</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-card rounded-2xl p-8 card-hover border border-border group"
          >
            <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <service.icon className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
            <p className="text-muted-foreground mb-6">{service.description}</p>
        <Button
  variant="ghost"
  className="group/btn px-4 py-2 text-primary hover:text-white hover:bg-primary transition-colors duration-300"
>
  Learn More
  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
</Button>


          </div>
        ))}
      </div>
    </section>
  );
};
