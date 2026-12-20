import { useMemo } from "react";
import { CashflowChart } from "@/components/dashboard/CashflowChart";
import { useWallet } from "@/components/dashboard/WalletContext";
import {
	SPENDING_CATEGORIES,
	formatCurrency,
} from "@/components/dashboard/types";

export function AnalyticsPage() {
	const {
		transactions,
		isBalanceVisible,
		monthlyInflow,
		monthlyOutflow,
		netFlow,
	} = useWallet();

	const masked = (val: string) => (isBalanceVisible ? val : "₹ ••••••");

	const channelBreakdown = useMemo(() => {
		const map: Record<string, number> = {};
		for (const tx of transactions) {
			map[tx.channel] = (map[tx.channel] ?? 0) + tx.amount;
		}
		const total = Object.values(map).reduce((a, b) => a + b, 0) || 1;
		return Object.entries(map).map(([channel, totalAmount]) => ({
			channel,
			totalAmount,
			pct: Math.round((totalAmount / total) * 100),
		}));
	}, [transactions]);

	return (
		<main className="flex-1 overflow-y-auto bg-white pb-20 lg:pb-6">
			{/* Summary Strip */}
			<section
				aria-label="Analytics summary"
				className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 sm:grid-cols-3 sm:divide-y-0 sm:divide-x"
			>
				<div className="p-4 sm:p-5">
					<p className="text-xs text-slate-500">Total inflow</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#10B981]">
						{masked(formatCurrency(monthlyInflow))}
					</p>
				</div>

				<div className="p-4 sm:p-5">
					<p className="text-xs text-slate-500">Total outflow</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#1E293B]">
						{masked(formatCurrency(monthlyOutflow))}
					</p>
				</div>

				<div className="p-4 sm:p-5">
					<p className="text-xs text-slate-500">Net cashflow</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#0F2747]">
						{masked(formatCurrency(netFlow))}
					</p>
				</div>
			</section>

			<div className="border-b border-slate-200 p-4 sm:p-6">
				<CashflowChart />
			</div>

			<div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-y-0 lg:divide-x">
				{/* Category Budgets */}
				<section className="p-4 sm:p-6">
					<h2 className="text-sm font-semibold text-[#1E293B]">
						Spending by category
					</h2>
					<div className="mt-4 space-y-4">
						{SPENDING_CATEGORIES.map((cat) => {
							const pct = Math.min(
								Math.round((cat.amount / cat.limit) * 100),
								100,
							);
							return (
								<div key={cat.label}>
									<div className="mb-1.5 flex items-center justify-between text-xs">
										<span className="font-medium text-[#1E293B]">
											{cat.label}
										</span>
										<span className="font-mono tabular-nums text-slate-500">
											{formatCurrency(cat.amount)} /{" "}
											{formatCurrency(cat.limit)} ({pct}%)
										</span>
									</div>
									<div className="h-1.5 w-full overflow-hidden rounded-[4px] bg-slate-200">
										<div
											style={{ width: `${pct}%` }}
											className="h-full rounded-[4px] bg-[#0F2747]"
										/>
									</div>
								</div>
							);
						})}
					</div>
				</section>

				{/* Channel Volume */}
				<section className="p-4 sm:p-6">
					<h2 className="text-sm font-semibold text-[#1E293B]">
						Volume by payment channel
					</h2>
					<div className="mt-4 space-y-4">
						{channelBreakdown.map((item) => (
							<div key={item.channel}>
								<div className="mb-1.5 flex items-center justify-between text-xs">
									<span className="font-medium text-[#0F2747]">
										{item.channel}
									</span>
									<span className="font-mono tabular-nums text-slate-500">
										{formatCurrency(item.totalAmount)} ({item.pct}%)
									</span>
								</div>
								<div className="h-1.5 w-full overflow-hidden rounded-[4px] bg-slate-200">
									<div
										style={{ width: `${item.pct}%` }}
										className="h-full rounded-[4px] bg-[#2563EB]"
									/>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}

export default AnalyticsPage;
