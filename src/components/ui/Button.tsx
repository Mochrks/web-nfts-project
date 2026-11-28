import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowDownRight, Wallet } from "lucide-react";

export type ButtonVariant = "wallet" | "explore" | "create" | "gradient" | "dark";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  active?: boolean;
  connected?: boolean;
  children: ReactNode;
}

const Button = ({
  variant = "gradient",
  active = false,
  connected = false,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) => {
  if (variant === "explore") {
    return (
      <button
        type={type}
        className={`group inline-flex items-stretch h-[50px] font-poppins font-semibold text-[15px] text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08030A] active:scale-[0.98] transition-transform ${className}`}
        {...props}
      >
        <span className="flex items-center justify-center px-6 border-2 border-[#C620A6] bg-transparent group-hover:bg-[#C620A6]/15 transition-colors whitespace-nowrap">
          {children}
        </span>
        <span className="flex items-center justify-center w-[52px] bg-[#772E69]/40 group-hover:bg-[#C620A6]/50 border-2 border-l-0 border-[#C620A6] transition-colors">
          <span className="w-6 h-6 rounded-full bg-white text-[#08030A] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5">
            <ArrowDownRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </span>
        </span>
      </button>
    );
  }

  if (variant === "create") {
    return (
      <button
        type={type}
        className={`inline-flex items-center justify-center h-[50px] px-8 border-2 border-[#C620A6] bg-transparent hover:bg-[#C620A6]/20 shadow-[0_4px_12px_rgba(198,32,166,0.3)] font-poppins font-semibold text-[15px] text-white cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08030A] whitespace-nowrap ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (variant === "wallet") {
    return (
      <button
        type={type}
        className={`inline-flex items-center justify-center gap-2 h-10 rounded-[10px] px-4 text-sm font-poppins font-medium text-white bg-[#C620A6] hover:bg-[#d82cb7] border border-transparent shadow-[0_4px_16px_rgba(198,32,166,0.35)] cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08030A] whitespace-nowrap ${className}`}
        {...props}
      >
        {connected ? (
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
        ) : (
          <Wallet className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
        <span>{children}</span>
      </button>
    );
  }

  if (variant === "dark") {
    return (
      <button
        type={type}
        className={`inline-flex items-center justify-center gap-2 h-12 px-6 font-poppins font-medium text-[15px] text-white bg-black-gradient-2 rounded-[10px] border cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] whitespace-nowrap ${
          active
            ? "border-[#C620A6] shadow-[0_0_20px_rgba(198,32,166,0.45)] text-white"
            : "border-white/15 hover:border-[#C620A6]/60 text-dimWhite hover:text-white"
        } ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 font-poppins font-medium text-[15px] text-white hero-gradient border border-transparent rounded-[10px] hover:brightness-110 shadow-[0_6px_24px_rgba(165,9,255,0.28)] cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08030A] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
