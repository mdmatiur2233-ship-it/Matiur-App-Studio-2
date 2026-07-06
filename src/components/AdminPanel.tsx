import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Trash2, Eye, EyeOff, CheckCircle, RefreshCw, Calendar, Phone, Mail, FolderGit, DollarSign } from "lucide-react";
import { ContactMessage } from "../types";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onMessageCountChange: (count: number) => void;
}

export default function AdminPanel({ isOpen, onClose, onMessageCountChange }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [viewingMessage, setViewingMessage] = useState<ContactMessage | null>(null);

  const fetchMessages = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/messages");
      const data = await res.json();
      if (data.success) {
        setMessages(data.data);
        const unread = data.data.filter((m: any) => m.status === "unread").length;
        onMessageCountChange(unread);
      }
    } catch (err) {
      console.error("Error fetching admin messages:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && isOpen) {
      fetchMessages();
    }
  }, [isAuthenticated, isOpen]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "Atika@123") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect administrator credential password.");
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this client request inquiry?")) return;

    try {
      const res = await fetch("/api/admin/messages/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      const data = await res.json();
      if (data.success) {
        setMessages(messages.filter((m) => m.id !== id));
        if (viewingMessage?.id === id) setViewingMessage(null);
        
        // Recalculate unread
        const updated = messages.filter((m) => m.id !== id);
        onMessageCountChange(updated.filter((m) => m.status === "unread").length);
      }
    } catch (err) {
      console.error("Error deleting message:", err);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      const res = await fetch("/api/admin/messages/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      const data = await res.json();
      if (data.success) {
        setMessages(messages.map(m => m.id === id ? { ...m, status: "read" } : m));
        const updated = messages.map(m => m.id === id ? { ...m, status: "read" } : m);
        onMessageCountChange(updated.filter((m) => m.status === "unread").length);
      }
    } catch (err) {
      console.error("Error marking message as read:", err);
    }
  };

  const handleViewMessage = (msg: ContactMessage) => {
    setViewingMessage(msg);
    if (msg.status === "unread") {
      handleMarkRead(msg.id);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="admin-modal-overlay" className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm">
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={onClose}></div>

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-2xl h-full bg-slate-900 border-l border-slate-800 flex flex-col shadow-2xl z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Inquiry Manager</h2>
                  <p className="text-xs text-slate-400">Admin Control Panel</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {!isAuthenticated ? (
                /* Authenticated Check Form */
                <div className="max-w-sm mx-auto my-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-950/40 flex items-center justify-center border border-blue-900/30">
                    <Lock className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Administrator Access</h3>
                  <p className="text-sm text-slate-400 mb-6">
                    Enter your administrative master password to view client proposals, leads, and form inputs.
                  </p>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <input
                        type="password"
                        placeholder="Admin Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-center text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600"
                        autoFocus
                      />
                    </div>
                    {error && <p className="text-xs text-red-400 font-medium">{error}</p>}
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 active:scale-95 text-white font-semibold text-sm transition-all"
                    >
                      Authenticate Securely
                    </button>
                  </form>
                  <p className="text-[10px] text-slate-500 mt-6 font-mono">
                    Protected by client-side local session boundaries
                  </p>
                </div>
              ) : viewingMessage ? (
                /* Message Detail View */
                <div className="space-y-6">
                  <button
                    onClick={() => setViewingMessage(null)}
                    className="text-xs text-cyan-400 font-medium hover:underline flex items-center gap-1"
                  >
                    ← Back to Lead Database
                  </button>

                  <div className="bg-slate-950/50 border border-slate-800/80 p-6 rounded-2xl space-y-4">
                    <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">{viewingMessage.name}</h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(viewingMessage.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono ${
                        viewingMessage.status === "unread" ? "bg-cyan-500/10 text-cyan-400" : "bg-slate-800 text-slate-400"
                      }`}>
                        {viewingMessage.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2">
                      <div className="space-y-1">
                        <span className="text-slate-500 text-xs block">Email Address</span>
                        <a href={`mailto:${viewingMessage.email}`} className="text-cyan-400 hover:underline flex items-center gap-1.5 font-medium">
                          <Mail className="w-4 h-4 text-slate-500" />
                          {viewingMessage.email}
                        </a>
                      </div>
                      <div className="space-y-1">
                        <span className="text-slate-500 text-xs block">Phone Number</span>
                        <a href={`tel:${viewingMessage.phone}`} className="text-white hover:underline flex items-center gap-1.5 font-medium">
                          <Phone className="w-4 h-4 text-slate-500" />
                          {viewingMessage.phone}
                        </a>
                      </div>
                      <div className="space-y-1 pt-2">
                        <span className="text-slate-500 text-xs block">Project Category</span>
                        <div className="text-white flex items-center gap-1.5 font-medium">
                          <FolderGit className="w-4 h-4 text-blue-500" />
                          {viewingMessage.projectType}
                        </div>
                      </div>
                      <div className="space-y-1 pt-2">
                        <span className="text-slate-500 text-xs block">Estimated Budget</span>
                        <div className="text-emerald-400 flex items-center gap-1.5 font-bold">
                          <DollarSign className="w-4 h-4 text-slate-500" />
                          {viewingMessage.budget}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60">
                      <span className="text-slate-500 text-xs block mb-2 font-mono uppercase tracking-wider">Project Scope & Guidelines</span>
                      <p className="text-slate-300 text-sm whitespace-pre-line leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-850">
                        {viewingMessage.description}
                      </p>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <a
                        href={`https://wa.me/${viewingMessage.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-center text-white text-xs font-semibold rounded-xl transition-all"
                      >
                        Contact on WhatsApp
                      </a>
                      <button
                        onClick={(e) => handleDelete(viewingMessage.id, e)}
                        className="px-4 bg-red-950/40 hover:bg-red-900/30 text-red-400 rounded-xl transition-all border border-red-900/20 flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Message List View */
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-slate-400 font-mono">
                      FOUND {messages.length} INQUIRIES
                    </span>
                    <button
                      onClick={fetchMessages}
                      className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
                      disabled={isLoading}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
                      Sync Database
                    </button>
                  </div>

                  {messages.length === 0 ? (
                    <div className="text-center py-12 bg-slate-950/20 border border-slate-800/40 rounded-2xl">
                      <CheckCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-sm text-slate-400 font-medium">Inbox is completely clean!</p>
                      <p className="text-xs text-slate-500 mt-1">No project submissions received yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          onClick={() => handleViewMessage(msg)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer text-left group ${
                            msg.status === "unread"
                              ? "bg-slate-850/50 border-blue-500/30 hover:border-blue-500/60"
                              : "bg-slate-950/30 border-slate-850 hover:border-slate-800"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                {msg.name}
                              </h4>
                              {msg.status === "unread" && (
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {new Date(msg.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <p className="text-xs text-slate-400 truncate mb-3">
                            {msg.description}
                          </p>

                          <div className="flex justify-between items-center pt-2 border-t border-slate-900 text-[10px] text-slate-500">
                            <span className="bg-slate-900 px-2 py-0.5 rounded text-blue-400 border border-slate-800/60">
                              {msg.projectType}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="text-emerald-400 font-semibold">{msg.budget}</span>
                              <button
                                onClick={(e) => handleDelete(msg.id, e)}
                                className="p-1 text-slate-500 hover:text-red-400 transition-colors rounded hover:bg-slate-900"
                                title="Delete Lead"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
