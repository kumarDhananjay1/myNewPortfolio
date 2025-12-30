import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Twitter } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const roles = ["Web Developer", "Front End Engineer", "UI/UX Designer"];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-12"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="text-primary font-medium mb-2 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
              CREATIVE
            </p>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-2 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
              Hello I am,
            </h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.3s" }}>
            Dhananjay Tiwari
            </h1>
            <div className="text-xl md:text-2xl lg:text-3xl font-medium mb-6 animate-fade-in opacity-0" style={{ animationDelay: "0.4s" }}>
              I am a{" "}
              <span className="text-primary">
                {displayText}
                <span className="animate-blink border-r-2 border-primary ml-1">
                  &nbsp;
                </span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.5s" }}>
              Passionate about creating beautiful, responsive, and user-friendly web experiences using modern technologies.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in opacity-0" style={{ animationDelay: "0.6s" }}>
            <Button className="gradient-bg text-primary-foreground">
  <a
    href="https://drive.google.com/file/d/15-XscqTg-Id18xuSs2Svkwm1GJEfX6Hs/view?usp=drivesdk"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center"
  >
    <Download className="mr-2 h-4 w-4" />
    Download CV
  </a>
</Button>

              <div className="flex gap-3">
                <Button variant="outline" size="icon" asChild>
                  <a href="https://github.com/kumarDhananjay1" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href="https://www.linkedin.com/in/dhananjay-tiwari-593965218?lipi=urn%3Ali%3Apage%3Ad_flagship3_messaging_conversation_detail%3BKj3AUnawR6K0CyuzqFQ9WA%3D%3D" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href="https://x.com/Dhananjayt15989" target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-in opacity-0" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl animate-float">
                <img
                  src={profileImg}
                  alt="Dhananjay Tiwari"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -z-10 top-4 left-4 w-full h-full rounded-full gradient-bg opacity-20 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
