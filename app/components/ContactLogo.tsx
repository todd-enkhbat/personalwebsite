import Image from "next/image";

const logos: Record<string, string> = {
  "linkedin.com": "linkedin",
  "instagram.com": "instagram",
  "goodreads.com": "goodreads",
  "github.com": "github",
  "x.com": "x",
  "boxd.it": "letterboxd",
  "substack.com": "substack"
};

export function ContactLogo({ href }: { href: string }) {
  const host = href.startsWith("mailto:") ? "email" : new URL(href).hostname.replace(/^www\./, "");
  if (host === "nomosorbital.com") {
    return <Image className="contact-channel__nomos-logo" src="/paper-assets/orgs/nomos-clean.svg" width={22} height={22} alt="" unoptimized />;
  }
  const logo = host === "email" ? "mail" : logos[host];
  return <span className="contact-channel__logo" style={{ maskImage: `url(/contact-icons/${logo}.svg)`, WebkitMaskImage: `url(/contact-icons/${logo}.svg)` }} />;
}
