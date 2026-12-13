"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, person } from "../data/content";

type SiteHeaderProps = {
  showLogo?: boolean;
  variant?: "letter" | "compact";
  meta?: string;
};

export function SiteHeader({
  showLogo = true,
  variant = "letter",
  meta
}: SiteHeaderProps) {
  const pathname = usePathname();
  return (
    <>
      {variant === "letter" ? (
        <div className="letterhead">
          <div className="letterhead-text">
            <Link href="/" className="brand-name">
              {person.name}
            </Link>
          </div>
          {showLogo ? (
            <Link href="/" className="letterhead-crest" aria-label="Home">
              <Image
                src="/ink-mark.png"
                alt="Todd Enkhbat ink-burst mark"
                width={72}
                height={72}
                className="site-icon"
                priority
                unoptimized
              />
            </Link>
          ) : (
            <span className="letterhead-crest letterhead-crest--empty" aria-hidden />
          )}
          <div className="brand-meta">
            {meta ?? <><a href={`mailto:${person.emails.academic}`}>{person.emails.academic}</a><span>{person.location}, NY</span></>}
          </div>
        </div>
      ) : null}

      <nav className="site-nav" aria-label="Primary">
        {[nav.slice(0, 4), nav.slice(4)].map(group => (
          <div key={group[0].href}>
            {group.map((item) => {
              const current =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={current ? "is-active" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </>
  );
}
