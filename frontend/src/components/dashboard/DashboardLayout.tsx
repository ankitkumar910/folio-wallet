import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
	Check,
	Copy,
	Eye,
	EyeOff,
	History,
	LayoutDashboard,
	Plus,
	UserRound,
	Wallet,
} from "lucide-react";
import { WalletProvider, useWallet } from "./WalletContext";
import { QuickTransferModal } from "./QuickTransferModal";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import HomeUserDialoge from "../HomeUserDialoge";

const NAV_ITEMS = [
	{ to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
	{ to: "/dashboard/transactions", label: "History", icon: History, end: false },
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
		modalMode,
		openModal,
		handleWalletAction,
		toastMessage,
		showToast,
		dismissToast,
	} = useWallet();

	const userInfoPlaceHolder = {
		name: 'Ankit Kumar',
		email: 'ankitkr5498@x.com',
		accountNumber: '2401660100016',
		emailStatus: 'unverified',

	}

	const [userInfo, setUserInfo] = useState(userInfoPlaceHolder);

	const [copiedId, setCopiedId] = useState(false);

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
				</div>
			</aside>

			{/* Main Content Column */}
			<div className="flex min-w-0 flex-1 flex-col lg:h-full lg:overflow-hidden">
				{/* Static Top Utility Bar */}
				<header className="z-20 shrink-0 border-b border-slate-200 bg-white">
					<div className="flex h-14 w-full items-center justify-between gap-3 px-4 sm:px-6">
						{/* Mobile Header: Greeting & Profile Avatar */}
						<div className="flex min-w-0 items-center gap-2.5 lg:hidden">
							<HomeUserDialoge
								userInfo={userInfo}
								align="start"
								UserProfileTrigger={
									<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F2747] text-xs font-semibold text-white">
										AK
									</span>
								}
							/>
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

							<div className="hidden items-center gap-2 rounded-[4px] bg-white py-1 pl-1.5 pr-2.5 transition hover:bg-[#F8FAFC] sm:flex">
								<HomeUserDialoge
									userInfo={userInfo}
									align="end"
									UserProfileTrigger={
										<Avatar>
											<AvatarImage src="https://github.com/shadcn.png" />
											<AvatarFallback>CN</AvatarFallback>
										</Avatar>
									}
								/>
							</div>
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

			{/* Mobile and Tablet Bottom Navigation */}
			<nav
				aria-label="Mobile navigation"
				className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
			>
				<div className="grid h-16 w-full grid-cols-3 items-center px-1">
					<NavLink
						to="/dashboard"
						end
						className={({ isActive }) =>
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${isActive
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
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${isActive
								? "text-[#2563EB]"
								: "text-slate-500 hover:text-[#1E293B]"
							}`
						}
					>
						<History size={19} />
						<span className="truncate">History</span>
					</NavLink>

					<NavLink
						to="/you"
						className={({ isActive }) =>
							`flex min-w-0 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition ${isActive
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
