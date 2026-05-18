import React, { useState, useEffect, memo } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = memo(() => {
  const [active, setActive] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let timeoutId;
    const handleScroll = () => {
      if (timeoutId) return;
      timeoutId = setTimeout(() => {
        setIsScrolled(window.scrollY > 20);
        timeoutId = null;
      }, 50); // 50ms throttle
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "translate-y-0 bg-black/80 backdrop-blur-xl border-b border-white/[0.05] py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "-translate-y-full opacity-0"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="text-2xl font-black tracking-tight text-white flex items-center gap-1 group">
          NT<span className="text-accent-primary group-hover:scale-125 transition-transform duration-300 inline-block">.</span>
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActive(link.name)}
              className={`text-sm font-semibold transition-colors relative pb-1 ${
                active === link.name ? "text-white" : "text-text-secondary hover:text-white"
              }`}
            >
              {link.name}
              {active === link.name && (
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-accent-primary transform-gpu rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]"></span>
              )}
            </a>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/[0.05] shadow-2xl py-6 px-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setActive(link.name);
                setIsMobileMenuOpen(false);
              }}
              className={`text-lg font-bold transition-colors ${
                active === link.name ? "text-accent-primary" : "text-white/70 hover:text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
});

export default Navbar;
