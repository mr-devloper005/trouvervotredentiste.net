import type { ReactNode } from 'react'
import { EditableNavbar } from '@/editable/shell/EditableNavbar'
import { EditableFooter } from '@/editable/shell/EditableFooter'
import { EditablePageMotion } from '@/editable/shell/EditablePageMotion'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'
import { editableFontClass } from '@/editable/theme/fonts'

// Bump when the icon files in public/ change, so browsers drop the cached favicon.
const ICON_VERSION = '2'

export function EditableSiteShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`editable-site-root ${editableFontClass} ${dc.shell.page} flex min-h-screen flex-col ${className}`}>
      {/* React hoists these into <head>. */}
      <link rel="icon" href={`/favicon.ico?v=${ICON_VERSION}`} sizes="32x32" />
      <link rel="icon" href={`/favicon.svg?v=${ICON_VERSION}`} type="image/svg+xml" />
      <link rel="apple-touch-icon" href={`/apple-icon.png?v=${ICON_VERSION}`} />
      <EditableNavbar />
      <EditablePageMotion>{children}</EditablePageMotion>
      <EditableFooter />
    </div>
  )
}
