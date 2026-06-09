export const dynamic = "force-dynamic";

import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Calendar, LockKeyhole, MapPin, Share2, ShieldCheck, Users } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/button";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

async function requestInvite(formData: FormData) {
  "use server";

  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const eventId = String(formData.get("eventId"));
  await prisma.inviteRequest.upsert({
    where: { userId_eventId: { userId: session.user.id, eventId } },
    update: { message: String(formData.get("message") || "") },
    create: { userId: session.user.id, eventId, message: String(formData.get("message") || "") }
  });

  redirect("/dashboard");
}

export default async function EventDetail({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  const { id } = await params;
  const event = await prisma.event.findFirst({
    where: { id, status: "APPROVED" },
    include: {
      host: true,
      inviteRequests: session ? { where: { userId: session.user.id } } : false
    }
  });

  if (!event) notFound();

  const currentRequest = event.inviteRequests?.[0];
  const approved = currentRequest?.status === "APPROVED";
  const faqs = [
    ["When will I get the exact address?", "Only after the host approves your invite request."],
    ["Can I bring someone with me?", "No. Every guest needs their own verified profile and host approval."],
    ["Is payment collected here?", "No online guest payment is collected in version 1. Entry terms are handled by the host after approval."],
    ["Can the host reject my request?", "Yes. Host approval is mandatory and final for private socials."]
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="glass rounded-2xl p-8 shadow-glow">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[.25em] text-mint">{event.area}</p>
                <h1 className="mt-3 text-4xl font-black md:text-5xl">{event.title}</h1>
                <p className="mt-2 text-neon">{event.vibe}</p>
              </div>
              {currentRequest && <StatusBadge status={currentRequest.status} />}
            </div>
            <p className="mt-6 max-w-3xl text-white/70">{event.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">{event.partyType}</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">18+ only</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">Host approval required</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm">Private location</span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="glass rounded-2xl p-6">
              <Calendar className="h-5 w-5 text-mint" />
              <h2 className="mt-3 text-xl font-bold">Date and time</h2>
              <p className="mt-2 text-sm text-white/70">{formatDate(event.dateTime)}</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <MapPin className="h-5 w-5 text-mint" />
              <h2 className="mt-3 text-xl font-bold">Location</h2>
              <p className="mt-2 text-sm text-white/70">{approved ? event.exactLocation : `${event.area}. Exact location will be shared after host approval.`}</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <Users className="h-5 w-5 text-mint" />
              <h2 className="mt-3 text-xl font-bold">Capacity</h2>
              <p className="mt-2 text-sm text-white/70">{event.guestLimit} approved guests only</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <ShieldCheck className="h-5 w-5 text-mint" />
              <h2 className="mt-3 text-xl font-bold">Entry</h2>
              <p className="mt-2 text-sm text-white/70">Rs {event.price}. Approval required before attendance.</p>
            </div>
          </div>

          <section className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold">About this private social</h2>
            <p className="mt-4 text-sm leading-6 text-white/70">{event.description}</p>
            <p className="mt-3 text-sm leading-6 text-white/70">This is not a public ticketed event. The host reviews profiles and controls the guest list. Location details remain private until approval.</p>
          </section>

          <section className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold">Rules and entry guidelines</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {event.rules.split(".").map(rule => rule.trim()).filter(Boolean).map(rule => (
                <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-white/70" key={rule}>{rule}.</div>
              ))}
              <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-white/70">No address sharing or screenshots.</div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-white/70">Entry only after host approval.</div>
            </div>
          </section>

          <section className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold">Organizer</h2>
            <p className="mt-4 text-sm text-white/70">{event.host.name}</p>
            <p className="mt-1 text-sm text-white/55">Verified host. Contact details are handled privately after approval.</p>
          </section>

          <section className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold">FAQs</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {faqs.map(([question, answer]) => (
                <div className="rounded-xl border border-white/10 bg-black/20 p-4" key={question}>
                  <h3 className="font-semibold">{question}</h3>
                  <p className="mt-2 text-sm text-white/65">{answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="glass rounded-2xl p-6 shadow-violet">
            <p className="text-sm text-white/60">Private social entry</p>
            <p className="mt-2 text-4xl font-black">Rs {event.price}</p>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              <p className="flex gap-2"><Calendar className="h-4 w-4 text-mint" />{formatDate(event.dateTime)}</p>
              <p className="flex gap-2"><MapPin className="h-4 w-4 text-mint" />{event.area}</p>
              <p className="flex gap-2"><LockKeyhole className="h-4 w-4 text-mint" />Location after approval</p>
            </div>
            <form action={requestInvite} className="mt-6 space-y-4">
              <input type="hidden" name="eventId" value={event.id} />
              <textarea className="input min-h-28" name="message" placeholder="Short intro for the host" />
              <Button type="submit" className="w-full">{currentRequest ? "Update invite request" : "Request Invite"}</Button>
            </form>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white/80">
              <Share2 className="h-4 w-4" /> Share
            </button>
            <p className="mt-4 text-xs leading-5 text-white/45">By requesting an invite, you agree to host rules, safety checks, and private-location handling.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
