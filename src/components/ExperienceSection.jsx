import { Briefcase, CalendarDays, MapPin, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    company: "Tech Mahindra",
    role: "Summer Intern",
    type: "Software Engineering",
    duration: "Mar 15, 2026 – May 14, 2026",
    location: "Hinjewadi Phase 3 (Onsite) ,Pune, India",
    bullets: [
      "Developed and maintained secure React.js web applications for enterprise clients, building reusable UI components, responsive dashboards, and scalable frontend architectures aligned with business requirements.",
      "Collaborated with backend teams to integrate RESTful APIs, implement secure authentication workflows, and optimize application performance for production-scale enterprise systems.",
      "Deployed and managed internal client applications on Microsoft IIS servers, handling environment configuration, production deployment workflows, debugging, and secure application hosting.",
      "Earned internal technical certifications including the Claude Code Certification from Tech Mahindra.",
      "Utilized Git and GitHub for version control, collaborative development, code reviews, and secure source management across Agile/Scrum workflows.",
    ],
    tags: ["React.js", "REST APIs", "Microsoft IIS", "Git", "Agile/Scrum"],
  },
  {
    company: "Webwide IT Solutions LLP",
    role: "Intern",
    type: "Full Stack Development",
    duration: "1 Nov,2025 - 31 Dec,2025",
    location: "Pune (Hybrid), India",
    bullets: [
      "Built FinTrack, a production-grade MERN finance platform with MVC architecture, JWT + bcrypt authentication, and RBAC subscription tiers.",
      "Implemented MongoDB aggregation for real-time financial summaries and integrated Gemini-powered AI insights from live transaction data.",
    ],
    tags: ["MERN Stack", "JWT", "MongoDB", "Gemini API"],
  },
];

export const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative py-24 px-4 bg-gradient-to-br from-background to-secondary/30 dark:from-background dark:to-secondary/20 overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl z-0 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl z-0" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Work <span className="text-primary">Experience</span>
        </h2>
        <p className="text-muted-foreground text-center mb-14 max-w-xl mx-auto">
          Internship experience building real-world systems across full-stack
          development, enterprise applications, and AI-powered platforms.
        </p>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-primary/20 hidden sm:block" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, idx) => (
              <div key={idx} className="flex gap-6 items-start group">
                <div className="relative flex-shrink-0 hidden sm:flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/60 transition-all duration-300 shadow-md">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <div className="flex-1 backdrop-blur-lg bg-white/70 dark:bg-card/70 border border-primary/10 rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 group-hover:ring-2 group-hover:ring-primary/30 group-hover:scale-[1.01]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {exp.company}
                      </h3>
                      <p className="text-primary font-semibold text-sm">
                        {exp.role} &middot; {exp.type}
                      </p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2 mb-4">
                    {exp.bullets.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-1">
                    {exp.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};