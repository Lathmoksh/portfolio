import React from 'react';
import { experience, skillCategories, personalInfo } from '../data/portfolioData';

export const ExperienceSkills: React.FC = () => {
  return (
    <section id="experience" className="py-14 sm:py-18 border-b border-[#E5E0D5] bg-[#F5F3EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Experience Section */}
        <div className="mb-14">
          <div className="mb-6">
            <div className="text-xs font-mono font-medium uppercase tracking-wider text-[#6E695E] mb-1">
              Background
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#181715] tracking-tight">
              Work Experience
            </h2>
          </div>

          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2.5 border-b border-[#EFECE3]">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#181715]">{exp.role}</h3>
                    <div className="text-xs sm:text-sm font-semibold text-[#5A544A]">{exp.company}</div>
                  </div>
                  <span className="text-xs font-mono text-[#6E695E]">
                    {exp.period}
                  </span>
                </div>

                <div className="text-xs font-mono uppercase tracking-wider text-[#6E695E] mt-2 mb-2.5">
                  {exp.focus}
                </div>

                <ul className="space-y-1.5">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#3C3933]">
                      <span className="text-[#A8A296] font-bold mt-0.5">•</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education & Certifications Card */}
          <div className="mt-4 p-4 sm:p-5 rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#6E695E]">Education</div>
                <h4 className="text-sm sm:text-base font-bold text-[#181715] mt-0.5">{personalInfo.education.degree}</h4>
                <div className="text-xs text-[#5A544A]">{personalInfo.education.college}</div>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono shrink-0">
                <span className="text-[#181715] font-semibold">CGPA: {personalInfo.education.cgpa}</span>
                <span className="text-[#D5CFC2]">|</span>
                <span className="text-[#6E695E]">{personalInfo.education.period}</span>
              </div>
            </div>

            <div className="mt-3.5 pt-3 border-t border-[#EFECE3] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#5A544A]">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E695E] font-semibold">
                Certifications:
              </span>
              {personalInfo.certifications.map((cert, cIdx) => (
                <React.Fragment key={cert}>
                  <span>{cert}</span>
                  {cIdx < personalInfo.certifications.length - 1 && (
                    <span className="text-[#D5CFC2]">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div id="skills">
          <div className="mb-6">
            <div className="text-xs font-mono font-medium uppercase tracking-wider text-[#6E695E] mb-1">
              Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#181715] tracking-tight">
              Skills &amp; Technologies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {skillCategories.map((cat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] shadow-xs"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-[#181715] font-semibold mb-2.5 pb-2 border-b border-[#EFECE3]">
                  {cat.name}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded text-xs font-medium bg-[#F5F3EC] text-[#3C3933] border border-[#E5E0D5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
