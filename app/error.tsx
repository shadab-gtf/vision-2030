"use client";

import { useEffect } from "react";
import { GlassSurface } from "@/glass/glass-surface";
import { SystemGlyph } from "@/components/ui/system-glyph";

interface ErrorPageProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="neural-error">
      <GlassSurface className="neural-error__panel" tone="focused">
        <SystemGlyph id="brain" color="#ff7ab6" size={34} />
        <h1>Neural surface destabilized</h1>
        <p>The operating layer hit a recoverable rendering fault.</p>
        <button type="button" onClick={unstable_retry}>
          Recompose surface
        </button>
      </GlassSurface>
    </main>
  );
}
