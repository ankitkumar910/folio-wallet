import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
	Bell,
	Check,
	Copy,
	CreditCard,
	ChartNoAxesCombined,
	Eye,
	EyeOff,
	History,
	LayoutDashboard,
	Plus,
	QrCode,
	Search,
	UserRound,
	Wallet,
} from "lucide-react";
import { WalletProvider, useWallet } from "./WalletContext";
import { QuickTransferModal } from "./QuickTransferModal";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const NAV_ITEMS = [
	{ to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
	{ to: "/dashboard/transactions", label: "History", icon: History, end: false },
	{
		to: "/dashboard/analytics",
		label: "Analytics",
		icon: ChartNoAxesCombined,
		end: false,
	},
	{ to: "/dashboard/cards", label: "Cards & Limits", icon: CreditCard, end: false },
];

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
	"/dashboard": {
		title: "Overview",
		subtitle: "Sunday, Dec 20",
	},
	"/dashboard/transactions": {
		title: "Transaction History",
		subtitle: "Wallet ledger and CSV export",
	},
	"/dashboard/analytics": {
		title: "Cashflow Analytics",
		subtitle: "Inflow, outflow, and category breakdown",
	},
	"/dashboard/cards": {
		title: "Cards & Limits",
		subtitle: "Virtual card controls and savings goals",
	},
};

