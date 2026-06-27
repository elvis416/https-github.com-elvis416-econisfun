import React from 'react';
import { BookOpen, Sparkles, Check, Bookmark } from 'lucide-react';

export default function FormulaSheet() {
  return (
    <div id="formula-sheet-root" className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <BookOpen className="w-5 h-5 text-blue-600" />
        <h3 className="font-bold text-slate-900 text-lg">DSE Quota Cheat Sheet & Summary</h3>
      </div>

      <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
        {/* Section 1: Quota Basics */}
        <div>
          <h4 className="font-bold text-slate-850 flex items-center gap-1.5 mb-1.5 text-xs text-slate-900">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            1. Quota Effectiveness Rules
          </h4>
          <ul className="space-y-1.5 pl-3 list-none">
            <li className="flex items-start gap-1.5">
              <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span><strong>Effective Quota:</strong> Set <em>below</em> the free market quantity (Q_q &lt; Q_0). Forces quantity transacted down to Q_q and drives price up to P_d. Binds the market and results in <strong>excess demand / shortage</strong> (Q_0 - Q_q) at the original price P_0.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span><strong>Ineffective Quota:</strong> Set <em>above or equal to</em> the free market quantity (Q_q ≥ Q_0). No effect on equilibrium price (P_0) or transacted quantity (Q_0). The amount of quota unused is Q_q - Q_0.</span>
            </li>
          </ul>
        </div>

        {/* Section 2: Expenditure and Elasticity */}
        <div className="border-t border-slate-200 pt-3">
          <h4 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1.5 text-xs">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            2. Price Elasticity of Demand & Spending
          </h4>
          <p className="mb-2 text-[11px] text-slate-500">
            When an effective quota is imposed, Price rises (P ↑) and Quantity falls (Q ↓).
          </p>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
            <div>
              <span className="font-semibold text-slate-900 block">📊 Elastic Demand (Ed &gt; 1):</span>
              <span>% Decrease in Q is <em>greater</em> than % Increase in P ⇒ <strong>Total Expenditure decreases</strong>.</span>
            </div>
            <div>
              <span className="font-semibold text-slate-900 block">📊 Inelastic Demand (Ed &lt; 1):</span>
              <span>% Decrease in Q is <em>smaller</em> than % Increase in P ⇒ <strong>Total Expenditure increases</strong>.</span>
            </div>
            <div>
              <span className="font-semibold text-slate-900 block">📊 Unitary Demand (Ed = 1):</span>
              <span>% Decrease in Q is <em>equal</em> to % Increase in P ⇒ <strong>Total Expenditure remains unchanged</strong>.</span>
            </div>
          </div>
        </div>

        {/* Section 3: Welfare Math */}
        <div className="border-t border-slate-200 pt-3">
          <h4 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1.5 text-xs">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            3. Surplus & Efficiency Formulas
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1.5">
            <div className="p-2 border border-slate-200 rounded-lg">
              <span className="font-bold text-slate-900 block mb-0.5">Quota Rent (License Profit)</span>
              <p className="font-mono text-[11px] text-blue-750 bg-blue-50 p-1.5 rounded text-center font-bold border border-blue-100">
                QR = (P_d - P_s) × Q_q
              </p>
              <span className="text-[10px] text-slate-400 block mt-1 leading-snug">Represents a transfer of surplus, primarily from Consumer Surplus.</span>
            </div>
            <div className="p-2 border border-slate-200 rounded-lg">
              <span className="font-bold text-slate-900 block mb-0.5">Deadweight Loss (DWL)</span>
              <p className="font-mono text-[11px] text-rose-700 bg-rose-50 p-1.5 rounded text-center font-bold border border-rose-100">
                DWL = 1/2 × (P_d - P_s) × (Q_0 - Q_q)
              </p>
              <span className="text-[10px] text-slate-400 block mt-1 leading-snug">Represents the mutual gains from trade lost forever due to underproduction.</span>
            </div>
          </div>
        </div>

        {/* Section 4: Exam Memory Tip */}
        <div className="border-t border-slate-200 pt-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <h4 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1.5 text-xs">
            <Sparkles className="w-4 h-4 text-amber-500" />
            HKDSE High-Score Exam Rules
          </h4>
          <ul className="space-y-1.5 pl-1 list-none text-[11px] text-slate-600 leading-relaxed">
            <li className="flex items-start gap-1">
              <span className="text-amber-500 font-bold">•</span>
              <span><strong>Vertical Segment Check:</strong> Always draw the supply curve under quota as kinked: standard slope until $Q_q$, then a strictly vertical line upwards.</span>
            </li>
            <li className="flex items-start gap-1">
              <span className="text-amber-500 font-bold">•</span>
              <span><strong>Quota Abolishment:</strong> If a quota is abolished, it is the exact reverse of imposing it: price drops to $P_0$, quantity expands to $Q_0$, and DWL goes to 0.</span>
            </li>
            <li className="flex items-start gap-1">
              <span className="text-amber-500 font-bold">•</span>
              <span><strong>Elasticity of Supply:</strong> Elasticity of supply determines how the quota rent premium is shared, but does NOT affect the TE elasticity rule (which depends only on $E_d$).</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// Inline helper for cleanly using icons
function BookOpenIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
