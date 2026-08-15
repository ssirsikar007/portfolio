import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Page not found</h1>
      <Link href="/" data-cursor-hover className="mt-6 text-accent hover:underline">
        ← Back home
      </Link>
    </div>
  );
}
