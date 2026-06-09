import { PolicyPage } from "@/components/policy-page";

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms and Safety Conditions"
      intro="These terms define how private socials, invite requests, host approvals, and platform access work."
      sections={[
        { title: "Private Access", body: ["Pune Private Socials is an invite and approval based discovery platform. Public users can see only general event information such as area, vibe, price, and date.", "Exact event locations are never shown publicly and are shared only after host approval."] },
        { title: "Admission Rights", body: ["Host approval is mandatory before attendance. Hosts and admins may reject requests for safety, verification, capacity, or rule compliance reasons.", "Entry is restricted to verified members aged 18 or above."] },
        { title: "Event Rules", body: ["Guests must follow host rules, platform safety rules, and applicable law.", "No illegal activities, address sharing, screenshots of private details, harassment, or unsafe conduct are allowed."] },
        { title: "Changes and Cancellations", body: ["Hosts may update timing, rules, or capacity after admin review.", "If an event is cancelled, approved guests should be informed by the host or platform admin."] }
      ]}
    />
  );
}
