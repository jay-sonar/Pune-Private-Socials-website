export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { AtSign, Mail, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { StatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/utils";

async function updateUserVerification(formData: FormData) {
  "use server";

  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/login");

  const id = String(formData.get("id"));
  const isVerified = formData.get("isVerified") === "true";

  await prisma.user.update({ where: { id }, data: { isVerified } });
  redirect(`/admin/users/${id}`);
}

export default async function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      inviteRequests: { include: { event: true }, orderBy: { createdAt: "desc" } },
      hostApplications: { orderBy: { createdAt: "desc" } },
      events: { orderBy: { createdAt: "desc" } }
    }
  });

  if (!user) notFound();

  const riskNotes = [
    user.age >= 18 ? "18+ age check passed" : "Age is below allowed limit",
    user.phone.length >= 8 ? "Phone number provided" : "Phone number looks incomplete",
    user.instagram ? "Instagram handle provided" : "Instagram missing",
    user.area ? "Pune area provided" : "Area missing"
  ];

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link className="text-sm text-white/55 hover:text-white" href="/admin">Back to admin</Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-black">{user.name}</h1>
            <StatusBadge status={user.isVerified ? "VERIFIED" : "PENDING"} />
          </div>
          <p className="mt-2 text-white/65">Review full profile details before allowing private platform access.</p>
        </div>
        <form action={updateUserVerification} className="flex gap-2">
          <input type="hidden" name="id" value={user.id} />
          {user.isVerified ? (
            <button className="rounded-xl border border-rose-400/40 px-4 py-3 text-sm font-semibold text-rose-100 hover:bg-rose-400/10" name="isVerified" value="false">
              Move to pending
            </button>
          ) : (
            <button className="rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white" name="isVerified" value="true">
              Verify member
            </button>
          )}
        </form>
      </div>

      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <UserCheck className="h-5 w-5 text-neon" />
            <h2 className="text-2xl font-bold">Profile details</h2>
          </div>
          <div className="mt-5 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
            <p>Name: {user.name}</p>
            <p>Role: {user.role}</p>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>
            <p>Area: {user.area}</p>
            <p>Occupation: {user.occupation}</p>
            <p>Joined: {formatDate(user.createdAt)}</p>
            <p>Updated: {formatDate(user.updatedAt)}</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-mint" />
            <h2 className="text-2xl font-bold">Verification checklist</h2>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {riskNotes.map(note => (
              <div className="rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-white/70" key={note}>{note}</div>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/55">Admin should cross-check phone, Instagram, age, and Pune area before verification.</p>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6">
          <Mail className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Email</h2>
          <p className="mt-2 break-all text-sm text-white/70">{user.email}</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <Phone className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Phone</h2>
          <p className="mt-2 text-sm text-white/70">{user.phone}</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <AtSign className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-lg font-bold">Instagram</h2>
          <p className="mt-2 text-sm text-white/70">{user.instagram || "Not provided"}</p>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold">Invite history</h2>
          <div className="mt-4 space-y-3">
            {user.inviteRequests.length === 0 && <p className="text-sm text-white/60">No invite requests yet.</p>}
            {user.inviteRequests.map(request => (
              <div className="rounded-xl border border-white/10 p-3" key={request.id}>
                <p className="font-semibold">{request.event.title}</p>
                <p className="mt-1 text-sm text-white/60">{request.event.area}</p>
                <StatusBadge status={request.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold">Host applications</h2>
          <div className="mt-4 space-y-3">
            {user.hostApplications.length === 0 && <p className="text-sm text-white/60">No host submissions yet.</p>}
            {user.hostApplications.map(app => (
              <div className="rounded-xl border border-white/10 p-3" key={app.id}>
                <p className="font-semibold">{app.title}</p>
                <p className="mt-1 text-sm text-white/60">Payment ref: {app.paymentReference}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <StatusBadge status={app.status} />
                  <StatusBadge status={app.paymentStatus} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold">Published events</h2>
          <div className="mt-4 space-y-3">
            {user.events.length === 0 && <p className="text-sm text-white/60">No published events yet.</p>}
            {user.events.map(event => (
              <div className="rounded-xl border border-white/10 p-3" key={event.id}>
                <p className="font-semibold">{event.title}</p>
                <p className="mt-1 text-sm text-white/60">{event.area} - Rs {event.price}</p>
                <StatusBadge status={event.status} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
