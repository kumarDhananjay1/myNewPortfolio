import { GraduationCap, Briefcase } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "RR Institute of Modern Technology",
    location: "Lucknow, India",
    year: "2018-2022",
  },
 
  {
    degree: "Intermediate (PCM)",
    institution: "MAVM kasia kushinagar",
    location: "India",
    year: "2016-2018",
  },
  {
    degree: "High School",
    institution: "MAVM kasia kushinagar",
    location: "Kushinagar, India",
    year: "2014-2016",
  },
];

const experience = [
  {
    role: "Front End Developer",
    company: "DNT Websoft Pvt. Ltd",
    location: "Delhi, India",
    year: "Current",
  },
  {
    role: "Trainee Front End Developer",
    company: "Singsys Pte. Ltd.",
    location: "Lucknow, India",
    year: "Previous",
  },
  {
    role: "Web Developer - Intern",
    company: "Sharda Web Solution",
    location: "Delhi, India",
    year: "Internship",
  },
];

export const Education = () => {
  return (
    <section id="education" className="section-container">
      <div className="text-center mb-12">
        <h2 className="section-title">
          Education & <span className="text-primary">Experience</span>
        </h2>
        <p className="section-subtitle">My Personal Journey</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((item, index) => (
              <div
                key={index}
                className="relative pl-8 pb-6 border-l-2 border-primary/30 last:pb-0"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                <span className="text-sm text-primary font-medium">
                  {item.year}
                </span>
                <h4 className="font-semibold text-lg mt-1">{item.degree}</h4>
                <p className="text-muted-foreground">{item.institution}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Experience</h3>
          </div>
          <div className="space-y-6">
            {experience.map((item, index) => (
              <div
                key={index}
                className="relative pl-8 pb-6 border-l-2 border-primary/30 last:pb-0"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                <span className="text-sm text-primary font-medium">
                  {item.year}
                </span>
                <h4 className="font-semibold text-lg mt-1">{item.role}</h4>
                <p className="text-muted-foreground">{item.company}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
