"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code, Database, Cpu, Bolt, Activity, Archive, Layers, SquareTerminal, Sun, Moon, Shield, Heart, GraduationCap, Briefcase, Terminal, Globe, ShoppingCart, MessageSquare, Lock, Smile, Languages, Video } from "lucide-react";

const PROJECTS = [
  {
    title: "NEUROPET",
    description: "Interactive AI Companion Experience. Emotionally adaptive 3D AI companion with gamified progression.",
    tags: ["Next.js", "Three.js", "Zustand", "3D AI"],
    color: "bg-pink-500",
    icon: <Activity className="w-8 h-8" />,
    link: "https://github.com/thevedantt/neuropet.git",
    demo: "https://youtu.be/ATwll17YkZM",
  },
  {
    title: "PULSEPOST",
    description: "Production-Grade Microblogging Infrastructure. Scalable decoupled platform with secure auth and optimized media handling.",
    tags: ["Next.js", "Django", "PostgreSQL", "REST"],
    color: "bg-sky-500",
    icon: <Activity className="w-8 h-8" />,
    link: "https://github.com/thevedantt/PulsePost.git",
    demo: "https://youtu.be/9o_5vF3qA3E",
  },
  {
    title: "NEXORA",
    description: "Intelligent Marketplace Operations Platform for inventory, analytics, and AI-assisted operational intelligence.",
    tags: ["Next.js", "Drizzle", "Clerk", "Gemini AI"],
    color: "bg-indigo-500",
    icon: <ShoppingCart className="w-8 h-8" />,
    link: "https://github.com/thevedantt/NEXORA.git",
    demo: "https://youtu.be/AeTyRHMip28",
  },
  {
    title: "EXALEARN",
    description: "Intelligent educational ecosystem for personalized learning and academic management.",
    tags: ["EdTech", "LMS", "Personalization", "AI Learning"],
    color: "bg-purple-500",
    icon: <GraduationCap className="w-8 h-8" />,
    link: "https://github.com/thevedantt/ExaLearn.git",
    demo: "https://youtu.be/sVF_HvF3Hrs",
  },
  {
    title: "WHATSAPP GPT BOT",
    description: "Conversational AI Messaging Assistant with GPT + Gemini fallback and text-to-speech capabilities.",
    tags: ["Flask", "Twilio", "Gemini API", "TTS"],
    color: "bg-emerald-500",
    icon: <MessageSquare className="w-8 h-8" />,
    link: "https://github.com/thevedantt/WHATSAPPBOT.git",
    demo: "https://youtu.be/aexS7xPmZQo",
  },
  {
    title: "GUSTOGO AI",
    description: "AI-Powered Food Commerce Intelligence Platform. A full-stack food delivery ecosystem with domain-trained customer support LLM.",
    tags: ["Flask", "Python", "Hugging Face", "Commerce"],
    color: "bg-orange-500",
    icon: <Bolt className="w-8 h-8" />,
    link: "https://github.com/thevedantt/GustoGo.git",
  },
  {
    title: "RAG-AGENT",
    description: "Autonomous Multi-Tool AI Reasoning System implementing ReAct-style reasoning for tool orchestration.",
    tags: ["FastAPI", "Python", "FAISS", "Gemini API"],
    color: "bg-purple-600",
    icon: <Cpu className="w-8 h-8" />,
    link: "https://github.com/thevedantt/RAG-AGENT.git",
  },
  {
    title: "VAIDAI",
    description: "AI-Powered Healthcare Recommendation Platform analyzing symptoms to recommend specialists and assistance.",
    tags: ["Next.js", "TypeScript", "Gemini API", "Healthcare"],
    color: "bg-cyan-500",
    icon: <Database className="w-8 h-8" />,
    link: "https://github.com/thevedantt/VaidAi.git",
  },
  {
    title: "SENTINATIVE",
    description: "AI-Based Mobile Phishing Detection System. Real-time SMS interception and phishing classification.",
    tags: ["React Native", "Kotlin", "SQLite", "Cybersecurity"],
    color: "bg-red-600",
    icon: <Shield className="w-8 h-8" />,
    link: "https://github.com/thevedantt/sentinative.git",
  },
  {
    title: "VIBE MATCHER",
    description: "Semantic Fashion Recommendation Engine interpreting user moods for emotionally aligned style suggestions.",
    tags: ["Python", "Embeddings", "Semantic Search", "Fashion"],
    color: "bg-teal-500",
    icon: <Smile className="w-8 h-8" />,
    link: "https://github.com/thevedantt/VibeMatcher-Nexora-AI.git",
  },
  {
    title: "COMMSPAMM",
    description: "AI-Based Spam & Toxicity Detection Engine using classical ML enhanced with AI-assisted explanations.",
    tags: ["Scikit-learn", "TF-IDF", "Gemini API", "NLP"],
    color: "bg-yellow-600",
    icon: <Lock className="w-8 h-8" />,
    link: "https://github.com/thevedantt/CommSpamm.git",
  },
  {
    title: "CARDIACM",
    description: "AI-Assisted Heart Risk Prediction System predicting disease risk using clinical indicators.",
    tags: ["Python", "Logistic Regression", "Gemini API", "Health"],
    color: "bg-rose-500",
    icon: <Heart className="w-8 h-8" />,
    link: "https://github.com/thevedantt/CardiacM.git",
  },
  {
    title: "GLUCOGUARD AI",
    description: "Intelligent Diabetes Risk Advisor generating personalized lifestyle recommendations using ML.",
    tags: ["Random Forest", "Scikit-learn", "Gemini API", "Health"],
    color: "bg-green-600",
    icon: <Activity className="w-8 h-8" />,
    link: "https://github.com/thevedantt/GlucoGuard-AI.git",
  },
  {
    title: "CINEMIND",
    description: "AI-Powered Movie Discovery Companion suggesting movies via semantic recommendation and planning.",
    tags: ["Flask", "Scikit-learn", "Gemini API", "Entertainment"],
    color: "bg-violet-500",
    icon: <Globe className="w-8 h-8" />,
    link: "https://github.com/thevedantt/CineMind.git",
  },
  {
    title: "SARKASAMAI",
    description: "AI-Based Sarcasm Detection System with contextual explanations for prediction reasoning.",
    tags: ["Naive Bayes", "Scikit-learn", "Gemini API", "NLP"],
    color: "bg-amber-500",
    icon: <MessageSquare className="w-8 h-8" />,
    link: "https://github.com/thevedantt/SarkasamAI.git",
  },
  {
    title: "DIGITREC",
    description: "Handwritten Digit Recognition Engine trained on MNIST with neural network workflows.",
    tags: ["TensorFlow", "Keras", "Deep Learning", "CV"],
    color: "bg-zinc-500",
    icon: <Terminal className="w-8 h-8" />,
    link: "https://github.com/thevedantt/DigitRec.git",
  },
  {
    title: "LANGDETECT",
    description: "NLP-Based Language Detection System predicting text language through supervised pipelines.",
    tags: ["Scikit-learn", "CountVectorizer", "NLP", "ML"],
    color: "bg-indigo-600",
    icon: <Languages className="w-8 h-8" />,
    link: "https://github.com/thevedantt/LangDetect.git",
  },
  {
    title: "AI RECRUITMENT",
    description: "AI-driven recruitment platform for automated candidate screening and intelligent matching.",
    tags: ["NLP", "Automation", "HRTech", "LLM"],
    color: "bg-blue-500",
    icon: <Briefcase className="w-8 h-8" />,
    link: "https://github.com/thevedantt/ai-recruitment-assistant.git",
  },
  {
    title: "SVARA AI",
    description: "Advanced voice-intelligence processing system for real-time conversational analysis.",
    tags: ["Voice AI", "NLP", "Real-time", "Speech"],
    color: "bg-teal-600",
    icon: <Code className="w-8 h-8" />,
    link: "https://github.com/thevedantt/SvaraAI-Internship-Assignment.git",
  },
  {
    title: "ADMYBRAND AI",
    description: "Comprehensive AI advertising suite for automated brand intelligence and marketing workflows.",
    tags: ["AdTech", "Marketing", "Automation", "Intelligence"],
    color: "bg-indigo-600",
    icon: <Layers className="w-8 h-8" />,
    link: "https://github.com/thevedantt/ADmybrand-AI-Suite-.git",
  },
  {
    title: "SHOPSTACK",
    description: "Scalable e-commerce infrastructure with integrated AI-powered shopping experiences.",
    tags: ["E-commerce", "Full-stack", "AI Shopping", "Scalable"],
    color: "bg-orange-600",
    icon: <ShoppingCart className="w-8 h-8" />,
    link: "https://github.com/thevedantt/ShopStack.git",
  },
];

