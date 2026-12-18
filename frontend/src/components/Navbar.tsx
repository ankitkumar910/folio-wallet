import { FloatingNav } from "./ui/floating-navbar";
import { Info, LayoutDashboard, Mail } from "lucide-react";
import LandingPage from "@/pages/LandingPage";
import AppStatus from "./AppStatus";

export function Navbar() {
	const navItems = [
		{
			name: "Dashboard",
			link: "/dashboard",
			icon: <LayoutDashboard size={16} className="text-[#1E293B]" />,
		},
		{
			name: "About Us",
			link: "/about-us",
			icon: <Info size={16} className="text-[#1E293B]" />,
		},
		{
			name: "Contact Us",
			link: "/contact-us",
			icon: <Mail size={16} className="text-[#1E293B]" />,
		},
	];

	return (
		<div className="w-full">
			<AppStatus />
			<FloatingNav navItems={navItems} />
			<LandingPage />
		</div>
	);
}

export default Navbar;
