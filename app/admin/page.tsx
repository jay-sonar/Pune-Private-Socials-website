export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { StatusBadge } from "@/components/status-badge";

async function adminAction(formData: FormData) {
  "use server";

  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/login");

  const model = String(formData.get("model"));
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));

  if (model === "event") {
    await prisma.event.update({ where: { id }, data: { status: status as any } });
  }

  if (model === "hostApplication") {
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

      await prisma.hostApplication.update({
        where: { id },
        data: { status: "APPROVED", paymentStatus: "VERIFIED", publishedEventId }
      });
    } else {
      await prisma.hostApplication.update({
        where: { id },
        data: { status: "REJECTED", paymentStatus: "REJECTED" }
      });
    }
  }
}

function RowActions({ model, id }: { model: string; id: string }) {
  return (
    <form action={adminAction} className="flex gap-2">
      <input type="hidden" name="model" value={model} />
      <input type="hidden" name="id" value={id} />
      <button className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold" name="status" value="APPROVED">Approve</button>
      <button className="rounded-lg bg-rose-500 px-3 py-2 text-xs font-semibold" name="status" value="REJECTED">Reject</button>
    </form>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: { q?: string; userStatus?: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const userWhere = {
    ...(searchParams.userStatus === "verified" ? { isVerified: true } : {}),
    ...(searchParams.userStatus === "pending" ? { isVerified: false } : {}),
    ...(searchParams.q ? {
      OR: [
        { name: { contains: searchParams.q, mode: "insensitive" as const } },
        { email: { contains: searchParams.q, mode: "insensitive" as const } },
        { phone: { contains: searchParams.q, mode: "insensitive" as const } },
        { instagram: { contains: searchParams.q, mode: "insensitive" as const } },
        { area: { contains: searchParams.q, mode: "insensitive" as const } }
      ]
    } : {})
  };

  const [users, userCounts, events, hosts, invites] = await Promise.all([
    prisma.user.findMany({ where: userWhere, orderBy: { createdAt: "desc" } }),
    prisma.user.groupBy({ by: ["isVerified"], _count: { _all: true } }),
    prisma.event.findMany({ include: { host: true }, orderBy: { createdAt: "desc" } }),
    prisma.hostApplication.findMany({ include: { submittedBy: true }, orderBy: { createdAt: "desc" } }),
    prisma.inviteRequest.findMany({ include: { user: true, event: true }, orderBy: { createdAt: "desc" } })
  ]);
  const verifiedUsers = userCounts.find(row => row.isVerified)?._count._all ?? 0;
  const pendingUsers = userCounts.find(row => !row.isVerified)?._count._all ?? 0;
  const pendingHosts = hosts.filter(host => host.status === "PENDING").length;
  const pendingInvites = invites.filter(invite => invite.status === "PENDING").length;

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[.22em] text-mint">Admin control room</p>
        <h1 className="mt-3 text-4xl font-black">Moderation dashboard</h1>
        <p className="mt-2 text-white/65">Verify users, approve paid host submissions, publish events, and monitor invite requests.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-white/55">Pending users</p>
          <p className="mt-2 text-3xl font-black">{pendingUsers}</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-white/55">Verified users</p>
          <p className="mt-2 text-3xl font-black">{verifiedUsers}</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-white/55">Host reviews</p>
          <p className="mt-2 text-3xl font-black">{pendingHosts}</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-white/55">Invite reviews</p>
          <p className="mt-2 text-3xl font-black">{pendingInvites}</p>
        </div>
      </section>

      <section className="glass rounded-2xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">User verification queue</h2>
            <p className="mt-1 text-sm text-white/60">Open a profile and review full details before verifying.</p>
          </div>
          <form className="flex flex-wrap gap-2">
            <input className="input w-64" name="q" placeholder="Search name, phone, area..." defaultValue={searchParams.q ?? ""} />
            <select className="input w-40" name="userStatus" defaultValue={searchParams.userStatus ?? ""}>
              <option value="">All users</option>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
            </select>
            <button className="rounded-xl bg-neon px-4 py-2 text-sm font-semibold">Filter</button>
          </form>
        </div>
        <div className="space-y-2">
          {users.map(user => (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-3" key={user.id}>
              <div>
                <p className="font-semibold">{user.name} - {user.area}</p>
                <p className="mt-1 text-sm text-white/60">{user.email} - {user.phone} - Age {user.age}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={user.isVerified ? "VERIFIED" : "PENDING"} />
                <Link className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold hover:bg-white/10" href={`/admin/users/${user.id}`}>
                  View details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass rounded-2xl p-6">
        <h2 className="mb-4 text-2xl font-bold">Paid host applications</h2>
        <div className="space-y-3">
          {hosts.map(host => (
            <div className="rounded-xl border border-white/10 p-4" key={host.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{host.title}</p>
                  <p className="mt-1 text-sm text-white/60">{host.hostName} - {host.area} - {host.partyType} - {host.guestLimit} guests</p>
                  <p className="mt-1 text-sm text-white/60">Submitted by: {host.submittedBy?.email ?? "Unknown"}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={host.status} />
                  <StatusBadge status={host.paymentStatus} />
                </div>
              </div>
              <div className="mt-4 grid gap-2 text-sm text-white/70 md:grid-cols-3">
                <p>Host fee: Rs {host.hostingFee}</p>
                <p>Guest entry: Rs {host.entryFee}</p>
                <p>Payment: {host.paymentMethod}</p>
                <p className="md:col-span-2">Reference: {host.paymentReference}</p>
                <p>Published: {host.publishedEventId ? "Yes" : "No"}</p>
                {host.paymentNote && <p className="md:col-span-3">Note: {host.paymentNote}</p>}
              </div>
              <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                  <Link className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold hover:bg-white/10" href={`/admin/hosts/${host.id}`}>
                    View details
                  </Link>
                  <RowActions model="hostApplication" id={host.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass rounded-2xl p-6">
        <h2 className="mb-4 text-2xl font-bold">Events</h2>
        <div className="space-y-2">
          {events.map(event => (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 p-3" key={event.id}>
              <span>{event.title} - {event.area} - {event.host.email}</span>
              <StatusBadge status={event.status} />
              <RowActions model="event" id={event.id} />
            </div>
          ))}
        </div>
      </section>

      <section className="glass rounded-2xl p-6">
        <h2 className="mb-4 text-2xl font-bold">Invite requests</h2>
        <div className="space-y-2">
          {invites.map(invite => (
            <div className="rounded-xl border border-white/10 p-3" key={invite.id}>
              {invite.user.email} requested {invite.event.title} <StatusBadge status={invite.status} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
