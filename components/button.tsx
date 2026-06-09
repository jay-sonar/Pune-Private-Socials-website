import Link from "next/link";
import { cn } from "@/lib/utils";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: string; variant?: "primary" | "secondary" | "ghost" };
export function Button({ href, variant = "primary", className, children, ...props }: Props) {
  const styles = cn("inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition", variant === "primary" && "bg-neon text-white shadow-glow hover:bg-pink-400", variant === "secondary" && "border border-white/15 bg-white/10 hover:bg-white/15", variant === "ghost" && "hover:bg-white/10", className);
  if (href) return <Link className={styles} href={href}>{children}</Link>;
  return <button className={styles} {...props}>{children}</button>;
}
