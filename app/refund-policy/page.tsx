import { PolicyPage } from "@/components/policy-page";

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      title="Refund and Payment Policy"
      intro="Version 1 uses manual host payments, so admin verification and clear payment references are required."
      sections={[
        { title: "Host Listing Fee", body: ["Hosts pay the configured platform listing/review fee before submitting a private social.", "The payment reference must be entered during host submission so admin can verify it."] },
        { title: "Manual Verification", body: ["No automatic payment gateway is active in this version.", "Admin must verify payment manually before approving and publishing a host event."] },
        { title: "Rejected Host Applications", body: ["If a host application is rejected, admin should contact the host using the submitted phone/email and decide refund handling according to the stated business policy.", "Do not publish rejected or unpaid events."] },
        { title: "Guest Payments", body: ["No guest payment gateway is active in version 1.", "Guest entry fee shown on event pages is informational and subject to host approval and host rules."] }
      ]}
    />
  );
}
