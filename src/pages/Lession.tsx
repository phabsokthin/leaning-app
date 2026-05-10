import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiPhp,
  SiTypescript,
} from "react-icons/si";

// ─── Types ────────────────────────────────────────────────────────────────────

type LangHistory = {
  name: string;
  icon: React.ReactNode;
  iconBg: string;
  year: string;
  creator: string;
  tagline: string;
  accent: string;
  timeline: { year: string; event: string }[];
  overview: string;
  funFact: string;
};

type Page = "home" | "programming" | "history";

// ─── Language History Data ────────────────────────────────────────────────────

const langHistories: LangHistory[] = [
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-yellow-400 text-2xl" />,
    iconBg: "bg-yellow-400/10 border-yellow-400/20",
    year: "1995",
    creator: "Brendan Eich @ Netscape",
    tagline: "The language that runs the web",
    accent: "text-yellow-400",
    overview:
      "JavaScript was created in just 10 days in May 1995 by Brendan Eich while he was working at Netscape Communications. Originally called Mocha, then LiveScript, it was renamed JavaScript as a marketing move to ride the popularity of Java — despite having very little in common with it. It started as a simple browser scripting tool and evolved into one of the most widely used programming languages on Earth, powering everything from interactive websites to servers, mobile apps, and even AI.",
    timeline: [
      { year: "1995", event: "Created by Brendan Eich in 10 days at Netscape" },
      { year: "1997", event: "Standardized as ECMAScript (ES1) by ECMA International" },
      { year: "2005", event: "Ajax revolution — Google Maps & Gmail change the web forever" },
      { year: "2009", event: "Node.js launches — JS moves to the server side" },
      { year: "2015", event: "ES6 / ES2015: the biggest language upgrade in JS history" },
      { year: "2020+", event: "Dominates full-stack dev; #1 language on GitHub for years" },
    ],
    funFact:
      "Despite its name, JavaScript has almost nothing to do with Java. The name was purely a marketing decision.",
  },
  {
    name: "React",
    icon: <SiReact className="text-cyan-400 text-2xl" />,
    iconBg: "bg-cyan-400/10 border-cyan-400/20",
    year: "2013",
    creator: "Jordan Walke @ Facebook",
    tagline: "A JavaScript library for building user interfaces",
    accent: "text-cyan-400",
    overview:
      "React was born inside Facebook in 2011, created by Jordan Walke to solve the growing complexity of Facebook's News Feed and Ads infrastructure. It introduced a revolutionary idea: instead of directly manipulating the DOM, developers describe what the UI should look like and React figures out the minimum changes needed — via the Virtual DOM. Open-sourced at JSConf US in May 2013, it quickly became the dominant UI library, popularizing component-based architecture and changing how the entire industry thinks about frontend development.",
    timeline: [
      { year: "2011", event: "Jordan Walke creates FaxJS, the internal prototype at Facebook" },
      { year: "2013", event: "React open-sourced at JSConf US — met with initial skepticism" },
      { year: "2015", event: "React Native released — write once, run on iOS & Android" },
      { year: "2016", event: "React Fiber rewrite begins — async rendering architecture" },
      { year: "2019", event: "React Hooks introduced — functional components become dominant" },
      { year: "2022", event: "React 18 ships with Concurrent Features & Server Components" },
    ],
    funFact:
      "When React was first announced, many developers hated the idea of mixing HTML in JavaScript (JSX). Now it's industry standard.",
  },
  {
    name: "Node.js",
    icon: <SiNodedotjs className="text-green-500 text-2xl" />,
    iconBg: "bg-green-500/10 border-green-500/20",
    year: "2009",
    creator: "Ryan Dahl",
    tagline: "JavaScript on the server — fast and non-blocking",
    accent: "text-green-400",
    overview:
      "Node.js was created by Ryan Dahl in 2009, built on Chrome's V8 JavaScript engine. Dahl was frustrated by the limitations of Apache HTTP Server — its blocking I/O model meant servers wasted time waiting for file reads or database queries. Node solved this with an event-driven, non-blocking I/O model, making it ideal for real-time applications like chat apps, streaming, and APIs. It single-handedly enabled JavaScript developers to write both frontend and backend code, giving rise to the modern full-stack JS ecosystem.",
    timeline: [
      { year: "2009", event: "Ryan Dahl unveils Node.js at JSConf EU — receives standing ovation" },
      { year: "2010", event: "npm (Node Package Manager) released — changes software sharing" },
      { year: "2011", event: "LinkedIn and Uber adopt Node for their mobile backends" },
      { year: "2015", event: "Node.js Foundation formed; io.js fork merges back in" },
      { year: "2018", event: "Ryan Dahl apologizes for Node's design flaws at JSConf EU" },
      { year: "2020+", event: "Powers millions of production servers worldwide; npm has 2M+ packages" },
    ],
    funFact:
      "Ryan Dahl later created Deno — a \"do-over\" of Node.js that fixes many of its early design mistakes, including using TypeScript by default.",
  },
  {
    name: "Python",
    icon: <SiPython className="text-blue-400 text-2xl" />,
    iconBg: "bg-blue-400/10 border-blue-400/20",
    year: "1991",
    creator: "Guido van Rossum",
    tagline: "Simple, readable, powerful",
    accent: "text-blue-400",
    overview:
      "Python was conceived in the late 1980s by Guido van Rossum at Centrum Wiskunde & Informatica (CWI) in the Netherlands, as a successor to the ABC language. Van Rossum wanted a language that emphasized code readability and simplicity — he even named it after the British comedy group Monty Python. First released in 1991, Python grew slowly at first, but its clean syntax and versatility made it beloved by scientists, educators, and web developers. Today it is the #1 language for machine learning, data science, and AI — powering tools like TensorFlow, PyTorch, and virtually every modern AI model.",
    timeline: [
      { year: "1991", event: "Python 0.9.0 released — includes classes, exceptions, and functions" },
      { year: "1994", event: "Python 1.0 released with lambda, map, filter, and reduce" },
      { year: "2000", event: "Python 2.0 adds list comprehensions and garbage collection" },
      { year: "2008", event: "Python 3.0 released — breaks backward compatibility for a cleaner language" },
      { year: "2015", event: "Explosive growth in data science; pandas, NumPy, scikit-learn boom" },
      { year: "2020+", event: "Becomes #1 language globally; dominates AI/ML with PyTorch & TensorFlow" },
    ],
    funFact:
      "Python is named after Monty Python's Flying Circus, not the snake. Guido van Rossum was reading Monty Python scripts when he started the project.",
  },
  {
    name: "PHP",
    icon: <SiPhp className="text-indigo-400 text-2xl" />,
    iconBg: "bg-indigo-400/10 border-indigo-400/20",
    year: "1994",
    creator: "Rasmus Lerdorf",
    tagline: "The language that built the web",
    accent: "text-indigo-400",
    overview:
      "PHP started as a set of Perl scripts written by Rasmus Lerdorf in 1994 to track visitors to his online resume — he called it \"Personal Home Page Tools.\" It was never intended to be a programming language. But as others used and extended it, it evolved into a full server-side scripting language. PHP powers over 77% of all websites with a known server-side language, including WordPress, Facebook (originally), and Wikipedia. Despite being often criticized for its inconsistent API and historical security issues, PHP remains one of the most deployed languages on the internet.",
    timeline: [
      { year: "1994", event: "Rasmus Lerdorf writes PHP to track his resume visitors" },
      { year: "1997", event: "PHP 3 released — first truly general-purpose version" },
      { year: "2000", event: "PHP 4 powers the web explosion; WordPress later built on it" },
      { year: "2004", event: "PHP 5 adds OOP features — marks maturity of the language" },
      { year: "2015", event: "PHP 7 doubles performance over PHP 5 — revitalizes the language" },
      { year: "2020+", event: "PHP 8 adds JIT compilation, named arguments, and union types" },
    ],
    funFact:
      "PHP originally stood for 'Personal Home Page.' It now officially stands for 'PHP: Hypertext Preprocessor' — a recursive acronym.",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-blue-500 text-2xl" />,
    iconBg: "bg-blue-500/10 border-blue-500/20",
    year: "2012",
    creator: "Anders Hejlsberg @ Microsoft",
    tagline: "JavaScript with superpowers",
    accent: "text-blue-400",
    overview:
      "TypeScript was created by Anders Hejlsberg — the same engineer who designed C# and Turbo Pascal — at Microsoft. It was born out of the challenge of maintaining large JavaScript codebases, where the lack of static types made it easy to introduce bugs and hard to refactor. TypeScript adds optional static typing on top of JavaScript, compiling down to plain JS. First released in October 2012, it was initially met with skepticism, but its adoption exploded after Angular 2 chose it as the default language in 2016. Today it is arguably the standard for professional JavaScript development.",
    timeline: [
      { year: "2010", event: "Microsoft begins internal development of TypeScript" },
      { year: "2012", event: "TypeScript 0.8 publicly released and open-sourced" },
      { year: "2016", event: "Angular 2 adopts TypeScript — triggers massive adoption surge" },
      { year: "2018", event: "React, Vue, Node ecosystem all add first-class TypeScript support" },
      { year: "2020", event: "Airbnb, Google, Slack, Stripe all migrate large codebases to TS" },
      { year: "2023+", event: "Consistently ranked top 5 most loved languages on Stack Overflow" },
    ],
    funFact:
      "Anders Hejlsberg, TypeScript's creator, also designed C# and Turbo Pascal — three of the most influential languages in software history.",
  },
];

