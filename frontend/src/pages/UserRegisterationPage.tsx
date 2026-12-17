import { registerUser } from "@/services/authService";
import { RegisterRequest } from "@/types/request.types";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useState, type FormEvent } from "react";

const PASSWORD_REGEX =
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[\x21-\x7E]{8,72}$/;
const PASSWORD_REQUIRED_MESSAGE = "Password is required.";
const PASSWORD_PATTERN_MESSAGE =
	"Password must be at least 8 characters long and contain an uppercase letter, a lowercase letter, a number, and a special character.";

function validatePassword(value: string): string {
	if (!value.trim()) {
		return PASSWORD_REQUIRED_MESSAGE;
	}
	if (!PASSWORD_REGEX.test(value)) {
		return PASSWORD_PATTERN_MESSAGE;
	}
	return "";
}

interface CountryOption {
	label: string;
	value: string;
}

function UserRegistrationPage() {
	const countries: CountryOption[] = [
		{ label: "India", value: "India" }
	];

	const [firstName, setFirstName] = useState<string>('');
	const [lastName, setLastName] = useState<string>('');
	const [phone, setPhone] = useState<string>('');
	const [age, setAge] = useState<string>('');
	const [email, setEmail] = useState<string>('');
	const [password, setPassword] = useState<string>('');
	const [showPassword, setShowPassword] = useState<boolean>(false);
	const [passwordError, setPasswordError] = useState<string>('');
	const [address, setAddress] = useState<string>('');
	const [country, setCountry] = useState<string>('India');

	function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();

		const error = validatePassword(password);
		if (error) {
			setPasswordError(error);
			return;
		}

		setPasswordError('');
		const data: RegisterRequest = {
			firstName, lastName, phone, age, email, password, address, country
		};

		registerUser(data);
	}





	return (
		<div className="flex min-h-dvh w-full items-center justify-center bg-[#F8FAFC] px-4 py-8 sm:px-6 sm:py-12">
			<form
				onSubmit={handleSubmit}
				className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
				<div className="flex w-full flex-col gap-5">
					<div className="mb-1 space-y-1.5">
						<h2 className="text-xl font-semibold tracking-tight text-[#0F2747] sm:text-2xl">

							<span>{firstName && <span className="small text-[#2563EB]">Hi, {firstName} 👋 <br /></span>}</span>
							Create your account
						</h2>
						<p className="text-sm text-slate-500">
							Enter your details to get started with FolioWallet.
						</p>
					</div>

					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="flex min-w-0 flex-col gap-2">
							<label
								htmlFor="firstName"
								className="text-sm leading-none font-medium text-[#1E293B]">
								First name
							</label>
							<input
								id="firstName"
								name="firstName"
								type="text"
								autoComplete="name"
								value={firstName}
								onChange={(e) => {
									setFirstName(e.target.value)
								}}
								placeholder="John"
								className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
								required
							/>
						</div>

						<div className="flex min-w-0 flex-col gap-2">
							<label
								htmlFor="lastName"
								className="text-sm leading-none font-medium text-[#1E293B]">
								Last name
							</label>
							<input
								id="lastName"
								name="lastName"
								type="text"
								autoComplete="family-name"
								value={lastName}
								onChange={(e) => {
									setLastName(e.target.value)
								}}
								placeholder="Doe"
								className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
							/>
						</div>
					</div>

					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="flex min-w-0 flex-col gap-2">
							<label
								htmlFor="phone"
								className="text-sm leading-none font-medium text-[#1E293B]">
								Phone number
							</label>
							<input
								id="phone"
								name="phone"
								type="tel"
								inputMode="tel"
								autoComplete="tel"
								value={phone}
								onChange={(e) => {
									setPhone(e.target.value)
								}}
								placeholder="9876543210"
								className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
							/>
							<p className="text-left text-xs leading-normal text-slate-500">
								10 digits, without country code.
							</p>
						</div>

						<div className="flex min-w-0 flex-col gap-2">
							<label
								htmlFor="age"
								className="text-sm leading-none font-medium text-[#1E293B]">
								Age
							</label>
							<input
								id="age"
								name="age"
								type="number"
								inputMode="numeric"
								min={1}
								value={age}
								onChange={(e) => {
									setAge(e.target.value)
								}}
								placeholder="21"
								className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
								required
							/>
						</div>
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
							value={email}
							onChange={(e) => {
								setEmail(e.target.value)
							}}
							placeholder="you@example.com"
							className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
							required
						/>
					</div>

					<div className="flex w-full flex-col gap-2">
						<label
							htmlFor="password"
							className="text-sm leading-none font-medium text-[#1E293B]">
							Password
						</label>
						<div className="relative">
							<input
								id="password"
								name="password"
								type={showPassword ? "text" : "password"}
								autoComplete="new-password"
								value={password}
								onChange={(e) => {
									const nextValue = e.target.value;
									setPassword(nextValue);
									if (passwordError) {
										setPasswordError(validatePassword(nextValue));
									}
								}}
								onBlur={() => {
									if (password) {
										setPasswordError(validatePassword(password));
									}
								}}
								minLength={8}
								maxLength={72}
								placeholder="Create a strong password"
								aria-invalid={Boolean(passwordError)}
								aria-describedby={passwordError ? "password-error" : "password-hint"}
								className={`h-11 w-full min-w-0 rounded-md border bg-white py-2 pr-10 pl-3 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:ring-2 sm:text-sm ${passwordError
										? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/30"
										: "border-slate-300 focus-visible:border-[#2563EB] focus-visible:ring-[#2563EB]/30"
									}`}
								required
							/>
							<button
								type="button"
								onClick={() => setShowPassword((prev) => !prev)}
								aria-label={showPassword ? "Hide password" : "Show password"}
								className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-400 transition-colors hover:text-slate-600">
								{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
							</button>
						</div>
						{passwordError ? (
							<p id="password-error" className="text-xs leading-normal text-red-600">
								{passwordError}
							</p>
						) : (
							<p id="password-hint" className="text-xs leading-normal text-slate-500">
								8–72 characters with uppercase, lowercase, number, and special character.
							</p>
						)}
					</div>

					<div className="flex w-full flex-col gap-2">
						<label
							htmlFor="address"
							className="text-sm leading-none font-medium text-[#1E293B]">
							Address
						</label>
						<input
							id="address"
							name="address"
							type="text"
							autoComplete="street-address"
							value={address}
							onChange={(e) => {
								setAddress(e.target.value)
							}}
							placeholder="House no., street, city"
							className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base shadow-xs outline-none placeholder:text-slate-400 focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm"
						/>
					</div>

					<div className="flex w-full flex-col gap-2">
						<label
							htmlFor="country"
							className="text-sm leading-none font-medium text-[#1E293B]">
							Country
						</label>
						<select
							id="country"
							name="country"
							autoComplete="country-name"
							value={country}
							onChange={(e) => {
								setCountry(e.target.value)
							}}
							className="h-11 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-[#1E293B] shadow-xs outline-none focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/30 sm:text-sm">
							{countries.map((country) => (
								<option key={country.value} value={country.value}>
									{country.label}
								</option>
							))}
						</select>
					</div>

					<div className="flex flex-col gap-3 pt-1">
						<button
							type="submit"
							className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:outline-none">
							Create account
						</button>
					</div>

					<div className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-sm text-slate-500">
						<span>Already have an account?</span>
						<a
							href="/login"
							className="inline-flex items-center gap-1 font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]">
							<LogIn size={15} />
							Sign in
						</a>
					</div>

					<p className="text-center text-xs text-slate-400">
						Your information is securely handled by FolioWallet.
					</p>
				</div>
			</form>
		</div>
	);
}

export default UserRegistrationPage;
