import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Interview Preparation Agent",
    description:
      "Production-grade agentic interview system using LangGraph stateful multi-node workflows (question generation, answer evaluation, feedback synthesis) powered by Groq's LLaMA-3.3-70B for real-time inference. Full RAG pipeline with ChromaDB and Next.js frontend.",
    image: "/projects/project1.png",
    tags: ["FastAPI", "LangGraph", "LangChain", "ChromaDB", "Groq API", "Next.js"],
    demoUrl: "https://ai-interview-agent-seven.vercel.app/",
    githubUrl: "https://github.com/sameer007-cyber/AI_Interview_Agent",
  },
  {
    id: 2,
    title: "FinTrack — AI-Powered Expense Management",
    description:
      "Production-grade MERN finance platform with MVC architecture, JWT + bcrypt auth, RBAC subscription tiers, MongoDB aggregation for real-time summaries, and Gemini-powered AI financial insights from live transaction data.",
    image: "/projects/project2.png",
    tags: ["MERN Stack", "Gemini API", "JWT", "Cloudinary", "MongoDB"],
    demoUrl: "https://expense-tracker-managementsystem.onrender.com/",
    githubUrl: "https://github.com/sameer007-cyber/Expense_Tracker_ManagementSystem",
  },
  {
    id: 3,
    title: "Droply — Secure Cloud Storage Platform",
    description:
      "Full-stack cloud storage platform with Clerk auth, Drizzle ORM over PostgreSQL (Neon), and ImageKit for optimized uploads with complete file management and responsive UI.",
    image: "/projects/project3.png",
    tags: ["Next.js", "TypeScript", "Clerk", "Drizzle ORM", "Neon", "ImageKit"],
    demoUrl: "https://dropbox-two-gold.vercel.app/",
    githubUrl: "https://github.com/sameer007-cyber/Dropbox",
  },
  {
    id: 4,
    title: "CallConnect — Video Calling App",
    description:
      "Real-time peer-to-peer video calling application with WebRTC, Socket.io signaling, and a clean responsive interface for seamless video communication.",
    image: "/projects/project4.png",
    tags: ["Node.js", "React.js", "WebRTC", "Socket.io"],
    demoUrl: "https://callconnect-1.onrender.com/",
    githubUrl: "https://github.com/sameer007-cyber/CallConnect",
  },
  {
    id: 5,
    title: "BotZilla — AI Email Automation Agent",
    description:
      "Multi-agent AI automation system using Ollama LLM that classifies emails, schedules meetings, updates Notion tasks, and supports human-in-the-loop confirmation workflows.",
    image: "/projects/project5.png",
    tags: ["Node.js", "React.js", "Python", "Ollama LLM", "LangChain"],
    demoUrl: "#",
    githubUrl: "https://github.com/sameer007-cyber/BotZilla",
  },
  {
    id: 6,
    title: "DevBnb - Rental Management Platform ",
    description:
      " Built a full-stack scalable web application with secure authentication, REST APIs, and database-driven workflows using POSTGRES and Prisma ORM . Implemented geolocation-based search, optimized SQL queries, and efficient data modeling for high-performance data retrieval",
    image: "/projects/project6.png",
    tags: ["Next.js", "Express.js", "Postgres sql", "Clerk Auth","Mapbox"],
    demoUrl: "#",
    githubUrl: "https://github.com/sameer007-cyber/Stays",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary"> Projects </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex space-x-3">
                  {project.demoUrl !== "#" && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                      <ExternalLink size={20} />
                    </a>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a className="cosmic-button w-fit flex items-center mx-auto gap-2" target="_blank" rel="noopener noreferrer" href="https://github.com/sameer007-cyber">
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};