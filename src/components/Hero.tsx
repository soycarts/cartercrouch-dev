import Link from "next/link";
import { profile, socials } from "@/lib/data";
import { ShieldedImage } from "./ShieldedImage";

export function Hero() {
  const x = socials.find((s) => s.label === "X");
  // profile.role stays one string (it feeds <title> and JSON-LD); the portrait
  // caption sets it one role per line.
  const roles = profile.role.split(", ");

  return (
    <section id="top" className="shell">
      {/* Stacked on mobile the name leads and the portrait closes the block;
          side by side from sm up. */}
      <div className="animate-fade-up flex flex-col gap-8 pt-10 pb-12 sm:flex-row sm:items-start sm:justify-between sm:gap-16 sm:pt-14 sm:pb-16">
        <div className="min-w-0 flex-1">
          <h1 className="text-[3rem] leading-[0.95] sm:text-[4.2rem]">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-[36ch] text-[1.3rem] leading-tight text-ink-soft sm:text-[1.55rem]">
            {profile.tagline}
          </p>

          <p className="kicker mt-4 inline-flex items-center gap-2.5 text-ink-muted">
            <span aria-hidden="true" className="text-[0.9rem] leading-none">📍</span>
            {profile.location}
          </p>

          {/* The bio, verbatim, set as a margin note rather than a body block. */}
          <div className="mt-7 max-w-[62ch] border-l border-rule pl-6">
            <p className="text-[0.86rem] leading-relaxed text-ink-soft">
              {profile.bio}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="#projects" className="link-mono link-mono--down">
              View work
            </Link>
            {x && (
              <a
                href={x.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-mono"
              >
                DM on X
              </a>
            )}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-mono"
            >
              Résumé
            </a>
          </div>
        </div>

        {/* The figure is exactly as wide as the photo, so the caption can never
            overhang it: one role per line, hairline between. */}
        <figure className="w-32 shrink-0 sm:w-44">
          <ShieldedImage
            src={profile.avatar}
            alt={profile.name}
            width={256}
            height={256}
            priority
            wrapperClassName="relative block h-32 w-32 sm:h-44 sm:w-44"
            className="h-full w-full border border-rule bg-paper-raised object-cover"
          />
          <figcaption className="mt-1">
            <ul className="kicker text-[0.6rem] tracking-[0.06em] text-ink-muted sm:text-[0.7rem] sm:tracking-[0.08em]">
              {roles.map((role) => (
                <li
                  key={role}
                  className="border-b border-rule py-[0.4rem] whitespace-nowrap"
                >
                  {role}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
