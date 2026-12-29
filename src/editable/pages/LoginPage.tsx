import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="flex items-center justify-center bg-[var(--slot4-panel-bg)] px-4 py-16 lg:py-24">
        <section className="w-full max-w-md bg-[var(--slot4-page-bg)] p-6 sm:p-8">
          <h1 className="text-4xl">{pagesContent.auth.login.title}</h1>
          <p className="mt-2 text-[var(--slot4-muted-text)]">{pagesContent.auth.login.description}</p>
          <EditableLocalLoginForm />
          <p className="mt-6 text-sm">New here? <Link href="/signup" className="underline underline-offset-4">{pagesContent.auth.login.createCta}</Link></p>
        </section>
      </main>
    </EditableSiteShell>
  )
}
