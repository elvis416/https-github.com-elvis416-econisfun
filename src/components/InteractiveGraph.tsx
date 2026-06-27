import React, { useRef, useEffect, useState } from 'react';
import { SimulationState, ElasticityType } from '../types';
import { Info, HelpCircle, CornerDownRight } from 'lucide-react';

interface InteractiveGraphProps {
  state: SimulationState;
  onChange: (updater: (prev: SimulationState) => SimulationState) => void;
}

export default function InteractiveGraph({ state, onChange }: InteractiveGraphProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Chart layout dimensions
  const width = 500;
  const height = 350;
  const padding = { top: 40, right: 40, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scale functions
  const x = (q: number) => padding.left + (q / 100) * chartWidth;
  const y = (p: number) => padding.top + ((100 - p) / 100) * chartHeight;

  // Reverse scale for dragging
  const qFromX = (svgX: number) => {
    const relativeX = svgX - padding.left;
    const computedQ = (relativeX / chartWidth) * 100;
    return Math.max(0, Math.min(100, Math.round(computedQ)));
  };

  // 1. Demand elasticity and slope parameters
  let B = 0.8; // default unitary-like slope
  if (state.demandElasticity === 'elastic') B = 0.35;
  if (state.demandElasticity === 'inelastic') B = 1.5;
  if (state.demandElasticity === 'perfectly-elastic') B = 0;
  if (state.demandElasticity === 'perfectly-inelastic') B = 8.0; // Simulated steep vertical for stability

  // 2. Anchors and curves equations
  const pDemandAnchor = 50 + state.demandShift;
  const pSupplyAnchor = 50 - state.supplyShift;
  const supplySlope = 0.7;

  // Demand: P_D(Q) = pDemandAnchor - B * (Q - 50)
  const getDemandPrice = (q: number) => {
    if (state.demandElasticity === 'perfectly-elastic') {
      return Math.max(0, Math.min(100, pDemandAnchor));
    }
    const val = pDemandAnchor - B * (q - 50);
    return Math.max(0, Math.min(100, val));
  };

  // Supply: P_S(Q) = pSupplyAnchor + 0.7 * (Q - 50)
  const getSupplyPrice = (q: number) => {
    const val = pSupplyAnchor + supplySlope * (q - 50);
    return Math.max(0, Math.min(100, val));
  };

  // 3. Equilibrium (No Quota)
  let Q0 = 50;
  if (state.demandElasticity === 'perfectly-elastic') {
    Q0 = 50 + (pDemandAnchor - pSupplyAnchor) / supplySlope;
  } else if (state.demandElasticity === 'perfectly-inelastic') {
    Q0 = 50;
  } else {
    Q0 = 50 + (pDemandAnchor - pSupplyAnchor) / (B + supplySlope);
  }
  Q0 = Math.max(10, Math.min(90, Math.round(Q0)));
  const P0 = Math.max(10, Math.min(90, Math.round(getSupplyPrice(Q0))));

  // 4. Quota status
  const isEffective = state.quotaValue < Q0;
  const Q_mkt = isEffective ? state.quotaValue : Q0;
  const P_d = Math.round(getDemandPrice(Q_mkt));
  const P_s = Math.round(getSupplyPrice(Q_mkt));
  const P_mkt = isEffective ? P_d : P0;

  // Surpluses integrals
  const getAreaUnderDemand = (q: number) => {
    if (state.demandElasticity === 'perfectly-elastic') {
      return pDemandAnchor * q;
    }
    // Integral of (pDemandAnchor + 50*B - B*x) = (pDemandAnchor + 50*B)*q - 0.5*B*q^2
    const coef = pDemandAnchor + 50 * B;
    return coef * q - 0.5 * B * q * q;
  };

  const getAreaUnderSupply = (q: number) => {
    // Integral of (pSupplyAnchor - 50*0.7 + 0.7*x) = (pSupplyAnchor - 35)*q + 0.35*q^2
    const coef = pSupplyAnchor - 35;
    return coef * q + 0.35 * q * q;
  };

  // SURPLUS CALCULATIONS (values are scaled relative to standard 100x100 grid for intuitive display)
  const CS_before = Math.round(getAreaUnderDemand(Q0) - P0 * Q0);
  const PS_before = Math.round(P0 * Q0 - getAreaUnderSupply(Q0));
  const TSS_before = CS_before + PS_before;

  const CS_after = Math.round(getAreaUnderDemand(Q_mkt) - P_mkt * Q_mkt);
  const QuotaRent = isEffective ? Math.round((P_d - P_s) * Q_mkt) : 0;
  const SS_after = Math.round(P_s * Q_mkt - getAreaUnderSupply(Q_mkt));
  const TSS_after = CS_after + QuotaRent + SS_after;
  const DWL = Math.max(0, TSS_before - TSS_after);

  // Total Expenditure (Revenue)
  const TE_before = P0 * Q0;
  const TE_after = P_mkt * Q_mkt;
  const TE_change_pct = ((TE_after - TE_before) / TE_before) * 100;

  // Interactivity handlers
  const handleMouseDown = () => setIsDragging(true);
  
  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const newQ = qFromX(clientX);
    onChange(prev => ({ ...prev, quotaValue: newQ }));
  };

  // Helper values for drawing paths
  const P_D_0 = Math.min(100, Math.round(getDemandPrice(0)));
  const P_D_100 = Math.round(getDemandPrice(100));
  const P_S_0 = Math.max(0, Math.round(getSupplyPrice(0)));
  const P_S_100 = Math.round(getSupplyPrice(100));

  // Highlighting specific surplus areas on click
  const selectArea = (area: 'cs' | 'ps' | 'quota-rent' | 'dwl') => {
    onChange(prev => ({
      ...prev,
      selectedArea: prev.selectedArea === area ? null : area
    }));
  };

  // Text explanations for selected areas
  const getAreaExplanation = () => {
    switch (state.selectedArea) {
      case 'cs':
        return {
          title: "Consumer Surplus (CS)",
          before: `$${CS_before}`,
          after: `$${CS_after}`,
          change: `$${CS_after - CS_before}`,
          desc: "Consumer surplus represents the difference between consumers' maximum willingness to pay (the demand curve) and the price they actually pay. Under an effective quota, price rises to the demand price, causing CS to drop heavily.",
          dseTip: "The loss in CS goes partly to Quota Rent (rectangle) and partly to Deadweight Loss (top part of the DWL triangle). Be prepared to identify these shaded areas in Paper 2!"
        };
      case 'ps':
        return {
          title: "Sellers' Surplus (Net of Quota Rent)",
          before: `$${PS_before}`,
          after: `$${SS_after}`,
          change: `$${SS_after - PS_before}`,
          desc: "Sellers' net surplus is the area above the supply curve and below the price they net (which is the supply price Ps). Because quantity transacted falls to Qq, sellers contract output, and their net surplus shrinks.",
          dseTip: "In DSE, always read the question carefully to see who holds the quota licenses. If sellers receive them for free, their total surplus is Sellers' Surplus + Quota Rent."
        };
      case 'quota-rent':
        return {
          title: "Quota Rent (Premium)",
          before: "$0",
          after: `$${QuotaRent}`,
          change: `+$${QuotaRent}`,
          desc: "Quota rent is the rectangle of economic profit created by the gap between the demand price (Pd) and supply price (Ps) for the restricted units Qq. It represents a redistribution of surplus from consumers to the license holders.",
          dseTip: "Quota Rent = (Pd - Ps) × Qq. If the government decides to auction the quota licenses, this quota rent is fully captured by the government as revenue."
        };
      case 'dwl':
        return {
          title: "Deadweight Loss (DWL)",
          before: "$0",
          after: `$${DWL}`,
          change: `+$${DWL}`,
          desc: "Deadweight loss represents the mutual gains from trade that are lost due to the quantity restriction. For units between Qq and Q0, the marginal benefit (consumers' willingness to pay) exceeds the marginal cost of production, but these units are banned from being transacted.",
          dseTip: "DWL always points towards the efficient equilibrium quantity (Q0). The size of DWL varies strongly depending on the price elasticity of demand!"
        };
      default:
        return null;
    }
  };

  const activeExp = getAreaExplanation();
  return (
    <div id="interactive-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      {/* Graph Area */}
      <div className="lg:col-span-7 flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Interactive Quota Diagram</h3>
            <p className="text-xs text-slate-500 font-medium">Drag the yellow Quota line or use the slider below</p>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${isEffective ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-slate-50 text-slate-500 border border-slate-200'}`}>
            {isEffective ? '● Effective Quota' : '○ Ineffective Quota'}
          </span>
        </div>

        {/* SVG Drawing Canvas */}
        <div className="relative border border-slate-200 rounded-xl bg-slate-50/50 p-2.5 shadow-xs w-full max-w-[500px]">
          <svg
            id="quota-svg"
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto cursor-crosshair select-none overflow-visible"
            onMouseMove={handleMouseMove}
            onMouseDown={handleMouseDown}
          >
            {/* 1. Grid lines */}
            <line x1={x(0)} y1={y(50)} x2={x(100)} y2={y(50)} stroke="#e2e8f0" strokeDasharray="3 3" />
            <line x1={x(50)} y1={y(0)} x2={x(50)} y2={y(100)} stroke="#e2e8f0" strokeDasharray="3 3" />

            {/* 2. Shaded Surplus Areas */}
            {/* Consumer Surplus (CS) */}
            <path
              id="area-cs"
              d={`M ${x(0)} ${y(P_mkt)} L ${x(0)} ${y(P_D_0)} L ${x(Q_mkt)} ${y(P_mkt)} Z`}
              fill={state.selectedArea === 'cs' ? '#10b981' : '#10b981'}
              fillOpacity={state.selectedArea === 'cs' ? 0.4 : 0.12}
              className="transition-all duration-200 hover:fill-emerald-500 hover:fill-opacity-30 cursor-pointer"
              onClick={() => selectArea('cs')}
            />

            {/* Quota Rent (Effective only) */}
            {isEffective && (
              <rect
                id="area-quota-rent"
                x={x(0)}
                y={y(P_d)}
                width={x(Q_mkt) - x(0)}
                height={y(P_s) - y(P_d)}
                fill={state.selectedArea === 'quota-rent' ? '#3b82f6' : '#3b82f6'}
                fillOpacity={state.selectedArea === 'quota-rent' ? 0.45 : 0.15}
                className="transition-all duration-200 hover:fill-blue-500 hover:fill-opacity-30 cursor-pointer"
                onClick={() => selectArea('quota-rent')}
              />
            )}

            {/* Sellers' Surplus (SS) Net */}
            <path
              id="area-ss"
              d={`M ${x(0)} ${y(P_s)} L ${x(Q_mkt)} ${y(P_s)} L ${x(0)} ${y(P_S_0)} Z`}
              fill={state.selectedArea === 'ps' ? '#8b5cf6' : '#8b5cf6'}
              fillOpacity={state.selectedArea === 'ps' ? 0.4 : 0.1}
              className="transition-all duration-200 hover:fill-violet-500 hover:fill-opacity-30 cursor-pointer"
              onClick={() => selectArea('ps')}
            />

            {/* Deadweight Loss (DWL) */}
            {isEffective && (
              <path
                id="area-dwl"
                d={`M ${x(Q_mkt)} ${y(P_d)} L ${x(Q0)} ${y(P0)} L ${x(Q_mkt)} ${y(P_s)} Z`}
                fill={state.selectedArea === 'dwl' ? '#ef4444' : '#ef4444'}
                fillOpacity={state.selectedArea === 'dwl' ? 0.5 : 0.15}
                className="transition-all duration-200 hover:fill-rose-500 hover:fill-opacity-30 cursor-pointer"
                onClick={() => selectArea('dwl')}
              />
            )}

            {/* 3. Curve Lines */}
            {/* Demand Curve (D) */}
            <line
              x1={x(0)}
              y1={y(P_D_0)}
              x2={x(100)}
              y2={y(P_D_2_endpoint())}
              stroke="#0f172a"
              strokeWidth="3"
              className="transition-all duration-150"
            />
            <text x={x(92)} y={y(P_D_90() + 3)} className="text-xs font-semibold fill-slate-700">D</text>

            {/* Supply Curve (S) */}
            <line
              x1={x(0)}
              y1={y(P_S_0)}
              x2={x(100)}
              y2={y(Math.min(100, pSupplyAnchor + 0.7 * 50))}
              stroke="#475569"
              strokeWidth="3"
            />
            <text x={x(92)} y={y(pSupplyAnchor + 0.7 * 42)} className="text-xs font-semibold fill-slate-700">S</text>

            {/* Original Equilibrium helper lines */}
            <line x1={x(0)} y1={y(P0)} x2={x(Q0)} y2={y(P0)} stroke="#94a3b8" strokeDasharray="3,3" />
            <line x1={x(Q0)} y1={y(0)} x2={x(Q0)} y2={y(P0)} stroke="#94a3b8" strokeDasharray="3,3" />
            <circle cx={x(Q0)} cy={y(P0)} r="4" className="fill-slate-800" />
            <text x={x(Q0) + 5} y={y(P0) - 5} className="font-sans text-[10px] fill-slate-600 font-semibold">E₀</text>

            {/* Quota Line (Vertical) */}
            <line
              x1={x(state.quotaValue)}
              y1={y(0)}
              x2={x(state.quotaValue)}
              y2={y(100)}
              stroke={isEffective ? "#e11d48" : "#94a3b8"}
              strokeWidth="2.5"
              strokeDasharray={isEffective ? "none" : "4,4"}
              className="cursor-col-resize transition-colors duration-200"
            />
            <rect
              x={x_pos(state.quotaValue) - 16}
              y={12}
              width="32"
              height="18"
              rx="4"
              className={`${isEffective ? 'fill-amber-500' : 'bg-slate-400 fill-slate-400'} shadow cursor-pointer`}
              title="Drag Quota"
            />
            <text x={x_pos(state.quotaValue)} y={22} textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">Q_q</text>

            {/* Helper points for effective quota */}
            {isEffective && (
              <>
                {/* Pd helper line */}
                <line x1={x(0)} y1={y(P_d)} x2={x(Q_mkt)} y2={y(P_d)} stroke="#e11d48" strokeDasharray="2,2" />
                <circle cx={x(Q_mkt)} cy={y(P_d)} r="4" className="fill-rose-600" />
                <text x={x(0) - 25} y={y(P_d) + 4} className="font-mono text-[10px] fill-rose-600 font-bold">P_d</text>

                {/* Ps helper line */}
                <line x1={x(0)} y1={y(P_s)} x2={x(Q_mkt)} y2={y(P_s)} stroke="#8b5cf6" strokeDasharray="2,2" />
                <circle cx={x(Q_mkt)} cy={y(P_s)} r="4" className="fill-violet-600" />
                <text x={x(0) - 25} y={y(P_s) + 4} className="font-mono text-[10px] fill-violet-600 font-bold">P_s</text>
              </>
            )}

            {/* Original P0 and Q0 text labels */}
            <text x={x(0) - 25} y={y(P0)} className="font-mono text-[10px] fill-slate-500">P₀</text>
            <text x={x(Q0)} y={y(0) + 15} textAnchor="middle" className="font-mono text-[10px] fill-slate-500">Q₀</text>
            <text x={x(state.quotaValue)} y={y(0) + 30} textAnchor="middle" className={`font-mono text-[10px] font-bold ${isEffective ? 'fill-rose-600' : 'fill-slate-500'}`}>Q_q({state.quotaValue})</text>

            {/* Axes */}
            {/* Y axis */}
            <line x1={x(0)} y1={y(0)} x2={x(0)} y2={y(100)} stroke="#1e293b" strokeWidth="2" />
            {/* X axis */}
            <line x1={x(0)} y1={y(0)} x2={x(100)} y2={y(0)} stroke="#1e293b" strokeWidth="2" />

            {/* Labels */}
            <text x={x(100) + 10} y={y(0) + 4} className="text-xs font-semibold fill-slate-800">Qty (Q)</text>
            <text x={x(0)} y={y(100) - 10} textAnchor="middle" className="text-xs font-semibold fill-slate-800">Price (P)</text>
          </svg>
        </div>

        {/* Legend buttons to highlight areas */}
        <div className="grid grid-cols-2 gap-3 mt-4 w-full">
          <button
            onClick={() => selectArea('cs')}
            className={`px-3 py-2.5 text-xs font-medium border rounded-lg transition-all flex items-center justify-between shadow-xs ${state.selectedArea === 'cs' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block"></span>
              Consumer Surplus
            </span>
            <span className="font-mono font-semibold">${CS_after}</span>
          </button>
          <button
            onClick={() => selectArea('ps')}
            className={`px-3 py-2.5 text-xs font-medium border rounded-lg transition-all flex items-center justify-between shadow-xs ${state.selectedArea === 'ps' ? 'bg-violet-50 border-violet-500 text-violet-700 font-bold' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-violet-500 rounded-full inline-block"></span>
              Sellers' Net Surplus
            </span>
            <span className="font-mono font-semibold">${SS_after}</span>
          </button>
          <button
            onClick={() => selectArea('quota-rent')}
            disabled={!isEffective}
            className={`px-3 py-2.5 text-xs font-medium border rounded-lg transition-all flex items-center justify-between shadow-xs ${!isEffective ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200' : state.selectedArea === 'quota-rent' ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full inline-block"></span>
              Quota Rent
            </span>
            <span className="font-mono font-semibold">${QuotaRent}</span>
          </button>
          <button
            onClick={() => selectArea('dwl')}
            disabled={!isEffective}
            className={`px-3 py-2.5 text-xs font-medium border rounded-lg transition-all flex items-center justify-between shadow-xs ${!isEffective ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200' : state.selectedArea === 'dwl' ? 'bg-rose-50 border-rose-500 text-rose-700 font-bold' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'}`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full inline-block"></span>
              Deadweight Loss (DWL)
            </span>
            <span className="font-mono font-semibold text-rose-600">${DWL}</span>
          </button>
        </div>
      </div>

      {/* Numerical calculations and Explanation Area */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <div className="border-b border-slate-200 pb-3 mb-4">
            <h4 className="font-bold text-slate-900 text-base">Concept Cleaner & Calculations</h4>
            <p className="text-xs text-slate-500 font-medium">Live quantitative assessment based on current sliders</p>
          </div>

          {/* Quick Metrics Table */}
          <div className="space-y-2 mb-4 bg-slate-50 p-4 rounded-xl border border-slate-200 font-sans shadow-xs">
            <div className="flex justify-between text-xs py-1.5 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Equilibrium Point (E₀)</span>
              <span className="font-mono font-bold text-slate-800">Q₀ = {Q0} | P₀ = ${P0}</span>
            </div>
            <div className="flex justify-between text-xs py-1.5 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Transacted Quantity (Q_mkt)</span>
              <span className="font-mono font-bold text-slate-800">{Q_mkt} {isEffective && <span className="text-rose-600 text-[10px] font-bold">(restricted)</span>}</span>
            </div>
            <div className="flex justify-between text-xs py-1.5 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Market Price (P_mkt)</span>
              <span className="font-mono font-bold text-slate-800">${P_mkt} {isEffective && <span className="text-rose-600 text-[10px] font-bold">(rose by ${P_mkt - P0})</span>}</span>
            </div>
            {isEffective && (
              <div className="flex justify-between text-xs py-1.5 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Quota Premium (Rent per unit)</span>
                <span className="font-mono font-bold text-blue-600">${P_d - P_s} <span className="text-[10px] font-medium text-slate-400">({P_d} - {P_s})</span></span>
              </div>
            )}
            <div className="flex justify-between text-xs py-1.5">
              <span className="text-slate-500 font-medium">Total Expenditure (TE = P × Q)</span>
              <div className="text-right">
                <span className="font-mono font-bold text-slate-800">${TE_after} </span>
                <span className={`text-[10px] font-bold ${TE_after > TE_before ? 'text-blue-600' : TE_after < TE_before ? 'text-rose-600' : 'text-slate-500'}`}>
                  ({TE_after > TE_before ? '▲' : TE_after < TE_before ? '▼' : ''} {Math.abs(TE_change_pct).toFixed(1)}%)
                </span>
              </div>
            </div>
          </div>

          {/* Elasticity Rule Explainer */}
          <div className="bg-blue-50/50 border border-blue-200 p-3.5 rounded-xl text-xs text-slate-700 mb-4 shadow-xs">
            <span className="font-bold text-blue-800 flex items-center gap-1.5 mb-1.5">
              <Info className="w-3.5 h-3.5 text-blue-600" />
              Elasticity & Expenditure Rule:
            </span>
            <p className="leading-relaxed">
              When quota increases price, transacted quantity drops. Since demand is{' '}
              <strong className="text-slate-900 underline font-semibold">
                {state.demandElasticity === 'elastic' && 'Elastic (Ed > 1)'}
                {state.demandElasticity === 'inelastic' && 'Inelastic (Ed < 1)'}
                {state.demandElasticity === 'unitary' && 'Unitary (Ed = 1)'}
                {state.demandElasticity === 'perfectly-elastic' && 'Perfectly Elastic (Ed = ∞)'}
                {state.demandElasticity === 'perfectly-inelastic' && 'Perfectly Inelastic (Ed = 0)'}
              </strong>
              , the percentage decrease in Q is{' '}
              <strong className="text-slate-900 font-bold">
                {state.demandElasticity === 'elastic' && 'GREATER than'}
                {state.demandElasticity === 'inelastic' && 'SMALLER than'}
                {state.demandElasticity === 'unitary' && 'EQUAL to'}
                {state.demandElasticity === 'perfectly-elastic' && 'INFINITELY larger than'}
                {state.demandElasticity === 'perfectly-inelastic' && 'ZERO (no quantity drop, so only price rise)'}
              </strong>{' '}
              the percentage increase in price. Thus, total spending{' '}
              <span className={`font-extrabold ${TE_after > TE_before ? 'text-blue-600' : TE_after < TE_before ? 'text-rose-600' : 'text-slate-700'}`}>
                {TE_after > TE_before ? 'INCREASED' : TE_after < TE_before ? 'DECREASED' : 'REMAINED CONSTANT'}
              </span>
              .
            </p>
          </div>
        </div>

        {/* Dynamic Detail Card from selected area */}
        <div className="min-h-[140px] border border-slate-200 bg-slate-50 rounded-xl p-4 flex flex-col justify-between shadow-xs">
          {activeExp ? (
            <div className="animate-fade-in space-y-2">
              <div className="flex justify-between items-start">
                <h5 className="font-bold text-slate-800 text-sm">{activeExp.title}</h5>
                <span className="text-[10px] font-mono bg-slate-200 px-1.5 py-0.5 rounded font-bold text-slate-700 border border-slate-300">
                  Change: {activeExp.change}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{activeExp.desc}</p>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-[11px] text-blue-800 leading-relaxed shadow-2xs">
                <span className="font-bold block mb-0.5 text-blue-950">💡 Exam Strategy:</span>
                {activeExp.dseTip}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-6 text-slate-400">
              <HelpCircle className="w-8 h-8 stroke-[1.5] mb-2 text-slate-300" />
              <p className="text-xs font-semibold text-slate-500">Interactive Analysis Box</p>
              <p className="text-[11px] max-w-[200px] mt-1 text-slate-400">Click on any shaded surplus zone in the graph to activate concept cleaning</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Helper coordinate conversions
  function x_pos(q: number) { return x(q); }

  function P_D_90() {
    return Math.round(getDemandPrice(90));
  }

  function P_D_2_endpoint() {
    if (state.demandElasticity === 'perfectly-elastic') return pDemandAnchor;
    const val = pDemandAnchor - B * (100 - 50);
    return Math.max(0, Math.min(100, val));
  }
}
