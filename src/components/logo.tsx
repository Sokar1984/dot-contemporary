import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  return (
    <Link
      to="/"
      className={cn(
        "font-display font-medium tracking-tight text-ink",
        size === "sm" && "text-xl",
        size === "md" && "text-2xl",
        size === "lg" && "text-4xl md:text-5xl",
        className,
      )}
    >
      DOT<span className="text-accent">.</span>
    </Link>
  );
}
