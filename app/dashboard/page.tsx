export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/button";

async function updateInvite(formData: FormData) {
  "use server";

  const session = await getServerSession(authOptions);
  if (!session || !["HOST", "ADMIN"].includes(session.user.role)) redirect("/login");

  await prisma.inviteRequest.update({
    where: { id: String(formData.get("id")) },
    data: { status: formData.get("status") as any }
  });
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      inviteRequests: { include: { event: true }, orderBy: { createdAt: "desc" } },
      hostApplications: { orderBy: { createdAt: "desc" } },
      events: { include: { inviteRequests: { include: { user: true } } } }
    }
  });

  if (!user) redirect("/login");

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[.22em] text-mint">Private member area</p>
          <h1 className="mt-3 text-4xl font-black">Dashboard</h1>
        </div>
        <Button href="/host" variant="secondary">Host a paid listing</Button>
      </div>

      <section className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold">My profile</h2>
          <div className="mt-4 space-y-2 text-sm text-white/70">
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.area} - {user.occupation}</p>
            <p>Role: {user.role}</p>
            <p>Verified: {user.isVerified ? "Yes" : "Pending"}</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h2 className="text-xl font-bold">My invite requests</h2>
          <div className="mt-4 space-y-3">
            {user.inviteRequests.length === 0 && <p className="text-sm text-white/60">No invite requests yet.</p>}
            {user.inviteRequests.map(request => (
              <div className="rounded-xl border border-white/10 p-4" key={request.id}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{request.event.title}</p>
                  <StatusBadge status={request.status} />
                </div>
                <p className="mt-2 text-sm text-white/65">
                  {request.event.area} - {request.status === "APPROVED" ? request.event.exactLocation : "Exact location shared after approval"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 glass rounded-2xl p-6">
        <h2 className="text-2xl font-bold">My submitted parties</h2>
        <div className="mt-4 space-y-3">
          {user.hostApplications.length === 0 && <p className="text-sm text-white/60">No host applications yet.</p>}
          {user.hostApplications.map(app => (
            <div className="rounded-xl border border-white/10 p-4" key={app.id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{app.title}</p>
                  <p className="mt-1 text-sm text-white/60">{app.area} - {app.partyType} - Rs {app.entryFee} guest entry</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={app.status} />
                  <StatusBadge status={app.paymentStatus} />
                </div>
              </div>
              <p className="mt-3 text-sm text-white/65">
                Host fee Rs {app.hostingFee}. Ref: {app.paymentReference}. Published: {app.publishedEventId ? "Yes" : "Waiting for admin"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {["HOST", "ADMIN"].includes(user.role) && (
        <section className="mt-8 glass rounded-2xl p-6">
          <h2 className="text-2xl font-bold">Invite requests from users</h2>
          <div className="mt-4 space-y-3">
            {user.events.flatMap(event => event.inviteRequests).length === 0 && <p className="text-sm text-white/60">No guest requests yet.</p>}
            {user.events.flatMap(event => event.inviteRequests.map(request => (
              <div className="rounded-xl border border-white/10 p-4" key={request.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{event.title}</p>
                    <p className="text-sm text-white/60">{request.user.name} - {request.user.email}</p>
                  </div>
                  <StatusBadge status={request.status} />
                </div>
                <form action={updateInvite} className="mt-3 flex gap-2">
                  <input type="hidden" name="id" value={request.id} />
                  <button className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold" name="status" value="APPROVED">Approve</button>
                  <button className="rounded-lg bg-rose-500 px-3 py-2 text-sm font-semibold" name="status" value="REJECTED">Reject</button>
                </form>
              </div>
            )))}
          </div>
        </section>
      )}
    </main>
  );
}
