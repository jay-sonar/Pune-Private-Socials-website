import { PolicyPage } from "@/components/policy-page";

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="Private event discovery needs careful handling of personal and location information."
      sections={[
        { title: "Profile Data", body: ["We collect name, email, phone, age, gender, Instagram, Pune area, and occupation for verification and safety review.", "Admins use this information to decide whether a profile should be verified."] },
        { title: "Location Privacy", body: ["Exact locations are stored for approved event operations only.", "Exact addresses are visible only to approved guests for that specific event and to admins reviewing event safety."] },
        { title: "Host Data", body: ["Host applications include event details, exact location, house rules, payment method, and payment reference.", "This information is used for admin verification and event publishing."] },
        { title: "Data Safety", body: ["Members must not share private addresses, screenshots, or approval-only information outside the platform.", "Admins should only use profile information for verification, support, safety, and legal compliance."] }
      ]}
    />
  );
}
