import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <div className="inline-flex rounded-full border border-rocket-purple/20 bg-white/60 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-rocket-purple">
        404
      </div>
      <h1 className="mt-6 text-4xl font-black tracking-[-0.04em] text-rocket-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-sm text-base text-rocket-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8">
        <Link href="/" className="button-primary">
          Back to home
        </Link>
      </div>
    </main>
  );
}
