'use client'

import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function ContactPage() {
  const { title, description, topics, formTitle } = pagesContent.contact
  return (
    <EditableSiteShell>
      <main>
        <header className="border-b border-[var(--slot4-page-text)] bg-[var(--slot4-panel-bg)]">
          <div className="editable-container py-10 lg:py-14">
            <h1 className="text-4xl leading-tight sm:text-6xl">{title}</h1>
            <p className="mt-3 max-w-xl text-lg">{description}</p>
          </div>
        </header>
        <div className="editable-container grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16 lg:py-14">
          <ul className="h-fit border-t border-[var(--slot4-page-text)]">
            {topics.map((topic) => (
              <li key={topic.title} className="border-b border-[var(--editable-border)] py-5">
                <h2 className="text-xl">{topic.title}</h2>
                <p className="mt-1 text-[var(--slot4-muted-text)]">{topic.description}</p>
              </li>
            ))}
          </ul>
          <section>
            <h2 className="text-3xl">{formTitle}</h2>
            <EditableContactLeadForm />
          </section>
        </div>
      </main>
    </EditableSiteShell>
  )
}
