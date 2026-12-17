import React from 'react';
import { personalInfo, coreMetrics } from '../data/portfolioData';
import { ArrowDown, FileDown, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const domains = [
    {
      index: "01",
      title: "MODEL TRAINING & EVALUATION",
      tech: "PyTorch, TensorFlow, Scikit-learn, XGBoost, Tuning, Versioning",
      summary: "End-to-end training pipelines, validation, evaluation & inference optimization"
    },
    {
      index: "02",
      title: "LLMs, GENAI & FORECASTING",
      tech: "Python, RAG, ChromaDB, Context-Aware Retrieval, Memory, Prophet",
      summary: "Sub-200ms multi-turn RAG assistants, demand forecasting (91.5%) & NLP"
    },
    {
      index: "03",
      title: "COMPUTER VISION & BACKEND",
      tech: "Custom CNNs, FastAPI, Django, PostgreSQL, Redis, Docker, AWS",
      summary: "94.2% CNN accuracy, 35% latency cuts & Dockerized microservice APIs"
    }
  ];

  return (
    <section className="pt-24 pb-16 sm:pt-32 sm:pb-20 border-b border-[#E5E0D5] bg-[#F5F3EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 60/40 Split: Left Profile + Right Lightweight Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column (7 cols): Personal Identity & Narrative */}
          <div className="lg:col-span-7">
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-[#413D34] bg-[#EAE6DC] border border-[#DDD7CA] mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              Open to AI/ML, LLM &amp; Backend Engineering Roles · {personalInfo.location}
            </div>

            {/* Name & Title */}
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#181715] leading-tight">
              {personalInfo.name}
            </h1>
            <p className="text-lg sm:text-xl font-normal text-[#5A544A] mt-2">
              {personalInfo.subtitle}
            </p>

            {/* Breathable Narrative */}
            <div className="mt-5 space-y-3 text-base text-[#3C3933] leading-relaxed font-normal">
              <p>
                AI/ML engineer (B.Tech CSE, AI &amp; ML, CGPA 8.45) who trains and evaluates models end to end, from data pipelines and tuning to measurable accuracy and latency gains.
              </p>
              <p className="text-sm text-[#5A544A]">
                Trained custom CNNs to 94.2% accuracy and cut inference latency by 35% at <span className="font-semibold text-[#181715]">ORUS Studio</span>; built a sub-200ms RAG assistant and forecasting pipelines with quantified results, and currently own the database layer at <span className="font-semibold text-[#181715]">Talencia Global</span>. Looking to apply this experimental rigor to LLM training and evaluation.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold text-[#F5F3EC] bg-[#181715] hover:bg-[#2C2925] transition-colors shadow-xs whitespace-nowrap"
              >
                Explore Projects
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="#engineering-standards"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-medium text-[#181715] bg-[#FCFBF9] hover:bg-[#EFECE3] border border-[#E5E0D5] transition-colors shadow-xs whitespace-nowrap"
              >
                Engineering Standards
              </a>

              <a
                href={personalInfo.resumePath}
                download="Moksh_Lath_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md text-xs sm:text-sm font-medium text-[#5A544A] hover:text-[#181715] hover:bg-[#EAE6DC] transition-colors whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5" />
                Resume (PDF)
              </a>
            </div>

            {/* Direct Contact Links */}
            <div className="mt-8 pt-5 border-t border-[#E5E0D5]/70 flex flex-wrap items-center gap-4 text-xs font-mono text-[#5A544A]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#181715] hover:underline"
              >
                <Github className="w-3.5 h-3.5" />
                github.com/Lathmoksh
                <ArrowUpRight className="w-3 h-3 text-[#8A8477]" />
              </a>

              <span className="text-[#D5CFC2]">·</span>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#181715] hover:underline"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
                <ArrowUpRight className="w-3 h-3 text-[#8A8477]" />
              </a>

              <span className="text-[#D5CFC2]">·</span>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#181715] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                {personalInfo.email}
              </a>

              <span className="text-[#D5CFC2]">·</span>

              <a
                href={personalInfo.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#181715] hover:underline"
              >
                Kaggle
                <ArrowUpRight className="w-3 h-3 text-[#8A8477]" />
              </a>

              <span className="text-[#D5CFC2]">·</span>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#181715] hover:underline"
              >
                LeetCode
                <ArrowUpRight className="w-3 h-3 text-[#8A8477]" />
              </a>
            </div>

          </div>

          {/* Right Column (5 cols): Airy, Open-Air Core Domains */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E5E0D5] lg:pl-10">
            <div className="text-xs font-mono font-medium text-[#7A7468] uppercase tracking-wider mb-5">
              Core Engineering Domains
            </div>

            <div className="space-y-6">
              {domains.map((item) => (
                <div key={item.index} className="pb-5 border-b border-[#E5E0D5] last:border-b-0 last:pb-0">
                  <div className="text-xs font-mono font-semibold text-[#181715] tracking-wide">
                    {item.index} / {item.title}
                  </div>
                  <div className="text-xs font-mono text-[#5A544A] mt-1.5 leading-snug">
                    {item.tech}
                  </div>
                  <div className="text-xs text-[#7A7468] mt-1 leading-relaxed">
                    {item.summary}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Experience & Education Footnote */}
            <div className="mt-8 pt-5 border-t border-[#E5E0D5] text-[11px] font-mono text-[#6E695E] space-y-1">
              <div>
                <span className="text-[#181715] font-semibold">B.Tech CSE (AI &amp; ML)</span> · JSSATE Noida (8.45 CGPA)
              </div>
              <div>
                <span className="text-emerald-700 font-medium">● 94.2% CNN · 35% Latency Cut</span> · Sub-200ms RAG · 91.5% Prophet
              </div>
            </div>

          </div>

        </div>

        {/* Metrics Grid with Generous Padding */}
        <div className="mt-14 pt-8 border-t border-[#E5E0D5] grid grid-cols-2 md:grid-cols-4 gap-6">
          {coreMetrics.map((metric, idx) => (
            <div key={idx} className="border-l-2 border-[#D5CFC2] pl-4">
              <div className="text-2xl sm:text-3xl font-bold text-[#181715] font-mono">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-[#3C3933] mt-1.5">
                {metric.label}
              </div>
              <div className="text-[11px] text-[#6E695E] mt-0.5 leading-snug">
                {metric.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
