import React, { useState } from 'react';
import { SimulationState, PitfallCard } from '../types';
import { Info, HelpCircle, CheckCircle2, ChevronRight, Award, Zap, AlertTriangle } from 'lucide-react';

interface ConceptCleanerProps {
  state: SimulationState;
  onChange: (updater: (prev: SimulationState) => SimulationState) => void;
}

const PITFALL_CARDS: PitfallCard[] = [
  {
    id: 'pitfall-1',
    category: 'effectiveness',
    title: 'Does a Quota Always Restrict the Market?',
    misconception: 'Any quota imposed by the government will reduce the quantity sold and push the market price up.',
    truth: 'Only an effective quota (set below the equilibrium quantity Q₀) restricts transactions. An ineffective quota (set above or equal to Q₀) has zero impact on price or quantity. The market stays at E₀, and some quota remains unused.',
    dseContext: 'Tested in CE1999/P2/Q45 (News report about Hong Kong garments quota remaining unused due to keen competition) and DSE2026/P1/Q17.',
  },
  {
    id: 'pitfall-2',
    category: 'elasticity',
    title: 'Does a Quota Always Reduce Consumer Spending?',
    misconception: 'Since transacted quantity Q decreases under an effective quota, total consumer spending must decrease.',
    truth: 'It depends entirely on the Price Elasticity of Demand (Ed). If demand is inelastic (Ed < 1), the % increase in price is larger than the % decrease in quantity, causing total expenditure to RISE. Spending only decreases if demand is elastic.',
    dseContext: 'Tested in CE1994/P2/Q13, CE2001/P1/Q9, and DSE2022/P2/Q4. Pay close attention to whether the question states demand is elastic or inelastic!',
  },
  {
    id: 'pitfall-3',
    category: 'surplus',
    title: 'Is CS Loss Equal to Deadweight Loss?',
    misconception: 'The welfare lost by society (DWL) is equal to how much consumer surplus decreases.',
    truth: 'No, the loss in Consumer Surplus is much larger! A massive portion of the lost CS is transferred to Quota Rent (rectangle) captured by license holders. Only the remaining triangular slice is lost forever as Deadweight Loss.',
    dseContext: 'Tested in CE1997/P1/Q10 and CE2001/P1/Q9. Drawing these exact welfare areas is a standard 8-9 mark question in Paper 2.',
  },
  {
    id: 'pitfall-4',
    category: 'shifts',
    title: 'Can an Effective Quota Become Ineffective?',
    misconception: 'Once an effective quota is imposed, the quantity transacted is permanently fixed at the quota level.',
    truth: 'If market demand decreases (shifts left) or market supply decreases (shifts left) enough, the new equilibrium quantity may fall below the quota. The quota then becomes ineffective, and some quota goes unused!',
    dseContext: 'Crucial for high-scoring questions. Tested in CE2008/P2/Q9, CE2009/P2/Q12, and DSE2026/P1/Q17.',
  }
];

