import React, { useState } from 'react';
import { runbookSteps, rcaDomains } from '../data/portfolioData';
import { Check, Copy } from 'lucide-react';

export const EngineeringPractices: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'runbook' | 'rca' | 'reconciliation'>('runbook');
  const [selectedDomainIndex, setSelectedDomainIndex] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="engineering-standards" className="py-14 sm:py-18 border-b border-[#E5E0D5] bg-[#F5F3EC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <div className="text-xs font-mono font-medium uppercase tracking-wider text-[#6E695E] mb-1">
              Reliability & Procedures
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#181715] tracking-tight">
              Engineering Practices
            </h2>
            <p className="mt-1 text-sm text-[#3C3933] max-w-xl">
              Test environment setup checklists, 5-layer root cause triage, and automated output verification aligned with SDLC/STLC quality standards.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex p-1 rounded bg-[#EFECE3] border border-[#E5E0D5]">
            <button
              onClick={() => setActiveTab('runbook')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                activeTab === 'runbook'
                  ? 'bg-[#FCFBF9] text-[#181715] font-semibold shadow-xs'
                  : 'text-[#5A544A] hover:text-[#181715]'
              }`}
            >
              1. Env Setup (SOP)
            </button>
            <button
              onClick={() => setActiveTab('rca')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                activeTab === 'rca'
                  ? 'bg-[#FCFBF9] text-[#181715] font-semibold shadow-xs'
                  : 'text-[#5A544A] hover:text-[#181715]'
              }`}
            >
              2. RCA Matrix
            </button>
            <button
              onClick={() => setActiveTab('reconciliation')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                activeTab === 'reconciliation'
                  ? 'bg-[#FCFBF9] text-[#181715] font-semibold shadow-xs'
                  : 'text-[#5A544A] hover:text-[#181715]'
              }`}
            >
              3. Data Reconciliation
            </button>
          </div>
        </div>

        {/* TAB 1: RUNBOOK */}
        {activeTab === 'runbook' && (
          <div className="rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-[#E5E0D5]">
              <div>
                <h3 className="text-base font-bold text-[#181715]">
                  Environment Configuration &amp; STLC Verification Runbook
                </h3>
                <p className="text-xs text-[#6E695E] mt-0.5">
                  Step-by-step installation, environment setup, and automated QA protocol for Python/FastAPI applications.
                </p>
              </div>
              <div className="text-[11px] font-mono text-[#5A544A] px-2 py-0.5 bg-[#EFECE3] border border-[#E5E0D5] rounded self-start sm:self-auto font-medium">
                SOP · VERIFIED PROTOCOL
              </div>
            </div>

            <div className="mt-5 space-y-3.5">
              {runbookSteps.map((step) => (
                <div
                  key={step.step}
                  className="p-4 rounded border border-[#E5E0D5] bg-[#F8F6F0]"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded bg-[#EFECE3] text-[#181715] font-mono text-xs flex items-center justify-center font-bold">
                      {step.step}
                    </span>
                    <div className="flex-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#6E695E] font-medium">
                        {step.phase}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#181715] mt-0.5">
                        {step.action}
                      </div>
                    </div>
                  </div>

                  {step.command && (
                    <div className="mt-2.5 flex items-center justify-between px-3 py-2 rounded bg-[#181715] font-mono text-xs text-[#F5F3EC]">
                      <code className="text-[#F5F3EC]">{step.command}</code>
                      <button
                        onClick={() => handleCopy(step.command!)}
                        className="p-1 hover:text-white text-[#A8A296] transition-colors"
                        title="Copy command"
                      >
                        {copiedCmd === step.command ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}

                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2.5 border-t border-[#E5E0D5]">
                    <div>
                      <span className="text-[11px] font-semibold text-[#181715] block">Acceptance Criteria:</span>
                      <span className="text-[#3C3933] text-[11px] leading-relaxed">{step.acceptanceCriteria}</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-[#181715] block">Verification Evidence:</span>
                      <span className="text-[#3C3933] text-[11px] leading-relaxed">{step.evidence}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: RCA & TRIAGE MATRIX */}
        {activeTab === 'rca' && (
          <div className="rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] p-5 sm:p-6 shadow-xs">
            <div className="pb-3.5 border-b border-[#E5E0D5]">
              <h3 className="text-base font-bold text-[#181715]">
                5-Domain Root Cause Analysis (RCA) Framework
              </h3>
              <p className="text-xs text-[#6E695E] mt-0.5">
                Structured isolation protocol to systematically distinguish between environment, access, data, configuration, and application issues.
              </p>
            </div>

            {/* Domain Tabs */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-1.5">
              {rcaDomains.map((d, idx) => (
                <button
                  key={d.domain}
                  onClick={() => setSelectedDomainIndex(idx)}
                  className={`p-2 rounded text-left border transition-colors ${
                    selectedDomainIndex === idx
                      ? 'bg-[#181715] border-[#181715] text-[#F5F3EC] font-semibold'
                      : 'bg-[#F8F6F0] border-[#E5E0D5] text-[#5A544A] hover:text-[#181715] hover:bg-[#EFECE3]'
                  }`}
                >
                  <div className={`text-[10px] font-mono uppercase ${selectedDomainIndex === idx ? 'text-[#D5CFC2]' : 'text-[#6E695E]'}`}>Layer 0{idx + 1}</div>
                  <div className="text-xs truncate mt-0.5">{d.domain}</div>
                </button>
              ))}
            </div>

            {/* Detail */}
            {(() => {
              const activeDomain = rcaDomains[selectedDomainIndex];
              return (
                <div className="mt-4 p-4 rounded border border-[#E5E0D5] bg-[#F8F6F0]">
                  <div className="pb-2.5 border-b border-[#E5E0D5]">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E695E] font-semibold">
                      Diagnostic Layer Focus
                    </span>
                    <h4 className="text-base font-bold text-[#181715] mt-0.5">
                      {activeDomain.domain}
                    </h4>
                  </div>

                  <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                      <div className="text-xs font-semibold text-[#181715] mb-1.5">
                        Common Symptoms
                      </div>
                      <ul className="space-y-1 text-xs text-[#3C3933]">
                        {activeDomain.symptoms.map((s, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#6E695E]"></span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                      <div className="text-xs font-semibold text-[#181715] mb-1.5">
                        Triage Checks
                      </div>
                      <ul className="space-y-1 text-xs text-[#3C3933]">
                        {activeDomain.triageChecks.map((tc, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#6E695E]"></span>
                            {tc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    <div className="p-3 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                      <span className="font-semibold text-[#181715] block mb-0.5">Remediation Protocol:</span>
                      <p className="text-[#3C3933] leading-relaxed">{activeDomain.remediation}</p>
                    </div>

                    <div className="p-3 rounded bg-[#FCFBF9] border border-[#E5E0D5]">
                      <span className="font-semibold text-[#181715] block mb-0.5">Field Case Study:</span>
                      <p className="text-[#3C3933] font-mono text-[11px] leading-relaxed">{activeDomain.caseStudy}</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 3: DATA RECONCILIATION */}
        {activeTab === 'reconciliation' && (
          <div className="rounded-lg border border-[#E5E0D5] bg-[#FCFBF9] p-5 sm:p-6 shadow-xs">
            <div className="pb-3.5 border-b border-[#E5E0D5]">
              <h3 className="text-base font-bold text-[#181715]">
                Data Reconciliation & Output Audit Log
              </h3>
              <p className="text-xs text-[#6E695E] mt-0.5">
                Verification logs auditing processed outputs against raw inputs, domain bounds, and consistency constraints.
              </p>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E0D5] text-[#6E695E] uppercase tracking-wider text-[11px] bg-[#F8F6F0]">
                    <th className="py-2.5 px-3 font-semibold">Service Operation</th>
                    <th className="py-2.5 px-3 font-semibold">Input Dataset</th>
                    <th className="py-2.5 px-3 font-semibold">HTTP Status</th>
                    <th className="py-2.5 px-3 font-semibold">Reconciliation Audit</th>
                    <th className="py-2.5 px-3 font-semibold">Verification Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE3] text-[#3C3933]">
                  <tr className="hover:bg-[#F8F6F0] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-[#181715]">SKU Demand Forecast</td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">90-day sales history (14,476 units)</td>
                    <td className="py-2.5 px-3"><span className="px-1.5 py-0.5 rounded text-[11px] bg-[#EFECE3] text-[#181715] font-mono">200 OK</span></td>
                    <td className="py-2.5 px-3">Aggregated inputs reconciled against historical totals. 7-day projection bounded by 95% intervals. Zero negative values.</td>
                    <td className="py-2.5 px-3 font-semibold text-emerald-800 font-mono">PASS</td>
                  </tr>

                  <tr className="hover:bg-[#F8F6F0] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-[#181715]">RAG Query Engine</td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">"Top 5 selling SKUs in Northeast last month"</td>
                    <td className="py-2.5 px-3"><span className="px-1.5 py-0.5 rounded text-[11px] bg-[#EFECE3] text-[#181715] font-mono">200 OK</span></td>
                    <td className="py-2.5 px-3">Intent routed to sales_query. Entities matched region and date bounds. Output citations verified against primary keys.</td>
                    <td className="py-2.5 px-3 font-semibold text-emerald-800 font-mono">PASS</td>
                  </tr>

                  <tr className="hover:bg-[#F8F6F0] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-[#181715]">Commission Anomaly Audit</td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">Quarterly rep payout distribution (EMP-001..005)</td>
                    <td className="py-2.5 px-3"><span className="px-1.5 py-0.5 rounded text-[11px] bg-[#EFECE3] text-[#181715] font-mono">200 OK</span></td>
                    <td className="py-2.5 px-3">Identified +45% variance on EMP-001. System flagged discrepancy as an anomaly rather than silently aggregating.</td>
                    <td className="py-2.5 px-3 font-semibold text-amber-800 font-mono">FLAGGED · VERIFIED</td>
                  </tr>

                  <tr className="hover:bg-[#F8F6F0] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-[#181715]">DDDL Scale Seeding Test</td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">100,000 synthetic talent records (PostgreSQL 16)</td>
                    <td className="py-2.5 px-3"><span className="px-1.5 py-0.5 rounded text-[11px] bg-[#EFECE3] text-[#181715] font-mono">200 OK</span></td>
                    <td className="py-2.5 px-3">Row counts matched target volumetrics. Zero foreign key violations. GiST exclusions verified constraint handling.</td>
                    <td className="py-2.5 px-3 font-semibold text-emerald-800 font-mono">PASS</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-3.5 p-3 rounded bg-[#F8F6F0] border border-[#E5E0D5] text-xs text-[#3C3933]">
              <strong className="text-[#181715] block mb-0.5">Validation Standard:</strong>
              Relying solely on an HTTP 200 return code is insufficient for production data services. Systems require reconciling output sums against input distributions, ensuring non-negative values, and reporting variance anomalies.
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