const MISSION_LOGS = [
  {
    role: "AI Engineer & Application Developer",
    company: "FindFake Services · Navi Mumbai",
    period: "Current",
    type: "Experience"
  },
  {
    role: "HackUp 2026 — 2nd Runner-Up",
    company: "Unified AI Cyber Defense Platform",
    period: "2026",
    type: "Achievement"
  },
  {
    role: "SIH 2025 Finalist",
    company: "Innovation-driven AI Systems",
    period: "2025",
    type: "Achievement"
  }
];

const ARSENAL = [
  { category: "Languages", tech: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { category: "Frontend", tech: ["Next.js", "React", "Tailwind", "GSAP", "Three.js"] },
  { category: "Backend", tech: ["FastAPI", "Flask", "Node.js", "REST APIs"] },
  { category: "AI Systems", tech: ["PyTorch", "Transformers", "FAISS", "RAG Pipelines", "Agentic AI"] },
  { category: "Infrastructure", tech: ["PostgreSQL", "Firebase", "Neon", "Vercel", "Railway"] },
];

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("theme-dark");
    } else {
      document.body.classList.remove("theme-dark");
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen relative font-sans selection:bg-yellow-300 overflow-x-hidden transition-colors duration-700 ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      
      {/* Header */}
      <header className={`border-b-4 py-3 px-6 sticky top-0 z-50 transition-colors ${isDark ? 'border-white bg-black/80 backdrop-blur-md' : 'border-black bg-white/80 backdrop-blur-md'}`}>
        <div className="max-w-[1500px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <motion.div 
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              className={`h-10 w-10 md:h-12 md:w-12 rounded-full border-2 overflow-hidden shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all relative ${isDark ? 'border-white shadow-[3px_3px_0px_0px_rgba(255,255,255,0.2)]' : 'border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'}`}
            >
              <Image 
                src="/pfp.jpg" 
                alt="PFP" 
                fill 
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                priority
              />
            </motion.div>
            <motion.h1 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={`text-2xl md:text-3xl font-black italic uppercase tracking-tighter border-2 px-4 py-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${isDark ? 'border-white bg-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] text-red-500' : 'border-black bg-white text-black'}`}
            >
              VEDANT TALEKAR
            </motion.h1>
          </div>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 font-bold uppercase italic text-xs lg:text-sm">
              {["Systems", "Mission Logs", "Tech Arsenal", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className={`hover:underline decoration-4 underline-offset-4 ${isDark ? 'text-white' : 'text-black'}`}>
                  {item}
                </a>
              ))}
            </nav>
            
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`p-2 border-2 transition-all active:scale-95 ${isDark ? 'border-white bg-red-600 text-white' : 'border-black bg-yellow-400 text-black'}`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-[1500px] mx-auto px-6 py-16">
        {/* Tactical Hero Header */}
        <section className="mb-24 mt-4 relative z-20">
          {/* Background HUD Decor */}
          <div className="absolute -top-10 -left-10 opacity-10 pointer-events-none select-none">
            <span className="font-mono text-[10rem] font-black leading-none tracking-tighter">01</span>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative">
            {/* Left Side: Systems Info */}
            <div className="flex flex-col items-start gap-4 relative">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3"
              >
                <div className="h-3 w-3 bg-red-600 animate-pulse rounded-full shadow-[0_0_10px_rgba(220,38,38,1)]"></div>
                <p className="font-mono text-xs uppercase tracking-[0.6em] text-red-600 font-black transition-all duration-500">
                  Live_System_Nexus
                </p>
              </motion.div>
              
              <div className="relative group">
                <motion.h2 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.8] drop-shadow-[0_0_15px_rgba(255,0,0,0.2)]"
                >
                  GOTHAM <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">SYSTEMS</span>
                </motion.h2>
                <div className="absolute -inset-2 bg-red-600/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-4"
              >
                <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 to-transparent"></div>
                <p className="text-lg md:text-xl font-bold max-w-2xl opacity-80 leading-tight transition-all duration-500">
                  A classified archive of intelligent systems, AI ecosystems, and scalable engineering operations built to solve real-world problems through <span className="text-red-500 transition-colors duration-500">modern artificial intelligence</span> and tactical product design.
                </p>
              </motion.div>
              
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="comic-button bg-yellow-400 text-black px-12 py-5 text-3xl mt-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all flex items-center gap-4 group"
              >
                <span>Initiate Access</span>
                <Bolt className="w-8 h-8 group-hover:rotate-12 transition-transform" />
              </motion.button>

              <div className="mt-12 flex items-center gap-8 opacity-30 font-mono text-[0.6rem] tracking-[0.4em] uppercase">
                <div className="flex flex-col">
                  <span>Lat: 40.7128° N</span>
                  <span>Lon: 74.0060° W</span>
                </div>
                <div className="h-8 w-px bg-current"></div>
                <div className="flex flex-col">
                  <span>Status: Operational</span>
                  <span>Core: v2.0.4</span>
                </div>
              </div>
            </div>

            {/* Right Side: Identity Info */}
            <div className="flex flex-col items-end text-right gap-6 relative">
              <div className="absolute -top-12 -right-4 opacity-5 pointer-events-none select-none rotate-12">
                <Shield className="w-64 h-64" />
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col items-end"
              >
                <div className="bg-red-600 text-white px-3 py-0.5 text-[0.6rem] font-black uppercase tracking-[0.3em] mb-2 skew-x-[-12deg]">
                  Classified Dossier
                </div>
                <h3 className="font-mono text-xl uppercase tracking-[0.3em] text-yellow-400 font-black">
                  CASE FILE // VEDANT TALEKAR
                </h3>
                <div className="h-1 w-full bg-gradient-to-l from-yellow-400 to-transparent mt-1"></div>
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-bold max-w-xs opacity-60 leading-relaxed italic transition-all duration-500"
              >
                "Building AI-powered systems, multi-agent infrastructures, and futuristic digital experiences inspired by tactical precision and cinematic engineering."
              </motion.p>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col items-end gap-2 mt-4"
              >
                {[
                  "AI Engineer",
                  "Python Developer",
                  "RAG Engineer",
                  "Full-Stack Architect",
                  "GenAI Builder"
                ].map((role, idx) => (
                  <motion.span 
                    key={role}
                    whileHover={{ x: -10, color: isDark ? '#fff' : '#ef4444' }}
                    className={`bg-zinc-900/5 backdrop-blur-sm px-4 py-1.5 border-r-8 border-red-600 text-xs md:text-sm uppercase tracking-[0.4em] font-black cursor-default transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${isDark ? 'text-zinc-400 bg-zinc-900/50 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]' : 'text-black bg-zinc-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}
                  >
                    {role}
                  </motion.span>
                ))}
              </motion.div>

              <div className="mt-8 flex gap-4 opacity-40">
                <div className="h-1 w-12 bg-red-600"></div>
                <div className="h-1 w-4 bg-zinc-600"></div>
                <div className="h-1 w-4 bg-zinc-600"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Centered Image Hero */}
        <section className="mb-24 -mt-64 md:-mt-96 lg:-mt-[650px]">
          {/* Centered Identity Image - Ultimate Uplift */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center w-full -mt-16 md:-mt-24 lg:-mt-32 relative z-10"
          >
            <div className="max-w-3xl w-full relative h-[450px] md:h-[800px]">
              <Image 
                src="/vedbat1.png" 
                alt="Tactical Identity" 
                fill
                className="object-contain grayscale hover:grayscale-0 transition-all duration-700 contrast-110"
                priority
              />
            </div>
          </motion.div>
        </section>

        {/* Featured Systems */}
        <section id="systems" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h3 className={`text-4xl font-black uppercase italic tracking-tighter ${isDark ? 'text-red-600' : 'text-black'}`}>Featured Systems</h3>
            <div className={`h-1 flex-grow ${isDark ? 'bg-red-600' : 'bg-black'}`}></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="comic-card p-8 flex flex-col gap-4 group"
              >
                <div className={`h-48 w-full border-4 border-black ${project.color} flex items-center justify-center relative overflow-hidden transition-transform group-hover:scale-[1.02]`}>
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(black 1px, transparent 1px)", backgroundSize: "12px 12px" }}></div>
                  <div className="relative z-10 p-4 bg-white border-4 border-black rotate-[5deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    {project.icon}
                  </div>
                </div>
                <h4 className={`text-3xl font-black uppercase italic tracking-tight ${isDark ? 'text-white' : 'text-black'}`}>{project.title}</h4>
                <p className={`text-lg font-bold leading-tight flex-grow opacity-80 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map(tag => (
                    <span key={tag} className={`border-2 px-3 py-1 text-xs font-black uppercase bg-transparent ${isDark ? 'border-red-600 text-red-500' : 'border-black text-black'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-3 mt-6">
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`comic-button w-full text-center flex items-center justify-center gap-2 ${isDark ? 'bg-red-600 text-black' : 'bg-yellow-400 text-black'}`}
                  >
                    <Code className="w-5 h-5" />
                    Access System
                  </a>
                  {project.demo && (
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`comic-button w-full text-center flex items-center justify-center gap-2 ${isDark ? 'bg-white text-black' : 'bg-red-600 text-white'}`}
                    >
                      <Video className="w-5 h-5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Mission Logs */}
        <section id="mission-logs" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h3 className={`text-4xl font-black uppercase italic tracking-tighter ${isDark ? 'text-red-600' : 'text-black'}`}>Mission Logs</h3>
            <div className={`h-1 flex-grow ${isDark ? 'bg-red-600' : 'bg-black'}`}></div>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {MISSION_LOGS.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className={`comic-card p-6 border-l-[12px] transition-colors ${isDark ? 'border-l-red-600 bg-zinc-900 border-white' : 'border-l-black bg-white border-black'}`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                  <div>
                    <span className={`text-xs font-black uppercase px-2 py-0.5 mb-2 inline-block transition-colors ${isDark ? 'bg-red-600 text-black' : 'bg-black text-white'}`}>
                      {log.type} // {log.period}
                    </span>
                    <h5 className={`text-2xl font-black uppercase italic leading-none ${isDark ? 'text-white' : 'text-black'}`}>{log.role}</h5>
                    <p className={`text-lg font-bold mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{log.company}</p>
                  </div>
                  <div className={`h-12 w-12 border-4 flex items-center justify-center font-black italic transition-colors ${isDark ? 'border-red-600 bg-black text-red-500' : 'border-black bg-zinc-100 text-black'}`}>
                    #{i+1}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tech Arsenal */}
        <section id="tech-arsenal" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h3 className={`text-4xl font-black uppercase italic tracking-tighter ${isDark ? 'text-red-600' : 'text-black'}`}>Tech Arsenal</h3>
            <div className={`h-1 flex-grow ${isDark ? 'bg-red-600' : 'bg-black'}`}></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARSENAL.map((group, i) => (
              <div key={i} className={`comic-card p-6 transition-colors ${isDark ? 'bg-zinc-900' : 'bg-zinc-50'}`}>
                <h6 className={`text-xl font-black uppercase italic border-b-4 pb-2 mb-4 transition-colors ${isDark ? 'border-red-600 text-red-500' : 'border-black text-black'}`}>
                  {group.category}
                </h6>
                <div className="flex flex-wrap gap-2">
                  {group.tech.map(t => (
                    <span key={t} className={`px-3 py-1 border-2 font-bold text-sm transition-all cursor-default ${isDark ? 'border-white text-white hover:bg-red-600 hover:text-black' : 'border-black text-black bg-white hover:bg-yellow-300'}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Identity File */}
        <section className={`mb-32 comic-card p-12 relative overflow-hidden transition-colors ${isDark ? 'bg-red-600 text-black' : 'bg-black text-white'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Archive className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <h3 className={`text-3xl font-black uppercase italic mb-6 ${isDark ? 'text-white' : 'text-yellow-400'}`}>IDENTITY FILE</h3>
            <p className="text-2xl md:text-4xl font-black uppercase italic leading-tight mb-8">
              "I don’t just build projects.<br /> I build intelligent systems designed to survive Gotham."
            </p>
            <p className="text-xl font-bold opacity-80 max-w-2xl leading-relaxed">
              Vedant Talekar is an AI-native engineer focused on multi-agent systems, AI infrastructures, autonomous workflows, and cinematic digital experiences inspired by tactical precision and futuristic storytelling.
            </p>
          </div>
        </section>

        {/* Contact Protocol */}
        <section id="contact" className="mb-32">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1">
              <h3 className={`text-5xl font-black uppercase italic tracking-tighter mb-6 ${isDark ? 'text-red-600' : 'text-black'}`}>Contact Protocol</h3>
              <p className={`text-2xl font-bold mb-8 opacity-70 ${isDark ? 'text-white' : 'text-black'}`}>
                Have a mission, collaboration, or AI system in mind?
              </p>
              <div className="flex flex-col gap-4">
                <a href="mailto:vedanttalekar1705@gmail.com" className={`comic-card p-4 flex items-center gap-4 transition-colors ${isDark ? 'bg-zinc-900 hover:bg-red-600 hover:text-black' : 'bg-white hover:bg-zinc-50'}`}>
                  <div className={`p-2 border-2 ${isDark ? 'bg-black border-red-600 text-red-500' : 'bg-zinc-100 border-black'}`}><Bolt className="w-6 h-6" /></div>
                  <div>
                    <span className="text-xs font-black uppercase opacity-50 block">Email</span>
                    <span className="font-black">vedanttalekar1705@gmail.com</span>
                  </div>
                </a>
                <div className="flex gap-4">
                  <a href="https://linkedin.com/in/vedant-talekar-055910208" target="_blank" className={`comic-card flex-1 p-4 flex items-center gap-4 transition-colors ${isDark ? 'bg-zinc-900 hover:bg-red-600 hover:text-black' : 'bg-white hover:bg-zinc-50'}`}>
                    <div className={`p-2 border-2 ${isDark ? 'bg-black border-red-600 text-red-500' : 'bg-zinc-100 border-black'}`}><Activity className="w-6 h-6" /></div>
                    <div>
                      <span className="text-xs font-black uppercase opacity-50 block">LinkedIn</span>
                      <span className="font-black">Vedant Talekar</span>
                    </div>
                  </a>
                  <a href="https://github.com/thevedantt" target="_blank" className={`comic-card flex-1 p-4 flex items-center gap-4 transition-colors ${isDark ? 'bg-zinc-900 hover:bg-red-600 hover:text-black' : 'bg-white hover:bg-zinc-50'}`}>
                    <div className={`p-2 border-2 ${isDark ? 'bg-black border-red-600 text-red-500' : 'bg-zinc-100 border-black'}`}><Code className="w-6 h-6" /></div>
                    <div>
                      <span className="text-xs font-black uppercase opacity-50 block">GitHub</span>
                      <span className="font-black">thevedantt</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="md:w-1/3 flex items-center justify-center">
              <button className={`comic-button h-32 w-full text-2xl rotate-3 ${isDark ? 'bg-red-600' : 'bg-yellow-400'}`}>
                Initiate Contact
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`border-t-4 py-12 px-6 transition-colors relative z-20 ${isDark ? 'border-red-600 bg-black text-white' : 'border-black bg-black text-white'}`}>
        <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h4 className="text-3xl font-black uppercase italic tracking-tighter mb-2">End of Log</h4>
            <div className="font-bold opacity-60 text-sm leading-relaxed">
              <p>© 2026 VEDANT TALEKAR</p>
              <p className={isDark ? 'text-red-500' : ''}>TACTICAL AI OPERATIONS // CLASSIFIED DOSSIER</p>
            </div>
          </div>
          <div className="flex gap-4">
            {[Archive, Code, ArrowUpRight].map((Icon, idx) => (
              <a key={idx} href="#" className={`h-14 w-14 border-4 flex items-center justify-center transition-all hover:translate-y-[-4px] ${isDark ? 'border-red-600 text-red-500 hover:bg-red-600 hover:text-black' : 'border-white text-white hover:bg-white hover:text-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)]'}`}>
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
