"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function GlobalError({ error, unstable_retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="neural-error">
          <section className="neural-error__panel glass-surface glass-surface--focused">
            <svg aria-hidden="true" fill="none" height="34" viewBox="0 0 24 24" width="34">
              <path
                d="M8.4 5.1C6.1 5.4 4.5 7.2 4.5 9.4c0 .7.2 1.4.5 2a4.7 4.7 0 0 0 3.5 7.9c.8 1 2 1.6 3.5 1.6s2.7-.6 3.5-1.6a4.7 4.7 0 0 0 3.5-7.9c.3-.6.5-1.3.5-2 0-2.2-1.6-4-3.9-4.3A4.2 4.2 0 0 0 12 3.2a4.2 4.2 0 0 0-3.6 1.9Z"
                stroke="#ff7ab6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.65"
              />
            </svg>
            <h1>System shell failed</h1>
            <p>The root surface can be recomposed without leaving the session.</p>
            <button type="button" onClick={unstable_retry}>
              Retry
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
