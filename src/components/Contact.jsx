import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, Loader2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-32 border-t border-border-subtle bg-bg-surface relative overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-accent-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-[1px] bg-accent-primary" />
            <span className="text-accent-primary font-mono text-sm tracking-widest uppercase">Let's Connect</span>
            <span className="w-10 h-[1px] bg-accent-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight mb-6">
            <span className="text-gradient">Get In Touch.</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-xl mx-auto font-light">
            I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-text-primary mb-8">Contact Information</h3>
            <div className="space-y-6">
              <a
                href="mailto:nasimudheent22@gmail.com"
                className="flex items-center gap-4 text-text-secondary hover:text-accent-primary transition-colors text-lg group"
              >
                <div className="p-4 bg-white/[0.03] rounded-2xl text-accent-primary border border-white/[0.05] group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                nasimudheent22@gmail.com
              </a>
              <a
                href="tel:+918547636667"
                className="flex items-center gap-4 text-text-secondary hover:text-accent-primary transition-colors text-lg group"
              >
                <div className="p-4 bg-white/[0.03] rounded-2xl text-accent-primary border border-white/[0.05] group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                +91 85476 36667
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 glass-panel p-8 rounded-3xl">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/50 transition-all text-text-primary placeholder:text-text-secondary/50"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/50 transition-all text-text-primary placeholder:text-text-secondary/50"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/50 transition-all resize-none text-text-primary placeholder:text-text-secondary/50"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 rounded-xl bg-accent-primary text-white font-bold hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
              >
                {status === "loading" ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
              {status === "success" && (
                <p className="text-green-500 text-center text-sm font-medium mt-2">Message sent successfully!</p>
              )}
              {status === "error" && (
                <p className="text-accent-primary text-center text-sm font-medium mt-2">Failed to send message. Please try again.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
      
      <footer className="mt-32 pt-8 pb-8 text-center text-text-secondary text-sm border-t border-border-subtle max-w-6xl mx-auto relative z-10">
        <p>&copy; {new Date().getFullYear()} Nasimudheen T. All rights reserved.</p>
      </footer>
    </section>
  );
}
