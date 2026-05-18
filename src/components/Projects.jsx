import { motion } from "framer-motion";
import { ExternalLink, MonitorPlay, Code, Server, ShieldCheck } from "lucide-react";
import { Github } from "./Icons";

const projects = [
  {
    title: "Enterprise Client Analytics Dashboard",
    category: "Full Stack Application",
    icon: MonitorPlay,
    description: "Architected a highly scalable dashboard providing real-time data visualization and analytics for enterprise clients. Engineered the frontend with Next.js and utilized TanStack Query for optimal server-state management.",
    metrics: [
      { label: "Performance", value: "+40%" },
      { label: "Data Load", value: "<1s" }
    ],
    tech: ["Next.js", "TypeScript", "TanStack Query", "RBAC"],
    github: "#",
    live: "#"
  },
  {
    title: "EZZone Booking Platform",
    category: "High-Concurrency System",
    icon: Server,
    description: "Developed a robust reservation platform engineered to handle high-traffic events without race conditions. Implemented scalable RESTful APIs with Node.js and MongoDB, ensuring ACID-like transaction handling.",
    metrics: [
      { label: "Uptime", value: "99.9%" },
      { label: "Auth", value: "JWT secure" }
    ],
    tech: ["Node.js", "Express", "MongoDB", "React"],
    github: "#",
    live: "#"
  },
  {
    title: "Production Issue Tracker",
    category: "Internal Tooling",
    icon: Code,
    description: "Built a production-grade issue tracking system for cross-functional teams. Solved complex relational data modeling challenges to maintain strict data integrity across issues, assignments, and historical logs.",
    metrics: [
      { label: "Efficiency", value: "+30%" },
      { label: "Sync", value: "Real-time" }
    ],
    tech: ["Express", "MySQL", "React", "State Management"],
    github: "#",
    live: "#"
  },
  {
    title: "Secure Access Portal",
    category: "Security & Workflow",
    icon: ShieldCheck,
    description: "Designed a centralized workflow portal featuring strict Role-Based Access Control (RBAC). Established a clean MVC architecture on the backend, mitigating security risks via custom authorization middleware.",
    metrics: [
      { label: "Security", value: "Tier 1" },
      { label: "Audits", value: "100% Pass" }
    ],
    tech: ["Node.js", "RBAC", "MVC Pattern", "REST API"],
    github: "#",
    live: "#"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 border-t border-border-subtle bg-bg-surface relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-primary/5 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-[1px] bg-accent-primary" />
              <span className="text-accent-primary font-mono text-sm tracking-widest uppercase">Case Studies</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
              <span className="text-gradient">Selected Works.</span>
            </h2>
          </div>
          <p className="text-text-secondary text-lg max-w-md font-light">
            A showcase of complex engineering challenges solved through scalable architecture and modern design.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative rounded-3xl glass-panel glass-panel-hover p-8 sm:p-10 transition-colors duration-500 overflow-hidden flex flex-col h-full"
              >
                {/* Hover Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none" />
                
                {/* Header */}
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-accent-primary group-hover:scale-110 transition-transform duration-500">
                      <Icon size={24} />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-accent-primary uppercase tracking-wider">{project.category}</span>
                      <h3 className="text-2xl font-bold text-text-primary mt-1 group-hover:text-accent-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-text-secondary text-lg leading-relaxed mb-8 flex-grow relative z-10">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex gap-4 mb-8 pb-8 border-b border-border-subtle relative z-10">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-xs text-text-secondary font-medium uppercase tracking-wider mb-1">{metric.label}</span>
                      <span className="text-xl font-bold text-white">{metric.value}</span>
                    </div>
                  ))}
                </div>
                
                {/* Footer (Tech & Links) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto relative z-10">
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <li key={i} className="px-3 py-1 bg-white/[0.03] border border-white/[0.05] rounded-md text-xs font-medium text-text-secondary">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center gap-3">
                    <a href={project.github} className="w-10 h-10 rounded-xl flex items-center justify-center glass-panel glass-panel-hover text-text-secondary hover:text-white transition-all" aria-label="View Source">
                      <Github size={18} />
                    </a>
                    {/* <a href={project.live} className="h-10 px-5 rounded-xl flex items-center gap-2 bg-white text-black text-sm font-semibold hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">
                      Live Demo <ExternalLink size={14} />
                    </a> */}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
