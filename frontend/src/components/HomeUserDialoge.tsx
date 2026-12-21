import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";

type UserInfoPropType = {
	name: string;
	email: string;
	accountNumber: string;
	emailStatus: string;
};

interface HomeUserDialogueProp {
	UserProfileTrigger: ReactNode;
	userInfo: UserInfoPropType;
	align?: "start" | "center" | "end";
}

function getInitials(name: string): string {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "U";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function HomeUserDialoge({
	userInfo,
	UserProfileTrigger,
	align = "end",
}: HomeUserDialogueProp) {
	const [open, setOpen] = useState(false);
	const isVerified = userInfo?.emailStatus?.toLowerCase() === "verified";
	const statusLabel = userInfo?.emailStatus
		? `${userInfo.emailStatus.charAt(0).toUpperCase()}${userInfo.emailStatus.slice(1)}`
		: "Unknown";

	return (
		<HoverCard open={open} onOpenChange={setOpen}>
			<HoverCardTrigger
				delay={10}
				closeDelay={100}
				render={
					<button
						type="button"
						aria-label="Account details"
						aria-expanded={open}
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							setOpen((prev) => !prev);
						}}
						className="inline-flex cursor-pointer items-center rounded-full focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:outline-none"
					>
						{UserProfileTrigger}
					</button>
				}
			/>
			<HoverCardContent
				align={align}
				sideOffset={8}
				className="w-72 rounded-[4px] border border-slate-200 bg-white p-0 text-[#1E293B] shadow-sm ring-0"
			>
				<div className="flex items-center gap-3 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3">
					<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[#0F2747] text-xs font-semibold text-white">
						{getInitials(userInfo?.name ?? "")}
					</div>
					<div className="min-w-0 flex-1">
						<p className="truncate text-sm font-semibold text-[#0F2747]">
							{userInfo?.name}
						</p>
						<p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
							<Mail size={11} className="shrink-0 text-slate-400" />
							<span className="truncate">{userInfo?.email}</span>
						</p>
					</div>
				</div>

				<div className="space-y-2.5 px-4 py-3">
					<div className="flex items-center justify-between gap-2">
						<span className="text-[11px] font-medium text-slate-500">
							Account number
						</span>
						<span className="font-mono text-xs font-semibold tabular-nums text-[#0F2747]">
							{userInfo?.accountNumber}
						</span>
					</div>

					<div className="flex items-center justify-between gap-2">
						<span className="text-[11px] font-medium text-slate-500">
							Email status
						</span>
						<span
							className={`inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] font-medium ${
								isVerified
									? "border-emerald-200 bg-emerald-50 text-[#10B981]"
									: "border-amber-200 bg-amber-50 text-amber-700"
							}`}
						>
							{isVerified ? (
								<CheckCircle2 size={11} />
							) : (
								<AlertCircle size={11} />
							)}
							{statusLabel}
						</span>
					</div>
				</div>

				<div className="flex items-center justify-between border-t border-slate-200 px-4 py-2.5">
					<span className="text-[11px] text-slate-500">
						Personal account
					</span>
					<Link
						to="/you"
						className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
					>
						<span>View profile</span>
						<ArrowUpRight size={12} />
					</Link>
				</div>
			</HoverCardContent>
		</HoverCard>
	);
}

export default HomeUserDialoge;