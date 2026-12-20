import Link from "next/link";
import type { ReactNode } from "react";

export default function TechFestLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">

      <nav className="flex flex-col gap-3 bg-slate-900 px-6 py-4 text-white sm:flex-row sm:items-center sm:justify-between">

        <Link href="/techfest" className="text-xl font-bold">
          AIUB Tech Fest 2026
        </Link>

        <div className="flex flex-wrap gap-5">

          <Link href="/techfest" className="hover:text-sky-300">
            Home
          </Link>

          <Link href="/techfest/events" className="hover:text-sky-300">
            Events
          </Link>

          <Link href="/techfest/register" className="hover:text-sky-300">
            Register
          </Link>

        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        {children}
      </main>

    </div>
  );
}