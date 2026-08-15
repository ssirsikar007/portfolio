import Link from "next/link";
import type { ReactNode } from "react";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  magnetic?: boolean;
  external?: boolean;
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  magnetic = true,
  external = false,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    variant === "primary"
      ? "bg-accent text-background hover:bg-accent/90"
      : "border border-border text-foreground hover:border-accent",
    className
  );

  const content = href ? (
    <Link
      href={href}
      className={styles}
      data-cursor-hover
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={styles} data-cursor-hover>
      {children}
    </button>
  );

  return magnetic ? <MagneticButton>{content}</MagneticButton> : content;
}
