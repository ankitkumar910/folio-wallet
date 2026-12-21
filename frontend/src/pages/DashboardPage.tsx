import { Link } from "react-router-dom";
import {
	ArrowDownLeft,
	ArrowUpRight,
	Eye,
	EyeOff,
	Plus,
	Send,
} from "lucide-react";
import { useWallet } from "@/components/dashboard/WalletContext";
import { formatCurrency } from "@/components/dashboard/types";

export function DashboardPage() {
	const {
		balance,
		transactions,
		isBalanceVisible,
		toggleBalanceVisibility,
		openModal,
		monthlyInflow,
		monthlyOutflow,
		netFlow,
	} = useWallet();

	const masked = (val: string) => (isBalanceVisible ? val : "₹ ••••••");
	const recentTransactions = transactions.slice(0, 5);

	return (
		<main className="flex w-full flex-1 flex-col bg-[#F8FAFC] lg:min-h-0 lg:overflow-hidden">
			{/* MOBILE UPI-FIRST LAYOUT (< lg) */}
			<div className="flex flex-col pb-24 lg:hidden">
				{/* B. Account Balance */}
				<section
					aria-label="Account balance"
					className="border-b border-slate-200 bg-[#0F2747] px-4 py-5 text-white"
				>
					<div className="flex items-center justify-between">
						<span className="text-xs text-slate-300">
							Wallet balance
						</span>
						<button
							type="button"
							onClick={toggleBalanceVisibility}
							aria-label={
								isBalanceVisible
									? "Hide balance"
									: "Show balance"
							}
							className="flex h-8 w-8 items-center justify-center rounded-[4px] text-slate-300 transition hover:bg-white/10 hover:text-white"
						>
							{isBalanceVisible ? (
								<Eye size={17} />
							) : (
								<EyeOff size={17} />
							)}
						</button>
					</div>

					<p className="mt-1 font-mono text-3xl font-semibold tracking-tight tabular-nums text-white">
						{masked(formatCurrency(balance))}
					</p>

					<div className="mt-4 grid grid-cols-2 gap-2.5">
						<button
							type="button"
							onClick={() => openModal("add")}
							className="flex h-10 items-center justify-center gap-1.5 rounded-[4px] bg-[#2563EB] text-xs font-medium text-white transition active:scale-[0.99]"
						>
							<Plus size={15} />
							<span>Add money</span>
						</button>
						<button
							type="button"
							onClick={() => openModal("send")}
							className="flex h-10 items-center justify-center gap-1.5 rounded-[4px] border border-white/25 bg-white/10 text-xs font-medium text-white transition active:scale-[0.99]"
						>
							<Send size={14} />
							<span>Send money</span>
						</button>
					</div>
				</section>

				{/* Financial Overview (Compact Strip) */}
				<section
					aria-label="Monthly overview"
					className="border-b border-slate-200 bg-white px-4 py-3.5"
				>
					<div className="mb-2.5 flex items-center justify-between">
						<h2 className="text-xs font-semibold text-[#1E293B]">
							This month
						</h2>
					</div>

					<div className="grid grid-cols-3 divide-x divide-slate-200">
						<div className="pr-2">
							<p className="text-[11px] text-slate-500">Inflow</p>
							<p className="mt-0.5 truncate font-mono text-xs font-semibold tabular-nums text-[#10B981]">
								{masked(formatCurrency(monthlyInflow))}
							</p>
						</div>
						<div className="px-3">
							<p className="text-[11px] text-slate-500">Outflow</p>
							<p className="mt-0.5 truncate font-mono text-xs font-semibold tabular-nums text-[#1E293B]">
								{masked(formatCurrency(monthlyOutflow))}
							</p>
						</div>
						<div className="pl-3">
							<p className="text-[11px] text-slate-500">Net</p>
							<p className="mt-0.5 truncate font-mono text-xs font-semibold tabular-nums text-[#0F2747]">
								{masked(formatCurrency(netFlow))}
							</p>
						</div>
					</div>
				</section>

				{/* F. Recent Transactions */}
				<section
					aria-label="Recent transactions"
					className="bg-white px-4 py-4"
				>
					<div className="mb-3 flex items-center justify-between">
						<h2 className="text-xs font-semibold text-[#1E293B]">
							Recent transactions
						</h2>
						<Link
							to="/dashboard/transactions"
							className="text-xs font-medium text-[#2563EB]"
						>
							View all
						</Link>
					</div>

					<div className="divide-y divide-slate-100">
						{recentTransactions.length === 0 ? (
							<p className="py-6 text-center text-xs text-slate-500">
								No matching transactions found.
							</p>
						) : (
							recentTransactions.map((tx) => {
								const isIncoming = tx.direction === "in";
								return (
									<div
										key={tx.id}
										className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
									>
										<div className="flex min-w-0 items-center gap-3">
											<div
												className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
													isIncoming
														? "border-emerald-200 bg-emerald-50 text-[#10B981]"
														: "border-slate-200 bg-[#F8FAFC] text-[#1E293B]"
												}`}
											>
												{isIncoming ? (
													<ArrowDownLeft size={16} />
												) : (
													<ArrowUpRight size={16} />
												)}
											</div>
											<div className="min-w-0">
												<p className="truncate text-sm font-medium text-[#1E293B]">
													{tx.title}
												</p>
												<p className="truncate text-xs text-slate-500">
													{tx.date} · {tx.channel}
												</p>
											</div>
										</div>

										<span
											className={`shrink-0 font-mono text-sm font-semibold tabular-nums ${
												isIncoming
													? "text-[#10B981]"
													: "text-[#1E293B]"
											}`}
										>
											{isIncoming ? "+" : "−"}
											{formatCurrency(tx.amount)}
										</span>
									</div>
								);
							})
						)}
					</div>
				</section>
			</div>

			{/* DESKTOP LAYOUT (>= lg) — intact */}
			<div className="hidden lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
				{/* Top KPI Grid: 2x2 on tablet, 4-column grid on desktop */}
				<section
					aria-label="Key financial metrics"
					className="grid shrink-0 grid-cols-2 gap-3 border-b border-slate-200 bg-[#F8FAFC] p-3.5 lg:grid-cols-4"
				>
					<div className="flex flex-col justify-between rounded-[4px] border border-slate-200 bg-white p-3.5">
						<div className="flex items-center justify-between text-xs text-slate-500">
							<span>Available balance</span>
							<div className="flex items-center gap-2">
								<button
									type="button"
									onClick={() => openModal("add")}
									className="font-medium text-[#2563EB] hover:underline"
								>
									Add
								</button>
								<span className="text-slate-300">|</span>
								<button
									type="button"
									onClick={() => openModal("send")}
									className="font-medium text-[#2563EB] hover:underline"
								>
									Send
								</button>
							</div>
						</div>
						<p className="mt-2 font-mono text-xl font-semibold tracking-tight tabular-nums text-[#0F2747] xl:text-2xl">
							{masked(formatCurrency(balance))}
						</p>
					</div>

					<div className="flex flex-col justify-between rounded-[4px] border border-slate-200 bg-white p-3.5">
						<p className="text-xs text-slate-500">Monthly inflow</p>
						<p className="mt-2 font-mono text-xl font-semibold tracking-tight tabular-nums text-[#10B981] xl:text-2xl">
							{masked(formatCurrency(monthlyInflow))}
						</p>
						<p className="mt-1 text-[11px] text-slate-500">
							{transactions.filter((t) => t.direction === "in").length}{" "}
							credits
						</p>
					</div>

					<div className="flex flex-col justify-between rounded-[4px] border border-slate-200 bg-white p-3.5">
						<p className="text-xs text-slate-500">Monthly outflow</p>
						<p className="mt-2 font-mono text-xl font-semibold tracking-tight tabular-nums text-[#1E293B] xl:text-2xl">
							{masked(formatCurrency(monthlyOutflow))}
						</p>
						<p className="mt-1 text-[11px] text-slate-500">
							{transactions.filter((t) => t.direction === "out").length}{" "}
							debits
						</p>
					</div>

					<div className="flex flex-col justify-between rounded-[4px] border border-slate-200 bg-white p-3.5">
						<p className="text-xs text-slate-500">Net cashflow</p>
						<p className="mt-2 font-mono text-xl font-semibold tracking-tight tabular-nums text-[#0F2747] xl:text-2xl">
							{masked(formatCurrency(netFlow))}
						</p>
						<p className="mt-1 text-[11px] text-slate-500">
							{monthlyInflow > 0
								? `${Math.max(0, Math.round((netFlow / monthlyInflow) * 100))}% retained`
								: "No inflow"}
						</p>
					</div>
				</section>

			{/* Main Workspace: fits remaining viewport height on desktop */}
			<div className="flex min-w-0 flex-1 flex-col bg-white lg:min-h-0">
				{/* Recent Transactions Section */}
				<section
					aria-label="Recent transactions"
					className="flex min-h-0 flex-1 flex-col p-4 sm:p-6"
				>
					<div className="mb-2.5 flex shrink-0 items-center justify-between gap-2">
						<h2 className="text-sm font-semibold text-[#1E293B]">
							Recent transactions
						</h2>
						<Link
							to="/dashboard/transactions"
							className="text-xs font-medium text-[#2563EB] hover:underline"
						>
							View full history
						</Link>
					</div>

					<div className="min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto">
						{recentTransactions.length === 0 ? (
							<p className="py-6 text-center text-xs text-slate-500">
								No matching transactions found.
							</p>
						) : (
							recentTransactions.map((tx) => {
								const isIncoming = tx.direction === "in";
								return (
									<div
										key={tx.id}
										className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
									>
										<div className="flex min-w-0 items-center gap-3">
											<div
												className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border ${
													isIncoming
														? "border-emerald-200 bg-emerald-50 text-[#10B981]"
														: "border-slate-200 bg-[#F8FAFC] text-[#1E293B]"
												}`}
											>
												{isIncoming ? (
													<ArrowDownLeft size={14} />
												) : (
													<ArrowUpRight size={14} />
												)}
											</div>
											<div className="min-w-0">
												<p className="truncate text-xs font-medium text-[#1E293B] sm:text-sm">
													{tx.title}
												</p>
												<p className="truncate text-[11px] text-slate-500">
													{tx.category} · {tx.date} · {tx.channel}
												</p>
											</div>
										</div>

										<span
											className={`shrink-0 font-mono text-xs font-semibold tabular-nums sm:text-sm ${
												isIncoming
													? "text-[#10B981]"
													: "text-[#1E293B]"
											}`}
										>
											{isIncoming ? "+" : "−"}
											{formatCurrency(tx.amount)}
										</span>
									</div>
								);
							})
						)}
					</div>
				</section>
			</div>
			</div>
		</main>
	);
}

export default DashboardPage;
