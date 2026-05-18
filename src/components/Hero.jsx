import { motion } from "framer-motion";
import { Mail, ArrowRight, ChevronDown, Terminal, Code2 } from "lucide-react";
import { Github, Linkedin, Instagram } from "./Icons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-bg-base overflow-hidden flex items-center pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
        
        {/* Left Content */}
        <div className="w-full lg:w-[55%] flex flex-col items-start pt-10 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Available for new opportunities</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-black tracking-tight text-text-primary leading-[1.1] mb-6">
              Full Stack <br />
              <span className="text-gradient">Engineer</span>
              <span className="text-accent-primary">.</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-xl font-light mb-10">
              I am <strong className="text-text-primary font-medium">Nasimudheen</strong>. Architecting scalable web applications and enterprise-grade interfaces. I bridge the gap between complex backend logic and seamless user experiences to drive business growth.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-14">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="px-8 py-4 bg-white text-black text-sm font-semibold rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all flex items-center gap-2 group"
              >
                View Selected Works
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/cv/Nasimudheen_T.pdf"
                download="Nasimudheen_T.pdf"
                className="px-8 py-4 glass-panel glass-panel-hover text-white text-sm font-semibold rounded-xl transition-all"
              >
                Download Resume
              </motion.a>
            </div>

            {/* Socials & Tech Stack preview */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-12 pt-8 border-t border-border-subtle">
              <div className="flex items-center gap-4">
                <span className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Connect</span>
                <div className="flex gap-3">
                  {[
                    { icon: Github, href: "https://github.com/nasimudheen-t" },
                    { icon: Linkedin, href: "https://www.linkedin.com/in/nasimudheen-t/" },
                    { icon: Mail, href: "https://mail.google.com/mail/?view=cm&to=nasimudheent22@gmail.com" }
                  ].map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-secondary hover:text-white hover:border-white/20 transition-colors"
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="hidden sm:block w-px h-10 bg-border-subtle"></div>

              <div className="flex items-center gap-4">
                <span className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Core Stack</span>
                <div className="flex gap-3">
                  {['React', 'Next.js', 'Node.js', 'MongoDB'].map((tech, i) => (
                    <span key={i} className="text-sm font-medium text-text-secondary">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Content - Abstract Visual/Code Window */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end relative hidden md:flex">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-[500px]"
          >
            {/* Main Editor Window */}
            <div className="w-full rounded-2xl glass-panel border-border-subtle overflow-hidden shadow-2xl relative z-10 backdrop-blur-xl bg-black/40">
              {/* Window Header */}
              <div className="h-12 border-b border-border-subtle flex items-center px-4 gap-2 bg-white/[0.02]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="mx-auto flex items-center gap-2 text-xs text-text-secondary font-mono">
                  <Terminal size={12} />
                  developer.ts
                </div>
              </div>
              
              {/* Code Content */}
              <div className="p-6 font-mono text-sm sm:text-base text-text-secondary overflow-hidden">
                <div className="flex mb-1">
                  <span className="w-8 text-border-subtle select-none">1</span>
                  <span className="text-[#c678dd]">const</span> <span className="text-[#e5c07b] ml-2">developer</span> <span className="text-[#56b6c2] ml-2">=</span> <span className="text-[#e5c07b] ml-2">{`{`}</span>
                </div>
                <div className="flex mb-1">
                  <span className="w-8 text-border-subtle select-none">2</span>
                  <span className="text-text-primary ml-4">name:</span> <span className="text-[#98c379] ml-2">'Nasimudheen T'</span>,
                </div>
                <div className="flex mb-1">
                  <span className="w-8 text-border-subtle select-none">3</span>
                  <span className="text-text-primary ml-4">role:</span> <span className="text-[#98c379] ml-2">'Full Stack Engineer'</span>,
                </div>
                <div className="flex mb-1">
                  <span className="w-8 text-border-subtle select-none">4</span>
                  <span className="text-text-primary ml-4">skills:</span> <span className="text-[#e5c07b] ml-2">['React', 'Next.js', 'Node.js']</span>,
                </div>
                <div className="flex mb-1">
                  <span className="w-8 text-border-subtle select-none">5</span>
                  <span className="text-text-primary ml-4">passion:</span> <span className="text-[#98c379] ml-2">'Building Scalable Systems'</span>
                </div>
                <div className="flex mb-1">
                  <span className="w-8 text-border-subtle select-none">6</span>
                  <span className="text-[#e5c07b]">{'}'}</span><span className="text-text-primary">;</span>
                </div>
                <div className="flex mb-1 mt-4">
                  <span className="w-8 text-border-subtle select-none">7</span>
                  <span className="text-[#c678dd]">export default</span> <span className="text-[#e5c07b] ml-2">developer</span>;
                </div>
                
                {/* Blinking cursor */}
                <motion.div 
                  animate={{ opacity: [1, 0] }} 
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-2 h-4 bg-accent-primary mt-2 ml-8"
                />
              </div>
            </div>

            {/* Decorative elements behind */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-primary/20 rounded-full blur-[40px] z-0" />
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-10 bottom-10 z-20 glass-panel px-4 py-3 rounded-xl flex items-center gap-3 border-border-subtle bg-black/60 backdrop-blur-xl"
            >
              <div className="w-10 h-10 rounded-full bg-accent-primary/10 flex items-center justify-center text-accent-primary">
                <Code2 size={20} />
              </div>
              <div>
                <p className="text-xs text-text-secondary font-medium">Experience</p>
                <p className="text-sm text-white font-bold">1+ Years Full-Time</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary hidden md:flex"
      >
        <span className="text-[10px] uppercase tracking-[3px] font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
