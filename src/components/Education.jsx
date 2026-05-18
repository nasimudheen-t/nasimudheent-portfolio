import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-32 border-t border-border-subtle bg-bg-surface relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-3 mb-6">
              <span className="w-10 h-[1px] bg-accent-primary" />
              <span className="text-accent-primary font-mono text-sm tracking-widest uppercase">Academics</span>
              <span className="w-10 h-[1px] bg-accent-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight mb-4">
              <span className="text-gradient">Education.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto font-light">
              My academic background and qualifications.
            </p>
          </div>

          <div className="glass-panel glass-panel-hover p-8 md:p-10 rounded-3xl flex flex-col md:flex-row md:items-center justify-between transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="mt-1 p-4 bg-white/[0.03] rounded-xl text-accent-primary border border-white/[0.05] hidden sm:block">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">Bachelor of Computer Applications</h3>
                <h4 className="text-text-secondary text-lg font-medium">University of Calicut</h4>
              </div>
            </div>
            <div className="mt-6 md:mt-0 px-4 py-2 rounded-lg bg-accent-primary/5 border border-accent-primary/10 text-sm font-mono font-medium text-accent-primary uppercase tracking-wider pl-4 sm:pl-20 md:pl-4 self-start md:self-center">
              2021 — 2024
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
