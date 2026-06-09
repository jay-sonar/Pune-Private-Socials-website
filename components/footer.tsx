import Link from "next/link";

const links = [
  ["Support", "/support"],
  ["Terms", "/terms"],
  ["Privacy", "/privacy"],
  ["Refund Policy", "/refund-policy"],
  ["Host Policy", "/host-policy"]
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 text-sm text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>We only promote safe, verified, and legal private socials. Exact location is never shown publicly.</p>
        <nav className="flex flex-wrap gap-4">
          {links.map(([label, href]) => (
            <Link className="hover:text-white" href={href} key={href}>{label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
