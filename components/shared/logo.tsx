"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Extra action on click, e.g. closing the mobile menu. */
  onClick?: () => void;
}

/**
 * Site logo linking to the home page. On the home page itself it smoothly scrolls
 * back to the top (and drops any #section from the URL) instead of reloading.
 */
export function Logo({ className, onClick }: LogoProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    // Let modified clicks (new tab / window) behave normally.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (pathname !== "/") return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label="DJ Domza – početna stranica"
      className={cn(
        "flex items-center gap-2 rounded-md transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0F15]",
        className
      )}
    >
      <Image
        src="/logo-djdomza.svg"
        alt="DJ Domza"
        width={200}
        height={40}
        className="h-8 w-auto md:h-10"
        priority
      />
    </Link>
  );
}
