import { WalletCardWidget } from "@/components/dashboard/WalletCardWidget";
import {
	SAVINGS_GOALS,
	formatCurrency,
} from "@/components/dashboard/types";

export function CardsPage() {
	return (
		<main className="flex-1 overflow-y-auto bg-white pb-20 lg:pb-6">
			<div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-y-0 lg:divide-x">
				<div className="p-4 sm:p-6 lg:col-span-6">
					<WalletCardWidget />
				</div>

				<section
					aria-label="Savings goals and scheduled payments"
					className="p-4 sm:p-6 lg:col-span-6"
				>
					<div className="mb-4 flex items-center justify-between">
						<h2 className="text-sm font-semibold text-[#1E293B]">
							Goals and scheduled payments
						</h2>
						<span className="text-xs text-slate-500">
							{SAVINGS_GOALS.length} active
						</span>
					</div>

					<div className="divide-y divide-slate-200 border-t border-slate-200">
						{SAVINGS_GOALS.map((goal) => {
							const pct = Math.min(
								Math.round((goal.current / goal.target) * 100),
								100,
							);
							return (
								<div key={goal.id} className="py-4">
									<div className="flex items-center justify-between text-sm">
										<span className="font-medium text-[#1E293B]">
											{goal.title}
										</span>
										<span className="font-mono font-semibold tabular-nums text-[#0F2747]">
											{pct}%
										</span>
									</div>
									<p className="mt-0.5 text-xs text-slate-500">
										{goal.due}
									</p>
									<div className="mt-3 h-1.5 w-full overflow-hidden rounded-[4px] bg-slate-200">
										<div
											style={{ width: `${pct}%` }}
											className="h-full rounded-[4px] bg-[#10B981]"
										/>
									</div>
									<p className="mt-2 font-mono text-xs tabular-nums text-slate-500">
										{formatCurrency(goal.current)} saved of{" "}
										{formatCurrency(goal.target)}
									</p>
								</div>
							);
						})}
					</div>
				</section>
			</div>
		</main>
	);
}

export default CardsPage;
