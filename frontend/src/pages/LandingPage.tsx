import {
	ArrowDownLeft,
	ArrowRight,
	ArrowUpRight,
	CheckCircle2,
	ShieldCheck,
	Wallet,
} from "lucide-react";

function LandingPage() {
	return (
		<div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
			<section className="border-b border-slate-200 bg-[#F8FAFC]">
				<div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
					<div>
						<h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#0F2747] sm:text-5xl">
							Your money, your control.
						</h1>

						<p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
							Manage your balance, transfer funds, and review every transaction
							from one straightforward wallet.
						</p>

						<div className="mt-8 flex flex-wrap gap-3">
							<a
								href="/register"
								className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#2563EB] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]">
								Get started
								<ArrowRight size={16} />
							</a>

							<a
								href="#features"
								className="inline-flex h-11 items-center rounded-[4px] border border-[#0F2747] bg-white px-6 text-sm font-medium text-[#0F2747] transition-colors hover:bg-slate-50">
								Explore features
							</a>
						</div>

						<div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
							<span className="flex items-center gap-2">
								<CheckCircle2 size={16} className="text-[#10B981]" />
								Direct transfers
							</span>
							<span className="flex items-center gap-2">
								<CheckCircle2 size={16} className="text-[#10B981]" />
								Live balance tracking
							</span>
							<span className="flex items-center gap-2">
								<CheckCircle2 size={16} className="text-[#10B981]" />
								Protected access
							</span>
						</div>
					</div>

					<div className="mx-auto w-full max-w-md rounded-[4px] border border-slate-200 bg-white">
						<div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
							<div className="flex items-center gap-3">
								<div className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#0F2747] text-white">
									<Wallet size={18} />
								</div>
								<div>
									<p className="text-sm font-semibold text-[#0F2747]">
										FolioWallet
									</p>
									<p className="text-xs text-slate-500">Personal wallet</p>
								</div>
							</div>
							<ShieldCheck className="text-[#10B981]" size={20} />
						</div>

						<div className="bg-[#0F2747] px-5 py-6 text-white">
							<p className="text-xs text-slate-300">Total available balance</p>
							<p className="mt-1.5 font-mono text-3xl font-semibold tracking-tight tabular-nums">
								₹84,250.00
							</p>
							<div className="mt-6 flex items-end justify-between border-t border-white/15 pt-4">
								<div>
									<p className="text-xs text-slate-300">Account holder</p>
									<p className="mt-0.5 text-sm font-medium">Alex Morgan</p>
								</div>
								<span className="font-mono text-xs text-slate-300">
									FW-4092-8810
								</span>
							</div>
						</div>

						<div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200">
							<div className="px-5 py-4">
								<p className="text-sm font-semibold text-[#0F2747]">
									Send money
								</p>
								<p className="mt-0.5 text-xs text-slate-500">
									Transfer to another wallet
								</p>
							</div>
							<div className="px-5 py-4">
								<p className="text-sm font-semibold text-[#0F2747]">
									Receive money
								</p>
								<p className="mt-0.5 text-xs text-slate-500">
									Accept incoming funds
								</p>
							</div>
						</div>

						<div className="px-5 py-4">
							<div className="mb-3 flex items-center justify-between">
								<p className="text-sm font-semibold text-[#0F2747]">
									Recent activity
								</p>
								<a
									href="/login"
									className="text-xs font-medium text-[#2563EB] hover:underline">
									View all
								</a>
							</div>

							<div className="divide-y divide-slate-200">
								<div className="flex items-center justify-between py-3">
									<div className="flex items-center gap-3">
										<ArrowDownLeft size={16} className="text-[#10B981]" />
										<div>
											<p className="text-sm font-medium text-[#1E293B]">
												Money received
											</p>
											<p className="text-xs text-slate-500">Today, 10:42 AM</p>
										</div>
									</div>
									<p className="font-mono text-sm font-semibold text-[#10B981] tabular-nums">
										+₹2,500.00
									</p>
								</div>

								<div className="flex items-center justify-between py-3">
									<div className="flex items-center gap-3">
										<ArrowUpRight size={16} className="text-slate-500" />
										<div>
											<p className="text-sm font-medium text-[#1E293B]">
												Money sent
											</p>
											<p className="text-xs text-slate-500">
												Yesterday, 4:20 PM
											</p>
										</div>
									</div>
									<p className="font-mono text-sm font-semibold text-[#1E293B] tabular-nums">
										-₹850.00
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section id="features" className="border-b border-slate-200 bg-white py-20">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="max-w-2xl">
						<h2 className="text-3xl font-bold tracking-tight text-[#0F2747]">
							Everything your money needs.
						</h2>
						<p className="mt-3 text-base leading-7 text-slate-600">
							Practical financial tools built to keep your everyday transactions
							clear and organized.
						</p>
					</div>

					<div className="mt-12 grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
						<div className="py-6 md:pr-8">
							<h3 className="text-base font-semibold text-[#0F2747]">
								Quick transfers
							</h3>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								Send money between wallets with clear confirmation and immediate
								status updates.
							</p>
						</div>

						<div className="py-6 md:px-8">
							<h3 className="text-base font-semibold text-[#0F2747]">
								Security first
							</h3>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								Keep your account protected with authenticated sessions and
								controlled access.
							</p>
						</div>

						<div className="py-6 md:pl-8">
							<h3 className="text-base font-semibold text-[#0F2747]">
								Transaction records
							</h3>
							<p className="mt-2 text-sm leading-6 text-slate-600">
								Track your available balance and review incoming and outgoing
								transfers in one place.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="border-b border-slate-200 bg-[#F8FAFC] py-20">
				<div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
					<div>
						<h2 className="text-3xl font-bold leading-tight text-[#0F2747]">
							Your finances deserve a reliable place.
						</h2>

						<p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
							Financial management should be transparent and predictable.
							FolioWallet keeps account protection and record clarity at the
							center of your experience.
						</p>

						<div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
							{[
								[
									"Secure authentication",
									"Protected access to your account.",
								],
								[
									"Transaction integrity",
									"Consistent handling of wallet transfers.",
								],
								[
									"Transparent records",
									"A clear history of every transaction.",
								],
							].map(([title, description]) => (
								<div key={title} className="flex items-start gap-3 py-4">
									<CheckCircle2
										size={18}
										className="mt-0.5 shrink-0 text-[#10B981]"
									/>
									<div>
										<p className="text-sm font-semibold text-[#0F2747]">
											{title}
										</p>
										<p className="mt-0.5 text-sm text-slate-600">
											{description}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>

					<div className="flex justify-center">
						<img
							src="https://images.pexels.com/photos/9049690/pexels-photo-9049690.jpeg"
							alt="Digital financial management"
							className="h-80 w-full max-w-md rounded-[4px] border border-slate-200 object-cover sm:h-96"
						/>
					</div>
				</div>
			</section>

			<section className="border-b border-slate-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
				<div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
					<div>
						<h2 className="text-2xl font-bold text-[#0F2747]">
							Take control of your money.
						</h2>
						<p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
							Start managing your digital wallet with a clear, organized
							financial workspace.
						</p>
					</div>

					<a
						href="/register"
						className="inline-flex h-11 shrink-0 items-center rounded-[4px] bg-[#2563EB] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]">
						Create your account
					</a>
				</div>
			</section>

			<footer className="bg-[#F8FAFC]">
				<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
						<div>
							<div className="flex items-center gap-2.5">
								<div className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#0F2747] text-white">
									<Wallet size={16} />
								</div>
								<span className="text-lg font-bold tracking-tight text-[#0F2747]">
									FolioWallet
								</span>
							</div>

							<p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">
								A straightforward way to manage your balance, transfer funds,
								and track your everyday finances.
							</p>
						</div>

						<div>
							<h3 className="text-sm font-semibold text-[#0F2747]">Product</h3>
							<ul className="mt-3 space-y-2.5 text-sm text-slate-600">
								<li>
									<a href="/" className="hover:text-[#2563EB]">
										Home
									</a>
								</li>
								<li>
									<a href="/about-us" className="hover:text-[#2563EB]">
										About us
									</a>
								</li>
								<li>
									<a href="/login" className="hover:text-[#2563EB]">
										Login
									</a>
								</li>
								<li>
									<a href="/register" className="hover:text-[#2563EB]">
										Create account
									</a>
								</li>
							</ul>
						</div>

						<div>
							<h3 className="text-sm font-semibold text-[#0F2747]">Support</h3>
							<ul className="mt-3 space-y-2.5 text-sm text-slate-600">
								<li>
									<a href="/help" className="hover:text-[#2563EB]">
										Help center
									</a>
								</li>
								<li>
									<a href="/contact-us" className="hover:text-[#2563EB]">
										Contact us
									</a>
								</li>
								<li>
									<a href="/terms-policy" className="hover:text-[#2563EB]">
										Terms & Policy
									</a>
								</li>
							</ul>
						</div>
					</div>

					<div className="mt-10 border-t border-slate-200 pt-6">
						<p className="text-xs text-slate-500">
							© {new Date().getFullYear()} FolioWallet. All rights reserved.
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default LandingPage;
