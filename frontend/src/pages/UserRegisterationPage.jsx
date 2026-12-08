import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { LogIn } from "lucide-react";

function UserRegistrationPage() {
	const countries = [
		{ label: "India", value: "India" },
		{ label: "United States", value: "United States" },
		{ label: "United Kingdom", value: "United Kingdom" },
		{ label: "Canada", value: "Canada" },
	];

	return (
		<div className="w-full min-h-screen items-center flex justify-center mt-12">
			<form className="w-full  max-w-lg">
				<FieldGroup className="gap-5">
					<div className="space-y-1 mb-2">
						<h2 className="text-2xl font-semibold tracking-tight text-[#0F2747]">
							Create your account
						</h2>
						<p className="text-sm text-slate-500">
							Enter your details to get started with FolioWallet.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<Field>
							<FieldLabel htmlFor="firstName" className="text-[#1E293B]">
								First name
							</FieldLabel>
							<Input
								id="firstName"
								name="firstName"
								type="text"
								placeholder="John"
								className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
								required
							/>
						</Field>

						<Field>
							<FieldLabel htmlFor="lastName" className="text-[#1E293B]">
								Last name
							</FieldLabel>
							<Input
								id="lastName"
								name="lastName"
								type="text"
								placeholder="Doe"
								className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
							/>
						</Field>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<Field>
							<FieldLabel htmlFor="phone" className="text-[#1E293B]">
								Phone number
							</FieldLabel>
							<Input
								id="phone"
								name="phone"
								type="tel"
								placeholder="9876543210"
								className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
							/>
							<FieldDescription>
								10 digits, without country code.
							</FieldDescription>
						</Field>

						<Field>
							<FieldLabel htmlFor="age" className="text-[#1E293B]">
								Age
							</FieldLabel>
							<Input
								id="age"
								name="age"
								type="number"
								placeholder="21"
								className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
								required
							/>
						</Field>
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
						<FieldLabel htmlFor="address" className="text-[#1E293B]">
							Address
						</FieldLabel>
						<Input
							id="address"
							name="address"
							type="text"
							placeholder="House no., street, city"
							className="h-11 rounded-md border-slate-300 bg-white focus-visible:ring-[#2563EB]"
						/>
					</Field>

					<Field>
						<FieldLabel htmlFor="country" className="text-[#1E293B]">
							Country
						</FieldLabel>
						<Select items={countries} defaultValue="India" name="country">
							<SelectTrigger
								id="country"
								className="h-11 rounded-md border-slate-300 bg-white focus:ring-[#2563EB]">
								<SelectValue placeholder="Select your country" />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									{countries.map((country) => (
										<SelectItem key={country.value} value={country.value}>
											{country.label}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					</Field>

					<div className="flex flex-col gap-3 pt-2">
						<Button
							type="submit"
							className="h-11 w-full rounded-md bg-[#2563EB] font-medium text-white hover:bg-[#1D4ED8]">
							Create account
						</Button>
					</div>

					<div className="flex items-center justify-center gap-2 pt-2 text-sm text-slate-500">
						Already have an account?
						<a
							href="/login"
							className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors">
							<LogIn size={15} />
							Sign in
						</a>
					</div>

					<p className="text-center text-xs text-slate-400">
						Your information is securely handled by FolioWallet.
					</p>
				</FieldGroup>
			</form>
		</div>
	);
}

export default UserRegistrationPage;
