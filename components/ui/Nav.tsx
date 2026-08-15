"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const active = useActiveSection(NAV_ITEMS.map((item) => item.id));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4" aria-label="Primary">
        <Link href="#hero" className="font-mono text-sm font-semibold tracking-tight" data-cursor-hover>
          SS.dev
        </Link>
        <ul className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="relative">
              <Link
                href={`#${item.id}`}
                data-cursor-hover
                aria-current={active === item.id ? "page" : undefined}
                className={cn(
                  "relative block px-3 py-2 text-sm transition-colors",
                  active === item.id ? "text-foreground" : "text-muted hover:text-foreground"
                )}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-2 -bottom-px h-px bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
