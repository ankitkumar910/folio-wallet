import { placeholderUser } from "@/config/static.data";
import { loadUserProfile } from "@/services/userService";
import { AppUserDto } from "@/types/user.types";
import { Copy, Lock, MoreVertical, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
	const [user, setUser] = useState<AppUserDto>(placeholderUser);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		let cancelled = false;

		loadUserProfile().then((res) => {
			if (!cancelled && res != user) {
				setUser(res);
			}
		});

		return () => {
			cancelled = true;
		};
	}, []);

	console.log("got data on profile page : ", user);

	return (
		<div className="min-h-dvh w-full bg-[#F8FAFC] px-4 py-4 text-[#1E293B] sm:px-6 sm:py-8 lg:px-8">
			<div className="mx-auto flex w-full max-w-5xl flex-col gap-4 sm:gap-6">
				{/* Mobile Header: FolioWallet branding on left, three-dot options on right */}
				<div className="relative flex items-center justify-between sm:hidden">
					<div className="flex items-center gap-2.5">
						<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#0F2747] text-white">
							<Wallet size={16} />
						</div>
						<span className="text-sm font-semibold text-[#0F2747]">
							FolioWallet
						</span>
					</div>

					<button
						type="button"
						onClick={() => setIsMenuOpen((prev) => !prev)}
						aria-label="Profile options"
						aria-expanded={isMenuOpen}
						className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-slate-200 bg-white text-[#0F2747] transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:outline-none"
					>
						<MoreVertical size={18} />
					</button>

					{isMenuOpen && (
						<div
							role="menu"
							className="absolute right-0 top-11 z-30 w-44 rounded-[4px] border border-slate-200 bg-white py-1 shadow-sm"
						>
							<button
								type="button"
								role="menuitem"
								onClick={() => {
									setIsMenuOpen(false);
									navigate("/forgot-password");
								}}
								className="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-sm font-medium text-[#1E293B] transition-colors hover:bg-[#F8FAFC]"
							>
								Change password
							</button>
							<button
								type="button"
								role="menuitem"
								onClick={() => {
									setIsMenuOpen(false);
								}}
								className="flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-sm font-medium text-[#2563EB] transition-colors hover:bg-[#F8FAFC]"
							>
								Edit profile
							</button>
						</div>
					)}
				</div>

				{/* Desktop / Tablet Header */}
				<div className="hidden border-b border-slate-200 pb-6 sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-4">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight text-[#0F2747] sm:text-3xl">
							Profile
						</h1>
						<p className="mt-1 text-sm text-slate-600">
							View and manage your FolioWallet personal and account details.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-3">
						<button
							type="button"
							onClick={() => {
								navigate("/forgot-password");
							}}
							className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#0F2747] bg-white px-4 text-sm font-medium text-[#0F2747] transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#0F2747] focus-visible:ring-offset-2 focus-visible:outline-none">
							Change password
						</button>

						<button
							type="button"
							className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[4px] bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:outline-none">
							Edit profile
						</button>
					</div>
				</div>

				<section className="rounded-[4px] border border-slate-200 bg-white p-6">
					<div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
						<div className="flex items-center gap-4">
							<div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[4px] bg-[#0F2747] text-lg font-semibold text-white">
								{user.firstName.charAt(0)}
								{user.lastName.charAt(0)}
							</div>

							<div className="min-w-0">
								<div className="flex flex-wrap items-baseline gap-3">
									<h2 className="truncate text-xl font-semibold text-[#0F2747]">
										{user.firstName} {user.lastName}
									</h2>
									<span className="text-xs font-medium text-[#10B981]">
										{user.userStatus}
									</span>
									<span className="text-xs text-slate-500">{user.role}</span>
								</div>
								<p className="mt-1 truncate text-sm text-slate-600">
									{user.email}
								</p>
							</div>
						</div>

						<div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
							<div>
								<p className="text-xs font-medium text-slate-500">
									Account number
								</p>
								<p className="mt-0.5 font-mono text-sm font-semibold text-[#0F2747]">
									{user.accountNumber || "NA"}
								</p>
							</div>
							<button
								type="button"
								aria-label="Copy account number"
								className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-slate-200 text-[#2563EB] transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:outline-none">
								<Copy size={15} />
							</button>
						</div>
					</div>
				</section>

				<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
					<section className="rounded-[4px] border border-slate-200 bg-white">
						<div className="border-b border-slate-200 px-6 py-4">
							<h3 className="text-base font-semibold text-[#0F2747]">
								Personal information
							</h3>
						</div>

						<dl className="divide-y divide-slate-200 px-6">
							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									First name
								</dt>
								<dd className="text-sm font-medium text-[#1E293B] sm:col-span-2">
									{user.firstName}
								</dd>
							</div>

							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									Last name
								</dt>
								<dd className="text-sm font-medium text-[#1E293B] sm:col-span-2">
									{user.lastName}
								</dd>
							</div>

							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									Email address
								</dt>
								<dd className="text-sm font-medium break-all text-[#1E293B] sm:col-span-2">
									{user.email}
								</dd>
							</div>

							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									Phone
								</dt>
								<dd className="font-mono text-sm font-medium text-[#1E293B] sm:col-span-2">
									{user.phone}
								</dd>
							</div>

							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									Age
								</dt>
								<dd className="font-mono text-sm font-medium text-[#1E293B] sm:col-span-2">
									{user.age}
								</dd>
							</div>

							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									Country
								</dt>
								<dd className="text-sm font-medium text-[#1E293B] sm:col-span-2">
									{user.country}
								</dd>
							</div>

							<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
								<dt className="text-xs font-medium text-slate-500 sm:text-sm">
									Address
								</dt>
								<dd className="text-sm font-medium text-[#1E293B] sm:col-span-2">
									{user.address}
								</dd>
							</div>
						</dl>
					</section>

					<section className="flex flex-col justify-between rounded-[4px] border border-slate-200 bg-white">
						<div>
							<div className="border-b border-slate-200 px-6 py-4">
								<h3 className="text-base font-semibold text-[#0F2747]">
									Account details
								</h3>
							</div>

							<dl className="divide-y divide-slate-200 px-6">
								<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
									<dt className="text-xs font-medium text-slate-500 sm:text-sm">
										Account number
									</dt>
									<dd className="font-mono text-sm font-semibold text-[#0F2747] sm:col-span-2">
										{user.accountNumber || "NA"}
									</dd>
								</div>

								<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
									<dt className="text-xs font-medium text-slate-500 sm:text-sm">
										User status
									</dt>
									<dd className="text-sm font-semibold text-[#10B981] sm:col-span-2">
										{user.userStatus}
									</dd>
								</div>

								<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
									<dt className="text-xs font-medium text-slate-500 sm:text-sm">
										Role
									</dt>
									<dd className="text-sm font-medium text-[#1E293B] sm:col-span-2">
										{user.role}
									</dd>
								</div>

								<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
									<dt className="text-xs font-medium text-slate-500 sm:text-sm">
										Created at
									</dt>
									<dd className="font-mono text-sm font-medium text-[#1E293B] sm:col-span-2">
										{user.createdAt}
									</dd>
								</div>

								<div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
									<dt className="text-xs font-medium text-slate-500 sm:text-sm">
										Updated at
									</dt>
									<dd className="font-mono text-sm font-medium text-[#1E293B] sm:col-span-2">
										{user.updatedAt ?? "Not updated yet"}
									</dd>
								</div>
							</dl>
						</div>

						<div className="flex items-center gap-2 border-t border-slate-200 px-6 py-4 text-xs text-slate-600">
							<Lock size={14} aria-hidden="true" className="shrink-0" />
							<span>Your profile is accessible only after sign-in.</span>
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}

export default ProfilePage;
