"use client";
import { signOut } from "next-auth/react";
export function SignOutButton() { return <button className="rounded-xl border border-white/15 px-4 py-2 text-sm text-white/80 hover:bg-white/10" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>; }
