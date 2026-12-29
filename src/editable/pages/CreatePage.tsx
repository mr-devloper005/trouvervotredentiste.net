'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="editable-container max-w-2xl py-16 lg:py-24">
          <h1 className="text-4xl leading-tight sm:text-5xl">{pagesContent.create.locked.title}</h1>
          <p className="mt-4 text-lg text-[var(--slot4-muted-text)]">{pagesContent.create.locked.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login" className="editable-btn">Log in</Link>
            <Link href="/signup" className="editable-btn-outline">Create an account</Link>
          </div>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main>
        <header className="border-b border-[var(--slot4-page-text)] bg-[var(--slot4-panel-bg)]">
          <div className="editable-container py-10 lg:py-14">
            <h1 className="text-4xl leading-tight sm:text-6xl">{pagesContent.create.hero.title}</h1>
            <p className="mt-3 max-w-xl text-lg">{pagesContent.create.hero.description}</p>
          </div>
        </header>
        <form onSubmit={submit} className="editable-container grid max-w-3xl gap-5 py-10 lg:py-14">
          <h2 className="text-3xl">{pagesContent.create.formTitle}</h2>
          <label className="grid gap-1.5 text-sm">
            Type of entry
            <select className="editable-field" value={task} onChange={(event) => setTask(event.target.value as TaskKey)}>
              {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
            </select>
          </label>
          <Field label="Title" value={title} onChange={setTitle} required />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm">
              Topic
              <select className="editable-field" value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">Choose a topic</option>
                {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              </select>
            </label>
            <Field label="Website or file link" type="url" value={url} onChange={setUrl} />
          </div>
          <Field label="Image link" type="url" value={image} onChange={setImage} />
          <label className="grid gap-1.5 text-sm">
            Short summary
            <textarea className="editable-field" rows={3} value={summary} onChange={(event) => setSummary(event.target.value)} required />
          </label>
          <label className="grid gap-1.5 text-sm">
            Full description
            <textarea className="editable-field" rows={8} value={body} onChange={(event) => setBody(event.target.value)} required />
          </label>
          <div role="status">
            {created ? <p className="border-l-2 border-[var(--slot4-accent)] bg-[var(--slot4-accent-soft)] px-4 py-3 text-sm">{pagesContent.create.successTitle} “{created.title}”</p> : null}
          </div>
          <button type="submit" className="editable-btn w-full sm:w-fit">{pagesContent.create.submitLabel}</button>
        </form>
      </main>
    </EditableSiteShell>
  )
}

function Field({ label, type = 'text', value, onChange, required = false }: { label: string; type?: string; value: string; onChange: (value: string) => void; required?: boolean }) {
  return (
    <label className="grid gap-1.5 text-sm">
      {label}
      <input className="editable-field" type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} />
    </label>
  )
}
