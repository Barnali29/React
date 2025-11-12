import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState, useEffect } from "react";

const roles = [
  "Fullstack Developer",
  "React Enthusiast",
  "Problem Solver",
];

const introVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Introduction() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
//     <section className="relative h-screen flex flex-col items-center justify-center text-white bg-[linear-gradient(120deg,_#7208c9_0%,_#C527F5_40%,_#0b0f64_100%)]
//  overflow-hidden">
//       {/* Main Intro Text */}
//       <motion.div
//         variants={{
//           visible: { transition: { staggerChildren: 0.3 } },
//         }}
//         initial="hidden"
//         animate="visible"
//         className="text-center px-6"
//       >
//         <motion.h1
//           variants={introVariant}
//           className="font-bold text-5xl md:text-6xl mb-2"
//         >
//           Hey, I’m{" "}
//           <span>
//             Barnali
//           </span>
//         </motion.h1>

//         <motion.h2
//           variants={introVariant}
//           className="text-3xl md:text-4xl font-semibold"
//         >
//           A{" "}
//           <span >
//             Software Developer
//           </span>
//         </motion.h2>

//         <motion.p
//           variants={introVariant}
//           className="text-lg md:text-xl text-slate-300 mt-4 max-w-2xl mx-auto"
//         >
//           I’m passionate about crafting clean, user-focused web applications.
//           Currently exploring AI integration and full-stack product design.
//         </motion.p>

        
//         <motion.p
//           key={index}
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-lg  mt-6 font-sans"
//         >
//           {roles[index]}
//         </motion.p>
//       </motion.div>

//       {/* Social Icons */}
//       <div className="flex gap-8 mt-10">
//         <motion.a
//           href="https://github.com/Barnali29"
//           target="_blank"
//           rel="noopener noreferrer"
//           whileHover={{ scale: 1.2 }}
//           animate={{ y: [0, -5, 0] }}
//           transition={{ repeat: Infinity, duration: 3 }}
//           className="text-3xl text-slate-300 hover:text-[#04ddb2]"
//         >
//           <FaGithub />
//         </motion.a>

//         <motion.a
//           href="https://www.linkedin.com/in/barnali-debnath-bba694259"
//           target="_blank"
//           rel="noopener noreferrer"
//           whileHover={{ scale: 1.2 }}
//           animate={{ y: [0, -5, 0] }}
//           transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
//           className="text-3xl text-slate-300 hover:text-[#04ddb2]"
//         >
//           <FaLinkedin />
//         </motion.a>
//       </div>

   
//     </section>
<section
  // 1. CHANGE BACKGROUND TO THE RADIAL GRADIENT
  className="relative h-screen flex flex-col items-center justify-center 
  bg-[radial-gradient(at_50%_20%,_#280544,_#06010a_70%)]
  overflow-hidden"
>
  {/* Main Intro Text */}
  <motion.div
    variants={{
      visible: { transition: { staggerChildren: 0.3 } },
    }}
    initial="hidden"
    animate="visible"
    className="text-center px-6"
  >
    {/* H1: Name - Use the Pale Indigo (#e0e7ff) color */}
    <motion.h1
      variants={introVariant}
      // CHANGE: Use a pale color for the main headings
      className="font-bold text-5xl md:text-6xl mb-2 text-indigo-100" 
    >
      Hey, I’m{" "}
      <span>
        Barnali
      </span>
    </motion.h1>

    {/* H2: Role - Use the Pale Indigo (#e0e7ff) color */}
    <motion.h2
      variants={introVariant}
      // CHANGE: Use a pale color for the main headings
      className="text-3xl md:text-4xl font-semibold text-indigo-100" 
    >
      A{" "}
      <span >
        Software Developer
      </span>
    </motion.h2>

    {/* P: Description - Use a softer, more subtle gray (#9ca3af) */}
    <motion.p
      variants={introVariant}
      // CHANGE: Use slate-400 for secondary, softer text
      className="text-lg md:text-xl text-slate-400 mt-4 max-w-2xl mx-auto" 
    >
      I’m passionate about crafting clean, user-focused web applications.
      Currently exploring AI integration and full-stack product design.
    </motion.p>

    {/* Role/Enthusiast Text - Use the Accent Color (#8b5cf6) */}
    <motion.p
      key={index}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      // CHANGE: Use violet-500 as the highlight/accent color
      className="text-lg mt-6 font-sans font-medium text-violet-500" 
    >
      {roles[index]}
    </motion.p>
  </motion.div>

  {/* Social Icons */}
  <div className="flex gap-8 mt-10">
    {/* GitHub Icon */}
    <motion.a
      href="https://github.com/Barnali29"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.2 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 3 }}
      // CHANGE: Start with a slightly darker slate, and use the violet accent color for hover
      className="text-3xl text-slate-400 hover:text-violet-500" 
    >
      <FaGithub />
    </motion.a>

    {/* LinkedIn Icon */}
    <motion.a
      href="https://www.linkedin.com/in/barnali-debnath-bba694259"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.2 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
      // CHANGE: Start with a slightly darker slate, and use the violet accent color for hover
      className="text-3xl text-slate-400 hover:text-violet-500" 
    >
      <FaLinkedin />
    </motion.a>
  </div>
</section>
  );
}

