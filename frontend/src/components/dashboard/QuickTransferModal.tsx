import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { formatCurrency } from "./types";

export type WalletModalMode = "add" | "send" | "withdraw" | null;

interface QuickTransferModalProps {
	mode: WalletModalMode;
	balance: number;
	onClose: () => void;
	onSubmit: (payload: {
		mode: Exclude<WalletModalMode, null>;
		amount: number;
		counterparty: string;
		note: string;
	}) => void;
}

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];

const MODE_COPY: Record<
	Exclude<WalletModalMode, null>,
	{ title: string; subtitle: string; cta: string; defaultParty: string }
> = {
	add: {
		title: "Add money to wallet",
		subtitle: "Top up via linked bank account or UPI",
		cta: "Add money",
		defaultParty: "HDFC Bank Top-up",
	},
	send: {
		title: "Send money",
		subtitle: "Transfer funds to a UPI ID or Folio contact",
		cta: "Send payment",
		defaultParty: "Rahul Sharma",
	},
	withdraw: {
		title: "Withdraw to bank",
		subtitle: "Transfer wallet balance to your linked HDFC account",
		cta: "Withdraw funds",
		defaultParty: "HDFC Bank •••• 4829",
	},
};

export function QuickTransferModal({
	mode,
	balance,
	onClose,
	onSubmit,
}: QuickTransferModalProps) {
	const [amountStr, setAmountStr] = useState("1000");
	const [counterparty, setCounterparty] = useState("");
	const [note, setNote] = useState("");
	const [error, setError] = useState("");

	if (!mode) return null;

	const copy = MODE_COPY[mode];

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		const amount = Number(amountStr);
		if (!Number.isFinite(amount) || amount <= 0) {
			setError("Enter a valid amount greater than ₹0.");
			return;
		}
		if ((mode === "send" || mode === "withdraw") && amount > balance) {
			setError(
				`Insufficient balance. Available: ${formatCurrency(balance)}`,
			);
			return;
		}

		onSubmit({
			mode,
			amount,
			counterparty: counterparty.trim() || copy.defaultParty,
			note:
				note.trim() ||
				(mode === "add"
					? "Wallet deposit"
					: mode === "withdraw"
						? "Bank withdrawal"
						: "Peer transfer"),
		});
		onClose();
	};

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="wallet-modal-title"
			className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2747]/40 p-4"
		>
			<div className="w-full max-w-md rounded-[4px] border border-slate-200 bg-white p-6 shadow-md">
				<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
					<div>
						<h3
							id="wallet-modal-title"
							className="text-base font-semibold text-[#0F2747]"
						>
							{copy.title}
						</h3>
						<p className="mt-0.5 text-xs text-slate-500">
							{copy.subtitle}
						</p>
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="Close dialog"
						className="rounded-[4px] p-1 text-slate-400 transition hover:bg-[#F8FAFC] hover:text-[#1E293B]"
					>
						<X size={17} />
					</button>
				</div>

				<form onSubmit={handleSubmit} className="mt-4 space-y-4">
					<div>
						<label
							htmlFor="modal-amount"
							className="block text-xs font-medium text-[#1E293B]"
						>
							Amount (INR)
						</label>
						<input
							id="modal-amount"
							type="number"
							min="1"
							step="0.01"
							value={amountStr}
							onChange={(e) => {
								setAmountStr(e.target.value);
								setError("");
							}}
							className="mt-1.5 w-full rounded-[4px] border border-slate-200 px-3 py-2 font-mono text-base font-semibold tabular-nums text-[#0F2747] focus:border-[#2563EB] focus:outline-none"
						/>
						<div className="mt-2 flex flex-wrap gap-1.5">
							{PRESET_AMOUNTS.map((preset) => (
								<button
									key={preset}
									type="button"
									onClick={() => {
										setAmountStr(String(preset));
										setError("");
									}}
									className="rounded-[4px] border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs font-medium text-[#1E293B] transition hover:border-slate-300"
								>
									+₹{preset.toLocaleString("en-IN")}
								</button>
							))}
						</div>
					</div>

					<div>
						<label
							htmlFor="modal-party"
							className="block text-xs font-medium text-[#1E293B]"
						>
							{mode === "send"
								? "Recipient name or UPI ID"
								: "Source / Destination account"}
						</label>
						<input
							id="modal-party"
							type="text"
							placeholder={copy.defaultParty}
							value={counterparty}
							onChange={(e) => setCounterparty(e.target.value)}
							className="mt-1.5 w-full rounded-[4px] border border-slate-200 px-3 py-2 text-sm text-[#1E293B] focus:border-[#2563EB] focus:outline-none"
						/>
					</div>

					<div>
						<label
							htmlFor="modal-note"
							className="block text-xs font-medium text-[#1E293B]"
						>
							Note (optional)
						</label>
						<input
							id="modal-note"
							type="text"
							placeholder="e.g. Dinner split, Rent, Savings"
							value={note}
							onChange={(e) => setNote(e.target.value)}
							className="mt-1.5 w-full rounded-[4px] border border-slate-200 px-3 py-2 text-sm text-[#1E293B] focus:border-[#2563EB] focus:outline-none"
						/>
					</div>

					{error && (
						<p className="rounded-[4px] border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
							{error}
						</p>
					)}

					<div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
						<button
							type="button"
							onClick={onClose}
							className="rounded-[4px] border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-[#1E293B] transition hover:bg-[#F8FAFC]"
						>
							Cancel
						</button>
						<button
							type="submit"
							className="rounded-[4px] bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
						>
							{copy.cta}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
