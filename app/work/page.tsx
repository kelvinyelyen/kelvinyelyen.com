import { SubpageNav } from "@/components/layout"
import { getCategoryContent, PostMetadata } from "@/lib/content"

export const metadata = {
  title: "Research & Experience",
  description:
    "Education, experience, research, and selected projects",
}

const AUTHOR_NAME = "Kelvin Yelyen"

function formatAuthorName(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) return ""
  if (/^[A-Z]{1,3}\s+[A-Za-z]/.test(trimmed) || trimmed.startsWith("The ")) {
    return trimmed
  }
  const parts = trimmed.split(/\s+/)
  if (parts.length <= 1) return trimmed

  let suffix = ""
  if (/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(parts[parts.length - 1])) {
    suffix = ` ${parts.pop()}`
  }

  const lastName = parts[parts.length - 1]
  const firstParts = parts.slice(0, -1)
  const initials = firstParts
    .map(p => {
      if (p.includes("-")) {
        return p.split("-").map(sub => sub[0]?.toUpperCase()).join("")
      }
      return p[0]?.toUpperCase()
    })
    .join("")

  return `${initials} ${lastName}${suffix}`
}

function formatAuthors(authorsText: string): string {
  return authorsText
    .split(",")
    .map(a => formatAuthorName(a))
    .filter(Boolean)
    .join(", ")
}

function highlightAuthor(text: string) {
  const parts = text.split(new RegExp(`(Kelvin Yelyen|K\\s+Yelyen)`, "gi"))
  return parts.map((part, i) =>
    /^(Kelvin Yelyen|K\s+Yelyen)$/i.test(part)
      ? <span key={i} className="font-semibold text-foreground">{part}</span>
      : part
  )
}

export const dynamic = "force-static"

function CitationItem({ item }: { item: PostMetadata }) {
  const link = item.document || item.website
  const hasTrailingPunctuation = (str: string) => /[.!?]$/.test(str.trim())

  return (
    <li className="leading-relaxed">
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 decoration-1 decoration-stone-300 hover:decoration-stone-600 font-medium text-foreground"
        >
          {item.title}
        </a>
      ) : (
        <span className="font-medium text-foreground">{item.title}</span>
      )}
      {!hasTrailingPunctuation(item.title) && "."}
      {" "}

      <span className="text-stone-600 text-[14px]">
        {item.authors && (
          <>
            <span>{highlightAuthor(formatAuthors(item.authors))}</span>
            {item.date && <span> ({item.date}).</span>}
          </>
        )}
        {!item.authors && item.date && <span> ({item.date}).</span>}

        {/* {item.affiliation && (
          <>
            {" "}
            <span className="text-stone-700">
              {item.affiliation}
            </span>
            {!hasTrailingPunctuation(item.affiliation) && "."}
          </>
        )} */}

        {item.summary && <span> {item.summary}</span>}
      </span>
    </li>
  )
}

function ResumeItem({ item }: { item: PostMetadata }) {
  return (
    <li className="flex justify-between items-baseline gap-x-4">
      <div className="leading-snug">
        <span className="font-medium text-foreground">
          {item.role || item.degree}
        </span>
        {item.website ? (
          <a
            href={item.website}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-stone-600 text-[14px] mt-0.5 underline underline-offset-4 decoration-1 decoration-stone-300 hover:decoration-stone-600"
          >
            {item.company || item.institution}
          </a>
        ) : (
          <span className="block text-stone-600 text-[14px] mt-0.5">
            {item.company || item.institution}
          </span>
        )}
      </div>
      <span className="text-stone-600 text-[14px] whitespace-nowrap shrink-0">
        {item.year}
      </span>
    </li>
  )
}

export default function WorkPage() {
  const research = getCategoryContent("resume/projects/research")
  const projects = getCategoryContent("resume/projects/personal")
  const experience = getCategoryContent("resume/experience")
  const education = getCategoryContent("resume/education")

  return (
    <main className="container my-12 px-5 sm:px-0">
      <SubpageNav />

      <div className="mt-10 space-y-14">
        <section>
          <h2 className="text-[25px] font-semibold mb-3">Education</h2>
          <ul className="space-y-4">
            {education.map(({ slug, metadata }) => (
              <ResumeItem key={slug} item={metadata} />
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[25px] font-semibold mb-3">Experience</h2>
          <ul className="space-y-4">
            {experience.map(({ slug, metadata }) => (
              <ResumeItem key={slug} item={metadata} />
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[25px] font-semibold mb-3">Research</h2>
          <ul className="space-y-4">
            {research.map(({ slug, metadata }) => (
              <CitationItem key={slug} item={metadata} />
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[25px] font-semibold mb-3">Projects</h2>
          <ul className="space-y-4">
            {projects.map(({ slug, metadata }) => (
              <CitationItem key={slug} item={metadata} />
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
