import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, Inbox, Award } from "lucide-react";

interface NavbarProps {
  onOpenAdmin: () => void;
  onOpenConsultation: () => void;
  messageCount: number;
}

export default function Navbar({ onOpenAdmin, onOpenConsultation, messageCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "pricing", label: "Pricing" },
    { id: "why-us", label: "Why Choose Us" },
    { id: "testimonials", label: "Reviews" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active link tracking based on section in viewport
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-slate-950/80 backdrop-blur-md border-b border-blue-500/10 py-3 shadow-lg shadow-blue-950/10"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => scrollToSection("home")}
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  Matiur App Studio
                </span>
                <span className="text-[10px] font-mono text-cyan-500 tracking-widest -mt-1 uppercase">
                  Md Matiur Rahman
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3 py-2 text-xs font-medium font-sans rounded-lg transition-all ${
                    activeSection === link.id
                      ? "text-cyan-400 bg-blue-500/5 border border-cyan-500/10"
                      : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Inbox Trigger for Admin Panel */}
              <button
                onClick={onOpenAdmin}
                className="relative p-2 rounded-xl border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-slate-900 transition-all group"
                title="Admin Inbox Drawer"
              >
                <Inbox className="w-4 h-4" />
                {messageCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-[9px] font-bold text-white shadow shadow-blue-500/40 animate-pulse">
                    {messageCount}
                  </span>
                )}
                <span className="absolute hidden group-hover:block bottom-[-32px] right-0 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 py-1 px-2 rounded whitespace-nowrap shadow-xl">
                  Admin Panel
                </span>
              </button>

              <button
                onClick={onOpenConsultation}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/10 hover:shadow-cyan-400/20 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                AI Project Estimator
              </button>
            </div>

            {/* Mobile Header Buttons */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={onOpenAdmin}
                className="relative p-2 rounded-lg border border-slate-850 bg-slate-900/50 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all"
              >
                <Inbox className="w-4 h-4" />
                {messageCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[9px] font-bold text-white">
                    {messageCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg border border-slate-850 bg-slate-900/50 text-slate-400 hover:text-white hover:border-slate-800 transition-all"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-30 lg:hidden p-4 bg-slate-950/95 backdrop-blur-xl border-b border-slate-900 shadow-2xl flex flex-col gap-2 max-h-[calc(100vh-80px)] overflow-y-auto"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                  activeSection === link.id
                    ? "text-cyan-400 bg-blue-950/40 border border-blue-900/40"
                    : "text-slate-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="h-[1px] bg-slate-900 my-2"></div>

            <button
              onClick={() => {
                setIsOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-center text-sm shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" />
              AI Project Estimator
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
