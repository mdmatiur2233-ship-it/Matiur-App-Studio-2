import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Cpu,
  Globe,
  Palette,
  Database,
  LayoutDashboard,
  ShieldAlert,
  Send,
  TrendingUp,
  Zap,
  DollarSign,
  Heart,
  Lock,
  Sparkles,
  Award,
  Phone,
  Mail,
  ArrowUp,
  Plus,
  Minus,
  Check,
  CheckCircle2,
  MapPin,
  Facebook,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Star,
  ExternalLink,
  MessageSquare
} from "lucide-react";

import { SERVICES_DATA, PROJECTS_DATA, PRICING_DATA, WHY_CHOOSE_US_DATA, TESTIMONIALS_DATA, FAQS_DATA, AGENCY_STATS } from "./data";
import { Service, Project, PricingPlan, Testimonial, FaqItem } from "./types";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import AdminPanel from "./components/AdminPanel";
import AIEstimatorModal from "./components/AIEstimatorModal";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showEstimator, setShowEstimator] = useState(false);
  const [messageCount, setMessageCount] = useState(0);

  // Active portfolio tab filter
  const [portfolioFilter, setPortfolioFilter] = useState<"All" | "Android App" | "AI App" | "Website">("All");

  // Expanded FAQ items index trackers
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Expanded Service details modal/expand index
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // Contact Form States
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactProjectType, setContactProjectType] = useState("Android App Development");
  const [contactBudget, setContactBudget] = useState("$800 - $1,500");
  const [contactDescription, setContactDescription] = useState("");
  const [contactSuccessMessage, setContactSuccessMessage] = useState("");
  const [contactErrorMessage, setContactErrorMessage] = useState("");
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);

  // Newsletter States
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);

  // Back To Top Button visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    // Initial message count query from database
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/admin/messages");
        const data = await res.json();
        if (data.success) {
          const unread = data.data.filter((m: any) => m.status === "unread").length;
          setMessageCount(unread);
        }
      } catch (err) {
        console.warn("Could not query unread messages count.");
      }
    };
    fetchCount();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccessMessage("");
    setContactErrorMessage("");

    if (!contactName.trim() || !contactEmail.trim() || !contactDescription.trim()) {
      setContactErrorMessage("Please fill in all mandatory fields (Name, Email, and Project Description).");
      return;
    }

    setIsContactSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          phone: contactPhone,
          projectType: contactProjectType,
          budget: contactBudget,
          description: contactDescription
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setContactSuccessMessage(data.message);
        // Clear Form inputs
        setContactName("");
        setContactEmail("");
        setContactPhone("");
        setContactDescription("");
        
        // Refresh messages count
        const countRes = await fetch("/api/admin/messages");
        const countData = await countRes.json();
        if (countData.success) {
          setMessageCount(countData.data.filter((m: any) => m.status === "unread").length);
        }
      } else {
        setContactErrorMessage(data.error || "Failed to submit. Please try again.");
      }
    } catch (err) {
      setContactErrorMessage("A server communication error occurred. Please try again.");
    } finally {
      setIsContactSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterSuccess("");
    setNewsletterError("");

    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      setNewsletterError("Please provide a valid email address.");
      return;
    }

    setIsNewsletterSubmitting(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setNewsletterSuccess(data.message);
        setNewsletterEmail("");
      } else {
        setNewsletterError(data.error || "Failed to subscribe. Please try again.");
      }
    } catch (err) {
      setNewsletterError("A server communication error occurred. Please try again.");
    } finally {
      setIsNewsletterSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Android":
        return <Smartphone className="w-6 h-6 text-cyan-400" />;
      case "Cpu":
        return <Cpu className="w-6 h-6 text-blue-400" />;
      case "Globe":
        return <Globe className="w-6 h-6 text-emerald-400" />;
      case "Palette":
        return <Palette className="w-6 h-6 text-purple-400" />;
      case "Database":
        return <Database className="w-6 h-6 text-yellow-400" />;
      case "LayoutDashboard":
        return <LayoutDashboard className="w-6 h-6 text-pink-400" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-6 h-6 text-red-400" />;
      case "Send":
        return <Send className="w-6 h-6 text-blue-500" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6 text-cyan-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (portfolioFilter === "All") return true;
    return project.category === portfolioFilter;
  });

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans overflow-x-hidden antialiased">
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <>
          {/* Header & Sticky Navbar */}
          <Navbar
            onOpenAdmin={() => setShowAdmin(true)}
            onOpenConsultation={() => setShowEstimator(true)}
            messageCount={messageCount}
          />

          {/* BACKGROUND GLOW SHAPES */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden z-0">
            <div className="absolute top-[-100px] left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute top-[100px] right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px]"></div>
          </div>

          {/* PAGE 1: HERO SECTION */}
          <section id="home" className="relative pt-32 pb-20 sm:pb-28 lg:pt-40 lg:pb-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 select-none">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column Text details */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Developer Intro Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                  <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
                  PREMIUM DEVELOPMENT AGENCY
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                  We Build Powerful{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    Android Apps
                  </span>
                  , AI Systems &{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                    Websites
                  </span>
                </h1>

                <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
                  Welcome to <strong className="text-white font-semibold">Matiur App Studio</strong>, founded by lead full-stack developer <strong className="text-white font-semibold">Md Matiur Rahman</strong>. We create breathtaking mobile and smart solutions equipped with fast local storage, state of the art UI/UX designs, and secure server-side AI prompting mechanisms.
                </p>

                {/* Call to Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 active:scale-98 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Start Your Project
                    <Send className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => setShowEstimator(true)}
                    className="px-8 py-4 bg-slate-900 border border-slate-800 hover:border-slate-700 active:scale-98 text-slate-300 hover:text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-cyan-400" />
                    Book Free Consultation
                  </button>
                </div>

                {/* Micro social proof proof indicators */}
                <div className="pt-6 flex flex-wrap items-center gap-6 text-slate-500 border-t border-slate-900">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono text-slate-400">Lifetime Support</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono text-slate-400">100% Secure Code</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono text-slate-400">Google Play publishing</span>
                  </div>
                </div>
              </div>

              {/* Right Column Interactive App Frame mockup & stats */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                {/* Decorative glow shapes */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-cyan-500/5 rounded-full blur-3xl -z-10"></div>

                {/* Floating Stats Dashboard mockup layout */}
                <div className="relative w-full max-w-[380px] bg-slate-900/40 border border-slate-800/80 rounded-[40px] p-6 shadow-2xl backdrop-blur-md">
                  <div className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-600 to-cyan-500 p-3 rounded-2xl shadow-lg shadow-blue-500/20 rotate-6 animate-bounce">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>

                  {/* Header Mock */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">MATIUR_ENGINE_v2.4</span>
                  </div>

                  {/* Simulated App Screen content */}
                  <div className="space-y-4">
                    {/* Device Screen Frame */}
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 text-left space-y-3">
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block">ACTIVE SERVER TELEMETRY</span>
                      <h4 className="text-sm font-bold text-white">SmartKhata AI Dashboard</h4>
                      <div className="h-24 bg-slate-900 rounded-xl border border-slate-850 p-3 flex flex-col justify-between">
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Real-time voice processing</span>
                          <span className="text-cyan-400 animate-pulse">● Connected</span>
                        </div>
                        <div className="w-full bg-slate-950 h-2 rounded overflow-hidden">
                          <div className="w-3/4 h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"></div>
                        </div>
                        <span className="text-xs font-mono font-bold text-white">$1,489.20 Credit ledgered</span>
                      </div>
                    </div>

                    {/* Simple Agency Quick Stats Row */}
                    <div className="grid grid-cols-2 gap-3 text-left">
                      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-850">
                        <span className="text-2xl font-black text-white block">45+</span>
                        <span className="text-[10px] text-slate-400 tracking-tight font-sans">Android Apps Delivered</span>
                      </div>
                      <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-850">
                        <span className="text-2xl font-black text-cyan-400 block">12+</span>
                        <span className="text-[10px] text-slate-400 tracking-tight font-sans">AI Projects Built</span>
                      </div>
                    </div>

                    {/* Developer Card Badge */}
                    <div className="p-3 bg-gradient-to-r from-blue-950/50 to-slate-900 border border-blue-900/20 rounded-2xl flex items-center gap-3 text-left">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex-shrink-0 border border-slate-700 overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                          alt="Md Matiur Rahman"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white">Md Matiur Rahman</h5>
                        <p className="text-[10px] text-slate-400">Founder & Principal Developer</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PAGE 2: ABOUT US */}
          <section id="about" className="relative py-20 bg-slate-950/30 border-t border-slate-900/60 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
                {/* Left Column Image/Aesthetic banner */}
                <div className="lg:col-span-5 relative flex justify-center">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
                  
                  {/* Premium About Card mockup */}
                  <div className="relative w-full max-w-[360px] bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-3xl border border-slate-850 shadow-2xl">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 tracking-widest block uppercase mb-1">
                      OUR CORPORATE PILLARS
                    </span>
                    <h3 className="text-xl font-bold text-white mb-4">Matiur App Studio</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      We operate with absolute transparency and meticulous coding rigor. Every project undergoes automated testing tracks, security auditing, and design polishing before launch.
                    </p>
                    
                    <div className="space-y-3 pt-4 border-t border-slate-900">
                      <div className="flex items-center gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span>Pre-vetted Clean architectures</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span>Secured API credentials routing</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span>Direct client communication</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column Corporate profile details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                    WHO WE ARE
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Crafting High-Converting Apps & Dynamic Digital Ecosystems
                  </h2>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    At <strong className="text-white font-semibold">Matiur App Studio</strong>, we bridge the gap between complex software engineering and beautiful visual presentation. We specialize in developing fast, native and cross-platform <strong className="text-white font-semibold">Android Apps</strong>, sophisticated <strong className="text-white font-semibold">AI Assistant Integrations</strong>, and responsive corporate <strong className="text-white font-semibold">Websites and Admin Dashboards</strong>.
                  </p>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    Founded by industry professional <strong className="text-white font-semibold">Md Matiur Rahman</strong>, our agency is structured to avoid unnecessary corporate overhead and focus 100% on delivery speed, reliable security logic, and pristine dark-mode layouts. We believe your software represents your brand, which is why we do not work with lazy boilerplate, but craft precise codebases with lifelong engineering support.
                  </p>

                  {/* Key Stats Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-900">
                    <div>
                      <span className="text-3xl font-extrabold text-white block">100%</span>
                      <span className="text-xs text-slate-500 uppercase tracking-wide block mt-1">Source Code Ownership</span>
                    </div>
                    <div>
                      <span className="text-3xl font-extrabold text-cyan-400 block">6-Mo</span>
                      <span className="text-xs text-slate-500 uppercase tracking-wide block mt-1">Free Technical Warranty</span>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-3xl font-extrabold text-white block">24/7</span>
                      <span className="text-xs text-slate-500 uppercase tracking-wide block mt-1">Client Consultation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PAGE 3: SERVICES */}
          <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                WHAT WE EXCEL AT
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Our Professional Development Capabilities
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Matiur App Studio designs, builds, tests, and publishes complete digital solutions, optimized for performance, security, and high converting traffic.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {SERVICES_DATA.map((service) => {
                const isExpanded = expandedService === service.id;
                return (
                  <div
                    key={service.id}
                    id={`service-card-${service.id}`}
                    className="p-6 rounded-3xl bg-slate-900/30 border border-slate-850/80 hover:border-slate-800 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                          {renderServiceIcon(service.iconName)}
                        </div>
                        {service.badge && (
                          <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase bg-blue-500/10 text-cyan-400 border border-blue-500/20">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>

                      {/* Expandable Technical Specs Section */}
                      <div className="space-y-2 mb-4">
                        <button
                          onClick={() => setExpandedService(isExpanded ? null : service.id)}
                          className="text-xs text-cyan-400 hover:underline font-medium flex items-center gap-1 cursor-pointer"
                        >
                          {isExpanded ? "Hide Technical Features" : "View Detailed Features"}
                          <span className="text-[10px]">{isExpanded ? "▲" : "▼"}</span>
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.ul
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-1.5 pl-2.5 pt-2 border-t border-slate-900 text-xs text-slate-400 font-mono"
                            >
                              {service.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-1.5">
                                  <span className="text-cyan-500 font-bold">•</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setContactProjectType(service.title);
                        scrollToSection("contact");
                      }}
                      className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold tracking-wider transition-all cursor-pointer"
                    >
                      Inquire About Service
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* PAGE 4: PORTFOLIO */}
          <section id="portfolio" className="relative py-20 bg-slate-950/20 border-t border-b border-slate-900/60 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                  COMPLETED WORK
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Discover Our Case Studies & Portfolio
                </h2>
                <p className="text-slate-400 text-sm sm:text-base">
                  Explore our collection of successful Android apps, serverless AI platform tools, and fully customized corporate responsive dashboards.
                </p>
              </div>

              {/* Portfolio Filter Navigation tabs */}
              <div className="flex justify-center flex-wrap gap-2 mb-10 max-w-md mx-auto">
                {(["All", "Android App", "AI App", "Website"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setPortfolioFilter(filter)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                      portfolioFilter === filter
                        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/10"
                        : "bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    {filter === "All" ? "All Projects" : filter + "s"}
                  </button>
                ))}
              </div>

              {/* Portfolio Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    id={`portfolio-card-${project.id}`}
                    className="bg-slate-900/30 border border-slate-850/80 rounded-3xl overflow-hidden hover:border-slate-800 transition-all flex flex-col group"
                  >
                    {/* Visual Thumb representation */}
                    <div className="h-48 overflow-hidden relative bg-slate-950">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-mono tracking-wider font-bold uppercase bg-slate-950/80 backdrop-blur text-cyan-400 border border-slate-800">
                        {project.category}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title & brief */}
                        <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 text-xs leading-relaxed mb-4 min-h-[48px]">
                          {project.description}
                        </p>

                        {/* Tech stack badging */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-slate-400 border border-slate-850"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Features bullet list */}
                        <div className="space-y-1.5 mb-5 pt-3 border-t border-slate-900">
                          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">
                            Core Features Included
                          </span>
                          {project.features.map((feat, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                              <Check className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setContactDescription(`Hello, I was checking out your portfolio project "${project.title}" (${project.category}) and I am interested in building a similar app...`);
                          scrollToSection("contact");
                        }}
                        className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-850 hover:bg-slate-800 hover:border-slate-700 text-slate-300 text-xs font-semibold tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Request Similar Project
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PAGE 5: PRICING PLANS */}
          <section id="pricing" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                TRANSPARENT VALUE
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Honest and Simple Pricing Packages
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                We accommodate budget considerations for bootstrapped indie developers and enterprise schools. Choose your tier or use the AI Estimator to customize.
              </p>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {PRICING_DATA.map((plan) => (
                <div
                  key={plan.id}
                  id={`pricing-card-${plan.id}`}
                  className={`relative p-6 rounded-3xl bg-gradient-to-b border border-slate-850/80 flex flex-col justify-between transition-all group ${plan.colorClass}`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-6 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1 rounded-full text-[9px] font-bold font-mono tracking-wider text-white shadow shadow-blue-500/25">
                      RECOMMENDED
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="mb-6">
                      <span className="text-xs text-slate-400 font-mono tracking-wider uppercase">
                        {plan.name}
                      </span>
                      <div className="flex items-baseline gap-1 mt-2 mb-1">
                        <span className="text-3xl sm:text-4xl font-black text-white">{plan.price}</span>
                        {plan.period && <span className="text-xs text-slate-500 font-mono">/{plan.period}</span>}
                      </div>
                      <p className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                        Est. Delivery: {plan.deliveryTime}
                      </p>
                    </div>

                    <p className="text-slate-400 text-xs leading-relaxed mb-6 border-b border-slate-900 pb-4 min-h-[48px]">
                      {plan.tagline}
                    </p>

                    {/* Features list */}
                    <div className="space-y-3 mb-8">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                        Features Included
                      </span>
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setContactProjectType(`${plan.name} Package`);
                      setContactBudget(plan.price === "Custom" ? "Enterprise / Custom" : plan.price);
                      scrollToSection("contact");
                    }}
                    className={`w-full py-3 rounded-xl font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20 hover:brightness-110"
                        : "bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-300"
                    }`}
                  >
                    Select Plan Scope
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Consultation Promo bar */}
            <div className="mt-12 p-6 bg-slate-900/30 border border-slate-850/80 rounded-3xl max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  Have a highly customized App or SaaS Idea?
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Run our AI estimation wizard to build a tailored system design architecture and pricing proposal.
                </p>
              </div>
              <button
                onClick={() => setShowEstimator(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl text-xs font-bold shadow transition-all cursor-pointer whitespace-nowrap"
              >
                Use AI Estimator
              </button>
            </div>
          </section>

          {/* PAGE 6: WHY CHOOSE US */}
          <section id="why-us" className="relative py-20 bg-slate-950/20 border-t border-slate-900/60 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                  WHY US
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  High-converting Standards for App Success
                </h2>
                <p className="text-slate-400 text-sm sm:text-base">
                  Matiur App Studio is engineered around delivery efficiency, absolute layout precision, and resilient code architectures.
                </p>
              </div>

              {/* 6 Grid Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                {WHY_CHOOSE_US_DATA.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-slate-900/30 border border-slate-850/80 hover:border-slate-800 transition-all flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-cyan-400 flex-shrink-0">
                      {item.iconName === "Zap" && <Zap className="w-5 h-5 text-cyan-400" />}
                      {item.iconName === "Palette" && <Palette className="w-5 h-5 text-blue-400" />}
                      {item.iconName === "DollarSign" && <DollarSign className="w-5 h-5 text-emerald-400" />}
                      {item.iconName === "Heart" && <Heart className="w-5 h-5 text-red-400" />}
                      {item.iconName === "Sparkles" && <Sparkles className="w-5 h-5 text-purple-400" />}
                      {item.iconName === "Lock" && <Lock className="w-5 h-5 text-yellow-400" />}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                        {item.title}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PAGE 7: TESTIMONIALS */}
          <section id="testimonials" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                CLIENT SATISFACTION
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Trusted by Clients Worldwide
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Read how we engineered tailored systems that scaled performance and resolved critical client deadlines.
              </p>
            </div>

            {/* Testimonial Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {TESTIMONIALS_DATA.map((test) => (
                <div
                  key={test.id}
                  className="p-6 rounded-3xl bg-slate-900/30 border border-slate-850/80 hover:border-slate-800 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                      ))}
                    </div>

                    <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                      "{test.content}"
                    </p>
                  </div>

                  {/* Profile designation */}
                  <div className="flex items-center gap-3 pt-6 border-t border-slate-900 mt-6">
                    <div className="w-10 h-10 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
                      <img src={test.avatar} alt={test.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{test.name}</h4>
                      <p className="text-[10px] text-slate-500">{test.role} at <strong className="text-slate-400 font-semibold">{test.company}</strong></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PAGE 8: FAQ ACCORDION */}
          <section id="faq" className="relative py-20 bg-slate-950/20 border-t border-b border-slate-900/60 scroll-mt-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                  HAVE QUESTIONS?
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-slate-400 text-sm">
                  Everything you need to know about app development prices, source code ownership, Play Store policies, and support workflows.
                </p>
              </div>

              {/* Accordion List */}
              <div className="space-y-3 text-left">
                {FAQS_DATA.map((faq) => {
                  const isExpanded = expandedFaq === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="bg-slate-900/30 border border-slate-850/80 rounded-2xl overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                        className="w-full p-5 text-left flex items-center justify-between text-white hover:text-cyan-400 transition-colors font-semibold text-sm cursor-pointer select-none"
                      >
                        <span>{faq.question}</span>
                        {isExpanded ? (
                          <Minus className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        ) : (
                          <Plus className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        )}
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-900/50">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PAGE 9: CONTACT FORM & MAP */}
          <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-mono tracking-wide">
                SECURE LEAD GATEWAY
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Let's Build Something Revolutionary
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Ready to take your business metrics to the next level? Submit your project details below. Md Matiur Rahman will review your specifications and reach out within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column Contact details & physical validation */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="bg-slate-900/30 border border-slate-850/80 p-6 rounded-3xl space-y-6 text-left">
                  <h3 className="text-lg font-bold text-white mb-2">Connect Directly</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-cyan-400 flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] block font-mono">EMAIL ADDRESS</span>
                        <a href="mailto:mdmatiur2233@gmail.com" className="text-slate-200 hover:text-cyan-400 text-xs sm:text-sm font-semibold transition-colors">
                          mdmatiur2233@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-emerald-400 flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] block font-mono">PHONE / WHATSAPP</span>
                        <a href="tel:+917739184465" className="text-slate-200 hover:text-cyan-400 text-xs sm:text-sm font-semibold transition-colors">
                          +91 77391 84465
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-blue-400 flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] block font-mono">HEADQUARTERS</span>
                        <span className="text-slate-200 text-xs sm:text-sm font-semibold">
                          Dhaka, Bangladesh
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps Embed for validation */}
                <div className="bg-slate-900/30 border border-slate-850/80 p-3 rounded-3xl overflow-hidden h-60 flex-1 relative shadow-inner">
                  <iframe
                    title="Matiur App Studio HQ Map"
                    src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d58430.4191395562!2d90.35471965551225!3d23.75080511874221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbd1ca64ab!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1720100000000!5m2!1sen!2sus"
                    className="w-full h-full rounded-2xl border-0 opacity-80 hover:opacity-100 transition-opacity"
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              {/* Right Column Interactive input validated form */}
              <div className="lg:col-span-7 bg-slate-900/30 border border-slate-850/80 p-6 sm:p-8 rounded-3xl text-left">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="user-name" className="text-xs text-slate-300 font-medium">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="user-name"
                        type="text"
                        placeholder="e.g. Nabil Ahmed"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="user-email" className="text-xs text-slate-300 font-medium">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="user-email"
                        type="email"
                        placeholder="e.g. nabil@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="user-phone" className="text-xs text-slate-300 font-medium">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="user-phone"
                        type="tel"
                        placeholder="e.g. +88017000000"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Project Category */}
                    <div className="space-y-1.5">
                      <label htmlFor="user-project" className="text-xs text-slate-300 font-medium">
                        Select Project Type
                      </label>
                      <select
                        id="user-project"
                        value={contactProjectType}
                        onChange={(e) => setContactProjectType(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-colors"
                      >
                        <option value="Android App Development">Android App Development</option>
                        <option value="AI App Development">AI App Development</option>
                        <option value="Website Development">Website Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Custom Database Suite">Custom Database Suite</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div className="space-y-1.5">
                    <label htmlFor="user-budget" className="text-xs text-slate-300 font-medium">
                      Estimated Project Budget Tier
                    </label>
                    <select
                      id="user-budget"
                      value={contactBudget}
                      onChange={(e) => setContactBudget(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="Starter Tier ($499 - $800)">Starter Tier ($499 - $800)</option>
                      <option value="Business Tier ($800 - $1,500)">Business Suite ($800 - $1,500)</option>
                      <option value="Premium AI App ($1,499+)">Premium AI App ($1,499+)</option>
                      <option value="Enterprise ERP (Custom)">Enterprise (Custom / Negotiable)</option>
                    </select>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1.5">
                    <label htmlFor="user-desc" className="text-xs text-slate-300 font-medium">
                      Describe your App Idea & Specifications <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="user-desc"
                      rows={4}
                      placeholder="e.g. I need a native Android Kotlin application with offline Room caching and Firebase signups. The admin should view statistics logs easily."
                      value={contactDescription}
                      onChange={(e) => setContactDescription(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-colors resize-none"
                      required
                    ></textarea>
                  </div>

                  {/* Submit Feedback Notifications */}
                  {contactSuccessMessage && (
                    <div className="p-4 bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 text-xs sm:text-sm rounded-xl flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
                      <span>{contactSuccessMessage}</span>
                    </div>
                  )}

                  {contactErrorMessage && (
                    <div className="p-4 bg-red-950/40 border border-red-900/30 text-red-400 text-xs sm:text-sm rounded-xl">
                      {contactErrorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isContactSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-bold text-sm tracking-wide shadow-lg shadow-blue-500/10 hover:shadow-cyan-400/20 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isContactSubmitting ? "Submitting Inquiry secure..." : "Submit Secure Project Inquiry"}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* NEWSLETTER SUBSCRIPTION BAR */}
          <section className="relative py-12 px-4 sm:px-6 lg:px-8 bg-slate-900/40 border-t border-slate-900 max-w-7xl mx-auto rounded-3xl my-12 text-center select-none overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="max-w-2xl mx-auto space-y-4 relative z-10">
              <h3 className="text-lg sm:text-xl font-bold text-white">Subscribe to AppNova Insights</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Join our private email newsletter list. Get technical reports on Android SDK releases, custom Play Store ASO tips, and security guidelines compiled by Md Matiur Rahman.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
                <input
                  type="email"
                  placeholder="Your primary email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl text-xs sm:text-sm focus:outline-none text-white transition-all placeholder:text-slate-600"
                  required
                />
                <button
                  type="submit"
                  disabled={isNewsletterSubmitting}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold transition-all hover:brightness-110 cursor-pointer active:scale-95 whitespace-nowrap"
                >
                  {isNewsletterSubmitting ? "Subscribing..." : "Join Newsletter"}
                </button>
              </form>

              {newsletterSuccess && (
                <p className="text-xs text-emerald-400 mt-2 font-medium">{newsletterSuccess}</p>
              )}
              {newsletterError && (
                <p className="text-xs text-red-400 mt-2 font-medium">{newsletterError}</p>
              )}
            </div>
          </section>

          {/* FLOATING ACTION UTILITY BUTTONS */}
          <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/917739184465?text=Hi%20Matiur%20App%20Studio!%20I%20have%20an%20app%20development%20idea%20and%20want%20to%20consult."
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center group relative border border-emerald-500/20"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
              <span className="absolute right-12 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 py-1 px-2 rounded hidden group-hover:block shadow-xl whitespace-nowrap">
                WhatsApp Chat Support
              </span>
            </a>

            {/* Direct Phone Call */}
            <a
              href="tel:+917739184465"
              className="p-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center group relative"
              title="Direct Telephone Consult"
            >
              <Phone className="w-5 h-5" />
              <span className="absolute right-12 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 py-1 px-2 rounded hidden group-hover:block shadow-xl whitespace-nowrap">
                Call +91 77391 84465
              </span>
            </a>

            {/* Email Launcher */}
            <a
              href="mailto:mdmatiur2233@gmail.com?subject=Project%20Inquiry%20-%20Matiur%20App%20Studio"
              className="p-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center group relative"
              title="Compose Email Letter"
            >
              <Mail className="w-5 h-5" />
              <span className="absolute right-12 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 py-1 px-2 rounded hidden group-hover:block shadow-xl whitespace-nowrap">
                Email mdmatiur2233@gmail.com
              </span>
            </a>

            {/* Back to top scroll button */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="p-3.5 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-full shadow-lg shadow-blue-500/25 hover:scale-105 transition-all flex items-center justify-center group cursor-pointer"
                  title="Scroll to Peak"
                >
                  <ArrowUp className="w-5 h-5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* PAGE 11: FOOTER */}
          <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 select-none">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-900 text-left">
                {/* Brand overview col */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 shadow">
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                      </div>
                    </div>
                    <span className="text-base font-bold text-white tracking-tight">Matiur App Studio</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
                    We construct professional full-stack applications, interactive dashboards, native Android systems, and intelligence-driven services engineered securely.
                  </p>

                  {/* Social icons */}
                  <div className="flex gap-3 pt-2">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 border border-slate-850 text-slate-400 hover:text-white rounded-lg transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 border border-slate-850 text-slate-400 hover:text-white rounded-lg transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 border border-slate-850 text-slate-400 hover:text-white rounded-lg transition-colors">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 border border-slate-850 text-slate-400 hover:text-white rounded-lg transition-colors">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 border border-slate-850 text-slate-400 hover:text-white rounded-lg transition-colors">
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Services list col */}
                <div className="lg:col-span-3 space-y-4">
                  <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono">Our Capability Services</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                    {SERVICES_DATA.slice(0, 5).map((srv) => (
                      <li key={srv.id}>
                        <button
                          onClick={() => {
                            const elem = document.getElementById(`service-card-${srv.id}`);
                            if (elem) {
                              setExpandedService(srv.id);
                              scrollToSection("services");
                            }
                          }}
                          className="hover:text-cyan-400 transition-colors text-left"
                        >
                          {srv.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Navigation links col */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono">Quick Navigation</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                    <li>
                      <button onClick={() => scrollToSection("home")} className="hover:text-cyan-400 transition-colors">
                        Home Overview
                      </button>
                    </li>
                    <li>
                      <button onClick={() => scrollToSection("about")} className="hover:text-cyan-400 transition-colors">
                        Our Story
                      </button>
                    </li>
                    <li>
                      <button onClick={() => scrollToSection("portfolio")} className="hover:text-cyan-400 transition-colors">
                        Client Portfolio
                      </button>
                    </li>
                    <li>
                      <button onClick={() => scrollToSection("pricing")} className="hover:text-cyan-400 transition-colors">
                        Pricing Packages
                      </button>
                    </li>
                    <li>
                      <button onClick={() => scrollToSection("faq")} className="hover:text-cyan-400 transition-colors">
                        FAQ Accordion
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Secure control credentials indicator col */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono">Agency Admin</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Access submitted client requirements and messages database secure with access control credentials.
                  </p>
                  <button
                    onClick={() => setShowAdmin(true)}
                    className="w-full py-2 bg-slate-900 border border-slate-850 hover:border-slate-800 text-xs text-slate-400 hover:text-white rounded-xl transition-all font-mono"
                  >
                    Open Admin Control
                  </button>
                </div>
              </div>

              {/* Bottom Copyright and credits */}
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center">
                <p>© {new Date().getFullYear()} Matiur App Studio. All rights reserved.</p>
                <p className="flex items-center gap-1">
                  Designed & Developed with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" /> by 
                  <strong className="text-slate-300 font-semibold">Md Matiur Rahman</strong>
                </p>
              </div>
            </div>
          </footer>

          {/* PORTALS & SLIDEOUT DRAWERS */}
          {/* Admin Panel Drawer */}
          <AdminPanel
            isOpen={showAdmin}
            onClose={() => setShowAdmin(false)}
            onMessageCountChange={(count) => setMessageCount(count)}
          />

          {/* AI Blueprint Estimator Modal */}
          <AIEstimatorModal
            isOpen={showEstimator}
            onClose={() => setShowEstimator(false)}
          />
        </>
      )}
    </div>
  );
}