function DashboardShell() {
	const { pathname } = useLocation();
	const {
		balance,
		isBalanceVisible,
		toggleBalanceVisibility,
		searchQuery,
		setSearchQuery,
		modalMode,
		openModal,
		handleWalletAction,
		toastMessage,
		showToast,
		dismissToast,
	} = useWallet();

	const [copiedId, setCopiedId] = useState(false);
	const [showNotifications, setShowNotifications] = useState(false);

	const headerMeta = ROUTE_TITLES[pathname] ?? ROUTE_TITLES["/dashboard"];

	const handleCopyAccountId = async () => {
		try {
			await navigator.clipboard.writeText("FW-2026-4829-01");
			setCopiedId(true);
			window.setTimeout(() => setCopiedId(false), 2000);
		} catch {
			showToast("Account ID: FW-2026-4829-01");
		}
	};

	return (
		<div className="flex min-h-screen w-full overflow-x-hidden bg-[#F8FAFC] text-[#1E293B] lg:h-screen lg:overflow-hidden">
			{/* Static Desktop Left Sidebar */}
			<aside className="hidden lg:flex lg:h-full lg:w-60 xl:w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white">
				<div>
					<div className="flex h-14 items-center gap-2.5 border-b border-slate-200 px-5">
						<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#0F2747] text-white">
							<Wallet size={17} />
						</div>
						<div className="min-w-0">
							<p className="truncate text-sm font-semibold text-[#0F2747]">
								FolioWallet
							</p>
							<p className="truncate text-[11px] text-slate-500">
								Personal account
							</p>
						</div>
					</div>

					<nav aria-label="Primary navigation" className="space-y-1 p-3">
						{NAV_ITEMS.map((item) => {
							const Icon = item.icon;
							return (
								<NavLink
									key={item.to}
									to={item.to}
									end={item.end}
									className={({ isActive }) =>
										`flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-sm font-medium transition ${isActive
											? "bg-[#0F2747] text-white"
											: "text-slate-600 hover:bg-[#F8FAFC] hover:text-[#1E293B]"
										}`
									}
								>
									<Icon size={16} />
									<span>{item.label}</span>
								</NavLink>
							);
						})}

						<div className="my-2 border-t border-slate-200" />

						<Link
							to="/you"
							className="flex w-full items-center gap-2.5 rounded-[4px] px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-[#F8FAFC] hover:text-[#1E293B]"
						>
							<UserRound size={16} />
							<span>Profile & KYC</span>
						</Link>
					</nav>
				</div>

				{/* Static Sidebar Footer */}
				<div className="border-t border-slate-200 p-4">
					<div className="flex items-center justify-between gap-2">
						<span className="text-xs font-medium text-slate-500">
							Wallet ID
						</span>
						<button
							type="button"
							onClick={handleCopyAccountId}
							className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
						>
							{copiedId ? (
								<>
									<Check size={12} /> Copied
								</>
							) : (
								<>
									<Copy size={12} /> Copy
								</>
							)}
						</button>
					</div>
					<p className="mt-1 font-mono text-xs font-semibold text-[#0F2747]">
						FW-2026-4829-01
					</p>

					<div className="mt-4">
						<div className="flex items-center justify-between text-xs">
							<span className="text-slate-500">Monthly limit</span>
							<span className="font-mono font-medium tabular-nums text-[#1E293B]">
								42%
							</span>
						</div>
						<div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-[4px] bg-slate-200">
							<div className="h-full w-[42%] rounded-[4px] bg-[#2563EB]" />
						</div>
						<p className="mt-1 font-mono text-[11px] text-slate-500">
							₹42,500 / ₹1,00,000
						</p>
					</div>
				</div>
			</aside>

			{/* Main Content Column */}
			<div className="flex min-w-0 flex-1 flex-col lg:h-full lg:overflow-hidden">
				{/* Static Top Utility Bar */}
				<header className="z-20 shrink-0 border-b border-slate-200 bg-white">
					<div className="flex h-14 w-full items-center justify-between gap-3 px-4 sm:px-6">
						{/* Mobile Header: Greeting & Profile Avatar */}
						<div className="flex min-w-0 items-center gap-2.5 lg:hidden">
							<Link
								to="/you"
								aria-label="Profile"
								className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F2747] text-xs font-semibold text-white"
							>
								AK
							</Link>
							<div className="min-w-0">
								<p className="truncate text-sm font-semibold text-[#0F2747]">
									Hi, Ankit
								</p>
								<p className="truncate text-[11px] text-slate-500">
									{headerMeta.title}
								</p>
							</div>
						</div>

						{/* Desktop Header Title */}
						<div className="hidden min-w-0 items-center gap-2.5 lg:flex">
							<div className="min-w-0">
								<h1 className="truncate text-base font-semibold text-[#0F2747]">
									{headerMeta.title}
								</h1>
								<p className="truncate text-[11px] text-slate-500">
									{headerMeta.subtitle}
								</p>
							</div>
						</div>

						<div className="flex items-center gap-2 sm:gap-2.5">
							<div className="relative hidden md:block md:w-60 xl:w-72">
								<Search
									size={14}
									className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
								/>
								<input
									type="search"
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									placeholder="Search transactions, UPI, UTR..."
									aria-label="Search transactions"
									className="w-full rounded-[4px] border border-slate-200 bg-[#F8FAFC] py-1.5 pl-8 pr-3 text-xs text-[#1E293B] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
								/>
							</div>

							<button
								type="button"
								onClick={toggleBalanceVisibility}
								aria-label={
									isBalanceVisible ? "Hide balances" : "Show balances"
								}
								className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-slate-200 bg-white text-[#1E293B] transition hover:bg-[#F8FAFC]"
							>
								{isBalanceVisible ? <Eye size={16} /> : <EyeOff size={16} />}
							</button>

							<button
								type="button"
								onClick={() => openModal("add")}
								className="hidden items-center gap-1.5 rounded-[4px] bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700 sm:inline-flex"
							>
								<Plus size={14} />
								<span>Add money</span>
							</button>

							<div className="relative">
								<button
									type="button"
									onClick={() => setShowNotifications((p) => !p)}
									aria-label="Notifications"
									className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-slate-200 bg-white text-[#1E293B] transition hover:bg-[#F8FAFC]"
								>
									<Bell size={16} />
								</button>

								{showNotifications && (
									<div className="absolute right-0 mt-1.5 w-72 rounded-[4px] border border-slate-200 bg-white p-3 shadow-sm">
										<p className="text-xs font-semibold text-[#0F2747]">
											Notifications
										</p>
										<div className="mt-2 divide-y divide-slate-100 text-xs">
											<div className="py-2">
												<p className="font-medium text-[#1E293B]">
													Received ₹2,000 from Rahul
												</p>
												<p className="mt-0.5 text-[11px] text-slate-500">
													UPI · Dec 18, 10:42 AM
												</p>
											</div>
											<div className="py-2">
												<p className="font-medium text-[#1E293B]">
													December Rent auto-pay on Dec 25
												</p>
												<p className="mt-0.5 text-[11px] text-slate-500">
													₹3,000 remaining to reach target
												</p>
											</div>
										</div>
									</div>
								)}
							</div>

							<Link
								to="/you"
								className="hidden items-center gap-2 rounded-[4px]  bg-white py-1 pl-1.5 pr-2.5 transition hover:bg-[#F8FAFC] sm:flex"
							>
								<Avatar>
									<AvatarImage src="https://github.com/shadcn.png" />
									<AvatarFallback>CN</AvatarFallback>
								</Avatar>
							</Link>
						</div>
					</div>
				</header>

				{/* Toast Banner */}
				{toastMessage && (
					<div className="shrink-0 border-b border-emerald-200 bg-emerald-50 px-4 py-2 sm:px-6">
						<div
							role="status"
							className="flex items-center justify-between text-xs font-medium text-[#0F2747]"
						>
							<span>{toastMessage}</span>
							<button
								type="button"
								onClick={dismissToast}
								className="text-[#2563EB] hover:underline"
							>
								Dismiss
							</button>
						</div>
					</div>
				)}

				{/* Page Outlet */}
				<Outlet />
			</div>

			{/* Mobile and Tablet Bottom Navigation (UPI-style 5-tab bar) */}
			<nav
				aria-label="Mobile navigation"
				className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
			>
				<div className="grid h-16 w-full grid-cols-5 items-center px-1">
					<NavLink
						to="/dashboard"
						end
						className={({ isActive }) =>
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${
								isActive
									? "text-[#2563EB]"
									: "text-slate-500 hover:text-[#1E293B]"
							}`
						}
					>
						<LayoutDashboard size={19} />
						<span className="truncate">Home</span>
					</NavLink>

					<NavLink
						to="/dashboard/transactions"
						className={({ isActive }) =>
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${
								isActive
									? "text-[#2563EB]"
									: "text-slate-500 hover:text-[#1E293B]"
							}`
						}
					>
						<History size={19} />
						<span className="truncate">History</span>
					</NavLink>

					{/* Prominent central Scan & Pay action */}
					<div className="flex items-center justify-center">
						<button
							type="button"
							onClick={() => openModal("send")}
							aria-label="Scan and Pay"
							className="-mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-sm transition active:scale-95"
						>
							<QrCode size={21} />
						</button>
					</div>

					<NavLink
						to="/dashboard/analytics"
						className={({ isActive }) =>
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${
								isActive
									? "text-[#2563EB]"
									: "text-slate-500 hover:text-[#1E293B]"
							}`
						}
					>
						<ChartNoAxesCombined size={19} />
						<span className="truncate">Analytics</span>
					</NavLink>

					<NavLink
						to="/you"
						className={({ isActive }) =>
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${
								isActive
									? "text-[#2563EB]"
									: "text-slate-500 hover:text-[#1E293B]"
							}`
						}
					>
						<UserRound size={19} />
						<span className="truncate">Profile</span>
					</NavLink>
				</div>
			</nav>

			<QuickTransferModal
				mode={modalMode}
				balance={balance}
				onClose={() => openModal(null)}
				onSubmit={handleWalletAction}
			/>
		</div>
	);
}

export function DashboardLayout() {
	return (
		<WalletProvider>
			<DashboardShell />
		</WalletProvider>
	);
}

export default DashboardLayout;
