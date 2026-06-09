export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { CreditCard, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { Button } from "@/components/button";
import { Field, FormCard } from "@/components/forms";

const hostingFee = Number(process.env.HOSTING_FEE_INR ?? 999);
const platformUpiId = process.env.PLATFORM_UPI_ID ?? "980722574@slc";

async function submitParty(formData: FormData) {
  "use server";

  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await prisma.hostApplication.create({
    data: {
      title: String(formData.get("title")),
      hostName: String(formData.get("hostName")),
      phone: String(formData.get("phone")),
      area: String(formData.get("area")),
      partyType: String(formData.get("partyType")),
      vibe: String(formData.get("vibe")),
      guestLimit: Number(formData.get("guestLimit")),
      entryFee: Number(formData.get("entryFee")),
      dateTime: new Date(String(formData.get("dateTime"))),
      exactLocation: String(formData.get("exactLocation")),
      houseRules: String(formData.get("houseRules")),
      hostingFee,
      paymentMethod: String(formData.get("paymentMethod")),
      paymentReference: String(formData.get("paymentReference")),
      paymentNote: String(formData.get("paymentNote") || ""),
      submittedById: session.user.id
    }
  });

  if (session.user.role === "USER") {
    await prisma.user.update({ where: { id: session.user.id }, data: { role: "HOST" } });
  }

  redirect("/host?success=1");
}

export default async function HostPage({ searchParams }: { searchParams: { success?: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-5">
          <div className="glass rounded-2xl p-6 shadow-glow">
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-mint">Host onboarding</p>
            <h1 className="mt-3 text-4xl font-black">List a private social</h1>
            <p className="mt-4 text-white/68">
              Hosting is login-only. Pay the platform review fee, submit your private event, and the admin team will verify the payment and safety details before approval.
            </p>
          </div>

          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-neon" />
              <h2 className="text-xl font-bold">Hosting fee</h2>
            </div>
            <p className="mt-4 text-4xl font-black">Rs {hostingFee}</p>
            <p className="mt-2 text-sm text-white/65">Pay to: {platformUpiId}</p>
            <div className="mt-5 rounded-xl border border-white/10 bg-black/25 p-4 text-sm text-white/70">
              Enter your UPI transaction ID, bank reference number, or screenshot note in the form. Admin approval is required before the party becomes visible.
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-mint" />
              <h2 className="text-xl font-bold">Before approval</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>Only Pune private socials are accepted.</li>
              <li>Exact address is hidden from public pages.</li>
              <li>18+ and legal house rules are mandatory.</li>
              <li>Host has final approval rights for every guest.</li>
            </ul>
          </div>
        </section>

        <FormCard>
          <h2 className="text-3xl font-black">Submit party for review</h2>
          <p className="mt-2 text-white/65">Logged in as {session.user.email}</p>
          {searchParams.success && (
            <p className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-emerald-200">
              Party request submitted! We will review your payment and contact you.
            </p>
          )}

          <form action={submitParty} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Event Title"><input className="input" name="title" placeholder="Saturday House Social" required /></Field>
            </div>
            <Field label="Host Name"><input className="input" name="hostName" defaultValue={session.user.name ?? ""} required /></Field>
            <Field label="Phone Number"><input className="input" name="phone" required /></Field>
            <Field label="Area"><input className="input" name="area" placeholder="Baner, KP, Viman Nagar" required /></Field>
            <Field label="Party Type"><input className="input" name="partyType" placeholder="House party, rooftop, mixer" required /></Field>
            <Field label="Vibe"><input className="input" name="vibe" placeholder="Bollywood + Chill" required /></Field>
            <Field label="Guest Limit"><input className="input" name="guestLimit" type="number" min={5} required /></Field>
            <Field label="Entry Fee For Guests"><input className="input" name="entryFee" type="number" min={0} required /></Field>
            <Field label="Date & Time"><input className="input" name="dateTime" type="datetime-local" required /></Field>
            <div className="sm:col-span-2">
              <Field label="Exact Location"><input className="input" name="exactLocation" placeholder="Visible only after guest approval" required /></Field>
            </div>
            <Field label="Payment Method">
              <select className="input" name="paymentMethod" required>
                <option>UPI</option>
                <option>Bank Transfer</option>
                <option>Cash Deposit</option>
              </select>
            </Field>
            <Field label="Payment Reference ID"><input className="input" name="paymentReference" placeholder="UPI txn ID / bank ref" required /></Field>
            <div className="sm:col-span-2">
              <Field label="Payment Note"><input className="input" name="paymentNote" placeholder="Optional screenshot/link/note for admin" /></Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="House Rules"><textarea className="input min-h-28" name="houseRules" required /></Field>
            </div>
            <Button className="sm:col-span-2" type="submit">Submit after payment</Button>
          </form>
        </FormCard>
      </div>
    </main>
  );
}
