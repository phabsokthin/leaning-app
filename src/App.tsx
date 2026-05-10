import { motion } from "framer-motion";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiPhp,
  SiTypescript,
} from "react-icons/si";
import Download from "./components/Download";


export default function App() {


  const isElectron =
  typeof window !== "undefined" &&
  window.electronAPI?.isElectron === true;
  return (
    <div className="min-h-screen bg-[#070A12] text-white relative overflow-hidden">
      {/* glowing background */}
      <div className="absolute w-[700px] h-[700px] bg-purple-600/30 blur-3xl rounded-full top-[-250px] left-[-200px]" />
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 blur-3xl rounded-full bottom-[-200px] right-[-200px]" />

      {/* NAVBAR */}
      <div className="flex items-center justify-between px-10 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center font-bold">
            ⚡
          </div>
          <h1 className="text-xl font-bold">កម្មវិធីសិក្សា V2</h1>
        </div>

        <div className="space-x-6 text-white/70">
          <a href="#" className="hover:text-white">
            ទំព័រដើម
          </a>
          <a href="#" className="hover:text-white">
            មុខវិជ្ជា
          </a>
          <a href="#" className="hover:text-white">
            ភាសា
          </a>
          <a href="#" className="hover:text-white">
            ទំនាក់ទំនង
          </a>
        </div>
      </div>

      {/* HERO */}
      <div className="flex flex-col items-center justify-center text-center px-6 mt-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold leading-tight"
        >
          Learn Modern <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Programming Languages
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

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex gap-4"
        >
          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold">
            ចាប់ផ្តើមរៀន
          </button>
          <button className="px-6 py-3 rounded-2xl border border-white/20 text-white/80">
            មើលភាសា
          </button>
        </motion.div>
      </div>

      {/* ICON LOGOS */}
      <div className="flex flex-wrap justify-center gap-10 mt-16 text-5xl">
        <div className="flex flex-col items-center text-yellow-400">
          <SiJavascript />
          <span className="text-sm mt-2 text-white/70">JavaScript</span>
        </div>

        <div className="flex flex-col items-center text-cyan-400">
          <SiReact />
          <span className="text-sm mt-2 text-white/70">React</span>
        </div>

        <div className="flex flex-col items-center text-green-500">
          <SiNodedotjs />
          <span className="text-sm mt-2 text-white/70">Node.js</span>
        </div>

        <div className="flex flex-col items-center text-blue-400">
          <SiPython />
          <span className="text-sm mt-2 text-white/70">Python</span>
        </div>

        <div className="flex flex-col items-center text-indigo-400">
          <SiPhp />
          <span className="text-sm mt-2 text-white/70">PHP</span>
        </div>

        <div className="flex flex-col items-center text-blue-500">
          <SiTypescript />
          <span className="text-sm mt-2 text-white/70">TypeScript</span>
        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center text-white/40 mt-24 mb-10">
        © 2026 By Thin Developer. All rights reserved.
      </div>

   {!isElectron && <Download />}
    </div>
  );
}
