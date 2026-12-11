"use client";

import { useEffect, useRef } from "react";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    console.error(error);
    headingRef.current?.focus();
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <div className="inline-flex rounded-full bg-[#ff4057] px-4 py-1.5 text-sm font-black text-white">
        something went wrong
      </div>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 text-4xl font-black tracking-[-0.04em] text-rocket-ink outline-none sm:text-5xl"
      >
        Unexpected error
      </h1>
      <p className="mt-4 max-w-sm text-base text-rocket-muted">
        Something broke on our end. Try again or reach us directly at{" "}
        <a href="mailto:hello@therocketdesign.com" className="font-bold text-rocket-ink underline">
          hello@therocketdesign.com
        </a>
      </p>
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="button-primary">
          Try again
        </button>
        <a href="/" className="button-secondary">
          Go home
        </a>
      </div>
    </main>
  );
}
