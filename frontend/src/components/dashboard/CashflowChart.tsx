import { useState } from "react";
import { CASHFLOW_SERIES, formatCurrency } from "./types";

type Timeframe = keyof typeof CASHFLOW_SERIES;

interface CashflowChartProps {
	compact?: boolean;
}

export function CashflowChart({ compact = false }: CashflowChartProps) {
	const [timeframe, setTimeframe] = useState<Timeframe>("7D");
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

	const points = CASHFLOW_SERIES[timeframe];
	const maxVal = Math.max(
		...points.flatMap((p) => [p.inflow, p.outflow]),
		1000,
	);

	const totalIn = points.reduce((sum, p) => sum + p.inflow, 0);
	const totalOut = points.reduce((sum, p) => sum + p.outflow, 0);
	const activePoint = hoveredIndex !== null ? points[hoveredIndex] : null;

	return (
		<section aria-label="Cashflow overview" className="w-full">
			<div className="flex flex-wrap items-start justify-between gap-3">
				<div>
					<h2 className="text-sm font-semibold text-[#1E293B]">
						Cashflow
					</h2>
					<p className="mt-0.5 font-mono text-xs tabular-nums text-slate-500">
						{activePoint
							? `${activePoint.label} · In ${formatCurrency(activePoint.inflow)} · Out ${formatCurrency(activePoint.outflow)}`
							: `Inflow ${formatCurrency(totalIn)} · Outflow ${formatCurrency(totalOut)}`}
					</p>
				</div>

				<div className="flex items-center gap-3">
					<div className="hidden items-center gap-3 text-xs text-slate-500 sm:flex">
						<span className="flex items-center gap-1.5">
							<span className="h-2.5 w-2.5 rounded-[2px] bg-[#10B981]" />
							Inflow
						</span>
						<span className="flex items-center gap-1.5">
							<span className="h-2.5 w-2.5 rounded-[2px] bg-[#0F2747]" />
							Outflow
						</span>
					</div>

					<div
						role="group"
						aria-label="Chart timeframe"
						className="inline-flex rounded-[4px] border border-slate-200 bg-[#F8FAFC] p-0.5"
					>
						{(["7D", "30D", "90D"] as Timeframe[]).map((tf) => (
							<button
								key={tf}
								type="button"
								onClick={() => {
									setTimeframe(tf);
									setHoveredIndex(null);
								}}
								className={`rounded-[3px] px-2 py-0.5 text-xs font-medium transition ${
									timeframe === tf
										? "bg-white text-[#2563EB]"
										: "text-slate-500 hover:text-[#1E293B]"
								}`}
							>
								{tf}
							</button>
						))}
					</div>
				</div>
			</div>

			{/* Bar chart */}
			<div className={compact ? "mt-3" : "mt-5"}>
				<div
					className={`relative flex items-end gap-2 border-b border-slate-200 pb-1.5 sm:gap-4 ${
						compact ? "h-28" : "h-48"
					}`}
				>
					<div
						className={`pointer-events-none absolute inset-x-0 top-0 flex flex-col justify-between ${
							compact ? "h-24" : "h-44"
						}`}
					>
						<div className="border-t border-dashed border-slate-200" />
						<div className="border-t border-dashed border-slate-200" />
						<div className="border-t border-dashed border-slate-200" />
					</div>

					{points.map((point, index) => {
						const inHeight = Math.max(
							(point.inflow / maxVal) * 100,
							point.inflow > 0 ? 6 : 2,
						);
						const outHeight = Math.max(
							(point.outflow / maxVal) * 100,
							point.outflow > 0 ? 6 : 2,
						);
						const isHovered = hoveredIndex === index;

						return (
							<div
								key={point.label}
								onMouseEnter={() => setHoveredIndex(index)}
								onMouseLeave={() => setHoveredIndex(null)}
								className={`relative z-10 flex h-full flex-1 cursor-pointer flex-col items-center justify-end rounded-[4px] px-1 pt-1 transition ${
									isHovered ? "bg-[#F8FAFC]" : ""
								}`}
							>
								<div
									className={`flex w-full max-w-[48px] items-end justify-center gap-1.5 ${
										compact ? "h-24" : "h-40"
									}`}
								>
									<div
										style={{ height: `${inHeight}%` }}
										title={`Inflow: ${formatCurrency(point.inflow)}`}
										className="w-full max-w-[16px] rounded-t-[2px] bg-[#10B981] transition-all duration-200"
									/>
									<div
										style={{ height: `${outHeight}%` }}
										title={`Outflow: ${formatCurrency(point.outflow)}`}
										className="w-full max-w-[16px] rounded-t-[2px] bg-[#0F2747] transition-all duration-200"
									/>
								</div>
							</div>
						);
					})}
				</div>

				<div className="mt-1.5 flex gap-2 sm:gap-4">
					{points.map((point, index) => (
						<div
							key={point.label}
							className={`flex-1 truncate text-center text-[11px] font-medium ${
								hoveredIndex === index
									? "text-[#0F2747]"
									: "text-slate-400"
							}`}
						>
							{point.label}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
