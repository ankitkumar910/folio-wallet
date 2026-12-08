import { FieldGroup, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { ShieldCheck } from "lucide-react";

function UserLoginPage() {
	return (
		<div className="w-full min-h-screen flex justify-center items-center">
			<form className="w-full max-w-md ">
			<FieldGroup className="gap-5">
				<div className="mb-3 space-y-2">
					<h2 className="text-2xl font-semibold tracking-tight text-[#0F2747]">
						Welcome back
					</h2>
					<p className="text-sm text-slate-500">
						Sign in to access your FolioWallet account.
					</p>
				</div>

				<Field>
					<FieldLabel htmlFor="email" className="text-[#1E293B]">
						Email address
					</FieldLabel>
					<Input
						id="email"
						name="email"
						type="email"
						placeholder="you@example.com"
						className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
						required
					/>
				</Field>

				<Field>
					<div className="flex items-center justify-between">
						<FieldLabel htmlFor="password" className="text-[#1E293B]">
							Password
						</FieldLabel>
						<a
							href="/forgot-password"
							className="text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]">
							Forgot password?
						</a>
					</div>

					<Input
						id="password"
						name="password"
						type="password"
						placeholder="Enter your password"
						className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
						required
					/>
				</Field>

				<Button
					type="submit"
					className="mt-2 h-11 w-full rounded-md bg-[#2563EB] font-medium text-white hover:bg-[#1D4ED8]">
					Sign in
				</Button>

				<div className="relative py-2">
					<div className="absolute inset-0 flex items-center">
						<span className="w-full border-t border-slate-200" />
					</div>
					<div className="relative flex justify-center">
						<span className="bg-white px-3 text-xs text-slate-400">
							NEW TO FOLIOWALLET?
						</span>
					</div>
				</div>

				<Button
					type="button"
					variant="outline"
					className="h-11 w-full rounded-md border-[#0F2747] text-[#0F2747] hover:bg-slate-50"
					onClick={() => (window.location.href = "/register")}>
					Create an account
				</Button>

				<p className="flex items-center justify-center gap-1 pt-2 text-center text-xs text-slate-400">
					<ShieldCheck size={14} className="shrink-0" />
					Your account is protected with secure authentication.
				</p>
			</FieldGroup>
		</form>
		</div>
	);
}

export default UserLoginPage;
