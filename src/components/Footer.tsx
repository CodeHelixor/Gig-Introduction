import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/gigs", label: "Browse gigs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight">GigFlow</p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Thousands of gigs for every skill. Find talent or start earning today.
          </p>
        </div>
        <nav className="flex flex-wrap gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-4 text-center text-xs text-muted sm:text-left">
          © {new Date().getFullYear()} GigFlow. Frontend demo — sign in with Google to save your session locally.
        </p>
      </div>
    </footer>
  );
}
