import { useMemo, useState } from "react";
import {
	ArrowDownLeft,
	ArrowUpRight,
	Search,
} from "lucide-react";
import { useWallet } from "@/components/dashboard/WalletContext";
import {
	formatCurrency,
	type TransactionChannel,
} from "@/components/dashboard/types";

type TxFilter = "all" | "in" | "out";
type ChannelFilter = "ALL" | TransactionChannel;

export function TransactionsPage() {
	const { transactions, searchQuery, setSearchQuery, showToast } = useWallet();
	const [txFilter, setTxFilter] = useState<TxFilter>("all");
	const [channelFilter, setChannelFilter] = useState<ChannelFilter>("ALL");

	const filteredTransactions = useMemo(() => {
		const q = searchQuery.trim().toLowerCase();
		return transactions.filter((tx) => {
			if (txFilter !== "all" && tx.direction !== txFilter) return false;
			if (channelFilter !== "ALL" && tx.channel !== channelFilter)
				return false;
			if (!q) return true;
			return (
				tx.title.toLowerCase().includes(q) ||
				tx.category.toLowerCase().includes(q) ||
				tx.reference.toLowerCase().includes(q) ||
				tx.channel.toLowerCase().includes(q)
			);
		});
	}, [transactions, txFilter, channelFilter, searchQuery]);

	const handleExportCsv = () => {
		const header =
			"Date,Time,Title,Category,Reference,Channel,Status,Direction,Amount\n";
		const rows = filteredTransactions
			.map(
				(t) =>
					`"${t.date}","${t.time}","${t.title}","${t.category}","${t.reference}","${t.channel}","${t.status}","${t.direction}",${t.amount}`,
			)
			.join("\n");
		const blob = new Blob([header + rows], {
			type: "text/csv;charset=utf-8;",
		});
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "foliowallet-history.csv";
		link.click();
		URL.revokeObjectURL(url);
		showToast("Exported transaction history as CSV.");
	};

	return (
		<main className="flex-1 overflow-y-auto bg-white pb-20 lg:pb-6">
			<section aria-label="Full transaction history" className="p-4 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
					<div>
						<h2 className="text-base font-semibold text-[#1E293B]">
							All transactions
						</h2>
						<p className="mt-0.5 text-xs text-slate-500">
							Showing {filteredTransactions.length} of{" "}
							{transactions.length} entries
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-2">
						<div
							role="group"
							aria-label="Filter by direction"
							className="inline-flex rounded-[4px] border border-slate-200 bg-[#F8FAFC] p-0.5"
						>
							{(
								[
									{ id: "all", label: "All" },
									{ id: "in", label: "Credits" },
									{ id: "out", label: "Debits" },
								] as const
							).map((tab) => (
								<button
									key={tab.id}
									type="button"
									onClick={() => setTxFilter(tab.id)}
									className={`rounded-[3px] px-2.5 py-1 text-xs font-medium transition ${
										txFilter === tab.id
											? "bg-white text-[#2563EB]"
											: "text-slate-500 hover:text-[#1E293B]"
									}`}
								>
									{tab.label}
								</button>
							))}
						</div>

						<select
							aria-label="Filter by channel"
							value={channelFilter}
							onChange={(e) =>
								setChannelFilter(e.target.value as ChannelFilter)
							}
							className="rounded-[4px] border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1E293B] focus:border-[#2563EB] focus:outline-none"
						>
							<option value="ALL">All channels</option>
							<option value="UPI">UPI</option>
							<option value="Bank">Bank</option>
							<option value="Card">Card</option>
							<option value="Wallet">Wallet</option>
						</select>

						<button
							type="button"
							onClick={handleExportCsv}
							className="rounded-[4px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#2563EB] transition hover:bg-[#F8FAFC]"
						>
							Export CSV
						</button>
					</div>
				</div>

				{/* Mobile search */}
				<div className="relative mt-4 md:hidden">
					<Search
						size={14}
						className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
					/>
					<input
						type="search"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search transactions..."
						className="w-full rounded-[4px] border border-slate-200 bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs focus:border-[#2563EB] focus:bg-white focus:outline-none"
					/>
				</div>

				<div className="mt-4 overflow-x-auto">
					<table className="w-full min-w-[580px] border-collapse text-left">
						<thead>
							<tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
								<th className="pb-3 pr-4">Counterparty</th>
								<th className="pb-3 pr-4">Date & Ref</th>
								<th className="pb-3 pr-4">Channel</th>
								<th className="pb-3 pr-4">Status</th>
								<th className="pb-3 text-right">Amount</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-100 text-sm">
							{filteredTransactions.length === 0 ? (
								<tr>
									<td
										colSpan={5}
										className="py-12 text-center text-xs text-slate-500"
									>
										No matching transactions found.
									</td>
								</tr>
							) : (
								filteredTransactions.map((tx) => {
									const isIncoming = tx.direction === "in";
									return (
										<tr
											key={tx.id}
											className="transition hover:bg-[#F8FAFC]"
										>
											<td className="py-3 pr-4">
												<div className="flex items-center gap-3">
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
														<p className="truncate font-medium text-[#1E293B]">
															{tx.title}
														</p>
														<p className="truncate text-xs text-slate-500">
															{tx.category}
														</p>
													</div>
												</div>
											</td>
											<td className="py-3 pr-4 text-xs text-slate-500">
												<p className="font-medium text-[#1E293B]">
													{tx.date} · {tx.time}
												</p>
												<p className="font-mono text-[11px] text-slate-400">
													{tx.reference}
												</p>
											</td>
											<td className="py-3 pr-4 text-xs font-medium text-[#1E293B]">
												{tx.channel}
											</td>
											<td className="py-3 pr-4">
												<span
													className={`text-xs font-medium ${
														tx.status === "Completed"
															? "text-[#10B981]"
															: "text-amber-700"
													}`}
												>
													{tx.status}
												</span>
											</td>
											<td
												className={`py-3 text-right font-mono font-semibold tabular-nums ${
													isIncoming
														? "text-[#10B981]"
														: "text-[#1E293B]"
												}`}
											>
												{isIncoming ? "+" : "−"}
												{formatCurrency(tx.amount)}
											</td>
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>
			</section>
		</main>
	);
}

export default TransactionsPage;
