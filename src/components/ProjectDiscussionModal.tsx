"use client";

import React, { useState } from "react";
import { X, Mail, CheckCircle2, ArrowRight, Copy, Check, ExternalLink } from "lucide-react";

interface ProjectDiscussionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

export default function ProjectDiscussionModal({
  isOpen,
  onClose,
  defaultTopic = "Custom Calculator Development",
}: ProjectDiscussionModalProps) {
  const [topic, setTopic] = useState<string>(defaultTopic);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [intendedUsers, setIntendedUsers] = useState<string>("");
  const [problemToSolve, setProblemToSolve] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const plainBody = `Name: ${name || "[Your Name]"}\nEmail: ${email || "[Your Email]"}\n\nProject / Solution Needed: ${topic}\n\nProblem to Solve:\n${problemToSolve || "[Describe the problem]"}\n\nIntended Users:\n${intendedUsers || "[Who will use it]"}\n\nRequirement Details:\n${description || "[Additional details]"}`;
  const subjectText = `Custom Solution Enquiry: ${topic || "Project Discussion"}`;
  const mailtoSubject = encodeURIComponent(subjectText);
  const mailtoBody = encodeURIComponent(plainBody);
  const mailtoLink = `mailto:support@thinktools.in?subject=${mailtoSubject}&body=${mailtoBody}`;
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=support@thinktools.in&su=${mailtoSubject}&body=${mailtoBody}`;

  const handleClose = () => {
    setIsSubmitted(false);
    setSubmitError("");
    setCopied(false);
    onClose();
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(`To: support@thinktools.in\nSubject: ${subjectText}\n\n${plainBody}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "custom-solution",
          name: name.trim(),
          email: email.trim(),
          subject: subjectText,
          message: plainBody,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Could not send enquiry automatically.");
      }
      setIsSubmitted(true);
    } catch (err: unknown) {
      const errorObj = err as { message?: string };
      setSubmitError(errorObj?.message || "Could not send automatically. Please use Open in Gmail or Copy Brief below.");
      setIsSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#172033]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#172033] text-white p-5 sm:p-6 flex items-start justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#B9F36B] text-[#172033] font-bold inline-block mb-1">
              Custom Solution Enquiry
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Discuss Your Requirement
            </h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Tell us what you need to build, who will use it, and what problem it should solve.
            </p>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-7">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                {submitError ? "Enquiry Drafted Successfully" : "Enquiry Sent Successfully"}
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                {submitError ? (
                  submitError
                ) : (
                  <>
                    Thank you! Your project brief has been sent directly to{" "}
                    <strong className="text-slate-900">support@thinktools.in</strong>. We assess every project individually and respond with feasibility, estimated scope, and timeline.
                  </>
                )}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={gmailLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#172033] hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all"
                >
                  <ExternalLink className="w-4 h-4 text-[#B9F36B]" />
                  <span>Open in Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Copied Brief!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-600" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
                <a
                  href={mailtoLink}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Default Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Requirement Category
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172033]/20"
                >
                  <option value="Custom Calculators">Custom Calculators</option>
                  <option value="Business Software & SaaS">Business Software & SaaS</option>
                  <option value="Workflow Automation">Workflow Automation</option>
                  <option value="Digital Product Development">Digital Product Development</option>
                  <option value="Construction Management SaaS Interest">Construction Management SaaS (Register Interest)</option>
                  <option value="WhatsApp Automation Product Interest">WhatsApp Automation Product (Register Interest)</option>
                  <option value="Other Project Requirement">Other Project Requirement</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172033]/20"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172033]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  What problem should this tool or software solve?
                </label>
                <input
                  type="text"
                  placeholder="e.g. Calculate concrete quantities for residential site estimates and generate client quotes"
                  value={problemToSolve}
                  onChange={(e) => setProblemToSolve(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172033]/20"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Who will use it? (Intended Users)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Internal site supervisors, estimators, and contractors"
                  value={intendedUsers}
                  onChange={(e) => setIntendedUsers(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172033]/20"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Additional Scope / Key Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Formulas, inputs, outputs, specific integrations, or existing spreadsheets you want converted..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172033]/20"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-slate-100">
                <a
                  href={gmailLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-600" />
                  <span>Email via Gmail</span>
                </a>

                <a
                  href={`https://wa.me/918838742062?text=${encodeURIComponent(
                    `Hi Thinktools! I'd like to discuss a requirement.\n\n${plainBody}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold transition-colors shadow-xs"
                >
                  <svg
                    className="w-3.5 h-3.5 fill-current shrink-0"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>Via WhatsApp</span>
                </a>

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#172033] hover:bg-slate-800 disabled:opacity-60 text-white font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>{isSending ? "Sending Brief..." : "Submit Brief"}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B9F36B]" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer Note */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-500">
          Projects are assessed individually. Scope, cost, timeline, and dependencies are agreed upon before development begins.
        </div>
      </div>
    </div>
  );
}
