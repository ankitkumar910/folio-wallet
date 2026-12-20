export type TransactionDirection = "in" | "out";
export type TransactionChannel = "UPI" | "Bank" | "Card" | "Wallet";
export type TransactionStatus = "Completed" | "Pending";

export interface Transaction {
	id: string;
	title: string;
	category: string;
	date: string;
	time: string;
	reference: string;
	channel: TransactionChannel;
	status: TransactionStatus;
	amount: number;
	direction: TransactionDirection;
}

export interface QuickContact {
	id: string;
	name: string;
	handle: string;
	initials: string;
}

export interface CashflowPoint {
	label: string;
	inflow: number;
	outflow: number;
}

export interface SpendingCategory {
	label: string;
	amount: number;
	limit: number;
}

export interface SavingsGoal {
	id: string;
	title: string;
	due: string;
	current: number;
	target: number;
}

export const INITIAL_BALANCE = 14343.34;

export const INITIAL_TRANSACTIONS: Transaction[] = [
	{
		id: "tx-1",
		title: "Rahul Sharma",
		category: "Peer transfer",
		date: "Dec 18",
		time: "10:42 AM",
		reference: "FW9823410",
		channel: "UPI",
		status: "Completed",
		amount: 2000,
		direction: "in",
	},
	{
		id: "tx-2",
		title: "Priya Singh",
		category: "Split dinner",
		date: "Dec 17",
		time: "08:15 PM",
		reference: "FW9823104",
		channel: "Wallet",
		status: "Completed",
		amount: 500,
		direction: "out",
	},
	{
		id: "tx-3",
		title: "HDFC Bank Top-up",
		category: "Wallet deposit",
		date: "Dec 16",
		time: "02:30 PM",
		reference: "FW9822845",
		channel: "Bank",
		status: "Completed",
		amount: 5000,
		direction: "in",
	},
	{
		id: "tx-4",
		title: "Aman Verma",
		category: "Rent share",
		date: "Dec 15",
		time: "11:05 AM",
		reference: "FW9822391",
		channel: "UPI",
		status: "Completed",
		amount: 3500,
		direction: "out",
	},
	{
		id: "tx-5",
		title: "Cloudhost India",
		category: "Subscriptions",
		date: "Dec 14",
		time: "09:12 AM",
		reference: "FW9821980",
		channel: "Card",
		status: "Completed",
		amount: 1299,
		direction: "out",
	},
	{
		id: "tx-6",
		title: "Freelance Retainer",
		category: "Client payout",
		date: "Dec 12",
		time: "05:45 PM",
		reference: "FW9821402",
		channel: "Bank",
		status: "Completed",
		amount: 17500,
		direction: "in",
	},
	{
		id: "tx-7",
		title: "Blue Tokai Coffee",
		category: "Food & dining",
		date: "Dec 11",
		time: "04:18 PM",
		reference: "FW9821129",
		channel: "Card",
		status: "Pending",
		amount: 420,
		direction: "out",
	},
];

export const QUICK_CONTACTS: QuickContact[] = [
	{
		id: "c-1",
		name: "Rahul",
		handle: "rahul@okaxis",
		initials: "RS",
	},
	{
		id: "c-2",
		name: "Priya",
		handle: "priya@ybl",
		initials: "PS",
	},
	{
		id: "c-3",
		name: "Aman",
		handle: "aman@icici",
		initials: "AV",
	},
	{
		id: "c-4",
		name: "Neha",
		handle: "neha@sbi",
		initials: "NK",
	},
];

export const CASHFLOW_SERIES: Record<"7D" | "30D" | "90D", CashflowPoint[]> = {
	"7D": [
		{ label: "Dec 12", inflow: 17500, outflow: 1200 },
		{ label: "Dec 13", inflow: 0, outflow: 850 },
		{ label: "Dec 14", inflow: 1500, outflow: 1299 },
		{ label: "Dec 15", inflow: 0, outflow: 3500 },
		{ label: "Dec 16", inflow: 5000, outflow: 600 },
		{ label: "Dec 17", inflow: 800, outflow: 500 },
		{ label: "Dec 18", inflow: 2000, outflow: 420 },
	],
	"30D": [
		{ label: "Wk 1", inflow: 12400, outflow: 6100 },
		{ label: "Wk 2", inflow: 8900, outflow: 4300 },
		{ label: "Wk 3", inflow: 19200, outflow: 7800 },
		{ label: "Wk 4", inflow: 24500, outflow: 8350 },
	],
	"90D": [
		{ label: "Oct", inflow: 48200, outflow: 29400 },
		{ label: "Nov", inflow: 54600, outflow: 31200 },
		{ label: "Dec", inflow: 65000, outflow: 26550 },
	],
};

export const SPENDING_CATEGORIES: SpendingCategory[] = [
	{
		label: "Peer & Rent Transfers",
		amount: 4000,
		limit: 10000,
	},
	{
		label: "Bills & Subscriptions",
		amount: 1299,
		limit: 3000,
	},
	{
		label: "Food & Dining",
		amount: 1420,
		limit: 4000,
	},
];

export const SAVINGS_GOALS: SavingsGoal[] = [
	{
		id: "g-1",
		title: "Emergency Reserve",
		due: "Target · ₹50,000",
		current: 34500,
		target: 50000,
	},
	{
		id: "g-2",
		title: "December Rent",
		due: "Auto-pay · Dec 25",
		current: 12000,
		target: 15000,
	},
];

export const formatCurrency = (amount: number) =>
	amount.toLocaleString("en-IN", {
		style: "currency",
		currency: "INR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});
