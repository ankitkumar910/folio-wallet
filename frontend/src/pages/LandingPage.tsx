import {
	ArrowRight,
	ShieldCheck,
	Zap,
	Wallet,
	ArrowUpRight,
	ArrowDownLeft,
	CheckCircle2,
	Smartphone,
	ChevronsDown,
} from "lucide-react";

function LandingPage() {
	return (
		<div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
			{/* Hero */}
			<section className="relative overflow-hidden">
				<div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-blue-100/60 blur-3xl" />
				<div className="absolute -left-40 top-60 h-[350px] w-[350px] rounded-full bg-emerald-100/40 blur-3xl" />

				<div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
					<div>
						<h1 className="max-w-xl text-5xl font-bold leading-[1.12] tracking-tight text-[#0F2747] md:text-6xl">
							<span className="text-blue-900 pb-1"> Your money,</span>
							<br />
							<span className="text-blue-900 ">
								Your <span className="text-amber-300 text-7xl">Control.</span>
							</span>
						</h1>

						<p className="mt-7 max-w-lg text-lg leading-8 text-slate-500">
							Manage your money, transfer funds, and track every transaction
							from one simple wallet. A smarter way to stay on top of your
							finances.
						</p>

						<div className="mt-9 flex flex-wrap gap-4">
							<a
								href="/register"
								className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700">
								Get started <ArrowRight size={18} />
							</a>

							<a
								href="#features"
								className="inline-flex items-center gap-2 rounded-full border-0  border-b-slate-200 bg-white px-7 py-4 font-semibold text-[#0F2747] transition hover:bg-slate-50">
								Explore features <ChevronsDown />
							</a>
						</div>

						<div className="mt-10 flex flex-wrap  gap-6 text-sm text-slate-500">
							<span className="flex items-center gap-2">
								<CheckCircle2 size={17} className="text-emerald-500" />
								Easy transfers
							</span>
							<span className="flex items-center gap-2">
								<CheckCircle2 size={17} className="text-emerald-500" />
								Real-time tracking
							</span>
							<span className="flex items-center gap-2">
								<CheckCircle2 size={17} className="text-emerald-500" />
								Secure access
							</span>
						</div>
					</div>

					{/* Wallet preview */}
					<div className="relative mx-auto w-full max-w-md">
						<div className="absolute -inset-5 rounded-[35px] rotate-45 hover:rotate-0 blur-2xl" />

						<div className="relative rounded-[28px] border border-white bg-white p-5 shadow-2xl shadow-slate-300/50">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2747] text-white">
										<Wallet size={22} />
									</div>
									<div>
										<p className="font-bold text-[#0F2747]">FolioWallet</p>
										<p className="text-xs text-slate-400">Personal wallet</p>
									</div>
								</div>
								<ShieldCheck className="text-emerald-500" size={23} />
							</div>

							<div className="mt-7 rounded-2xl bg-gradient-to-br from-[#0F2747] to-[#2563EB] p-6 text-white">
								<p className="text-sm text-blue-100">Total available balance</p>
								<h2 className="mt-2 text-4xl font-bold tracking-tight">
									₹84,250.00
								</h2>
								<div className="mt-7 flex items-end justify-between">
									<div>
										<p className="text-xs text-blue-200">ACCOUNT HOLDER</p>
										<p className="mt-1 font-medium">Alex Morgan</p>
									</div>
									<Wallet size={28} className="text-blue-200" />
								</div>
							</div>

							<div className="mt-6 grid grid-cols-2 gap-4">
								<div className="rounded-xl bg-blue-50 p-4">
									<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
										<ArrowUpRight size={20} />
									</div>
									<p className="font-semibold text-[#0F2747]">Send Money</p>
									<p className="mt-1 text-xs text-slate-500">
										Transfer instantly
									</p>
								</div>

								<div className="rounded-xl bg-emerald-50 p-4">
									<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
										<ArrowDownLeft size={20} />
									</div>
									<p className="font-semibold text-[#0F2747]">Receive Money</p>
									<p className="mt-1 text-xs text-slate-500">Get paid easily</p>
								</div>
							</div>

							<div className="mt-7">
								<div className="mb-4 flex items-center justify-between">
									<p className="font-bold text-[#0F2747]">Recent activity</p>
									<span className="text-xs font-semibold text-blue-600">
										View all
									</span>
								</div>

								<div className="space-y-4">
									<div className="flex items-center justify-between">
										<div className="flex items-center gap-3">
											<div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
												<ArrowDownLeft size={19} />
											</div>
											<div>
												<p className="text-sm font-semibold">Money received</p>
												<p className="text-xs text-slate-400">
													Today, 10:42 AM
												</p>
											</div>
										</div>
										<p className="font-bold text-emerald-600">+₹2,500</p>
									</div>

									<div className="flex items-center justify-between">
										<div className="flex items-center gap-3">
											<div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500">
												<ArrowUpRight size={19} />
											</div>
											<div>
												<p className="text-sm font-semibold">Money sent</p>
												<p className="text-xs text-slate-400">
													Yesterday, 4:20 PM
												</p>
											</div>
										</div>
										<p className="font-bold text-slate-700">-₹850</p>
									</div>
								</div>
							</div>
						</div>

						<div className="absolute -right-5 top-32 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
							<div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
								<CheckCircle2 size={22} />
							</div>
							<div>
								<p className="text-sm font-bold text-[#0F2747]">
									Transfer successful
								</p>
								<p className="text-xs text-slate-400">Money sent securely</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features */}
			<section id="features" className="bg-white py-24">
				<div className="mx-auto max-w-7xl px-6 lg:px-8">
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="mt-4 text-4xl font-bold tracking-tight text-[#0F2747]">
							Everything your money needs.
						</h2>
						<p className="mt-5 leading-7 text-slate-500">
							Simple financial tools designed to give you more control over your
							everyday transactions.
						</p>
					</div>

					<div className="mt-16 grid gap-7 md:grid-cols-3">
						{[
							{
								icon: <Zap size={25} />,
								title: "Quick Transfers",
								description:
									"Send money between wallets through a simple and seamless transfer experience.",
								color: "bg-blue-50 text-blue-600",
							},
							{
								icon: <ShieldCheck size={25} />,
								title: "Security First",
								description:
									"Keep your account protected with secure authentication and controlled access.",
								color: "bg-emerald-50 text-emerald-600",
							},
							{
								icon: <Wallet size={25} />,
								title: "Track Your Wallet",
								description:
									"Keep an eye on your balance and review your transaction history in one place.",
								color: "bg-indigo-50 text-indigo-600",
							},
						].map((feature) => (
							<div
								key={feature.title}
								className="rounded-2xl border border-slate-100 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50">
								<div
									className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}>
									{feature.icon}
								</div>
								<h3 className="text-xl font-bold text-[#0F2747]">
									{feature.title}
								</h3>
								<p className="mt-3 leading-7 text-slate-500">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Security section */}

			<section className="bg-white py-24 text-[#1E293B]">
				<div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
					<div>
						<h2 className="mt-5 text-4xl font-bold leading-tight text-[#0F2747] md:text-5xl">
							Your finances deserve a safer place.
						</h2>

						<p className="mt-6 max-w-lg leading-8 text-slate-500">
							Financial management should be simple, transparent, and secure.
							FolioWallet puts account protection and transaction clarity at the
							center of your experience.
						</p>

						<div className="mt-9 space-y-5">
							{[
								["Secure Authentication", "Protected access to your account."],
								[
									"Transaction Integrity",
									"Reliable handling of wallet transfers.",
								],
								[
									"Transparent Records",
									"A clear history of your transactions.",
								],
							].map(([title, description]) => (
								<div key={title} className="flex items-start gap-4">
									<div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
										<CheckCircle2 size={20} />
									</div>
									<div>
										<p className="font-semibold text-[#0F2747]">{title}</p>
										<p className="mt-1 text-sm text-slate-500">{description}</p>
									</div>
								</div>
							))}
						</div>
					</div>

					<div className="flex justify-center">
						<img
							src="https://images.pexels.com/photos/9049690/pexels-photo-9049690.jpeg"
							alt="Secure digital financial management"
							className="h-full w-full max-w-md rounded-3xl object-cover shadow-xl shadow-slate-200 md:h-96"
						/>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className="bg-white px-6 py-16">
				<div className="mx-auto max-w-4xl rounded-3xl bg-white px-6 py-10 text-center md:px-12">
					<Smartphone className="mx-auto mb-4 text-blue-600" size={30} />

					<h2 className="text-2xl font-bold text-[#0F2747] md:text-3xl">
						Take control of your money.
					</h2>

					<p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
						Start managing your digital wallet with a simpler, more organized
						financial experience.
					</p>

					<a
						href="/register"
						className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
						Create your account <ArrowRight size={16} />
					</a>
				</div>
			</section>
			{/* Footer */}

			<footer className="border-t border-slate-200 bg-gray-200/50">
				<div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
					{/* Main footer */}
					<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
						{/* Brand */}
						<div>
							<div className="flex items-center gap-2">
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2747] text-white">
									<Wallet size={21} />
								</div>
								<span className="text-xl font-bold tracking-tight text-[#0F2747]">
									Folio<span className="text-blue-600">Wallet</span>
								</span>
							</div>

							<p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
								A simpler way to manage your money, transfer funds, and stay on
								top of your everyday finances.
							</p>
						</div>

						{/* Product */}
						<div>
							<h3 className="font-semibold text-[#0F2747]">Product</h3>
							<ul className="mt-4 space-y-3 text-sm text-slate-500">
								<li>
									<a href="/" className="transition hover:text-blue-600">
										Home
									</a>
								</li>
								<li>
									<a
										href="/about-us"
										className="transition hover:text-blue-600">
										About us
									</a>
								</li>
								<li>
									<a href="/login" className="transition hover:text-blue-600">
										Login
									</a>
								</li>
								<li>
									<a
										href="/register"
										className="transition hover:text-blue-600">
										Create account
									</a>
								</li>
							</ul>
						</div>

						{/* Support */}
						<div>
							<h3 className="font-semibold text-[#0F2747]">Support</h3>
							<ul className="mt-4 space-y-3 text-sm text-slate-500">
								<li>
									<a href="/help" className="transition hover:text-blue-600">
										Help center
									</a>
								</li>
								<li>
									<a
										href="/contact-us"
										className="transition hover:text-blue-600">
										Contact us
									</a>
								</li>
								<li>
									<a
										href="/terms-policy"
										className="transition hover:text-blue-600">
										Terms & Policy
									</a>
								</li>
							</ul>
						</div>
					</div>

					{/* Bottom footer */}
					<div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-center md:flex-row">
						<p className="text-xs text-slate-400">
							© {new Date().getFullYear()} FolioWallet. All rights reserved.
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default LandingPage;
