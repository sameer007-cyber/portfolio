import { Briefcase, Code, User, Brain } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-4 bg-gradient-to-br from-secondary/40 to-white dark:from-secondary/60 dark:to-background overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl z-0 animate-pulse" />
      <div className="container mx-auto max-w-5xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-lg">
            <div className="relative mb-6 self-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-purple-400 blur-md animate-spin-slow" />
              <img
                src="/projects/profile.jpg"
                alt="Sameer Dharmadhikari"
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover relative z-10"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Software Engineer & Agentic AI Developer</h3>
            <p className="text-muted-foreground mb-3 max-w-md mx-auto lg:mx-0">
              B.E. Electronics & Telecom student at PICT, Pune (GPA: 9.01) with internship experience building scalable backend systems, REST APIs, and LLM-powered applications using Node.js, React, and FastAPI.
            </p>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto lg:mx-0">
              Actively building agentic AI systems with LangChain, LangGraph, and RAG pipelines. Currently a Software Engineering Intern at Tech Mahindra, and Runner-Up at COEP MindSpark'25 Tata Motors Hackathon.
            </p>
            <div className="flex gap-4 justify-center lg:justify-start">
              <a href="#contact" className="cosmic-button px-6 py-2 text-base font-semibold rounded-full shadow transition-transform hover:scale-110 hover:shadow-xl">
                Get In Touch
              </a>
              <a href="/SameerDharmadhikari_UPTIQ.pdf" download className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-all duration-300 font-semibold shadow hover:scale-105">
                Download CV
              </a>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Code className="h-10 w-10 text-primary drop-shadow" />,
                  title: "Full Stack Development",
                  desc: "Building responsive and modern web apps with React, Next.js, Node.js, and Express across the full development lifecycle.",
                },
                {
                  icon: <Brain className="h-10 w-10 text-primary drop-shadow" />,
                  title: "Agentic AI Systems",
                  desc: "Building multi-agent pipelines using LangChain, LangGraph, RAG, and LLMs like LLaMA and Gemini for intelligent automation.",
                },
                {
                  icon: <Briefcase className="h-10 w-10 text-primary drop-shadow" />,
                  title: "Backend Engineering",
                  desc: "Designing scalable REST APIs, microservices, and distributed systems with Node.js, FastAPI, and PostgreSQL/MongoDB.",
                },
                {
                  icon: <User className="h-10 w-10 text-primary drop-shadow" />,
                  title: "Problem Solving",
                  desc: "Solved 300+ DSA & Algorithm problems on LeetCode and GFG. Runner-Up at COEP MindSpark'25 Tata Motors Hackathon.",
                },
              ].map((item, idx) => (
                <div key={idx} className="h-full flex flex-col items-center justify-center backdrop-blur-lg bg-white/70 dark:bg-card/70 border border-primary/10 rounded-2xl p-6 shadow-md hover:shadow-2xl transition-shadow duration-300 group hover:ring-2 hover:ring-primary/40 hover:scale-105">
                  <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mb-2">
                    {item.icon}
                  </div>
                  <h4 className="font-semibold text-lg mb-1 text-center">{item.title}</h4>
                  <p className="text-muted-foreground text-sm text-center">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .animate-spin-slow { animation: spin 6s linear infinite; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
};