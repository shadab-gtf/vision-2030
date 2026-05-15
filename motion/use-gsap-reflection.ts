"use client";

import { RefObject, useEffect } from "react";
import { gsap } from "gsap";

export function useGsapReflection<TElement extends HTMLElement>(
  rootRef: RefObject<TElement | null>,
  enabled: boolean,
): void {
  useEffect(() => {
    if (!enabled || !rootRef.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        ".reflection-sweep",
        { xPercent: -140, opacity: 0 },
        {
          xPercent: 140,
          opacity: 0.42,
          duration: 6.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        },
      );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, [enabled, rootRef]);
}
