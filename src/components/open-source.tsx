import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { contributions } from '@/lib/open-source'

/** Merged pull requests in other people's repos, one row per repo. */
export function OpenSource() {
  const total = contributions.reduce((sum, c) => sum + c.merged, 0)
  return (
    <section>
      <div className="mb-5 flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Open source</h2>
        <p className="text-sm text-muted-foreground">
          {total} pull requests merged into other people&apos;s projects
        </p>
      </div>
      <ul className="divide-y divide-border/60">
        {contributions.map((c) => (
          <li key={c.repo} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {c.repo}
                {c.org !== c.repo && (
                  <span className="font-normal text-muted-foreground"> · {c.org}</span>
                )}
                <ArrowUpRight className="mb-0.5 ml-1 inline h-3.5 w-3.5 opacity-60 transition-[translate,opacity] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {c.merged} merged
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
