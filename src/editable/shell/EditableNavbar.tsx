'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { EditableBrandMark } from '@/editable/components/EditableBrandMark'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { globalContent } from '@/editable/content/global.content'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname() || '/'
  const { session, logout } = useEditableLocalAuthSession()
  const links = globalContent.nav.primaryLinks
  const submit = globalContent.nav.actions.secondary

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--slot4-page-text)] bg-[var(--editable-nav-bg)] text-[var(--editable-nav-text)]">
      <nav aria-label="Main" className="editable-container flex h-16 items-center gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <EditableBrandMark />
          <span className="editable-display truncate text-xl">{SITE_CONFIG.name}</span>
        </Link>

        <div className="ml-auto hidden items-center gap-6 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="border-b border-transparent py-1 text-[15px] hover:border-current aria-[current]:border-current"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0 lg:gap-4">
          <Link href="/search" aria-label="Search" className="flex h-11 w-11 items-center justify-center hover:bg-[var(--slot4-panel-bg)]">
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
          {session ? (
            <button type="button" onClick={logout} className="hidden cursor-pointer text-[15px] underline-offset-4 hover:underline lg:block">Log out</button>
          ) : (
            <Link href="/login" className="hidden text-[15px] underline-offset-4 hover:underline lg:block">Log in</Link>
          )}
          <Link href={submit.href} className="editable-btn hidden lg:inline-flex">{submit.label}</Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center hover:bg-[var(--slot4-panel-bg)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="site-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-[var(--slot4-page-text)] bg-[var(--slot4-page-bg)] lg:hidden">
          {[...links, submit, ...(session ? [] : [{ label: 'Log in', href: '/login' }])].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="editable-display block border-b border-[var(--editable-border)] py-3 text-center text-lg hover:bg-[var(--slot4-panel-bg)] aria-[current]:bg-[var(--slot4-panel-bg)]"
            >
              {item.label}
            </Link>
          ))}
          {session ? (
            <button type="button" onClick={() => { logout(); setOpen(false) }} className="block w-full cursor-pointer py-3 text-center text-lg hover:bg-[var(--slot4-panel-bg)]">Log out</button>
          ) : null}
        </div>
      ) : null}
    </header>
  )
}
