import { Loader2 } from "lucide-react";
import { classNames } from "../../utils/helpers";

const variants = {
  primary: "bg-teal-600 text-white hover:bg-teal-700 focus:ring-teal-200",
  secondary: "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-200",
  outline: "border border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:text-teal-700 focus:ring-teal-100",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-100"
};

function Button({ children, type = "button", variant = "primary", loading = false, className = "", ...props }) {
  return (
    <button
      type={type}
      disabled={loading || props.disabled}
      className={classNames(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
}

export default Button;
