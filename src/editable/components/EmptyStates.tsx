import Link from 'next/link'
import { cn } from '@/lib/utils'

type EmptyStateProps = {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

export function EmptyState({
  title = 'Nothing published here yet',
  description = 'Fresh posts will appear here automatically once this section has published content.',
  actionLabel = 'Back to home',
  actionHref = '/',
  className,
}: EmptyStateProps) {
  return (
    <section className={cn('border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-6 py-14 text-center', className)}>
      <h2 className="text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-[var(--slot4-muted-text)]">{description}</p>
      <Link href={actionHref} className="editable-btn-outline mt-6">{actionLabel}</Link>
    </section>
  )
}

export function TaskEmptyState({ taskLabel = 'posts', className }: { taskLabel?: string; className?: string }) {
  return (
    <EmptyState
      className={className}
      title={`No ${taskLabel} available yet`}
      description="New entries appear here as soon as they are published."
      actionLabel="Back to home"
      actionHref="/"
    />
  )
}

export function ContactSuccessState({ className }: { className?: string }) {
  return (
    <EmptyState
      className={className}
      title="Message received"
      description="Thanks for reaching out. Your request has been saved and routed through the contact workflow."
      actionLabel="Return home"
      actionHref="/"
    />
  )
}
