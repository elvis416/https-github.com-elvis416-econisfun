import React, { useState } from 'react';
import { MCQuestion, StructuredQuestion, SimulationState } from '../types';
import { CheckCircle2, XCircle, AlertCircle, Info, ArrowRight, RefreshCw, Bookmark, Award, HelpCircle } from 'lucide-react';

interface PracticeZoneProps {
  state: SimulationState;
  onChange: (updater: (prev: SimulationState) => SimulationState) => void;
}

const MC_QUESTIONS: MCQuestion[] = [
  {
    id: 'mc-1',
    source: 'CE1994/P2/Q12',
    text: 'If the government imposes an effective quota on good Y, the market price of Y will ______ and its quantity transacted will ______.',
    options: [
      { value: 'A', text: 'increase; increase' },
      { value: 'B', text: 'increase; decrease' },
      { value: 'C', text: 'decrease; increase' },
      { value: 'D', text: 'decrease; decrease' }
    ],
    correctAnswer: 'B',
    explanation: 'An effective quota is set below the equilibrium quantity. This legally restricts transactions from Q₀ down to Q_q (decrease). Because of the restricted supply, consumers compete for the limited units and bid up the price to the demand price P_d (increase) on the demand curve.',
    graphState: { quotaValue: 40, demandElasticity: 'unitary', demandShift: 0, supplyShift: 0 }
  },
  {
    id: 'mc-2',
    source: 'CE1994/P2/Q13',
    text: 'If the government imposes an effective quota on good Y, the consumers\' total expenditure on good Y will:',
    options: [
      { value: 'A', text: 'decrease.' },
      { value: 'B', text: 'increase.' },
      { value: 'C', text: 'remain unchanged.' },
      { value: 'D', text: 'increase or decrease, depending on the price elasticity of demand for good Y.' }
    ],
    correctAnswer: 'D',
    explanation: 'Consumers\' total expenditure is Equal to Price × Quantity transacted. Under an effective quota, price rises and quantity transacted drops. The net effect is determined entirely by the price elasticity of demand: if demand is elastic, expenditure decreases; if inelastic, it increases; if unitary elastic, it remains unchanged.',
    graphState: { quotaValue: 40, demandElasticity: 'unitary' }
  },
  {
    id: 'mc-3',
    source: 'CE1999/P2/Q45',
    text: 'According to a news report, the use of U.S. import quota for Hong Kong garments has decreased because of keen competition from other Asian countries. This has led to some of the quota remaining unused for the first time. Which of the following statements correctly explains this situation?',
    options: [
      { value: 'A', text: 'Market demand for HK garments in the U.S. decreased so much that the new equilibrium quantity fell below the quota level, rendering the quota ineffective and leaving part of it unused.' },
      { value: 'B', text: 'The government reduced the quota quantity to zero.' },
      { value: 'C', text: 'The supply of garments increased, meaning the quota became binding.' },
      { value: 'D', text: 'A price floor was introduced at the same time, increasing imports.' }
    ],
    correctAnswer: 'A',
    explanation: 'Keen competition from other countries causes the demand for Hong Kong garments to decrease (shift leftward). When demand shifts left, the new equilibrium quantity decreases. Once the equilibrium quantity falls below the quota level, the quota is no longer binding (becomes ineffective). Thus, the actual transaction volume is determined by free market forces at Q₀, leaving some quota unused.',
    graphState: { quotaValue: 70, demandShift: -30, demandElasticity: 'unitary' }
  },
  {
    id: 'mc-4',
    source: 'CE2005/P2/Q10',
    text: 'Refer to the following schedule of Good X. If the government fixes the production quota of Good X at 45 units, the market price of Good X will be:',
    options: [
      { value: 'A', text: '$9' },
      { value: 'B', text: '$12' },
      { value: 'C', text: '$15' },
      { value: 'D', text: '$18' }
    ],
    correctAnswer: 'C',
    explanation: 'At a production quota of 45 units, the quota is effective (since equilibrium is 50 units at $12). The quantity transacted is restricted to 45. To clear the market, the price is driven to the level consumers are willing to pay for 45 units, which is exactly $15 from the demand schedule.',
    tableData: {
      headers: ['Good X (unit price)', 'Quantity Demanded (units)', 'Quantity Supplied (units)'],
      rows: [
        ['$6', '60', '40'],
        ['$9', '55', '45'],
        ['$12', '50', '50'],
        ['$15', '45', '55'],
        ['$18', '40', '60']
      ]
    },
    graphState: { quotaValue: 45, demandElasticity: 'unitary', demandShift: 0, supplyShift: 0 }
  },
  {
    id: 'mc-5',
    source: 'DSE2019/P1/Q16',
    text: 'Refer to the following supply and demand schedules. If the government increases the quota for Good X from 200 units to 350 units, the market price of Good X will:',
    options: [
      { value: 'A', text: 'increase by $2' },
      { value: 'B', text: 'increase by $6' },
      { value: 'C', text: 'decrease by $2' },
      { value: 'D', text: 'decrease by $6' }
    ],
    correctAnswer: 'C',
    explanation: '1. First find the free market equilibrium: Q₀ = 250 units at P₀ = $12.\n2. When quota is 200 units: Bounded below Q₀, so it is effective. Transacted quantity is 200. Market price equals the demand price at 200 units, which is $14.\n3. When quota is increased to 350 units: Since 350 > 250, the quota is ineffective! The market returns to free-market equilibrium: price = $12, quantity = 250.\n4. Change in price: From $14 to $12, which is a decrease of $2.',
    tableData: {
      headers: ['Unit Price ($)', 'Quantity Demanded (units)', 'Quantity Supplied (units)'],
      rows: [
        ['$18', '100', '400'],
        ['$16', '150', '350'],
        ['$14', '200', '300'],
        ['$12', '250', '250'],
        ['$10', '300', '200'],
        ['$8', '350', '150']
      ]
    },
    graphState: { quotaValue: 20, demandElasticity: 'unitary', demandShift: 0, supplyShift: 0 }
  },
  {
    id: 'mc-6',
    source: 'DSE2026/P1/Q17',
    text: 'Suppose the government of an economy imposes an effective quota on good A. The quota of good A may become ineffective if there is ___ of good A.\n(1) a decrease in the number of sellers\n(2) a decrease in the price of substitutes\n(3) a decrease in the quota',
    options: [
      { value: 'A', text: '(2) only' },
      { value: 'B', text: '(1) and (2) only' },
      { value: 'C', text: '(1) and (3) only' },
      { value: 'D', text: '(1), (2) and (3)' }
    ],
    correctAnswer: 'B',
    explanation: 'A quota becomes ineffective if the market-clearing equilibrium quantity falls below the quota level.\n- (1) A decrease in the number of sellers shifts supply leftward, reducing equilibrium quantity. If it falls below the quota, the quota is rendered ineffective. (Correct)\n- (2) A decrease in the price of substitutes shifts the demand curve leftward. This reduces equilibrium quantity. If it falls below the quota, the quota becomes ineffective. (Correct)\n- (3) A decrease in the quota makes the quota restriction tighter, which makes it MORE effective, not ineffective. (Incorrect)',
    graphState: { quotaValue: 60, demandElasticity: 'unitary' }
  }
];

