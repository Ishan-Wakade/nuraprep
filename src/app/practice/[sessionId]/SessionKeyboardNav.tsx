"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function SessionKeyboardNav({
  isAnswered,
  prevHref,
  nextHref,
}: {
  isAnswered: boolean;
  prevHref: string | null;
  nextHref: string | null;
}) {
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (
        target &&
        ((target instanceof HTMLElement && target.isContentEditable) ||
          target.closest('[contenteditable="true"], [contenteditable=""]') !==
            null ||
          target.closest('[data-teas-calculator="true"]') !== null ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button, a, summary, [role='button']") !== null)
      ) {
        return;
      }

      if (
        isAnswered &&
        nextHref &&
        (event.key === "Enter" || event.key === "ArrowRight")
      ) {
        event.preventDefault();
        router.push(nextHref);
        return;
      }

      if (prevHref && event.key === "ArrowLeft") {
        event.preventDefault();
        router.push(prevHref);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAnswered, nextHref, prevHref, router]);

  return null;
}