export default function ConceptCleaner({ state, onChange }: ConceptCleanerProps) {
  const [activeTab, setActiveTab] = useState<'effectiveness' | 'elasticity' | 'surplus'>('effectiveness');
  const [expandedPitfall, setExpandedPitfall] = useState<string | null>(null);

  const applyPreset = (presetType: string) => {
    onChange(prev => {
      switch (presetType) {
        case 'pitfall-1': // Ineffective Quota
          return {
            ...prev,
            quotaValue: 70,
            demandElasticity: 'unitary',
            demandShift: -10,
            supplyShift: 0,
            selectedArea: null
          };
        case 'pitfall-2': // Inelastic Demand expenditure increase
          return {
            ...prev,
            quotaValue: 40,
            demandElasticity: 'inelastic',
            demandShift: 0,
            supplyShift: 0,
            selectedArea: null
          };
        case 'pitfall-3': // Surplus loss highlighting CS
          return {
            ...prev,
            quotaValue: 40,
            demandElasticity: 'unitary',
            demandShift: 0,
            supplyShift: 0,
            selectedArea: 'cs'
          };
        case 'pitfall-4': // Demand shift makes effective quota ineffective
          return {
            ...prev,
            quotaValue: 55,
            demandElasticity: 'unitary',
            demandShift: -30,
            supplyShift: 0,
            selectedArea: null
          };
        case 'elastic-preset':
          return {
            ...prev,
            quotaValue: 40,
            demandElasticity: 'elastic',
            demandShift: 0,
            supplyShift: 0,
            selectedArea: 'dwl'
          };
        case 'inelastic-preset':
          return {
            ...prev,
            quotaValue: 40,
            demandElasticity: 'inelastic',
            demandShift: 0,
            supplyShift: 0,
            selectedArea: 'dwl'
          };
        default:
          return prev;
      }
    });
  };

  return (
    <div id="concept-cleaner-root" className="space-y-6">
      {/* 1. Interactive Study Guide Tabs */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
          <Award className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-lg">C&A Guide Curriculum Mapping</h3>
        </div>

        {/* Tab Headers */}
        <div className="flex border-b border-slate-200 mb-4 gap-2">
          <button
            onClick={() => setActiveTab('effectiveness')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 transition-all ${activeTab === 'effectiveness' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            1. Effectiveness & Kinked Supply
          </button>
          <button
            onClick={() => setActiveTab('elasticity')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 transition-all ${activeTab === 'elasticity' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            2. Elasticity & Spending
          </button>
          <button
            onClick={() => setActiveTab('surplus')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 transition-all ${activeTab === 'surplus' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            3. Surplus & Deadweight Loss
          </button>
        </div>

        {/* Tab Content */}
        <div className="text-xs text-slate-600 leading-relaxed space-y-3">
          {activeTab === 'effectiveness' && (
            <div className="space-y-3 animate-fade-in">
              <p>
                A <strong>quota</strong> is a quantity intervention where the government sets a legal limit on the maximum quantity of a good that can be produced, sold, or imported.
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">📐 How Quota Affects the Supply Curve:</span>
                <p className="mb-2">
                  The supply curve under an effective quota becomes <strong>kinked</strong>:
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>Below Quota (Q &lt; Qq):</strong> Bounded by the original upward-sloping supply curve. Sellers require the standard supply price to produce.</li>
                  <li><strong>At Quota (Q = Qq):</strong> The supply curve becomes <strong>perfectly vertical</strong> (infinite slope) because no further units can legally be transacted, regardless of how high price rises.</li>
                </ul>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onChange(prev => ({ ...prev, quotaValue: 35 }))}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg transition-colors text-[11px]"
                >
                  Set Effective Quota (Qq = 35)
                </button>
                <button
                  onClick={() => onChange(prev => ({ ...prev, quotaValue: 75 }))}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition-colors text-[11px] border border-slate-200"
                >
                  Set Ineffective Quota (Qq = 75)
                </button>
              </div>
            </div>
          )}

          {activeTab === 'elasticity' && (
            <div className="space-y-3 animate-fade-in">
              <p>
                In the DSE exam, questions frequently ask about the change in <strong>total expenditure (TE)</strong> or <strong>total revenue (TR)</strong> after a quota is imposed or reduced.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-slate-200 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-bold text-[10px]">
                      <th className="p-2 border border-slate-200">Elasticity (Ed)</th>
                      <th className="p-2 border border-slate-200">Relative Shifts</th>
                      <th className="p-2 border border-slate-200">Expenditure (P × Q)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="p-2 border border-slate-200 font-semibold text-rose-700">Inelastic (Ed &lt; 1)</td>
                      <td className="p-2 border border-slate-200">%▲P &gt; %▼Q</td>
                      <td className="p-2 border border-slate-200 font-bold text-blue-600">INCREASES (▲)</td>
                    </tr>
                    <tr className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="p-2 border border-slate-200 font-semibold text-blue-700">Elastic (Ed &gt; 1)</td>
                      <td className="p-2 border border-slate-200">%▲P &lt; %▼Q</td>
                      <td className="p-2 border border-slate-200 font-bold text-rose-600">DECREASES (▼)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-2 border border-slate-200 font-semibold text-slate-700">Unitary (Ed = 1)</td>
                      <td className="p-2 border border-slate-200">%▲P = %▼Q</td>
                      <td className="p-2 border border-slate-200 text-slate-500 font-semibold">UNCHANGED</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => applyPreset('pitfall-2')}
                  className="bg-blue-50 border border-blue-200 hover:bg-blue-100 text-blue-700 font-bold px-3 py-1.5 rounded-lg transition-colors text-[11px] flex items-center gap-1"
                >
                  <Zap className="w-3 h-3" /> Simulate Inelastic spending increase
                </button>
              </div>
            </div>
          )}

          {activeTab === 'surplus' && (
            <div className="space-y-3 animate-fade-in">
              <p>
                Because transactions are restricted below the market-clearing quantity, an effective quota introduces inefficiencies, shrinking surpluses and creating <strong>Deadweight Loss (DWL)</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px]">
                <div>
                  <span className="font-semibold text-slate-900 block mb-0.5">📉 Consumer Surplus Loss:</span>
                  <p className="text-slate-500">CS shrinks because consumers pay a higher price (Pd) for a smaller quantity. Part is converted to Quota Rent, part becomes DWL.</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-900 block mb-0.5">💰 Quota Rent:</span>
                  <p className="text-slate-500">The rent is equivalent to `(Pd - Ps) × Qq`. It is an economic surplus pocketed by the license holder.</p>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-[11px]">
                <strong className="text-slate-900 block mb-1">⚖️ Elasticity vs. Deadweight Loss Size:</strong>
                <p className="mb-2">For a given quota level Qq, how does demand elasticity affect DWL?</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => applyPreset('elastic-preset')}
                    className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 font-bold px-2.5 py-1 rounded transition-colors"
                  >
                    Elastic Demand DWL
                  </button>
                  <button
                    onClick={() => applyPreset('inelastic-preset')}
                    className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 font-bold px-2.5 py-1 rounded transition-colors"
                  >
                    Inelastic Demand DWL
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. Pitfalls & Misconception Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-slate-900 text-lg">DSE Concept Pitfalls</h3>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {PITFALL_CARDS.map(pitfall => {
            const isExpanded = expandedPitfall === pitfall.id;
            return (
              <div
                key={pitfall.id}
                id={pitfall.id}
                className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden ${isExpanded ? 'border-blue-500 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}
              >
                {/* Header */}
                <button
                  onClick={() => setExpandedPitfall(isExpanded ? null : pitfall.id)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${isExpanded ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>
                      {pitfall.id === 'pitfall-1' && '01'}
                      {pitfall.id === 'pitfall-2' && '02'}
                      {pitfall.id === 'pitfall-3' && '03'}
                      {pitfall.id === 'pitfall-4' && '04'}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm leading-snug">{pitfall.title}</h4>
                      <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider">{pitfall.category}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-200 space-y-3 bg-slate-50/50 animate-fade-in text-xs">
                    {/* Pitfall / Misconception */}
                    <div className="bg-red-50/60 p-3 rounded-lg border border-red-200">
                      <span className="font-bold text-red-800 block mb-0.5">❌ Common Student Misconception:</span>
                      <p className="text-red-700/90 leading-relaxed font-medium">{pitfall.misconception}</p>
                    </div>

                    {/* Accurate concept */}
                    <div className="bg-blue-50/60 p-3 rounded-lg border border-blue-200">
                      <span className="font-bold text-blue-800 block mb-0.5">✔ Accurate Concept Clearing:</span>
                      <p className="text-blue-700/90 leading-relaxed font-medium">{pitfall.truth}</p>
                    </div>

                    {/* DSE Exam Context */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-start gap-2">
                      <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-700 block mb-0.5">📋 Past DSE Exam Context:</span>
                        <p className="text-slate-500 leading-relaxed">{pitfall.dseContext}</p>
                      </div>
                    </div>

                    {/* Action Button to trigger preset state */}
                    <button
                      onClick={() => applyPreset(pitfall.id)}
                      className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition-colors text-[11px]"
                    >
                      <Zap className="w-3.5 h-3.5" /> Demonstrate Concept on Live Graph
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
