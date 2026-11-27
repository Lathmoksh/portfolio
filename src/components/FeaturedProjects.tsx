import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { Github, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';

export const FeaturedProjects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(projects[0].id);

  const categories = ['All', 'AI & Backend Systems', 'Data Platforms & Engineering', 'Financial Analytics & APIs', 'Computer Vision & Edge'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-14 sm:py-18 border-b border-[#E5E0D5] bg-[#F5F3EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <div className="text-xs font-mono font-medium uppercase tracking-wider text-[#6E695E] mb-1">
              Code & Architectures
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#181715] tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-1 text-sm text-[#3C3933] max-w-xl">
              Software implementations highlighting system architecture, data pipelines, and production reliability.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#181715] text-[#F5F3EC] font-semibold'
                    : 'bg-[#FCFBF9] text-[#5A544A] hover:text-[#181715] border border-[#E5E0D5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-4">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <div
                key={project.id}
                className="rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] shadow-xs hover:border-[#D5CFC2] transition-all"
              >
                {/* Header */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#6E695E]">
                        {project.category}
                      </span>

                      <h3 className="text-xl sm:text-2xl font-bold text-[#181715] tracking-tight mt-0.5">
                        {project.title}
                      </h3>
                      
                      <div className="text-xs sm:text-sm text-[#6E695E] mt-0.5">
                        {project.subtitle}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-2 self-start shrink-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-[#181715] bg-[#EFECE3] hover:bg-[#E5E0D5] border border-[#E5E0D5] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6E695E]" />
                      </a>
                      <button
                        onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-medium text-[#5A544A] hover:text-[#181715] bg-[#FCFBF9] hover:bg-[#EFECE3] border border-[#E5E0D5] transition-colors"
                      >
                        {isExpanded ? (
                          <>Overview <ChevronUp className="w-3.5 h-3.5" /></>
                        ) : (
                          <>Details <ChevronDown className="w-3.5 h-3.5" /></>
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs sm:text-sm text-[#3C3933] leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="p-2 rounded bg-[#F5F3EC] border border-[#E5E0D5]">
                        <div className="text-[10px] font-mono text-[#6E695E] uppercase">{m.label}</div>
                        <div className="text-sm font-bold font-mono text-[#181715] mt-0.5">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#EFECE3]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-[#5A544A] bg-[#F5F3EC] border border-[#E5E0D5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 pb-5 sm:px-6 pt-3.5 border-t border-[#EFECE3] bg-[#F8F6F0] rounded-b-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3.5">
                      <div className="p-3.5 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                        <div className="text-xs font-semibold text-[#181715] mb-1">
                          Problem Statement
                        </div>
                        <p className="text-xs text-[#3C3933] leading-relaxed">
                          {project.problem}
                        </p>
                      </div>

                      <div className="p-3.5 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                        <div className="text-xs font-semibold text-[#181715] mb-1">
                          Engineered Solution
                        </div>
                        <p className="text-xs text-[#3C3933] leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                      <div className="text-xs font-semibold text-[#181715] mb-1.5">
                        Technical Highlights
                      </div>
                      <ul className="space-y-1">
                        {project.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-xs text-[#3C3933]">
                            <span className="text-[#6E695E] mt-0.5">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
