import WalletPreview from "@/components/WalletPreview";
import { ArrowRight, CheckCircle2, Wallet } from "lucide-react";

function LandingPage() {
	return (
		<div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
			<section className="border-b border-slate-200 bg-[#F8FAFC]">
				<div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
					<div className="lg:col-span-6">
						<h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[#0F2747] sm:text-4xl lg:text-5xl">
							Your money, your control.
						</h1>

						<p className="mt-4 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
							Manage your balance, transfer funds, and review every transaction
							from one straightforward wallet.
						</p>

						<div className="mt-7 flex flex-wrap gap-3">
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

						<div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-600">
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

					<div className="lg:col-span-6">
						<WalletPreview />
					</div>
				</div>
			</section>

			<section id="features" className="border-b border-slate-200 bg-white py-14 sm:py-16 lg:py-20">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="max-w-2xl">
						<h2 className="text-2xl font-bold tracking-tight text-[#0F2747] sm:text-3xl">
							Everything your money needs.
						</h2>
						<p className="mt-3 text-base leading-7 text-slate-600">
							Practical financial tools built to keep your everyday transactions
							clear and organized.
						</p>
					</div>

					<div className="mt-10 grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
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

			<section className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16 lg:py-20">
				<div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
					<div>
						<h2 className="text-2xl font-bold leading-tight text-[#0F2747] sm:text-3xl">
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

					<div className="flex justify-center lg:justify-end">
						<img
							src="https://images.pexels.com/photos/9049690/pexels-photo-9049690.jpeg"
							alt="Digital financial management"
							className="h-72 w-full max-w-md rounded-[4px] border border-slate-200 object-cover sm:h-80 lg:h-96"
						/>
					</div>
				</div>
			</section>

			<section className="border-b border-slate-200 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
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
					<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
						<div className="sm:col-span-2 lg:col-span-2">
							<div className="flex items-center gap-2.5">
								<div className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#0F2747] text-white">
									<Wallet size={16} />
								</div>
								<span className="text-lg font-bold tracking-tight text-[#0F2747]">
									FolioWallet
								</span>
							</div>

							<p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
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
