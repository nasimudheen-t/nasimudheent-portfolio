import { motion } from "framer-motion";
import { Code2, Server, Database, Cloud, Layout, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Engineering",
    icon: Layout,
    skills: [
      { name: "React.js", core: true },
      { name: "Next.js", core: true },
      { name: "TypeScript / ES6+", core: true },
      { name: "State Management", core: false },
      { name: "Performance Optimization", core: false },
      { name: "Tailwind CSS", core: true },
      { name: "Responsive Architecture", core: false }
    ]
  },
  {
    title: "Backend Engineering",
    icon: Server,
    skills: [
      { name: "Node.js", core: true },
      { name: "Express.js", core: true },
      { name: "REST API Design", core: false },
      { name: "Authentication / JWT", core: false },
      { name: "Microservices Concept", core: false }
    ]
  },
  {
    title: "Databases & Storage",
    icon: Database,
    skills: [
      { name: "MongoDB", core: true },
      { name: "MySQL", core: false },
      { name: "Data Modeling", core: false },
      { name: "Query Optimization", core: false },
      { name: "Redis", core: false }
    ]
  },
  {
    title: "System Architecture",
    icon: Code2,
    skills: [
      { name: "MVC Pattern", core: true },
      { name: "RBAC Security", core: false },
      { name: "API Integration", core: false },
      { name: "Caching Strategies", core: false }
    ]
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Git & GitHub", core: true },
      { name: "CI/CD Pipelines", core: false },
      { name: "AWS Fundamentals", core: false },
      { name: "Deployment Strategies", core: false },
      { name: "Docker Basic", core: false }
    ]
  },
  {
    title: "Ecosystem Tools",
    icon: Wrench,
    skills: [
      { name: "TanStack Query", core: true },
      { name: "Framer Motion", core: false },
      { name: "Postman", core: false },
      { name: "Agile / Scrum", core: false }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Skills() {
  return (
    <section id="skills" className="py-32 border-t border-border-subtle bg-bg-base relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-[1px] bg-accent-primary" />
            <span className="text-accent-primary font-mono text-sm tracking-widest uppercase">Expertise</span>
            <span className="w-10 h-[1px] bg-accent-primary" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight mb-6">
            <span className="text-gradient">Technical Arsenal.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto font-light">
            A comprehensive overview of the technologies, architectures, and tools I leverage to build production-ready applications.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-panel glass-panel-hover p-8 rounded-3xl group relative overflow-hidden flex flex-col h-full"
              >
                {/* Subtle gradient hover effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-white/[0.03] rounded-xl text-accent-primary border border-white/[0.05] group-hover:scale-110 group-hover:bg-accent-primary/10 transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                        skill.core
                          ? "bg-accent-primary/10 text-accent-primary border-accent-primary/20"
                          : "bg-white/[0.03] text-text-secondary border-white/[0.05] hover:bg-white/[0.08]"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
