import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface BaseProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

const variantClasses: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-vitib-orange text-vitib-blue-dark hover:bg-vitib-orange-dark shadow-lg shadow-vitib-orange/20",
  secondary:
    "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur",
  ghost: "text-white/80 hover:text-white underline underline-offset-4",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display font-semibold text-sm tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-vitib-orange focus-visible:ring-offset-2 focus-visible:ring-offset-vitib-blue-dark";

export function Button({
  children,
  variant = "primary",
  className = "",
  to,
  onClick,
  type = "button",
}: BaseProps & { to?: string; onClick?: () => void; type?: "button" | "submit" }) {
  const classes = `${base} ${variantClasses[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
