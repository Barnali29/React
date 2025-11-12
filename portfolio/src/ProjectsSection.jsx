import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "TaskMate",
    link: "https://666c36d7a29f4e379d7ed99a--clever-entremet-d6e434.netlify.app/",
    github: "https://github.com/Barnali29/todosreact",
    description: [
      "This project primarily showcases my frontend development skills.",
      "Users can add, update, and delete tasks from the list.",
      "Completed tasks can be marked and removed.",
    ],
    tech: "HTML, Tailwind CSS, JavaScript, React.js",
  },
  {
    title: "FinAlytic",
    link: "https://github.com/Barnali29/FinAlytic.git",
    github: "https://github.com/Barnali29/FinAlytic.git",
    description: [
      "Built a minimalist, responsive web application to streamline personal finance using AI.",
      "AI-powered analytics for spending insights.",
      "OCR-based smart receipt scanner.",
      "Intelligent budget planner with personalized recommendations.",
      "Multi-account and multi-currency support with real-time conversions.",
      "Automated financial insights for smarter decisions.",
    ],
    tech: "Next.js, Supabase, Tailwind, Prisma, Inngest, ArcJet, Shadcn UI",
  },
  {
    title:"RecipeFinder",
    link:"https://666c595595fe0c0216501451--transcendent-tulumba-39d376.netlify.app/",
    github:"https://github.com/Barnali29/recipes",
    description:[
         "Developed a static front-end application that allows users to search for recipes by entering specific ingredients.",
"The application displays a list of recipes that include the searched ingredients and allows users to add recipes to their favorites list"
    ],
    tech:"React.js, Tailwind, JavaScript "
  },
  {
    title: "BlogSphere",
    link: "https://github.com/Barnali29/blogApplication_with_springBoot",
    description: [
      "A robust backend blog application built with Spring Boot.",
      "Implements JWT authentication with Spring Security.",
      "Uses MapStruct for clean DTO-Entity mapping.",
      "Features multiple entities — User, Post, Category, Tag — with relationships.",
    ],
    tech: "Java, Spring Boot, Spring Security (JWT), MapStruct, Hibernate, PostgreSQL",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[radial-gradient(at_20%_50%,_#280544,_#06010a_60%)] text-white flex flex-col items-center py-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-10"
      >
        My Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-8 max-w-6xl">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="bg-slate-800/60 border border-slate-700 p-6 rounded-2xl shadow-xl hover:shadow-cyan-500/20 transition"
          >
            {/* Title and Links */}
            <div className="flex items-center justify-between">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-bold text-cyan-400 hover:text-cyan-300"
              >
                {project.title}
              </a>
              <div className="flex gap-3">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <FaExternalLinkAlt className="text-cyan-300 hover:text-cyan-400 text-xl" />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="text-cyan-300 hover:text-cyan-400 text-xl" />
                </a>
              </div>
            </div>

            {/* Description */}
            <ul className="mt-4 list-disc list-inside space-y-1 text-gray-300 text-sm leading-relaxed">
              {project.description.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>

            {/* Tech Stack */}
            <p className="mt-4 text-sm text-cyan-400 font-semibold">
              Technologies: {project.tech}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
