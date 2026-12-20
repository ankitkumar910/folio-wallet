import {
	createContext,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import {
	INITIAL_BALANCE,
	INITIAL_TRANSACTIONS,
	formatCurrency,
	type Transaction,
} from "./types";
import type { WalletModalMode } from "./QuickTransferModal";

interface WalletActionPayload {
	mode: Exclude<WalletModalMode, null>;
	amount: number;
	counterparty: string;
	note: string;
}

interface WalletContextValue {
	balance: number;
	transactions: Transaction[];
	isBalanceVisible: boolean;
	toggleBalanceVisibility: () => void;
	searchQuery: string;
	setSearchQuery: (q: string) => void;
	modalMode: WalletModalMode;
	openModal: (mode: WalletModalMode) => void;
	handleWalletAction: (payload: WalletActionPayload) => void;
	monthlyInflow: number;
	monthlyOutflow: number;
	netFlow: number;
	toastMessage: string | null;
	showToast: (msg: string) => void;
	dismissToast: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
	const [balance, setBalance] = useState(INITIAL_BALANCE);
	const [transactions, setTransactions] =
		useState<Transaction[]>(INITIAL_TRANSACTIONS);
	const [isBalanceVisible, setIsBalanceVisible] = useState(true);
	const [searchQuery, setSearchQuery] = useState("");
	const [modalMode, setModalMode] = useState<WalletModalMode>(null);
	const [toastMessage, setToastMessage] = useState<string | null>(null);

	const showToast = (msg: string) => {
		setToastMessage(msg);
		window.setTimeout(() => {
			setToastMessage((prev) => (prev === msg ? null : prev));
		}, 3200);
	};

	const monthlyInflow = useMemo(
		() =>
			transactions
				.filter((t) => t.direction === "in")
				.reduce((sum, t) => sum + t.amount, 0),
		[transactions],
	);

	const monthlyOutflow = useMemo(
		() =>
			transactions
				.filter((t) => t.direction === "out")
				.reduce((sum, t) => sum + t.amount, 0),
		[transactions],
	);

	const netFlow = monthlyInflow - monthlyOutflow;

	const handleWalletAction = ({
		mode,
		amount,
		counterparty,
		note,
	}: WalletActionPayload) => {
		const isIncoming = mode === "add";
		setBalance((prev) => (isIncoming ? prev + amount : prev - amount));

		const newTx: Transaction = {
			id: `tx-${Date.now()}`,
			title: counterparty,
			category: note,
			date: "Dec 20",
			time: "Just now",
			reference: `FW${Math.floor(1000000 + Math.random() * 9000000)}`,
			channel: mode === "add" ? "Bank" : mode === "withdraw" ? "Bank" : "UPI",
			status: "Completed",
			amount,
			direction: isIncoming ? "in" : "out",
		};

		setTransactions((prev) => [newTx, ...prev]);
		showToast(
			`${isIncoming ? "Added" : "Sent"} ${formatCurrency(amount)} (${counterparty})`,
		);
	};

	return (
		<WalletContext.Provider
			value={{
				balance,
				transactions,
				isBalanceVisible,
				toggleBalanceVisibility: () => setIsBalanceVisible((p) => !p),
				searchQuery,
				setSearchQuery,
				modalMode,
				openModal: setModalMode,
				handleWalletAction,
				monthlyInflow,
				monthlyOutflow,
				netFlow,
				toastMessage,
				showToast,
				dismissToast: () => setToastMessage(null),
			}}
		>
			{children}
		</WalletContext.Provider>
	);
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWallet() {
	const ctx = useContext(WalletContext);
	if (!ctx) {
		throw new Error("useWallet must be used inside WalletProvider");
	}
	return ctx;
}
