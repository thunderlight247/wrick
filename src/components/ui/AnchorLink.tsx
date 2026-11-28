"use client";

import { forwardRef } from "react";
import { scrollToHash, useLenis } from "@/components/SmoothScrollProvider";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** In-page link that scrolls through Lenis when it's running. */
const AnchorLink = forwardRef<HTMLAnchorElement, Props>(function AnchorLink(
  { href, onClick, children, ...rest },
  ref
) {
  const lenis = useLenis();

  return (
    <a
      ref={ref}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || !href.startsWith("#")) return;
        e.preventDefault();
        scrollToHash(lenis, href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
});

export default AnchorLink;
