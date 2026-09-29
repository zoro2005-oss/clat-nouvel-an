import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "ghost" | "icon" };
export function Button({ className, variant = "primary", ...props }: Props) {
  const variants = { primary: "btn-primary", outline: "btn-outline", ghost: "btn-ghost", icon: "btn-icon" };
  return <button className={cn("focus-ring", variants[variant], className)} {...props} />;
}
