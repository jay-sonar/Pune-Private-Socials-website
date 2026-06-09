import { PolicyPage } from "@/components/policy-page";

export default function HostPolicyPage() {
  return (
    <PolicyPage
      title="Host Listing Policy"
      intro="Hosts must meet privacy, safety, payment, and approval standards before their private social is published."
      sections={[
        { title: "What Hosts Can List", body: ["House parties, rooftop socials, mixers, farmhouse nights, and weekend private socials in Pune are allowed.", "Events must be safe, legal, and suitable for verified 18+ members."] },
        { title: "Publishing Process", body: ["Host logs in, pays the host listing fee, submits event details and payment reference, then waits for admin review.", "Admin approval publishes the event to the approved events page."] },
        { title: "Host Responsibilities", body: ["Hosts must provide accurate area, date, time, guest limit, price, exact location, and house rules.", "Hosts must approve or reject every guest request and must not share private member information publicly."] },
        { title: "Removal Rights", body: ["Admin may reject, hide, or remove any event that appears unsafe, illegal, misleading, unpaid, or inconsistent with platform rules."] }
      ]}
    />
  );
}
