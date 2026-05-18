import { motion } from "framer-motion";
import { Briefcase, ArrowRight } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Full Stack Engineer",
      company: "Zaky Soft",
      period: "March 2025 — Present",
      type: "Full-Time",
      responsibilities: [
        "Architected scalable RESTful APIs with Node.js and Express, supporting high-throughput client applications.",
        "Integrated TanStack Query on the frontend, resulting in a 30% performance boost for data fetching and state management.",
        "Developed robust SSR/SSG applications utilizing Next.js for improved SEO and initial load times.",
        "Designed and enforced Role-Based Access Control (RBAC) across applications, mitigating security risks.",
        "Implemented secure authentication and authorization using JWT and OAuth protocols.",
        "Built highly responsive, accessible user interfaces using React and Tailwind CSS."
      ],
      techStack: ["Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"]
    }
  ];

  return (
    <section id="experience" className="py-32 border-t border-border-subtle bg-bg-base relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center gap-3 mb-6">
              <span className="w-10 h-[1px] bg-accent-primary" />
              <span className="text-accent-primary font-mono text-sm tracking-widest uppercase">Career</span>
              <span className="w-10 h-[1px] bg-accent-primary" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight mb-6">
              <span className="text-gradient">Experience.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto font-light">
              My professional journey in architecting and deploying scalable web applications.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-primary via-border-strong to-transparent" />

            <div className="space-y-12">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-8 md:pl-24">
                  {/* Timeline Dot */}
                  <div className="absolute left-[-4px] md:left-[28px] top-2 w-3 h-3 rounded-full bg-bg-base border-2 border-accent-primary ring-4 ring-bg-base" />
                  <div className="glass-panel glass-panel-hover p-8 md:p-10 rounded-3xl transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-text-primary">{exp.role}</h3>
                          <span className="px-3 py-1 rounded-full bg-accent-primary/10 text-accent-primary text-xs font-semibold uppercase tracking-wider hidden sm:inline-block">
                            {exp.type}
                          </span>
                        </div>
                        <h4 className="text-lg text-text-secondary flex items-center gap-2">
                          <Briefcase size={16} />
                          {exp.company}
                        </h4>
                      </div>
                      <div className="text-sm font-mono text-accent-primary bg-accent-primary/5 px-4 py-2 rounded-lg border border-accent-primary/10 self-start">
                        {exp.period}
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {exp.responsibilities.map((item, index) => (
                        <li key={index} className="flex items-start group">
                          <ArrowRight size={16} className="text-accent-primary mr-4 mt-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
                          <span className="text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-6 border-t border-border-subtle">
                      {exp.techStack.map((tech, i) => (
                        <span key={i} className="px-3 py-1 rounded-md bg-white/[0.03] text-text-secondary text-sm font-medium border border-white/[0.05]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
