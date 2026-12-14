"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/practice", label: "Practice" },
  { href: "/practice/diagnostic", label: "Diagnostic" },
  { href: "/practice/adaptive", label: "Adaptive" },
  { href: "/practice/test", label: "Timed Tests" },
  { href: "/practice/progress", label: "Progress" },
] as const;

function normalizePathname(pathname: string | null) {
  if (!pathname) return "";
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function isNavItemActive(pathname: string, href: string) {
  if (href === "/practice") {
    return pathname === "/practice";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PracticeNav() {
  const pathname = normalizePathname(usePathname());

  return (
    <div
      role="navigation"
      aria-label="Practice navigation"
      className="flex flex-wrap items-center gap-1.5"
    >
      {NAV_ITEMS.map(({ href, label }) => {
        const active = isNavItemActive(pathname, href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap transition sm:px-3 sm:text-[13px] ${
              active
                ? "bg-[#e8f2ee] font-bold text-[#116b65]"
                : "font-semibold text-[#405b5e] hover:bg-[#edf3ef] hover:text-[#15383a]"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
