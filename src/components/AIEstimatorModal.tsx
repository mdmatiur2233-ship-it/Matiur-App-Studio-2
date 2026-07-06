import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, AlertCircle, RefreshCw, Cpu, Smartphone, Globe, CheckSquare, Square } from "lucide-react";

interface AIEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIEstimatorModal({ isOpen, onClose }: AIEstimatorModalProps) {
  const [projectName, setProjectName] = useState("");
  const [industry, setIndustry] = useState("Technology & Startups");
  const [platform, setPlatform] = useState("Android App");
  const [budget, setBudget] = useState("$800 - $1,500");
  const [description, setDescription] = useState("");
  const [extraFeatures, setExtraFeatures] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [estimationResult, setEstimationResult] = useState<string | null>(null);
  const [error, setError] = useState("");

  const industriesList = [
    "Technology & Startups",
    "Finance & E-commerce",
    "Education & School ERP",
    "Healthcare & Gym/Fitness",
    "Entertainment & Short Video",
    "Food & Restaurants",
    "Other Business Solution"
  ];

  const platformsList = [
    "Android App (Kotlin)",
    "AI App (Gemini/Web Integration)",
    "Modern Responsive Website",
    "Cross-Platform App (Flutter)",
    "Full-Stack ERP Dashboard & Website"
  ];

  const budgetList = [
    "Starter Tier ($499 - $800)",
    "Business Tier ($800 - $1,500)",
    "Enterprise / Complex (Custom)"
  ];

  const extraFeaturesList = [
    "Firebase Firestore Database",
    "Secure Google/Email Auth",
    "Gemini LLM Intelligent Prompting",
    "Google Maps Platform SDK",
    "Push Notifications (FCM)",
    "Play Store Publishing Support",
    "Play Store Optimization (ASO)",
    "Admin Control Panel Hub"
  ];

  const toggleFeature = (feat: string) => {
    if (extraFeatures.includes(feat)) {
      setExtraFeatures(extraFeatures.filter(f => f !== feat));
    } else {
      setExtraFeatures([...extraFeatures, feat]);
    }
  };

