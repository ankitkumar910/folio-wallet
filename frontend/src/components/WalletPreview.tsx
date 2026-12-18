import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

const CLOSING_BALANCE = 84250;

const entries = [
	{
		id: 1,
		date: "18 Dec",
		time: "10:42 AM",
		title: "Rohan Verma",
		note: "Wallet transfer",
		amount: 2500,
	},
	{
		id: 2,
		date: "17 Dec",
		time: "4:20 PM",
		title: "Priya Singh",
		note: "Wallet transfer",
		amount: -850,
	},
	{
		id: 3,
		date: "16 Dec",
		time: "1:05 PM",
		title: "Sharma Stationers",
		note: "Merchant payment",
		amount: -320,
	},
	{
		id: 4,
		date: "14 Dec",
		time: "9:00 AM",
		title: "Internship stipend",
		note: "Bank deposit",
		amount: 12000,
	},
];

let running = CLOSING_BALANCE;
const rows = entries.map((e) => {
	const row = { ...e, balance: running };
	running -= e.amount;
	return row;
});

const totalDebit = entries
	.filter((e) => e.amount < 0)
	.reduce((s, e) => s - e.amount, 0);
const totalCredit = entries
	.filter((e) => e.amount > 0)
	.reduce((s, e) => s + e.amount, 0);

const series = [
	62100, 62100, 60600, 72600, 72600, 71100, 70920, 70920, 82920, 82600, 82600,
	81750, 84250, 84250,
];
const W = 200;
const H = 32;
const min = Math.min(...series);
const max = Math.max(...series);
const px = (i: number) => (i / (series.length - 1)) * W;
const py = (v: number) => H - 3 - ((v - min) / (max - min)) * (H - 6);
const stepPath = series
	.map((v, i) => (i === 0 ? `M0 ${py(v)}` : `H${px(i)} V${py(v)}`))
	.join(" ");
const lastY = (py(series[series.length - 1]) / H) * 100;

const fmt = (n: number) =>
	n.toLocaleString("en-IN", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});

const COLS = "sm:grid-cols-[3.5rem_1fr_4.75rem_4.75rem_5.25rem]";

export default function WalletPreview() {
	return (
		<figure className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0 lg:max-w-[29rem]">
			<div
				aria-hidden="true"
				className="overflow-hidden rounded-[4px] border border-slate-200 bg-white">
				<div className="bg-[#0F2747] px-4 py-4 text-white">
					<div className="flex items-center justify-between gap-3">
						<div className="flex items-center gap-2">
							<div className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-white text-[#0F2747]">
								<Wallet size={14} />
							</div>
							<p className="text-sm font-semibold">FolioWallet</p>
						</div>
						<span className="text-xs font-medium text-[#10B981]">
							Ledger balanced
						</span>
					</div>

					<p className="mt-4 text-xs text-slate-300">Closing balance</p>
					<p className="mt-0.5 font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
						₹{fmt(CLOSING_BALANCE)}
					</p>

					<div className="relative mt-3">
						<svg
							viewBox={`0 0 ${W} ${H}`}
							preserveAspectRatio="none"
							className="h-8 w-full">
							<path
								d={stepPath}
								fill="none"
								stroke="#F8FAFC"
								strokeOpacity="0.7"
								strokeWidth="1.5"
								vectorEffect="non-scaling-stroke"
							/>
						</svg>
						<span
							style={{ top: `${lastY}%` }}
							className="absolute right-0 h-1.5 w-1.5 -translate-y-1/2 bg-[#10B981]"
						/>
					</div>

					<div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/15 pt-2.5 text-xs text-slate-300">
						<span>Alex Morgan · last 14 days</span>
						<span className="font-mono">FW-4092-8810</span>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-2.5 border-b border-slate-200 px-4 py-2.5">
					<div className="flex items-center justify-center gap-1.5 rounded-[4px] bg-[#2563EB] py-1.5 text-xs font-medium text-white sm:text-sm">
						<ArrowUpRight size={14} />
						Send
					</div>
					<div className="flex items-center justify-center gap-1.5 rounded-[4px] border border-slate-300 py-1.5 text-xs font-medium text-[#1E293B] sm:text-sm">
						<ArrowDownLeft size={14} />
						Receive
					</div>
				</div>

				<div
					className={`hidden border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-medium text-slate-500 sm:grid ${COLS}`}>
					<span className="py-1.5 pl-4 pr-2">Date</span>
					<span className="px-2 py-1.5">Particulars</span>
					<span className="px-2 py-1.5 text-right">Debit</span>
					<span className="px-2 py-1.5 text-right">Credit</span>
					<span className="py-1.5 pl-2 pr-4 text-right">Balance</span>
				</div>

				<ul>
					{rows.map((r) => (
						<li
							key={r.id}
							className={`grid grid-cols-[1fr_auto] border-b border-slate-200 ${COLS}`}>
							<span className="hidden border-r border-slate-200 py-2 pl-4 pr-2 text-xs text-slate-500 sm:block">
								{r.date}
							</span>
							<div className="min-w-0 px-4 py-2 sm:px-2">
								<p className="truncate text-xs font-medium text-[#1E293B] sm:text-sm">
									{r.title}
								</p>
								<p className="truncate text-[11px] text-slate-500">
									<span className="sm:hidden">{r.date} · </span>
									{r.note}
								</p>
							</div>
							<span
								className={`self-center py-2 pr-4 font-mono text-xs font-medium tabular-nums sm:hidden ${
									r.amount > 0 ? "text-[#10B981]" : "text-[#1E293B]"
								}`}>
								{r.amount > 0 ? "+" : "−"}₹{fmt(Math.abs(r.amount))}
							</span>
							<span className="hidden self-center px-2 text-right font-mono text-xs tabular-nums text-[#1E293B] sm:block">
								{r.amount < 0 ? fmt(-r.amount) : ""}
							</span>
							<span className="hidden self-center px-2 text-right font-mono text-xs tabular-nums text-[#10B981] sm:block">
								{r.amount > 0 ? fmt(r.amount) : ""}
							</span>
							<span className="hidden self-center pl-2 pr-4 text-right font-mono text-xs tabular-nums text-slate-500 sm:block">
								{fmt(r.balance)}
							</span>
						</li>
					))}
				</ul>

				<div
					className={`hidden border-t border-slate-300 bg-[#F8FAFC] text-xs font-medium text-[#1E293B] sm:grid ${COLS}`}>
					<span className="col-span-2 py-2 pl-4 pr-2">Total</span>
					<span className="px-2 py-2 text-right font-mono tabular-nums">
						{fmt(totalDebit)}
					</span>
					<span className="px-2 py-2 text-right font-mono text-[#10B981] tabular-nums">
						{fmt(totalCredit)}
					</span>
					<span />
				</div>
				<div className="space-y-1 border-t border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#1E293B] sm:hidden">
					<div className="flex justify-between">
						<span className="text-slate-500">Total debit</span>
						<span className="font-mono tabular-nums">−₹{fmt(totalDebit)}</span>
					</div>
					<div className="flex justify-between">
						<span className="text-slate-500">Total credit</span>
						<span className="font-mono text-[#10B981] tabular-nums">
							+₹{fmt(totalCredit)}
						</span>
					</div>
				</div>
			</div>
			<figcaption className="mt-2 text-xs text-slate-500">
				Sample data, not a real account.
			</figcaption>
		</figure>
	);
}
