"use client";

import { useEffect } from "react";

interface ExternalRedirectProps {
  url: string;
  label: string;
}

export function ExternalRedirect({ url, label }: ExternalRedirectProps) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-brand-surface px-6 text-center">
      <meta httpEquiv="refresh" content={`0;url=${url}`} />
      <p className="font-display text-lg font-semibold text-brand-dark">
        Redirecting to {label}…
      </p>
      <a
        href={url}
        className="mt-4 inline-flex h-10 items-center justify-center rounded-[10px] bg-brand-primary px-5 text-sm font-medium text-white hover:bg-brand-primary-hover"
      >
        Continue to {label}
      </a>
    </main>
  );
}
