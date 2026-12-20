import { Wifi, Wallet } from "lucide-react";

interface FolioVirtualCardProps {
	showDetails?: boolean;
	isFrozen?: boolean;
	compact?: boolean;
}

export function FolioVirtualCard({
	showDetails = false,
	isFrozen = false,
	compact = false,
}: FolioVirtualCardProps)
 {
	return (
		<div
			className={`relative overflow-hidden rounded-2xl border text-white transition-colors ${isFrozen
				? "border-slate-500 bg-slate-700"
				: "border-[#1E3A5F] bg-[#0F2747]"
				} ${compact ? "p-4" : "p-5 sm:p-6"}`}
		>

			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-[18px] border-[#2563EB]/20"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-12 right-8 h-28 w-28 rounded-full border-[12px] border-[#10B981]/15"
			/>

			<div className="relative z-10 flex flex-col justify-between gap-3">
				{/* Top row: Brand & Contactless */}
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2563EB] text-white">
							<Wallet size={13} />
						</div>
						<div className="leading-none">
							<p className="text-xs font-semibold tracking-tight text-white">
								FolioWallet
							</p>
							<p className="mt-0.5 text-[10px] text-slate-300">
								Virtual Debit
							</p>
						</div>
					</div>

					<div className="flex items-center gap-2">
						<span
							className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${isFrozen
								? "bg-slate-600 text-slate-200"
								: "bg-[#10B981]/20 text-[#10B981]"
								}`}
						>
							{isFrozen ? "Frozen" : "Active"}
						</span>
						<Wifi
							size={15}
							className="rotate-90 text-slate-300"
							aria-hidden="true"
						/>
					</div>
				</div>


				<div className={compact ? "my-1" : "my-2.5"}>

					<div
						aria-hidden="true"
						className="mb-2.5 flex h-6 w-8 invisible items-center justify-center rounded-md border border-slate-300/40 bg-[#F8FAFC]/15"
					>
						<div className="grid h-3.5 w-5 grid-cols-2 gap-px rounded-[2px] border border-slate-300/40 p-0.5">
							<div className="border-r border-slate-300/40" />
							<div />
						</div>
					</div>

					<p
						className={`font-mono font-semibold tracking-[0.16em] tabular-nums text-white ${compact ? "text-sm" : "text-base sm:text-lg"
							}`}
					>
						{showDetails
							? "4532  8910  4421  4829"
							: "4532  ••••  ••••  4829"}
					</p>
				</div>


				<div className="flex items-end justify-between gap-3">
					<div className="flex items-end gap-4 sm:gap-5">
						<div>
							<p className="text-[10px] text-slate-400">
								Cardholder
							</p>
							<p className="mt-0.5 text-xs font-medium text-[#F8FAFC]">
								Ankit Kumar
							</p>
						</div>
						<div className="font-mono">
							<p className="text-[10px] text-slate-400">Valid</p>
							<p className="mt-0.5 text-xs text-[#F8FAFC]">
								09/29
							</p>
						</div>
						<div className="font-mono">
							<p className="text-[10px] text-slate-400">CVV</p>
							<p className="mt-0.5 text-xs text-[#F8FAFC]">
								{showDetails ? "742" : "•••"}
							</p>
						</div>
					</div>

					
					<div className="flex items-center" aria-hidden="true">
						<span className="h-5 w-5 rounded-full bg-[#2563EB]/90" />
						<span className="-ml-2 h-5 w-5 rounded-full bg-[#10B981]/90" />
					</div>
				</div>
			</div>
		</div>
	);
}
