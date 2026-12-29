import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main className="flex items-center justify-center bg-[var(--slot4-panel-bg)] px-4 py-16 lg:py-24">
        <section className="w-full max-w-md bg-[var(--slot4-page-bg)] p-6 sm:p-8">
          <h1 className="text-4xl">{pagesContent.auth.signup.title}</h1>
          <p className="mt-2 text-[var(--slot4-muted-text)]">{pagesContent.auth.signup.description}</p>
          <EditableLocalSignupForm />
          <p className="mt-6 text-sm">Already have an account? <Link href="/login" className="underline underline-offset-4">{pagesContent.auth.signup.loginCta}</Link></p>
        </section>
      </main>
    </EditableSiteShell>
  )
}
