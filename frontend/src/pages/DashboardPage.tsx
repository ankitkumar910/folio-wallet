import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
	ArrowDownLeft,
	ArrowUpRight,
	Eye,
	EyeOff,
	Landmark,
	LayoutGrid,
	Plus,
	QrCode,
	Send,
} from "lucide-react";
import { CashflowChart } from "@/components/dashboard/CashflowChart";
import { FolioVirtualCard } from "@/components/dashboard/FolioVirtualCard";
import { useWallet } from "@/components/dashboard/WalletContext";
import {
	QUICK_CONTACTS,
	SAVINGS_GOALS,
	formatCurrency,
} from "@/components/dashboard/types";

export function DashboardPage() {
	const {
		balance,
		transactions,
		isBalanceVisible,
		toggleBalanceVisibility,
		searchQuery,
		openModal,
		handleWalletAction,
		monthlyInflow,
		monthlyOutflow,
		netFlow,
		showToast,
	} = useWallet();

	const [selectedContactId, setSelectedContactId] = useState(
		QUICK_CONTACTS[0].id,
	);
	const [quickAmount, setQuickAmount] = useState("500");

	const masked = (val: string) => (isBalanceVisible ? val : "₹ ••••••");

	const recentTransactions = useMemo(() => {
		const q = searchQuery.trim().toLowerCase();
		const list = q
			? transactions.filter(
					(tx) =>
						tx.title.toLowerCase().includes(q) ||
						tx.category.toLowerCase().includes(q) ||
						tx.reference.toLowerCase().includes(q),
				)
			: transactions;
		return list.slice(0, 5);
	}, [transactions, searchQuery]);

	const handleInstantContactSend = () => {
		const amount = Number(quickAmount);
		const contact = QUICK_CONTACTS.find((c) => c.id === selectedContactId);
		if (!contact) return;
		if (!Number.isFinite(amount) || amount <= 0) {
			showToast("Enter a valid transfer amount.");
			return;
		}
		if (amount > balance) {
			showToast("Insufficient wallet balance for this transfer.");
			return;
		}
		handleWalletAction({
			mode: "send",
			amount,
			counterparty: `${contact.name} (${contact.handle})`,
			note: "Instant transfer",
		});
	};

	const primaryGoal = SAVINGS_GOALS[0];
	const goalPct = Math.min(
		Math.round((primaryGoal.current / primaryGoal.target) * 100),
		100,
	);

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

				{/* C. Quick Payment Actions */}
				<section
					aria-label="Quick payment actions"
					className="border-b border-slate-200 bg-white px-3 py-4"
				>
					<h2 className="mb-3 px-1 text-xs font-semibold text-[#1E293B]">
						Quick payments
					</h2>
					<div className="grid grid-cols-5 gap-1">
						<button
							type="button"
							onClick={() => openModal("send")}
							className="flex flex-col items-center gap-1.5 rounded-[4px] py-2 text-center transition active:bg-[#F8FAFC]"
						>
							<span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC] text-[#2563EB]">
								<Send size={17} />
							</span>
							<span className="text-[11px] font-medium leading-tight text-[#1E293B]">
								Send
							</span>
						</button>

						<button
							type="button"
							onClick={() =>
								showToast(
									"Share Wallet ID FW-2026-4829-01 to request money.",
								)
							}
							className="flex flex-col items-center gap-1.5 rounded-[4px] py-2 text-center transition active:bg-[#F8FAFC]"
						>
							<span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC] text-[#10B981]">
								<ArrowDownLeft size={18} />
							</span>
							<span className="text-[11px] font-medium leading-tight text-[#1E293B]">
								Request
							</span>
						</button>

						<button
							type="button"
							onClick={() => openModal("send")}
							className="flex flex-col items-center gap-1.5 rounded-[4px] py-2 text-center transition active:bg-[#F8FAFC]"
						>
							<span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC] text-[#0F2747]">
								<QrCode size={18} />
							</span>
							<span className="text-[11px] font-medium leading-tight text-[#1E293B]">
								Scan & Pay
							</span>
						</button>

						<button
							type="button"
							onClick={() => openModal("withdraw")}
							className="flex flex-col items-center gap-1.5 rounded-[4px] py-2 text-center transition active:bg-[#F8FAFC]"
						>
							<span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC] text-[#0F2747]">
								<Landmark size={17} />
							</span>
							<span className="text-[11px] font-medium leading-tight text-[#1E293B]">
								Bank
							</span>
						</button>

						<Link
							to="/dashboard/cards"
							className="flex flex-col items-center gap-1.5 rounded-[4px] py-2 text-center transition active:bg-[#F8FAFC]"
						>
							<span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC] text-slate-600">
								<LayoutGrid size={17} />
							</span>
							<span className="text-[11px] font-medium leading-tight text-[#1E293B]">
								View all
							</span>
						</Link>
					</div>
				</section>

				{/* D. People / Recent Contacts */}
				<section
					aria-label="Recent contacts"
					className="border-b border-slate-200 bg-white py-4"
				>
					<div className="mb-3 flex items-center justify-between px-4">
						<h2 className="text-xs font-semibold text-[#1E293B]">
							People
						</h2>
						<button
							type="button"
							onClick={() => openModal("send")}
							className="text-xs font-medium text-[#2563EB]"
						>
							View all
						</button>
					</div>

					<div className="flex gap-4 overflow-x-auto px-4 pb-1">
						{QUICK_CONTACTS.map((contact) => {
							const isSelected = contact.id === selectedContactId;
							return (
								<button
									key={contact.id}
									type="button"
									onClick={() => {
										setSelectedContactId(contact.id);
										openModal("send");
									}}
									className="flex shrink-0 flex-col items-center gap-1.5"
								>
									<span
										className={`flex h-12 w-12 items-center justify-center rounded-full border font-mono text-xs font-semibold transition ${
											isSelected
												? "border-[#2563EB] bg-[#0F2747] text-white"
												: "border-slate-200 bg-[#F8FAFC] text-[#0F2747]"
										}`}
									>
										{contact.initials}
									</span>
									<span className="max-w-[56px] truncate text-xs text-[#1E293B]">
										{contact.name}
									</span>
								</button>
							);
						})}
					</div>
				</section>

				{/* E. Financial Overview (Compact Strip) */}
				<section
					aria-label="Monthly overview"
					className="border-b border-slate-200 bg-white px-4 py-3.5"
				>
					<div className="mb-2.5 flex items-center justify-between">
						<h2 className="text-xs font-semibold text-[#1E293B]">
							This month
						</h2>
						<Link
							to="/dashboard/analytics"
							className="text-xs font-medium text-[#2563EB]"
						>
							Analytics
						</Link>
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

			{/* Main Split Workspace: fits remaining viewport height on desktop */}
			<div className="grid grid-cols-1 lg:min-h-0 lg:flex-1 xl:grid-cols-12">
				{/* Left / Center 8 Columns */}
				<div className="flex min-w-0 flex-col bg-white lg:min-h-0 xl:col-span-8 xl:border-r xl:border-slate-200">
					<div className="shrink-0 border-b border-slate-200 p-4">
						<CashflowChart compact />
					</div>

					{/* Recent Transactions Section */}
					<section
						aria-label="Recent transactions"
						className="flex min-h-0 flex-1 flex-col p-4"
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

				{/* Right Rail 4 Columns */}
				<div className="flex min-w-0 flex-col border-t border-slate-200 bg-white lg:min-h-0 xl:col-span-4 xl:border-t-0">
					{/* Quick Actions & Instant Send */}
					<section
						aria-label="Quick actions and instant transfer"
						className="shrink-0 border-b border-slate-200 p-4"
					>
						<h2 className="text-sm font-semibold text-[#1E293B]">
							Quick actions
						</h2>

						<div className="mt-3 grid grid-cols-4 gap-2">
							<button
								type="button"
								onClick={() => openModal("add")}
								className="rounded-[4px] border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-medium text-[#1E293B] transition hover:border-slate-300"
							>
								Add
							</button>
							<button
								type="button"
								onClick={() => openModal("send")}
								className="rounded-[4px] border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-medium text-[#1E293B] transition hover:border-slate-300"
							>
								Send
							</button>
							<Link
								to="/dashboard/analytics"
								className="flex items-center justify-center rounded-[4px] border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-medium text-[#1E293B] transition hover:border-slate-300"
							>
								Analytics
							</Link>
							<button
								type="button"
								onClick={() => openModal("withdraw")}
								className="rounded-[4px] border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-medium text-[#1E293B] transition hover:border-slate-300"
							>
								Withdraw
							</button>
						</div>

						<div className="mt-4 border-t border-slate-200 pt-3">
							<p className="text-xs font-medium text-slate-500">
								Send to contact
							</p>
							<div className="mt-2 grid grid-cols-4 gap-1.5">
								{QUICK_CONTACTS.map((contact) => {
									const isSelected = contact.id === selectedContactId;
									return (
										<button
											key={contact.id}
											type="button"
											onClick={() =>
												setSelectedContactId(contact.id)
											}
											className={`flex flex-col items-center gap-1 rounded-[4px] border p-1.5 transition ${
												isSelected
													? "border-[#2563EB] bg-[#F8FAFC]"
													: "border-slate-200 bg-white hover:bg-[#F8FAFC]"
											}`}
										>
											<span className="font-mono text-[11px] font-semibold text-[#0F2747]">
												{contact.initials}
											</span>
											<span className="truncate text-[11px] text-[#1E293B]">
												{contact.name}
											</span>
										</button>
									);
								})}
							</div>

							<div className="mt-2.5 flex gap-2">
								<input
									type="number"
									min="1"
									value={quickAmount}
									onChange={(e) => setQuickAmount(e.target.value)}
									aria-label="Quick transfer amount"
									className="w-full rounded-[4px] border border-slate-200 px-3 py-1.5 font-mono text-xs font-semibold tabular-nums text-[#0F2747] focus:border-[#2563EB] focus:outline-none"
								/>
								<button
									type="button"
									onClick={handleInstantContactSend}
									className="shrink-0 rounded-[4px] bg-[#2563EB] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700"
								>
									Send
								</button>
							</div>
						</div>
					</section>

					{/* Virtual Card + Primary Goal Snapshot */}
					<section
						aria-label="Card and goal snapshot"
						className="flex min-h-0 flex-1 flex-col justify-between gap-3 p-4"
					>
						<div className="flex items-center justify-between">
							<h2 className="text-sm font-semibold text-[#1E293B]">
								Virtual card
							</h2>
							<Link
								to="/dashboard/cards"
								className="text-xs font-medium text-[#2563EB] hover:underline"
							>
								Manage cards
							</Link>
						</div>

						<FolioVirtualCard compact />

						<div className="border-t border-slate-200 pt-3">
							<div className="flex items-center justify-between text-xs">
								<span className="font-medium text-[#1E293B]">
									{primaryGoal.title}
								</span>
								<span className="font-mono font-semibold tabular-nums text-[#0F2747]">
									{goalPct}%
								</span>
							</div>
							<div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-[4px] bg-slate-200">
								<div
									style={{ width: `${goalPct}%` }}
									className="h-full rounded-[4px] bg-[#10B981]"
								/>
							</div>
							<p className="mt-1 font-mono text-[11px] tabular-nums text-slate-500">
								{formatCurrency(primaryGoal.current)} /{" "}
								{formatCurrency(primaryGoal.target)}
							</p>
						</div>
					</section>
				</div>
			</div>
			</div>
		</main>
	);
}

export default DashboardPage;
