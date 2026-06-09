import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
export const metadata: Metadata = { title: "Pune Private Socials", description: "Invite-only private socials in Pune." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body className="min-h-screen bg-ink bg-grid font-sans"><Navbar />{children}<Footer /></body></html>; }
