import { FloatingNav } from "./ui/floating-navbar";
import { IconHome, IconMessage, IconUser } from "@tabler/icons-react";
import LandingPage from "@/pages/LandingPage";
import AppStatus from "./AppStatus";

("use client");
export function Navbar() {
	const navItems = [
		{
			name: "Dashboard",
			link: "/dashboard",
			icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
		},
		{
			name: "About Us",
			link: "/about-us",
			icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
		},
		{
			name: "Contact Us",
			link: "/contact-us",
			icon: (
				<IconMessage className="h-4 w-4 text-neutral-500 dark:text-white" />
			),
		},
	];
	return (
		<div className="w-full">
			<AppStatus />
			<FloatingNav navItems={navItems} />
            <LandingPage/>
		</div>
	);
}


export default Navbar;
