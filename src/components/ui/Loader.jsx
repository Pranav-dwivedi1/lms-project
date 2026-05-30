import { Loader2 } from "lucide-react";

function Loader({ label = "Loading" }) {
  return (
    <div className="grid min-h-52 place-items-center rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
        <Loader2 size={18} className="animate-spin" />
        {label}
      </div>
    </div>
  );
}

export default Loader;
