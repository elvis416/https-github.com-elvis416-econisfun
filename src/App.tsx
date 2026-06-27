import React, { useState } from 'react';
import { SimulationState, ElasticityType } from './types';
import InteractiveGraph from './components/InteractiveGraph';
import ConceptCleaner from './components/ConceptCleaner';
import PracticeZone from './components/PracticeZone';
import FormulaSheet from './components/FormulaSheet';
import { 
  TrendingUp, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  Award, 
  Info, 
  Percent, 
  Coins, 
  BookOpen, 
  Sliders, 
  CheckSquare, 
  AlertTriangle 
} from 'lucide-react';

export default function App() {
  const [state, setState] = useState<SimulationState>({
    quotaValue: 40,
    demandElasticity: 'unitary',
    demandShift: 0,
    supplyShift: 0,
    selectedArea: null
  });

  const [activeWorkspace, setActiveWorkspace] = useState<'concepts' | 'practice' | 'cheat-sheet'>('concepts');

  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({
    'check-1': false,
    'check-2': false,
    'check-3': false,
    'check-4': false,
    'check-5': false,
    'check-6': false,
  });

  const handleStateChange = (updater: (prev: SimulationState) => SimulationState) => {
    setState(prev => updater(prev));
  };

  const handleChecklistToggle = (id: string) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedChecklistCount = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col justify-between">
      {/* 1. Header Bar in sleek slate-900 theme */}
      <header className="bg-slate-900 text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg text-white">
            E
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              DSE Econ Pro <span className="text-slate-400 font-normal">| Quota Concept Master</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">
              Microeconomics Curriculum Revision Workspace • Aligned with HKEAA Guidelines
            </p>
          </div>
        </div>

        {/* Quick learning progress badge & dynamic links */}
        <div className="flex items-center gap-4 text-sm font-medium">
          <div className="flex gap-4 text-xs text-slate-300 hidden md:flex mr-2 border-r border-slate-800 pr-4">
            <span className="text-blue-400 border-b-2 border-blue-400 pb-0.5">Market Intervention</span>
            <span>Microeconomics</span>
            <span>Past Paper Trends</span>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-800 border border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-200">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Syllabus Checklist:</span>
            </div>
            <span className="font-mono bg-blue-600 text-white px-2 py-0.5 rounded text-[11px] font-bold">
              {completedChecklistCount}/6 Cleared
            </span>
          </div>
        </div>
      </header>

      {/* 2. Main Workspace Layout */}
      <main className="max-w-7xl mx-auto px-6 py-8 w-full flex-grow grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: The Interactive Graph Dashboard (Saves space, always visible) */}
        <div className="xl:col-span-7 flex flex-col gap-6">
          
          {/* Main Visualizer Panel */}
          <InteractiveGraph state={state} onChange={handleStateChange} />

          {/* Real-time Adjuster Panel */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-slate-800 text-sm">Live Simulator Adjustments</h3>
              </div>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase tracking-wider">Control Panel</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              
              {/* Elasticity select */}
              <div className="space-y-2">
                <label className="font-bold text-slate-700 block">Select Price Elasticity of Demand (Ed):</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['unitary', 'elastic', 'inelastic'] as const).map(el => (
                    <button
                      key={el}
                      onClick={() => setState(prev => ({ ...prev, demandElasticity: el }))}
                      className={`py-2 rounded-lg border text-center font-semibold capitalize transition-all ${state.demandElasticity === el ? 'bg-blue-600 text-white border-transparent shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'}`}
                    >
                      {el}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                  {(['perfectly-elastic', 'perfectly-inelastic'] as const).map(el => (
                    <button
                      key={el}
                      onClick={() => setState(prev => ({ ...prev, demandElasticity: el }))}
                      className={`py-1.5 rounded-lg border text-center font-semibold text-[10px] capitalize transition-all ${state.demandElasticity === el ? 'bg-blue-600 text-white border-transparent shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'}`}
                    >
                      {el.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shifters */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-slate-700">
                    <span>Demand Shift (D):</span>
                    <span className="font-mono text-blue-600 font-bold">
                      {state.demandShift > 0 ? `+${state.demandShift}` : state.demandShift < 0 ? state.demandShift : 'No Shift'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-30"
                    max="30"
                    value={state.demandShift}
                    onChange={(e) => setState(prev => ({ ...prev, demandShift: Number(e.target.value) }))}
                    className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Decrease (Left)</span>
                    <span>Increase (Right)</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-slate-700">
                    <span>Supply Shift (S):</span>
                    <span className="font-mono text-blue-600 font-bold">
                      {state.supplyShift > 0 ? `+${state.supplyShift}` : state.supplyShift < 0 ? state.supplyShift : 'No Shift'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-30"
                    max="30"
                    value={state.supplyShift}
                    onChange={(e) => setState(prev => ({ ...prev, supplyShift: Number(e.target.value) }))}
                    className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Decrease (Left)</span>
                    <span>Increase (Right)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Presets / Clear shifts */}
            <div className="flex justify-end border-t border-slate-100 pt-3">
              <button
                onClick={() => setState({
                  quotaValue: 40,
                  demandElasticity: 'unitary',
                  demandShift: 0,
                  supplyShift: 0,
                  selectedArea: null
                })}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-1 border border-slate-200"
              >
                Reset Graph to Default Equilibrium
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Tabbed Active Learning Panels */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          
          {/* Tab Selector Buttons */}
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveWorkspace('concepts')}
              className={`flex-1 py-3 rounded-lg text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 ${activeWorkspace === 'concepts' ? 'bg-slate-900 text-white font-bold shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Pitfalls & Concepts
            </button>
            <button
              onClick={() => setActiveWorkspace('practice')}
              className={`flex-1 py-3 rounded-lg text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 ${activeWorkspace === 'practice' ? 'bg-slate-900 text-white font-bold shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Award className="w-3.5 h-3.5" />
              Past Papers
            </button>
            <button
              onClick={() => setActiveWorkspace('cheat-sheet')}
              className={`flex-1 py-3 rounded-lg text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 ${activeWorkspace === 'cheat-sheet' ? 'bg-slate-900 text-white font-bold shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Cheat Sheet
            </button>
          </div>

          {/* Active Tab Panel */}
          <div className="flex-grow">
            {activeWorkspace === 'concepts' && (
              <ConceptCleaner state={state} onChange={handleStateChange} />
            )}
            {activeWorkspace === 'practice' && (
              <PracticeZone state={state} onChange={handleStateChange} />
            )}
            {activeWorkspace === 'cheat-sheet' && (
              <FormulaSheet />
            )}
          </div>
        </div>
      </main>

      {/* 3. Bottom Syllabus Checklist Segment */}
      <section className="bg-white border-t border-slate-200 py-10 px-6 mt-8 shadow-inner">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-blue-600" />
            <h3 className="font-display font-bold text-slate-900 text-base">HKEAA Economics Syllabus Checklist</h3>
          </div>
          <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
            HKEAA C&A Guide requirements for the topic of Quota. Self-assess your revision progress by ticking the goals you have cleaned using this workspace:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            <button
              onClick={() => handleChecklistToggle('check-1')}
              className={`p-4 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${checklist['check-1'] ? 'bg-blue-50/55 border-blue-500 text-slate-900 font-semibold shadow-xs' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              <span className={`w-4 h-4 rounded-md border flex items-center justify-center mt-0.5 ${checklist['check-1'] ? 'bg-blue-600 border-transparent text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                ✓
              </span>
              <div>
                <span className="font-bold block text-slate-900">Effective vs Ineffective Quotas</span>
                <span className="text-[11px] text-slate-500 block mt-1">Understand how the relationship between Q₀ and Qq dictates binding.</span>
              </div>
            </button>

            <button
              onClick={() => handleChecklistToggle('check-2')}
              className={`p-4 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${checklist['check-2'] ? 'bg-blue-50/55 border-blue-500 text-slate-900 font-semibold shadow-xs' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              <span className={`w-4 h-4 rounded-md border flex items-center justify-center mt-0.5 ${checklist['check-2'] ? 'bg-blue-600 border-transparent text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                ✓
              </span>
              <div>
                <span className="font-bold block text-slate-900">Kinked Supply Curve Construction</span>
                <span className="text-[11px] text-slate-500 block mt-1">Learn why the supply curve becomes perfectly vertical at Qq.</span>
              </div>
            </button>

            <button
              onClick={() => handleChecklistToggle('check-3')}
              className={`p-4 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${checklist['check-3'] ? 'bg-blue-50/55 border-blue-500 text-slate-900 font-semibold shadow-xs' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              <span className={`w-4 h-4 rounded-md border flex items-center justify-center mt-0.5 ${checklist['check-3'] ? 'bg-blue-600 border-transparent text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                ✓
              </span>
              <div>
                <span className="font-bold block text-slate-900">Welfare & Surplus Changes</span>
                <span className="text-[11px] text-slate-500 block mt-1">Master CS reduction, Sellers' Surplus net change, and Quota Rent.</span>
              </div>
            </button>

            <button
              onClick={() => handleChecklistToggle('check-4')}
              className={`p-4 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${checklist['check-4'] ? 'bg-blue-50/55 border-blue-500 text-slate-900 font-semibold shadow-xs' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              <span className={`w-4 h-4 rounded-md border flex items-center justify-center mt-0.5 ${checklist['check-4'] ? 'bg-blue-600 border-transparent text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                ✓
              </span>
              <div>
                <span className="font-bold block text-slate-900">Deadweight Loss Under Elasticity</span>
                <span className="text-[11px] text-slate-500 block mt-1">Examine how DWL triangle sizes behave under elastic vs inelastic demand.</span>
              </div>
            </button>

            <button
              onClick={() => handleChecklistToggle('check-5')}
              className={`p-4 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${checklist['check-5'] ? 'bg-blue-50/55 border-blue-500 text-slate-900 font-semibold shadow-xs' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              <span className={`w-4 h-4 rounded-md border flex items-center justify-center mt-0.5 ${checklist['check-5'] ? 'bg-blue-600 border-transparent text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                ✓
              </span>
              <div>
                <span className="font-bold block text-slate-900">Elasticity & Total Expenditure Rules</span>
                <span className="text-[11px] text-slate-500 block mt-1">Confidently apply the %▲P vs %▼Q rule to predict spending.</span>
              </div>
            </button>

            <button
              onClick={() => handleChecklistToggle('check-6')}
              className={`p-4 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${checklist['check-6'] ? 'bg-blue-50/55 border-blue-500 text-slate-900 font-semibold shadow-xs' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              <span className={`w-4 h-4 rounded-md border flex items-center justify-center mt-0.5 ${checklist['check-6'] ? 'bg-blue-600 border-transparent text-white' : 'bg-white border-slate-300 text-transparent'}`}>
                ✓
              </span>
              <div>
                <span className="font-bold block text-slate-900">Quota Abolishment & Tightening</span>
                <span className="text-[11px] text-slate-500 block mt-1">Analyze and draw market adjustments when quotas shift or are canceled.</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 text-center text-xs border-t border-slate-900 font-mono">
        <p className="max-w-2xl mx-auto px-4 leading-relaxed">
          This digital workspace is crafted to enhance analytical rigor for students sitting the HKDSE Economics Examination. Designed with desktop-first visual precision and compliant with the CDC-HKEAA Economics Curriculum Guide.
        </p>
      </footer>
    </div>
  );
}
