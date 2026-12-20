import { useState } from "react";
import { Eye, EyeOff, Lock, Unlock } from "lucide-react";
import { FolioVirtualCard } from "./FolioVirtualCard";
import { SPENDING_CATEGORIES, formatCurrency } from "./types";

export function WalletCardWidget() {
	const [showCardDetails, setShowCardDetails] = useState(false);
	const [isFrozen, setIsFrozen] = useState(false);

	return (
		<section
			aria-label="Virtual wallet card and spending limits"
			className="space-y-5"
		>
			<div className="flex items-center justify-between">
				<h2 className="text-sm font-semibold text-[#1E293B]">
					Folio Virtual Card
				</h2>
				<span
					className={`text-xs font-medium ${
						isFrozen ? "text-amber-700" : "text-[#10B981]"
					}`}
				>
					{isFrozen ? "Frozen" : "Active"}
				</span>
			</div>

			<FolioVirtualCard
				showDetails={showCardDetails}
				isFrozen={isFrozen}
			/>

			{/* Card Controls */}
			<div className="grid grid-cols-2 gap-2.5">
				<button
					type="button"
					onClick={() => setShowCardDetails((prev) => !prev)}
					className="flex items-center justify-center gap-2 rounded-[4px] border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#1E293B] transition hover:bg-[#F8FAFC]"
				>
					{showCardDetails ? <EyeOff size={14} /> : <Eye size={14} />}
					<span>{showCardDetails ? "Hide details" : "Show details"}</span>
				</button>
				<button
					type="button"
					onClick={() => setIsFrozen((prev) => !prev)}
					className="flex items-center justify-center gap-2 rounded-[4px] border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#1E293B] transition hover:bg-[#F8FAFC]"
				>
					{isFrozen ? <Unlock size={14} /> : <Lock size={14} />}
					<span>{isFrozen ? "Unfreeze card" : "Freeze card"}</span>
				</button>
			</div>

			{/* Category limits */}
			<div className="space-y-3.5 border-t border-slate-200 pt-4">
				<p className="text-xs font-semibold text-[#1E293B]">
					Monthly spending limits
				</p>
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
									{formatCurrency(cat.limit)}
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
	);
}
