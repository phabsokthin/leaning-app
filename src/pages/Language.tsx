import React, { useState } from "react";
import {
  SiSwift, SiKotlin, SiFlutter, SiReact, SiDart,
  SiJavascript, SiTypescript, SiVuedotjs, SiPhp, SiNodedotjs,
  SiCplusplus, SiSharp, SiPython, SiRust, SiGo,
  SiRuby, SiScala,
} from "react-icons/si";
import { FiMonitor, FiSmartphone, FiGlobe, FiServer, FiBarChart2, FiCpu, FiArrowLeft } from "react-icons/fi";
import { FaJava } from "react-icons/fa";

// ─── Types ─────────────────────────────────────────────────────────────────────

type Lang = {
  name: string;
  icon: React.ReactNode;
  iconBg: string;
  badge: string;
};

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  iconBg: string;
  accentColor: string;
  borderColor: string;
  langs: Lang[];
};

// ─── Data ──────────────────────────────────────────────────────────────────────

const categories: Category[] = [
  {
    id: "mobile",
    name: "Mobile",
    icon: <FiSmartphone size={20} />,
    iconBg: "bg-blue-50",
    accentColor: "text-blue-600",
    borderColor: "border-blue-400",
    langs: [
      { name: "Swift",         icon: <SiSwift />,   iconBg: "bg-orange-50 text-orange-600", badge: "iOS / macOS" },
      { name: "Kotlin",        icon: <SiKotlin />,  iconBg: "bg-purple-50 text-purple-600", badge: "Android" },
      { name: "Flutter",       icon: <SiFlutter />, iconBg: "bg-blue-50 text-blue-500",    badge: "Cross-platform" },
      { name: "React Native",  icon: <SiReact />,   iconBg: "bg-cyan-50 text-cyan-500",    badge: "iOS & Android" },
      { name: "Dart",          icon: <SiDart />,    iconBg: "bg-teal-50 text-teal-600",    badge: "Flutter runtime" },
    ],
  },
  {
    id: "web",
    name: "Web dev",
    icon: <FiGlobe size={20} />,
    iconBg: "bg-purple-50",
    accentColor: "text-purple-600",
    borderColor: "border-purple-400",
    langs: [
      { name: "JavaScript", icon: <SiJavascript />, iconBg: "bg-yellow-50 text-yellow-500", badge: "The web language" },
      { name: "TypeScript", icon: <SiTypescript />, iconBg: "bg-blue-50 text-blue-600",     badge: "JS with types" },
      { name: "React",      icon: <SiReact />,      iconBg: "bg-cyan-50 text-cyan-500",     badge: "UI library" },
      { name: "Vue",        icon: <SiVuedotjs />,   iconBg: "bg-green-50 text-green-600",   badge: "Progressive fw" },
      { name: "PHP",        icon: <SiPhp />,        iconBg: "bg-indigo-50 text-indigo-500", badge: "Server-side" },
      { name: "Node.js",    icon: <SiNodedotjs />,  iconBg: "bg-green-50 text-green-600",   badge: "JS runtime" },
    ],
  },
  {
    id: "desktop",
    name: "Desktop",
    icon: <FiMonitor size={20} />,
    iconBg: "bg-teal-50",
    accentColor: "text-teal-600",
    borderColor: "border-teal-400",
    langs: [
      { name: "C++",    icon: <SiCplusplus />, iconBg: "bg-blue-50 text-blue-600",    badge: "High performance" },
      { name: "C#",     icon: <SiSharp />,    iconBg: "bg-purple-50 text-purple-600", badge: ".NET / Windows" },
      { name: "Python", icon: <SiPython />,    iconBg: "bg-green-50 text-green-600",  badge: "Cross-platform" },
      { name: "Java",   icon: <FaJava />,      iconBg: "bg-orange-50 text-orange-600",badge: "Write once, run anywhere" },
      { name: "Rust",   icon: <SiRust />,      iconBg: "bg-red-50 text-red-600",      badge: "Systems & speed" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    icon: <FiServer size={20} />,
    iconBg: "bg-amber-50",
    accentColor: "text-amber-600",
    borderColor: "border-amber-400",
    langs: [
      { name: "Python",  icon: <SiPython />,   iconBg: "bg-green-50 text-green-600",  badge: "Django / Flask" },
      { name: "Go",      icon: <SiGo />,        iconBg: "bg-blue-50 text-blue-500",   badge: "Fast & concurrent" },
      { name: "Rust",    icon: <SiRust />,      iconBg: "bg-red-50 text-red-600",     badge: "Memory safe" },
      { name: "Java",    icon: <FaJava />,      iconBg: "bg-orange-50 text-orange-600",badge: "Spring Boot" },
      { name: "Ruby",    icon: <SiRuby />,      iconBg: "bg-pink-50 text-pink-600",   badge: "Rails" },
      { name: "Node.js", icon: <SiNodedotjs />, iconBg: "bg-green-50 text-green-600", badge: "Express / Fastify" },
    ],
  },
  {
    id: "data",
    name: "Data & AI",
    icon: <FiBarChart2 size={20} />,
    iconBg: "bg-pink-50",
    accentColor: "text-pink-600",
    borderColor: "border-pink-400",
    langs: [
      { name: "Python", icon: <SiPython />,  iconBg: "bg-green-50 text-green-600",  badge: "NumPy / pandas" },
      { name: "Scala",  icon: <SiScala />,   iconBg: "bg-red-50 text-red-600",      badge: "Spark / big data" },
      { name: "Java",   icon: <FaJava />,    iconBg: "bg-orange-50 text-orange-600",badge: "ML pipelines" },
    ],
  },
  {
    id: "systems",
    name: "Systems",
    icon: <FiCpu size={20} />,
    iconBg: "bg-gray-100",
    accentColor: "text-gray-600",
    borderColor: "border-gray-400",
    langs: [
      { name: "C",   icon: <span className="font-mono font-bold text-sm">C</span>, iconBg: "bg-blue-50 text-blue-600",  badge: "Low-level foundation" },
      { name: "C++", icon: <SiCplusplus />,                                        iconBg: "bg-purple-50 text-purple-600", badge: "Systems & games" },
      { name: "Rust",icon: <SiRust />,                                             iconBg: "bg-red-50 text-red-600",    badge: "Modern systems" },
    ],
  },
];

// ─── Category Card ─────────────────────────────────────────────────────────────

function CategoryCard({
  cat,
  onClick,
}: {
  cat: Category;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-3 p-4 bg-white dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] rounded-2xl text-left hover:border-black/20 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-all duration-200 active:scale-[0.98]"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.iconBg} ${cat.accentColor}`}>
        {cat.icon}
      </div>
      <div>
        <p className="text-[15px] font-medium text-gray-900 dark:text-white">{cat.name}</p>
        <p className="text-xs text-gray-400 dark:text-white/40 mt-0.5">{cat.langs.length} languages</p>
      </div>
    </button>
  );
}

// ─── Language Card ─────────────────────────────────────────────────────────────

function LangCard({ lang }: { lang: Lang }) {
  return (
    <div className="flex items-center gap-3 p-3.5 bg-white dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] rounded-xl hover:border-black/20 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/[0.06] transition-all cursor-pointer">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[18px] flex-shrink-0 ${lang.iconBg}`}>
        {lang.icon}
      </div>
      <div className="min-w-0">
        <p className="text-[13px] font-medium text-gray-900 dark:text-white truncate">{lang.name}</p>
        <p className="text-[11px] text-gray-400 dark:text-white/40 mt-0.5 truncate">{lang.badge}</p>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

function Language() {
  const [selected, setSelected] = useState<Category | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#070A12] px-4 py-8">

             {/* <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-3xl rounded-full top-[-200px] left-[-150px]" /> */}
      <div className="absolute w-[450px] h-[450px] bg-blue-600/20 blur-3xl rounded-full bottom-[-200px] right-[-150px]" />
      {!selected ? (
        <>
          {/* Header */}
          <div className="mb-6">
            <p className="text-[11px] font-medium text-gray-400 dark:text-white/30 uppercase tracking-widest mb-1">
              Browse by category
            </p>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Languages</h1>
          </div>

          {/* Category grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} cat={cat} onClick={() => setSelected(cat)} />
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Back button + title */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setSelected(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white border border-black/[0.08] dark:border-white/[0.08] rounded-xl hover:bg-white dark:hover:bg-white/[0.06] transition"
            >
              <FiArrowLeft size={14} />
              Back
            </button>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${selected.iconBg} ${selected.accentColor}`}>
                {selected.icon}
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{selected.name}</h2>
            </div>
          </div>

          {/* Language list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selected.langs.map((lang) => (
              <LangCard key={lang.name} lang={lang} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Language;
