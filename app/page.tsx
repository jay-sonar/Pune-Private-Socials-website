export const dynamic = "force-dynamic";

import { BadgeCheck, LockKeyhole, WalletCards } from "lucide-react";
import { AreaChips } from "@/components/area-chips";
import { Button } from "@/components/button";
import { HowItWorks } from "@/components/how-it-works";
import { SafetyRules } from "@/components/safety-rules";
import { EventCard } from "@/components/event-card";
import { prisma } from "@/lib/prisma";

const hostingFee = Number(process.env.HOSTING_FEE_INR ?? 999);

export default async function Home() {
  const [upcomingEvents, featuredEvents] = await Promise.all([
    prisma.event.findMany({ where: { status: "APPROVED", dateTime: { gte: new Date() } }, orderBy: { dateTime: "asc" }, take: 3 }),
    prisma.event.findMany({ where: { status: "APPROVED" }, orderBy: { createdAt: "desc" }, take: 6 })
  ]);
  const sidebarEvents = upcomingEvents.length > 0 ? upcomingEvents : featuredEvents.slice(0, 3);

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[.25em] text-mint">Private parties. Verified people. Pune-only.</p>
          <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Discover private house parties, rooftop socials, and weekend scenes in Pune.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-white/70">Invite-only. Verified crowd. Location shared after approval.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/register">Apply as Guest</Button>
            <Button href="/host" variant="secondary">Host a Party</Button>
            <Button href="/events" variant="ghost">Explore Parties</Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="glass rounded-2xl p-4">
              <BadgeCheck className="h-5 w-5 text-mint" />
              <p className="mt-3 text-sm font-semibold">Verified profiles</p>
            </div>
            <div className="glass rounded-2xl p-4">
              <LockKeyhole className="h-5 w-5 text-neon" />
              <p className="mt-3 text-sm font-semibold">Private location</p>
            </div>
            <div className="glass rounded-2xl p-4">
              <WalletCards className="h-5 w-5 text-violet" />
              <p className="mt-3 text-sm font-semibold">Paid host review</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-white/55">We only promote safe, verified, and legal private socials.</p>
        </div>

        <div className="glass rounded-2xl p-6 shadow-glow">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">Upcoming private socials</h2>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">Approval first</span>
          </div>
          <div className="space-y-3">
            {sidebarEvents.map(event => (
              <div key={event.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="font-semibold">{event.title}</p>
                <p className="text-sm text-white/60">{event.area} - {event.vibe} - Rs {event.price}</p>
              </div>
            ))}
            {sidebarEvents.length === 0 && <p className="text-sm text-white/60">No approved socials yet.</p>}
          </div>
          <Button href="/events" className="mt-5 w-full" variant="secondary">Browse all socials</Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="mb-5 text-3xl font-bold">Pune areas</h2>
        <AreaChips />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="mb-5 text-3xl font-bold">Featured socials</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map(event => <EventCard event={event} key={event.id} />)}
          {featuredEvents.length === 0 && <p className="text-sm text-white/60">No approved socials yet.</p>}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="mb-5 text-3xl font-bold">How it works</h2>
        <HowItWorks />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="mb-5 text-3xl font-bold">Safety rules</h2>
        <SafetyRules />
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 md:grid-cols-2">
        <div className="glass rounded-2xl p-8">
          <h2 className="text-3xl font-bold">Apply as guest</h2>
          <p className="mt-3 text-white/65">Build your profile, verify basics, and request access to curated socials. No exact address is shown until approval.</p>
          <Button className="mt-6" href="/register">Apply as Guest</Button>
        </div>
        <div className="glass rounded-2xl p-8">
          <h2 className="text-3xl font-bold">Host a paid listing</h2>
          <p className="mt-3 text-white/65">Pay Rs {hostingFee}, submit your party, and get published after admin verification.</p>
          <Button className="mt-6" href="/host" variant="secondary">Start hosting</Button>
        </div>
      </section>
    </main>
  );
}
