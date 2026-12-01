"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * A Link that prefetches only once the visitor shows intent (mouse over it, or
 * a finger touches it), instead of as soon as it scrolls into view.
 *
 * Used on the footer and long link lists, where a plain Link made every page
 * view prefetch 20–40 pages nobody opens (/cookies drew ~12.5K requests a week).
 * Hover/touch comes a moment before the click, so the page is usually ready
 * by the time it opens. The header menu and Create buttons keep plain Link.
 */
export default function HoverPrefetchLink({
  onMouseEnter,
  onTouchStart,
  ...props
}: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false);
  return (
    <Link
      {...props}
      prefetch={active ? null : false}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setActive(true);
        onTouchStart?.(e);
      }}
    />
  );
}
