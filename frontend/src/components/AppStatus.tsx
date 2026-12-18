import { AlertCircle } from "lucide-react";

function AppStatus() {
	return (
		<div className="flex w-full items-center justify-center gap-2 border-b border-slate-200 bg-[#0F2747] px-4 py-2 text-xs text-white">
			<AlertCircle size={14} className="shrink-0 text-[#10B981]" />
			<span>Development preview: some features may be incomplete.</span>
		</div>
	);
}

export default AppStatus;
