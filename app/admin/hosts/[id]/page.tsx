export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Calendar, CreditCard, MapPin, ShieldCheck, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { StatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/utils";

async function reviewHostApplication(formData: FormData) {
  "use server";

  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/login");

  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  const app = await prisma.hostApplication.findUnique({ where: { id } });
  if (!app) return;

  if (status === "APPROVED") {
    let publishedEventId = app.publishedEventId;
    if (!publishedEventId && app.submittedById) {
      const event = await prisma.event.create({
        data: {
          title: app.title,
          area: app.area,
          vibe: app.vibe,
          description: `${app.partyType} hosted by ${app.hostName}. Host rules and approval required.`,
          partyType: app.partyType,
          guestLimit: app.guestLimit,
          price: app.entryFee,
          dateTime: app.dateTime,
          exactLocation: app.exactLocation,
          rules: app.houseRules,
          status: "APPROVED",
          hostId: app.submittedById
        }
      });
      publishedEventId = event.id;
      await prisma.user.update({ where: { id: app.submittedById }, data: { role: "HOST", isVerified: true } });
    }
    await prisma.hostApplication.update({ where: { id }, data: { status: "APPROVED", paymentStatus: "VERIFIED", publishedEventId } });
  } else {
    await prisma.hostApplication.update({ where: { id }, data: { status: "REJECTED", paymentStatus: "REJECTED" } });
  }

  redirect(`/admin/hosts/${id}`);
}

export default async function AdminHostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");
  const { id } = await params;

  const app = await prisma.hostApplication.findUnique({
    where: { id },
    include: { submittedBy: true }
  });

  if (!app) notFound();

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link className="text-sm text-white/55 hover:text-white" href="/admin">Back to admin</Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-black">{app.title}</h1>
            <StatusBadge status={app.status} />
            <StatusBadge status={app.paymentStatus} />
          </div>
          <p className="mt-2 text-white/65">Review host, payment, location, and house rules before publishing.</p>
        </div>
        <form action={reviewHostApplication} className="flex gap-2">
          <input type="hidden" name="id" value={app.id} />
          <button className="rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white" name="status" value="APPROVED">Verify payment and publish</button>
          <button className="rounded-xl border border-rose-400/40 px-4 py-3 text-sm font-semibold text-rose-100 hover:bg-rose-400/10" name="status" value="REJECTED">Reject</button>
        </form>
      </div>

      <section className="grid gap-5 lg:grid-cols-4">
        <div className="glass rounded-2xl p-6">
          <Calendar className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Schedule</h2>
          <p className="mt-2 text-sm text-white/70">{formatDate(app.dateTime)}</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <MapPin className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Area</h2>
          <p className="mt-2 text-sm text-white/70">{app.area}</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <Users className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Capacity</h2>
          <p className="mt-2 text-sm text-white/70">{app.guestLimit} guests</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <CreditCard className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Host Fee</h2>
          <p className="mt-2 text-sm text-white/70">Rs {app.hostingFee}</p>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-2xl font-bold">Host details</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/70 sm:grid-cols-2">
            <p>Host: {app.hostName}</p>
            <p>Phone: {app.phone}</p>
            <p>Submitted by: {app.submittedBy?.email ?? "Unknown"}</p>
            <p>Type: {app.partyType}</p>
            <p>Vibe: {app.vibe}</p>
            <p>Guest entry: Rs {app.entryFee}</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-2xl font-bold">Payment verification</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/70">
            <p>Method: {app.paymentMethod}</p>
            <p>Reference: {app.paymentReference}</p>
            <p>Note: {app.paymentNote || "No note provided"}</p>
          </div>
        </div>
      </section>

      <section className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-mint" />
          <h2 className="text-2xl font-bold">Safety and private location review</h2>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/20 p-4">
            <h3 className="font-semibold">Exact location</h3>
            <p className="mt-2 text-sm text-white/70">{app.exactLocation}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/20 p-4">
            <h3 className="font-semibold">House rules</h3>
            <p className="mt-2 text-sm text-white/70">{app.houseRules}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