const structuredQuestions: StructuredQuestion[] = [
  {
    id: "sq-1",
    source: "CE2001/P1/Q9 (Modified for Quota)",
    marks: 9,
    questionText: "Suppose the importing economy reduces the effective quota on the quantity of garments imported. With the aid of a diagram, explain under what condition the total expenditure of this economy on imported garments would decrease.",
    steps: [
      {
        title: "Step 1: Shift of the Quota Line (3 marks)",
        text: "Impose an original effective quota at Qq1. The market price is P1 and quantity transacted is Qq1. Reducing the quota shifts the vertical quota line leftward to Qq2. This forces transacted quantity to fall to Qq2, and market price rises to P2.",
        diagramHint: "Move the Quota slider to the left and see the price rise on the diagram.",
        modelGraphState: { quotaValue: 35, demandElasticity: 'elastic' }
      },
      {
        title: "Step 2: State the Elasticity Condition (3 marks)",
        text: "For total expenditure (P × Q) to decrease, the percentage decrease in quantity transacted must be GREATER than the percentage increase in price. This condition is met when the price elasticity of demand is ELASTIC (Ed > 1).",
        diagramHint: "Select 'Elastic' elasticity in the simulator options.",
        modelGraphState: { quotaValue: 35, demandElasticity: 'elastic' }
      },
      {
        title: "Step 3: Graphically Compare Loss vs Gain (3 marks)",
        text: "On the diagram, the loss in expenditure due to lower quantity is represented by the rectangle (Qq1 - Qq2) × P1. The gain in expenditure due to higher price is the rectangle (P2 - P1) × Qq2. Since demand is elastic, the Area of Loss is larger than the Area of Gain (Loss > Gain).",
        diagramHint: "Inspect the total expenditure change indicator on the simulator panel. Note that it is negative.",
        modelGraphState: { quotaValue: 35, demandElasticity: 'elastic', selectedArea: 'cs' }
      }
    ]
  }
];

