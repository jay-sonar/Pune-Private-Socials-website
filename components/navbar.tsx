import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

export async function Navbar() {
  const session = await getServerSession(authOptions);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <ShieldCheck className="h-5 w-5 text-neon" /> Pune Private Socials
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2 text-sm">
          <Link className="px-3 py-2 text-white/75 hover:text-white" href="/events">Events</Link>
          <Link className="px-3 py-2 text-white/75 hover:text-white" href="/host">Host</Link>
          {session ? (
            <>
              <Link className="px-3 py-2 text-white/75 hover:text-white" href="/dashboard">Dashboard</Link>
              {session.user.role === "ADMIN" && <Link className="px-3 py-2 text-white/75 hover:text-white" href="/admin">Admin</Link>}
              <SignOutButton />
            </>
          ) : (
            <>
              <Link className="rounded-xl border border-white/15 px-4 py-2 font-semibold text-white/85 hover:bg-white/10" href="/login">Login</Link>
              <Link className="rounded-xl bg-white px-4 py-2 font-semibold text-ink" href="/register">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
