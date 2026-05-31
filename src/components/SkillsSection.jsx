import React, { useState } from "react";

const skills = [
  // Frontend
  { name: "HTML/CSS", level: "Expert", category: "Frontend" },
  { name: "JavaScript", level: "Expert", category: "Frontend" },
  { name: "React.js", level: "Advanced", category: "Frontend" },
  { name: "TypeScript", level: "Advanced", category: "Frontend" },
  { name: "Tailwind CSS", level: "Advanced", category: "Frontend" },
  { name: "Next.js", level: "Advanced", category: "Frontend" },
  { name: "ShadCN UI", level: "Intermediate", category: "Frontend" },
  // Backend
  { name: "Node.js", level: "Advanced", category: "Backend" },
  { name: "Express.js", level: "Advanced", category: "Backend" },
  { name: "FastAPI", level: "Intermediate", category: "Backend" },
  { name: "MongoDB", level: "Advanced", category: "Backend" },
  { name: "PostgreSQL", level: "Intermediate", category: "Backend" },
  { name: "REST APIs", level: "Advanced", category: "Backend" },
  { name: "JWT Auth", level: "Advanced", category: "Backend" },
  // Agentic AI
  { name: "LangChain", level: "Advanced", category: "Agentic AI" },
  { name: "LangGraph", level: "Advanced", category: "Agentic AI" },
  { name: "RAG Pipelines", level: "Advanced", category: "Agentic AI" },
  { name: "ChromaDB", level: "Intermediate", category: "Agentic AI" },
  { name: "Prompt Engineering", level: "Advanced", category: "Agentic AI" },
  { name: "Groq API", level: "Intermediate", category: "Agentic AI" },
  { name: "Ollama LLM", level: "Intermediate", category: "Agentic AI" },
  { name: "Gemini API", level: "Intermediate", category: "Agentic AI" },
  // Tools
  { name: "Git/GitHub", level: "Advanced", category: "Tools" },
  { name: "Postman", level: "Advanced", category: "Tools" },
  { name: "VS Code", level: "Expert", category: "Tools" },
  { name: "Vercel", level: "Intermediate", category: "Tools" },
  { name: "Railway", level: "Intermediate", category: "Tools" },
  { name: "Render", level: "Intermediate", category: "Tools" },
  { name: "Cloudinary", level: "Intermediate", category: "Tools" },
  // DSA
  { name: "Data Structures", level: "Advanced", category: "DSA" },
  { name: "Algorithms", level: "Advanced", category: "DSA" },
  { name: "Dynamic Programming", level: "Intermediate", category: "DSA" },
  { name: "System Design", level: "Intermediate", category: "DSA" },
  { name: "OOP", level: "Advanced", category: "DSA" },
  { name: "C++", level: "Advanced", category: "DSA" },
  { name: "Python", level: "Intermediate", category: "DSA" },
];

const levelMap = { Expert: 100, Advanced: 80, Intermediate: 60, Beginner: 40 };

const levelColors = {
  Expert: "bg-green-500",
  Advanced: "bg-blue-500",
  Intermediate: "bg-yellow-500",
  Beginner: "bg-red-500",
};

const categoryColors = {
  Frontend: "bg-blue-100 text-blue-700",
  Backend: "bg-green-100 text-green-700",
  "Agentic AI": "bg-purple-100 text-purple-700",
  Tools: "bg-orange-100 text-orange-700",
  DSA: "bg-teal-100 text-teal-700",
};

const categories = ["Frontend", "Backend", "Agentic AI", "Tools", "DSA"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-semibold border transition ${
                activeCategory === category
                  ? "bg-primary text-gray-900 border-primary shadow"
                  : "bg-white dark:bg-card text-gray-700 dark:text-gray-200 border-gray-300 dark:border-neutral-700 hover:bg-primary/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2">
          {skills
            .filter((skill) => skill.category === activeCategory)
            .map((skill) => (
              <div key={skill.name} className="bg-white/80 dark:bg-card rounded-xl shadow-md p-4 flex flex-col gap-2 items-start w-full transition-transform hover:-translate-y-1 hover:shadow-lg">
                <span className={`text-xs px-2 py-1 rounded-full font-semibold mb-1 ${categoryColors[skill.category]}`}>
                  {skill.level}
                </span>
                <span className="text-base font-medium text-gray-900 dark:text-foreground break-words w-full">
                  {skill.name}
                </span>
                <div className="w-full">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${levelColors[skill.level]} h-2 rounded-full transition-all`}
                      style={{ width: `${levelMap[skill.level]}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};