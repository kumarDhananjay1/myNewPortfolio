import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/kumarDhananjay1" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/dhananjay-tiwari-593965218?lipi=urn%3Ali%3Apage%3Ad_flagship3_messaging_conversation_detail%3BKj3AUnawR6K0CyuzqFQ9WA%3D%3D" },
  { icon: Twitter, href: "https://x.com/Dhananjayt15989" },
  { icon: Instagram, href: "https://www.instagram.com/dhananjay_shandilya18?igsh=MXJibWsxYnNkb2RnaA==" },
];

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Info */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold font-display mb-2">
              <span className="text-primary">D</span>TX
            </h3>
            <p className="text-muted-foreground">
              Dhananjay Tiwari - SDE & Front End Engineer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            Copyright © DTX 2022-2025. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