  const handleEstimateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || description.trim().length < 15) {
      setError("Please describe your project idea in at least 15 characters so Gemini can estimate accurately.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setEstimationResult(null);

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: projectName,
          industry,
          platform,
          budget,
          description,
          extraFeatures
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setEstimationResult(data.text);
      } else {
        setError(data.error || "Failed to generate estimation. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected server communication issue occurred. Please check your connectivity.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setProjectName("");
    setIndustry("Technology & Startups");
    setPlatform("Android App");
    setBudget("$800 - $1,500");
    setDescription("");
    setExtraFeatures([]);
    setEstimationResult(null);
    setError("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="estimator-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto">
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={onClose}></div>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col my-8 max-h-[85vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-blue-500/10">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    AI Project Blueprint & Cost Estimator
                    <span className="px-2 py-0.5 rounded-full text-[9px] bg-cyan-500/10 text-cyan-400 font-mono tracking-wider uppercase">
                      Powered by Gemini
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400">Get an instant technical recommendation & pricing roadmap in 10 seconds.</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Container */}
            <div className="flex-1 overflow-y-auto p-6 lg:p-8">
              {estimationResult ? (
                /* Gemini Rendered Blueprint Proposal */
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-[10px] text-cyan-400 font-mono tracking-wider uppercase">
                        PROPOSAL PREPARED FOR YOU
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">
                        {projectName || "Your Digital Solution Blueprint"}
                      </h3>
                    </div>
                    <button
                      onClick={resetForm}
                      className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl transition-all flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Estimate New Idea
                    </button>
                  </div>

                  {/* Render Markdown Response elegantly */}
                  <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-6 prose prose-invert max-w-none text-slate-300 text-sm space-y-4 font-sans leading-relaxed">
                    {estimationResult.split("\n\n").map((block, bIdx) => {
                      if (block.startsWith("###")) {
                        return (
                          <h4 key={bIdx} className="text-cyan-400 text-base font-bold font-sans mt-6 first:mt-0 flex items-center gap-2 border-b border-slate-850 pb-2">
                            <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                            {block.replace("###", "").trim()}
                          </h4>
                        );
                      }
                      if (block.startsWith("##")) {
                        return (
                          <h4 key={bIdx} className="text-cyan-400 text-base font-bold font-sans mt-6 first:mt-0 flex items-center gap-2 border-b border-slate-850 pb-2">
                            <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                            {block.replace("##", "").trim()}
                          </h4>
                        );
                      }
                      if (block.startsWith("* **") || block.startsWith("- **")) {
                        return (
                          <ul key={bIdx} className="space-y-2.5">
                            {block.split("\n").map((li, lIdx) => (
                              <li key={lIdx} className="flex items-start gap-2.5">
                                <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                                <span>
                                  {li.replace(/^\*|\-/, "").split("**").map((frag, fIdx) => 
                                    fIdx % 2 === 1 ? <strong key={fIdx} className="text-white font-semibold">{frag}</strong> : frag
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      if (block.startsWith("1.") || block.startsWith("2.") || block.startsWith("3.") || block.startsWith("4.") || block.startsWith("5.") || block.startsWith("6.")) {
                        return (
                          <ol key={bIdx} className="space-y-2.5">
                            {block.split("\n").map((li, lIdx) => (
                              <li key={lIdx} className="flex items-start gap-2.5">
                                <span className="text-cyan-400 font-mono text-xs mt-1 flex-shrink-0">{li.match(/^\d+\./)?.[0] || "•"}</span>
                                <span>
                                  {li.replace(/^\d+\./, "").split("**").map((frag, fIdx) => 
                                    fIdx % 2 === 1 ? <strong key={fIdx} className="text-white font-semibold">{frag}</strong> : frag
                                  )}
                                </span>
                              </li>
                            ))}
                          </ol>
                        );
                      }
                      return (
                        <p key={bIdx} className="text-slate-300">
                          {block.split("**").map((frag, fIdx) => 
                            fIdx % 2 === 1 ? <strong key={fIdx} className="text-white font-semibold">{frag}</strong> : frag
                          )}
                        </p>
                      );
                    })}
                  </div>

                  <div className="bg-blue-600/10 border border-blue-500/20 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">Satisfied with this Technical Roadmap?</h4>
                      <p className="text-xs text-slate-400 mt-1">Let Md Matiur Rahman turn this design into real code.</p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/917739184465?text=Hi%20Matiur,%20I%20just%20generated%20a%20project%20blueprint%20for%20${encodeURIComponent(projectName || "my App")}%20on%20your%20website%20and%20want%2520to%20discuss%20the%20development!`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl transition-all text-center"
                      >
                        Consult on WhatsApp
                      </a>
                      <button
                        onClick={() => {
                          onClose();
                          setTimeout(() => {
                            const contactSec = document.getElementById("contact");
                            if (contactSec) contactSec.scrollIntoView({ behavior: "smooth" });
                          }, 100);
                        }}
                        className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-semibold rounded-xl transition-all"
                      >
                        Submit Contact Form
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Estimator Input Form */
                <form onSubmit={handleEstimateSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Project Name */}
                    <div className="space-y-2">
                      <label htmlFor="est-project-name" className="text-xs font-medium text-slate-300 block">
                        Project Name / Title
                      </label>
                      <input
                        id="est-project-name"
                        type="text"
                        placeholder="e.g. My Gym Routine, EduPortal, Voice Ledger"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-sm text-white focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Industry */}
                    <div className="space-y-2">
                      <label htmlFor="est-industry" className="text-xs font-medium text-slate-300 block">
                        Target Industry
                      </label>
                      <select
                        id="est-industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-sm text-white focus:outline-none transition-colors"
                      >
                        {industriesList.map((ind, idx) => (
                          <option key={idx} value={ind}>{ind}</option>
                        ))}
                      </select>
                    </div>

                    {/* Target Platform */}
                    <div className="space-y-2">
                      <label htmlFor="est-platform" className="text-xs font-medium text-slate-300 block">
                        Target Platform Architecture
                      </label>
                      <select
                        id="est-platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-sm text-white focus:outline-none transition-colors"
                      >
                        {platformsList.map((plat, idx) => (
                          <option key={idx} value={plat}>{plat}</option>
                        ))}
                      </select>
                    </div>

                    {/* Desired Budget Tier */}
                    <div className="space-y-2">
                      <label htmlFor="est-budget" className="text-xs font-medium text-slate-300 block">
                        Target Budget Preference
                      </label>
                      <select
                        id="est-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-sm text-white focus:outline-none transition-colors"
                      >
                        {budgetList.map((bud, idx) => (
                          <option key={idx} value={bud}>{bud}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Features Selection checkboxes */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-medium text-slate-300 block">
                      Include Essential Features & Integrations
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {extraFeaturesList.map((feat, idx) => {
                        const isSelected = extraFeatures.includes(feat);
                        return (
                          <div
                            key={idx}
                            onClick={() => toggleFeature(feat)}
                            className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer select-none transition-all ${
                              isSelected
                                ? "bg-blue-500/10 border-blue-500/50 text-white"
                                : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-800"
                            }`}
                          >
                            {isSelected ? (
                              <CheckSquare className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-600 flex-shrink-0" />
                            )}
                            <span className="text-xs font-medium">{feat}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Description text area */}
                  <div className="space-y-2">
                    <label htmlFor="est-description" className="text-xs font-medium text-slate-300 block">
                      Describe your App Idea & Requirements <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="est-description"
                      rows={4}
                      placeholder="e.g. I want an Android app for a coffee shop where users can view the drink menu, add items to a cart, order via cash on delivery or stripe, and teachers can login via email/password to track attendance."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-sm text-white focus:outline-none transition-colors placeholder:text-slate-600 resize-none"
                    ></textarea>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-950/40 border border-red-900/30 text-red-400 rounded-xl text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  {/* Form Submission */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-800/60">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-3 text-xs font-semibold text-slate-400 hover:text-white bg-slate-850 hover:bg-slate-800 rounded-xl transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-xs shadow-lg shadow-blue-500/15 hover:shadow-cyan-400/20 hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Gemini AI Architect Estimating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
                          Generate Custom Estimation Blueprint
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
