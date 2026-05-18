import React, { memo } from "react";
import { motion } from "framer-motion";

const About = memo(() => {
  const stats = [
    { value: "10+", label: "Projects Completed" },
    { value: "1+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "24/7", label: "Commitment" }
  ];

  return (
    <section id="about" className="py-32 border-t border-border-subtle relative overflow-hidden bg-bg-surface">
      {/* Background accents */}
      <div className="absolute -left-32 top-32 w-[600px] h-[600px] bg-accent-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-center"
        >
          {/* Left Side: Photo Frame */}
          <div className="relative w-full max-w-md mx-auto lg:mx-0">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass-panel relative z-10">
              <img 
                src="/images/about.jpg" 
                alt="Nasimudheen working" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Decorative Offset Frame */}
            <div className="absolute top-6 -right-6 bottom-6 -left-6 border border-border-strong rounded-3xl -z-10 bg-bg-base/50" />
            
            {/* Overlay Badge */}
            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 glass-panel p-5 rounded-2xl border-border-subtle bg-black/80 backdrop-blur-xl shadow-2xl"
            >
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-white mb-1">
                100%
              </div>
              <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Success Rate
              </div>
            </motion.div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-[1px] bg-accent-primary" />
              <span className="text-accent-primary font-mono text-sm tracking-widest uppercase">About Me</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-8 tracking-tight leading-[1.1]">
              Architecting <br className="hidden sm:block" />
              <span className="text-gradient">Digital Solutions.</span>
            </h2>
            
            <div className="text-text-secondary text-lg leading-relaxed mb-12 space-y-6 font-light">
              <p>
                As a Full Stack Engineer, I specialize in building robust backend architectures and elegant user interfaces. I focus on delivering high-performance, scalable applications that solve real-world business challenges.
              </p>
              <p>
                From engineering resilient RESTful APIs and optimizing database schemas, to crafting responsive, state-driven frontends with React and Next.js, I take ownership of the entire product lifecycle. I ensure clean code, maintainability, and seamless user experiences.
              </p>
              <p>
                I thrive in environments that demand problem-solving and innovation. I continuously adopt modern web architecture practices to build applications that don't just work—they excel and scale.
              </p>
            </div>

            {/* Premium Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-4">
              {stats.map((stat, index) => (
                <div key={index} className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-center items-start group">
                  <span className="text-3xl font-bold text-white mb-2 group-hover:text-accent-primary transition-colors">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-text-secondary tracking-wide leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default About;
