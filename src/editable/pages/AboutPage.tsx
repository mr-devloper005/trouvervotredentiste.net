import Link from 'next/link'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  const { title, description, paragraphs, values } = pagesContent.about
  return (
    <EditableSiteShell>
      <main>
        <header className="border-b border-[var(--slot4-page-text)] bg-[var(--slot4-panel-bg)]">
          <div className="editable-container py-10 lg:py-14"><h1 className="break-words text-4xl leading-tight sm:text-6xl">{title}</h1></div>
        </header>
        <div className="editable-container grid gap-10 py-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16 lg:py-14">
          <div>
            <p className="editable-display text-2xl leading-snug text-[var(--slot4-accent)] sm:text-3xl">{description}</p>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <ul className="border-t border-[var(--slot4-page-text)]">
            {values.map((value) => (
              <li key={value.title} className="border-b border-[var(--editable-border)] py-5">
                <h2 className="text-xl">{value.title}</h2>
                <p className="mt-1 text-[var(--slot4-muted-text)]">{value.description}</p>
                <Link href={value.href} className="mt-2 inline-block text-sm underline underline-offset-4">{value.action}</Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </EditableSiteShell>
  )
}
