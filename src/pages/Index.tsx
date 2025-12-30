import {
  Navbar,
  Hero,
  About,
  Education,
  Services,
  Skills,
  Projects,
  Contact,
  Footer,
} from "@/components/portfolio";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Services />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
