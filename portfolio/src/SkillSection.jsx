import { motion } from "framer-motion";
import { SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiJavascript,SiPostman, SiNextdotjs, SiSpringboot } from "react-icons/si";

const skills = [
  { name: "React", icon: <SiReact className="text-sky-400 text-6xl" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-green-500 text-6xl" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600 text-6xl" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400 text-6xl" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-6xl" /> },
  {name:"Postman", icon:<SiPostman className="text-red-600 text-6xl"/>},
  {name:"NextJs", icon:<SiNextdotjs className="text-black text-6xl"/>},
  {name:"SpringBoot",icon:<SiSpringboot className="text-green-600 text-6xl"/>}
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col items-center justify-center bg-[radial-gradient(at_20%_50%,_#280544,_#06010a_60%)]
 text-white "
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-8"
      >
        My Tech Stack
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
        {skills.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            
            className="flex flex-col items-center justify-center bg-slate-800/50 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/30 transition"
          >
            {skill.icon}
            <p className="mt-3 text-lg font-semibold">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
