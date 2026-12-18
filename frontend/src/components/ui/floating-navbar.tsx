import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";

export const FloatingNav = ({
	navItems,
	className,
}: {
	navItems: {
		name: string;
		link: string;
		icon?: ReactNode;
	}[];
	className?: string;
}) => {
	return (
		<header
			className={cn(
				"sticky top-0 z-50 w-full border-b border-slate-200 bg-white",
				className,
			)}>
			<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
				<NavLink
					to="/"
					className="text-lg font-semibold tracking-tight text-[#0F2747]">
					FolioWallet
				</NavLink>

				<nav className="flex items-center gap-1 sm:gap-2">
					{navItems.map((navItem, idx) => (
						<a
							key={`link-${idx}`}
							href={navItem.link}
							aria-label={navItem.name}
							className="flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-sm font-medium text-[#1E293B] transition-colors hover:bg-[#F8FAFC] hover:text-[#2563EB]">
							<span className="block sm:hidden">{navItem.icon}</span>
							<span className="hidden sm:block">{navItem.name}</span>
						</a>
					))}

					<div className="mx-1 h-4 w-px bg-slate-200" />

					<NavLink
						to="/login"
						className="rounded-[4px] bg-[#2563EB] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]">
						Login
					</NavLink>
				</nav>
			</div>
		</header>
	);
};
