import { projects, type Project } from "@/lib/data";
import { ShieldedImage } from "./ShieldedImage";
import { Section } from "./Section";

const GRID = "grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3";

function ProjectCard({ p }: { p: Project }) {
  return (
          <article className="flex flex-col">
            {p.image ? (
              <div className="relative aspect-[16/10] border border-rule bg-paper-raised">
                <ShieldedImage
                  src={p.image}
                  alt={`Screenshot of ${p.name}`}
                  fill
                  sizes="(min-width: 1280px) 380px, (min-width: 640px) 50vw, 100vw"
                  wrapperClassName="absolute inset-0"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] items-center justify-center border border-rule bg-paper-raised">
                <span className="text-[1.4rem] text-ink-muted">{p.name}</span>
              </div>
            )}

            <h3 className="mt-4 text-[1.2rem]">{p.name}</h3>

            {p.tags.length > 0 && (
              <p className="kicker mt-1.5 text-ink-muted">{p.tags.join(" · ")}</p>
            )}

            {p.award && (
              <p className="kicker mt-1.5 flex items-baseline gap-1.5 text-gold">
                <span aria-hidden className="text-[0.65rem]">
                  ★
                </span>
                {p.award}
              </p>
            )}

            <p className="mt-2.5 text-[0.85rem] leading-relaxed text-ink-soft">
              {p.description}
            </p>

            {/* mt-auto pins the links to the card's bottom edge so they line
                up across a row even when descriptions wrap to different
                line counts. */}
            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-4">
              {p.website && (
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-mono"
                >
                  Website
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-mono"
                >
                  GitHub
                </a>
              )}
            </div>
          </article>
  );
}

export function Projects() {
  const main = projects.filter((p) => !p.more);
  const more = projects.filter((p) => p.more);
  return (
    // Breaks out of the label rail so the grid gets the full measure — this
    // list is meant to be scanned, and it grows as projects are added.
    <Section id="projects" eyebrow="Work" wide>
      <div className={GRID}>
        {main.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
      {more.length > 0 && (
        <details className="group mt-10">
          <summary className="link-mono link-mono--down inline-block cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">More</span>
            <span className="hidden group-open:inline">Less</span>
          </summary>
          <div className={`${GRID} mt-10`}>
            {more.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </details>
      )}
    </Section>
  );
}
