import { LockIcon, ShieldCheck } from "lucide-react";

function ForgotPasswordPage() {
	return (
		<div className="flex min-h-dvh w-full items-center justify-center bg-[#F8FAFC] px-4 py-8 text-[#1E293B] sm:px-6 sm:py-12">
			<form className="w-full max-w-md rounded-[4px] border border-slate-200 bg-white p-6 sm:p-8">
				<div className="flex w-full flex-col gap-5">
					<div className="space-y-1.5 border-b border-slate-200 pb-4">
						<h1 className="text-xl font-semibold tracking-tight text-[#0F2747] sm:text-2xl">
							Forgot password
						</h1>
						<p className="text-sm text-slate-600">
							Enter your email address to receive a password reset link.
						</p>
					</div>

					<div className="flex w-full flex-col gap-2">
						<label
							htmlFor="email"
							className="text-sm leading-none font-medium text-[#1E293B]">
							Email address
						</label>
						<input
							id="email"
							name="email"
							type="email"
							autoComplete="email"
							placeholder="you@example.com"
							className="h-11 w-full min-w-0 rounded-[4px] border border-slate-300 bg-white px-3 py-2 text-base text-[#1E293B] outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/25 sm:text-sm"
							required
						/>
					</div>

					<button
						type="submit"
						className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-[4px] bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:outline-none">
						Send reset link
					</button>

					<div className="relative py-1">
						<div className="absolute inset-0 flex items-center">
							<span className="w-full border-t border-slate-200" />
						</div>
						<div className="relative flex justify-center">
							<span className="bg-white px-3 text-xs text-slate-500">
								Remember your password?
							</span>
						</div>
					</div>

					<a
						href="/login"
						className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-[4px] border border-[#0F2747] bg-white px-4 text-sm font-medium text-[#0F2747] transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#0F2747] focus-visible:ring-offset-2 focus-visible:outline-none">
						Back to sign in
					</a>

					<p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-slate-500">
						<LockIcon size={14} className="shrink-0 text-slate-500" />
						<span className="pt-1">Protected with authenticated session access.</span>
					</p>
				</div>
			</form>
		</div>
	);
}

export default ForgotPasswordPage;