const historyItems = ["World War", "Ancient Civilization", "Cambodia History", "Modern Era"];

// ─── Back Button ──────────────────────────────────────────────────────────────

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-sm text-white/70 hover:text-white border border-white/10"
    >
      ← {label}
    </button>
  );
}

// ─── Lang Card ────────────────────────────────────────────────────────────────

function LangCard({ lang, onClick }: { lang: LangHistory; onClick: () => void }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer group relative bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 hover:border-white/20 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent" />
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl border ${lang.iconBg} shrink-0`}>{lang.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className={`text-xl font-bold ${lang.accent}`}>{lang.name}</h3>
            <span className="text-xs text-white/30 font-mono bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
              {lang.year}
            </span>
          </div>
          <p className="text-white/40 text-sm mt-1">{lang.creator}</p>
          <p className="text-white/60 text-sm mt-2 leading-relaxed line-clamp-2">{lang.tagline}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center text-xs text-white/30 group-hover:text-white/50 transition-colors">
        View full history
        <svg className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </motion.div>
  );
}

// ─── Lang Detail ──────────────────────────────────────────────────────────────

function LangDetail({ lang, onClose }: { lang: LangHistory; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <BackButton label="Back to languages" onClick={onClose} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-4 rounded-2xl border ${lang.iconBg}`}>{lang.icon}</div>
              <div>
                <h2 className={`text-3xl font-bold ${lang.accent}`}>{lang.name}</h2>
                <p className="text-white/40 text-sm mt-1">Born {lang.year} · {lang.creator}</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed text-[15px]">{lang.overview}</p>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-white/60 to-white/10 inline-block" />
              Timeline
            </h3>
            <div className="space-y-0">
              {lang.timeline.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center shrink-0">
                    <div className={`w-2.5 h-2.5 rounded-full mt-1 border-2 ${lang.iconBg} border-current ${lang.accent}`} />
                    {i < lang.timeline.length - 1 && (
                      <div className="w-px flex-1 bg-white/10 my-1" />
                    )}
                  </div>
                  <div className="pb-5">
                    <span className={`text-xs font-mono font-bold ${lang.accent}`}>{entry.year}</span>
                    <p className="text-white/60 text-sm mt-0.5 leading-relaxed">{entry.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6">
            <div className="text-2xl mb-3">💡</div>
            <h3 className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-2">Fun Fact</h3>
            <p className="text-white/70 text-sm leading-relaxed">{lang.funFact}</p>
          </div>

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-4">At a Glance</h3>
            <div className="space-y-3">
              <div>
                <span className="text-xs text-white/30">Year Born</span>
                <p className={`font-mono font-bold ${lang.accent}`}>{lang.year}</p>
              </div>
              <div>
                <span className="text-xs text-white/30">Creator</span>
                <p className="text-white/70 text-sm">{lang.creator}</p>
              </div>
              <div>
                <span className="text-xs text-white/30">Tagline</span>
                <p className="text-white/70 text-sm italic">"{lang.tagline}"</p>
              </div>
              <div>
                <span className="text-xs text-white/30">Milestones</span>
                <p className={`font-bold ${lang.accent}`}>{lang.timeline.length} key events</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Programming Page ─────────────────────────────────────────────────────────

function ProgrammingPage({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState<LangHistory | null>(null);

  return (
    <AnimatePresence mode="wait">
      {!selected ? (
        <motion.div
          key="grid"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
        >
          <BackButton label="Back" onClick={onBack} />
          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              History of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Programming Languages
              </span>
            </h1>
            <p className="text-white/40 mt-3 max-w-xl text-sm leading-relaxed">
              Explore how six of the most important modern languages were born, evolved,
              and came to shape software development as we know it.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {langHistories.map((lang) => (
              <LangCard key={lang.name} lang={lang} onClick={() => setSelected(lang)} />
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="detail"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LangDetail lang={selected} onClose={() => setSelected(null)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── History Page ─────────────────────────────────────────────────────────────

function HistoryPage({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <BackButton label="Back" onClick={onBack} />
      <h1 className="text-4xl font-bold">History</h1>
      <p className="text-white/60 mt-4 max-w-2xl">
        Explore world history, Cambodia history, and important global events.
      </p>
      <div className="mt-10 space-y-3">
        {historyItems.map((item, i) => (
          <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition">
            📘 {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

function Lession() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="min-h-screen bg-[#070A12] text-white px-6 md:px-10 py-16">
      <AnimatePresence mode="wait">
        {page === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold">
                Explore{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                  Lessons
                </span>
              </h1>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <motion.div
                onClick={() => setPage("programming")}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer bg-white/5 border border-white/10 rounded-2xl p-8 transition"
              >
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                  Programming
                </h2>
                <p className="text-white/60 mt-3">
                  Learn modern development with JavaScript, React, Node.js, Python and more.
                </p>
              </motion.div>

              <motion.div
                onClick={() => setPage("history")}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer bg-white/5 border border-white/10 rounded-2xl p-8 transition"
              >
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
                  History
                </h2>
                <p className="text-white/60 mt-3">
                  Explore world history, Cambodia history, and important global events.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {page === "programming" && (
          <motion.div key="programming">
            <ProgrammingPage onBack={() => setPage("home")} />
          </motion.div>
        )}

        {page === "history" && (
          <motion.div key="history">
            <HistoryPage onBack={() => setPage("home")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Lession;
