import { Mail, MessageCircle, ShieldQuestion } from "lucide-react";

const faqs = [
  ["Can anyone join?", "No. New profiles remain pending until admin verification."],
  ["Can I see the exact address?", "Only after your invite request is approved by the host."],
  ["Is this a public ticketing website?", "No. It is a private discovery and approval platform for verified Pune members."],
  ["How do hosts pay?", "Hosts pay manually to the configured UPI ID and submit the transaction reference for admin verification."],
  ["Can a host reject me?", "Yes. Host approval is mandatory and final for private event entry."]
];

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[.22em] text-mint">Help and support</p>
      <h1 className="mt-3 text-4xl font-black">Support center</h1>
      <p className="mt-4 max-w-3xl text-white/68">Answers for guests, hosts, invite approvals, payment references, and private-location rules.</p>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="glass rounded-2xl p-6">
          <Mail className="h-5 w-5 text-mint" />
          <h2 className="mt-3 text-xl font-bold">Email support</h2>
          <p className="mt-2 text-sm text-white/65">support@punesocials.com</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <MessageCircle className="h-5 w-5 text-neon" />
          <h2 className="mt-3 text-xl font-bold">Host payment help</h2>
          <p className="mt-2 text-sm text-white/65">Keep your UPI/bank reference ready for admin verification.</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <ShieldQuestion className="h-5 w-5 text-violet" />
          <h2 className="mt-3 text-xl font-bold">Safety reports</h2>
          <p className="mt-2 text-sm text-white/65">Report unsafe behavior, address sharing, or misleading event details.</p>
        </div>
      </section>

      <section className="mt-8 glass rounded-2xl p-6">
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
    </main>
  );
}
