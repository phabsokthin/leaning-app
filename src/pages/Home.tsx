
import { motion } from "framer-motion";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiPhp,
  SiTypescript,
} from "react-icons/si";

import Download from "../components/Download";
import { Link } from "react-router-dom";

export default function Home() {
 

  const isElectron =
    typeof window !== "undefined" && window.electronAPI?.isElectron === true;


  
  return (
    <div className="min-h-screen bg-[#070A12] text-white relative overflow-hidden">
      {/* glowing background */}
      <div className="absolute w-[700px] h-[700px] bg-purple-600/30 blur-3xl rounded-full top-[-250px] left-[-200px]" />
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-3xl rounded-full bottom-[-200px] right-[-200px]" />

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 mt-28">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold leading-tight"
        >
          Learn Modern <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Programming Languages {new Date().getFullYear()}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/60 mt-6 max-w-xl"
        >
          Start your journey with JavaScript, React, Node.js, Python, PHP, and
          TypeScript.
        </motion.p>

        {isElectron && (
            <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex gap-4"
        >
          {" "}
          <Link to="/lession" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold">
            {" "}
            ចាប់ផ្តើមរៀន{" "}
          </Link>{" "}
          <Link to="/contact" className="px-6 py-3 rounded-2xl border border-white/20 text-white/80">
            {" "}
            ទំនាក់ទំនង{" "}
          </Link>{" "}
        </motion.div>
        )}
      </div>

      {/* ICONS */}
      <div className="flex flex-wrap justify-center gap-10 mt-16 text-5xl">
        <SiJavascript className="text-yellow-400" />
        <SiReact className="text-cyan-400" />
        <SiNodedotjs className="text-green-500" />
        <SiPython className="text-blue-400" />
        <SiPhp className="text-indigo-400" />
        <SiTypescript className="text-blue-500" />
      </div>

      <div className="text-center text-white/40 mt-24 mb-10">
        © 2026 By Thin Developer. All rights reserved.
      </div>

      {!isElectron && <Download />}
    </div>
  );
}
