import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Linkedin, Github, FileDown, Copy, Check, ArrowUp } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="pt-14 pb-12 bg-[#EFECE3] border-t border-[#E5E0D5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Block */}
        <div className="p-6 sm:p-8 rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] shadow-xs mb-10">
          <div className="max-w-xl">
            <div className="text-xs font-mono font-medium uppercase tracking-wider text-[#6E695E] mb-1.5">
              Contact
            </div>
            <h2 className="text-2xl font-bold text-[#181715] tracking-tight">
              Get in touch
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#3C3933] leading-relaxed font-normal">
              I am open to Machine Learning Engineering, LLM Training &amp; Evaluation, Generative AI (RAG), and backend engineering roles or internships. Feel free to reach out directly.
            </p>

            {/* Direct Contact Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-semibold text-[#F5F3EC] bg-[#181715] hover:bg-[#2C2925] transition-colors shadow-xs"
              >
                <Mail className="w-3.5 h-3.5" />
                Send Email
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-3 py-2 rounded text-xs font-medium text-[#181715] bg-[#FCFBF9] hover:bg-[#EFECE3] border border-[#E5E0D5] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#6E695E]" />}
                {copied ? "Copied" : "Copy Address"}
              </button>

              <a
                href={personalInfo.resumePath}
                download="Moksh_Lath_Resume.pdf"
                className="inline-flex items-center gap-1 px-3 py-2 rounded text-xs font-medium text-[#181715] bg-[#FCFBF9] hover:bg-[#EFECE3] border border-[#E5E0D5] transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                Resume (PDF)
              </a>
            </div>

            <div className="mt-4 text-xs font-mono text-[#6E695E]">
              Email: {personalInfo.email} · Phone: {personalInfo.phone} · Location: {personalInfo.location}
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-6 border-t border-[#E5E0D5] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E695E]">
          <div>
            © {new Date().getFullYear()} Moksh Lath. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181715] transition-colors"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181715] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={personalInfo.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181715] transition-colors"
            >
              Kaggle
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181715] transition-colors"
            >
              LeetCode
            </a>
            <button
              onClick={scrollToTop}
              className="hover:text-[#181715] transition-colors flex items-center gap-1"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" /> Top
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
