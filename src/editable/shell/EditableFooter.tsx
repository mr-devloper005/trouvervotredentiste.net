import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { EditableBrandMark } from '@/editable/components/EditableBrandMark'
import { globalContent } from '@/editable/content/global.content'

export function EditableFooter() {
  const { columns, description, bottomNote } = globalContent.footer
  return (
    <footer className="border-t border-[var(--slot4-page-text)] bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="editable-container grid gap-10 py-12 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div className="min-w-0">
          <Link href="/" className="inline-flex max-w-full items-center gap-3">
            <EditableBrandMark />
            <span className="editable-display truncate text-2xl">{SITE_CONFIG.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed">{description}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-lg">{column.title}</h2>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.href}><Link href={link.href} className="inline-block py-1.5 text-[15px] underline-offset-4 hover:underline">{link.label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-[var(--slot4-page-text)]">
        <p className="editable-container py-4 text-sm">© {new Date().getFullYear()} {SITE_CONFIG.name}. {bottomNote}</p>
      </div>
    </footer>
  )
}
