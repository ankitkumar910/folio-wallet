import { userLogin } from "@/services/authService";
import { UserLoginRequest } from "@/types/request.types";
import { ShieldCheck } from "lucide-react";
import { MouseEvent, useState } from "react";

function UserLoginPage() {

	const [email, setEmail] = useState<string>('');
	const [password, setPassword] = useState<string>('');

	async function handleSubmit(e: MouseEvent) {
		e.preventDefault()

		const loginFormData: UserLoginRequest = { email, password };

		const sessonId = await userLogin(loginFormData);
		console.log('sessionId', sessonId)

		if (sessonId != '') alert("succes.")
		else alert("not logged in.")
	}

	return (
		<div className="flex min-h-dvh w-full items-center justify-center bg-[#F8FAFC] px-4 py-8 sm:px-6 sm:py-12">
			<form className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
				<div className="flex w-full flex-col gap-5">
					<div className="mb-1 space-y-1.5">
						<h2 className="text-xl font-semibold tracking-tight text-[#0F2747] sm:text-2xl">
							Welcome back
						</h2>
						<p className="text-sm text-slate-500">
							Sign in to access your FolioWallet account.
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
							value={email}
							onChange={(e) => {
								setEmail(e.currentTarget.value)
							}}
							autoComplete="email"
							placeholder="you@example.com"
							className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
							required
						/>
					</div>

					<div className="flex w-full flex-col gap-2">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<label
								htmlFor="password"
								className="text-sm leading-none font-medium text-[#1E293B]">
								Password
							</label>
							<a
								href="/forgot-password"
								className="text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]">
								Forgot password?
							</a>
						</div>

						<input
							id="password"
							name="password"
							type="password"
							value={password}
							onChange={(e) => {
								setPassword(e.currentTarget.value)
							}}
							autoComplete="current-password"
							placeholder="Enter your password"
							className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
							required
						/>
					</div>

					<button
						type="submit"

						onClick={(e) => {
							handleSubmit(e);
						}}
						className="mt-1 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:outline-none">
						Sign in
					</button>

					<div className="relative py-1">
						<div className="absolute inset-0 flex items-center">
							<span className="w-full border-t border-slate-200" />
						</div>
						<div className="relative flex justify-center">
							<span className="bg-white px-3 text-xs text-slate-400">
								New to FolioWallet?
							</span>
						</div>
					</div>

					<button
						type="button"
						className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md border border-[#0F2747] bg-white px-4 text-sm font-medium text-[#0F2747] transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#0F2747] focus-visible:ring-offset-2 focus-visible:outline-none"
						onClick={() => (window.location.href = "/register")}>
						Create an account
					</button>

					<p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-slate-400">
						<ShieldCheck size={14} className="shrink-0" />
						<span>Your account is protected with secure authentication.</span>
					</p>
				</div>
			</form>
		</div>
	);
}

export default UserLoginPage;