export default function PracticeZone({ state, onChange }: PracticeZoneProps) {
  const [activeMode, setActiveTab] = useState<'mc' | 'structured'>('mc');
  const [currentMCIndex, setCurrentMCIndex] = useState(0);
  const [selectedMCOption, setSelectedMCAnswer] = useState<string | null>(null);
  const [isMCSubmitted, setIsMCSubmitted] = useState(false);
  const [scores, setScores] = useState<{ [key: string]: boolean }>({});
  const [sqExpandedStep, setSqExpandedStep] = useState<number | null>(0);

  const currentMC = MC_QUESTIONS[currentMCIndex];
  const currentSQ = structuredQuestions[0]; // Simple single SQ for deep focus

  const handleMCOptionClick = (value: string) => {
    if (isMCSubmitted) return;
    setSelectedMCAnswer(value);
  };

  const handleMCSubmit = () => {
    if (!selectedMCOption || isMCSubmitted) return;
    setIsMCSubmitted(true);
    const isCorrect = selectedMCOption === currentMC.correctAnswer;
    setScores(prev => ({ ...prev, [currentMC.id]: isCorrect }));

    // Sync with graph to help student visualize
    if (currentMC.graphState) {
      onChange(prev => ({ ...prev, ...currentMC.graphState }));
    }
  };

  const handleNextMC = () => {
    setSelectedMCAnswer(null);
    setIsMCSubmitted(false);
    setCurrentMCIndex(prev => (prev + 1) % MC_QUESTIONS.length);
  };

  const handleSyncSQStep = (stepIndex: number) => {
    setSqExpandedStep(stepIndex);
    const step = currentSQ.steps[stepIndex];
    onChange(prev => ({ ...prev, ...step.modelGraphState }));
  };

  // Reset all scoring progress
  const handleReset = () => {
    setCurrentMCIndex(0);
    setSelectedMCAnswer(null);
    setIsMCSubmitted(false);
    setScores({});
    setSqExpandedStep(0);
    onChange(prev => ({
      ...prev,
      quotaValue: 40,
      demandElasticity: 'unitary',
      demandShift: 0,
      supplyShift: 0,
      selectedArea: null
    }));
  };

  const scoreCount = Object.values(scores).filter(Boolean).length;
  const attemptedCount = Object.keys(scores).length;

  return (
    <div id="practice-zone-root" className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-6">
      {/* Tab select */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-lg">HKDSE Past Paper Practice</h3>
        </div>
        <div className="flex bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold border border-slate-200">
          <button
            onClick={() => setActiveTab('mc')}
            className={`px-3 py-1 rounded-md transition-colors ${activeMode === 'mc' ? 'bg-white text-blue-700 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Multiple Choice (MC)
          </button>
          <button
            onClick={() => setActiveTab('structured')}
            className={`px-3 py-1 rounded-md transition-colors ${activeMode === 'structured' ? 'bg-white text-blue-700 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Structured Diagram Q
          </button>
        </div>
      </div>

      {/* MULTIPLE CHOICE MODE */}
      {activeMode === 'mc' && (
        <div className="space-y-5 animate-fade-in">
          {/* Progress Tracker */}
          <div className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-slate-500 font-medium">Question {currentMCIndex + 1} of {MC_QUESTIONS.length}</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800">Correct: {scoreCount}/{attemptedCount}</span>
              <button
                onClick={handleReset}
                className="text-[10px] text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 hover:underline"
              >
                <RefreshCw className="w-2.5 h-2.5" /> Reset Progress
              </button>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-3">
            <span className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-mono text-[10px] font-bold">
              Source: {currentMC.source}
            </span>
            <p className="text-slate-900 font-bold text-xs leading-relaxed">{currentMC.text}</p>
          </div>

          {/* Optional Table Grid */}
          {currentMC.tableData && (
            <div className="overflow-hidden border border-slate-200 rounded-xl max-w-md mx-auto">
              <table className="w-full text-left border-collapse text-[11px] font-sans">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold">
                    {currentMC.tableData.headers.map((h, i) => (
                      <th key={i} className="p-2 border-b border-slate-200">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentMC.tableData.rows.map((row, ri) => (
                    <tr key={ri} className="border-b border-slate-200 hover:bg-slate-50/50">
                      {row.map((cell, ci) => (
                        <td key={ci} className={`p-2 font-mono ${ci === 0 ? 'font-bold' : ''}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Options list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {currentMC.options.map(opt => {
              const isSelected = selectedMCOption === opt.value;
              const isCorrect = opt.value === currentMC.correctAnswer;
              let btnClass = 'border-slate-200 hover:border-slate-300 bg-white text-slate-700';
              
              if (isSelected && !isMCSubmitted) {
                btnClass = 'border-blue-600 bg-blue-50/50 text-blue-800 font-semibold';
              } else if (isMCSubmitted) {
                if (isCorrect) {
                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                } else if (isSelected) {
                  btnClass = 'border-rose-500 bg-rose-50 text-rose-800 font-semibold';
                } else {
                  btnClass = 'border-slate-200 opacity-60 bg-white text-slate-400';
                }
              }

              return (
                <button
                  key={opt.value}
                  onClick={() => handleMCOptionClick(opt.value)}
                  disabled={isMCSubmitted}
                  className={`p-3 rounded-xl border text-xs text-left transition-all flex items-start gap-2 ${btnClass}`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[10px] shrink-0 border ${isSelected ? 'bg-blue-600 text-white border-transparent' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                    {opt.value}
                  </span>
                  <span>{opt.text}</span>
                </button>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex gap-2 justify-end">
            {!isMCSubmitted ? (
              <button
                onClick={handleMCSubmit}
                disabled={!selectedMCOption}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 ${selectedMCOption ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs' : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'}`}
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNextMC}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shadow-xs"
              >
                Next Question <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Explanation panel */}
          {isMCSubmitted && (
            <div className="animate-fade-in border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2 text-xs leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold">
                {selectedMCOption === currentMC.correctAnswer ? (
                  <span className="text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Correct Answer!
                  </span>
                ) : (
                  <span className="text-rose-700 flex items-center gap-1">
                    <XCircle className="w-4 h-4" /> Incorrect
                  </span>
                )}
                <span className="text-slate-400 font-medium">|</span>
                <span className="text-slate-600">Correct Option: {currentMC.correctAnswer}</span>
              </div>
              <p className="text-slate-600 font-medium whitespace-pre-line">{currentMC.explanation}</p>
              <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 text-[11px] font-semibold flex items-center gap-1.5 mt-2">
                <Info className="w-4 h-4 shrink-0 text-blue-600" />
                <span>The Interactive Graph has been adjusted to illustrate this exact past-paper case!</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STRUCTURED WRITTEN QUESTION MODE */}
      {activeMode === 'structured' && (
        <div className="space-y-4 animate-fade-in text-xs">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-mono text-[10px] font-bold">
                Source: {currentSQ.source}
              </span>
              <span className="font-semibold text-slate-500 font-mono">[{currentSQ.marks} Marks]</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm leading-relaxed">{currentSQ.questionText}</h4>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-4 shadow-2xs">
            <h5 className="font-bold text-slate-800 text-xs mb-3 flex items-center gap-1">
              <Award className="w-4 h-4 text-blue-600" />
              HKDSE Model Marking Walkthrough:
            </h5>

            <div className="space-y-3">
              {currentSQ.steps.map((step, idx) => {
                const isOpen = sqExpandedStep === idx;
                return (
                  <div
                    key={idx}
                    className={`border rounded-xl bg-white transition-all overflow-hidden ${isOpen ? 'border-blue-500 shadow-xs' : 'border-slate-200 hover:border-slate-300'}`}
                  >
                    {/* Header */}
                    <button
                      onClick={() => handleSyncSQStep(idx)}
                      className="w-full text-left p-3 font-semibold text-slate-800 flex items-center justify-between"
                    >
                      <span>{step.title}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono font-bold border border-slate-200">
                        {isOpen ? 'Active Step' : 'Click to Sync'}
                      </span>
                    </button>

                    {/* Step body */}
                    {isOpen && (
                      <div className="px-3 pb-3 pt-1 border-t border-slate-200 space-y-2 text-slate-600 animate-fade-in">
                        <p className="leading-relaxed font-medium text-slate-700">{step.text}</p>
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-800 text-[11px] font-semibold flex items-center gap-1">
                          <Info className="w-3.5 h-3.5 shrink-0 text-blue-600" />
                          <span>Simulation sync action: {step.diagramHint}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
