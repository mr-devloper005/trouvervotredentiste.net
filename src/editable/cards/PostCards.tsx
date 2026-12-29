import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableImage } from '@/editable/components/EditableImage'

export const getPostContent = (post?: SitePost | null): Record<string, unknown> =>
  post?.content && typeof post.content === 'object' ? post.content : {}

const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

export function getPostField(post: SitePost, keys: string[]) {
  const content = getPostContent(post)
  for (const key of keys) {
    const value = asText(content[key])
    if (value) return value
  }
  return ''
}

/** Every usable image on a post, in display order and without repeats. */
export function getPostImages(post?: SitePost | null): string[] {
  const content = getPostContent(post)
  const media = Array.isArray(post?.media) ? post.media.map((item) => item?.url) : []
  const images = Array.isArray(content.images) ? content.images : []
  const single = ['featuredImage', 'image', 'thumbnail', 'logo', 'avatar'].map((key) => content[key])
  return Array.from(new Set([...media, ...images, ...single].map(asText).filter((url) => /^(https?:\/\/|\/(?!\/))/i.test(url))))
}

export const getEditablePostImage = (post?: SitePost | null) => getPostImages(post)[0] || ''

/** A gallery photograph rather than the logo, for large placements. '' when the post has none. */
export function getPostPhoto(post?: SitePost | null) {
  const content = getPostContent(post)
  const images = Array.isArray(content.images) ? content.images.map(asText) : []
  return images.find((url) => /^https?:\/\//i.test(url) && url !== asText(content.logo)) || ''
}

// Reduce any content payload — rich HTML, entity-encoded HTML, or already-plain text — to
// a clean plain-text card summary. Two tag-strip passes (before + after entity decode) also
// catch entity-encoded markup like &lt;p&gt;.
export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Cut at a word boundary. The API itself truncates some descriptions mid-word, so tidy those too. */
export function clipText(text: string, limit: number) {
  if (text.length <= limit && /[.!?…"')\]]$/.test(text)) return text
  const cut = text.length > limit ? text.slice(0, limit) : text
  if (text.length <= limit && text.length < 150) return text
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.–-]+$/, '')}…`
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = getPostContent(post)
  const raw = [content.description, content.summary, post?.summary, content.excerpt, content.body].find((value) => asText(value))
  return clipText(toPlainText(raw), limit)
}

export const topicName = (slug: string) => CATEGORY_OPTIONS.find((item) => item.slug === normalizeCategory(slug))?.name || slug

/** Topic slug for a post, or '' when the backend has not categorised it. */
export function getPostTopic(post?: SitePost | null) {
  const category = asText(getPostContent(post).category)
  return category ? normalizeCategory(category) : ''
}

export const getEditableCategory = (post?: SitePost | null) => topicName(getPostTopic(post))

export const taskRoute = (task: TaskKey) => getTaskConfig(task)?.route || `/${task}`

export function postHref(task: TaskKey, post: SitePost, route = taskRoute(task)) {
  return `${route}/${post.slug}`
}

export const topicHref = (task: TaskKey, topic: string) => `${taskRoute(task)}?category=${encodeURIComponent(topic)}`

export function TopicTag({ task, topic }: { task: TaskKey; topic: string }) {
  if (!topic) return null
  return (
    <Link href={topicHref(task, topic)} className="editable-tag relative z-10">
      {topicName(topic)}
    </Link>
  )
}

type CardProps = { task: TaskKey; post: SitePost; priority?: boolean }

/** Picture-led card. The title link stretches over the whole card, so image and text both open the post. */
export function StoryCard({ task, post, priority }: CardProps) {
  const location = getPostField(post, ['location', 'city', 'address'])
  return (
    <article className="group relative flex min-w-0 flex-col border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition-colors duration-200 hover:border-[var(--slot4-page-text)]">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--editable-border)] bg-[var(--slot4-media-bg)]">
        <EditableImage src={getEditablePostImage(post)} alt={post.title} sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw" priority={priority} className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 break-words text-xl leading-snug">
          <Link href={postHref(task, post)} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 150)}</p>
        <div className="mt-auto flex min-w-0 items-center gap-3 pt-4 text-xs text-[var(--slot4-muted-text)]">
          <TopicTag task={task} topic={getPostTopic(post)} />
          {location ? <span className="flex min-w-0 items-center gap-1"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{location}</span></span> : null}
        </div>
      </div>
    </article>
  )
}

/** Compact feed row: thumbnail left, serif headline right. */
export function StoryRow({ task, post }: CardProps) {
  return (
    <article className="group relative flex min-w-0 gap-4 border-b border-[var(--editable-border)] py-4">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[var(--slot4-media-bg)] sm:h-28 sm:w-28">
        <EditableImage src={getEditablePostImage(post)} alt={post.title} sizes="112px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="line-clamp-3 break-words text-lg leading-snug">
          <Link href={postHref(task, post)} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{post.title}</Link>
        </h3>
        <div className="mt-auto pt-2"><TopicTag task={task} topic={getPostTopic(post)} /></div>
      </div>
    </article>
  )
}

type LegacyCardProps = { post: SitePost; href: string; index: number }

export function EditorialFeatureCard({ post, href, label = 'Featured read' }: { post: SitePost; href: string; label?: string }) {
  return (
    <Link href={href} className="group block min-w-0 border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)]">
      <div className="relative aspect-[16/9] overflow-hidden"><EditableImage src={getEditablePostImage(post)} alt={post.title} sizes="(min-width: 1024px) 800px, 100vw" /></div>
      <div className="p-6">
        <p className="text-sm text-[var(--slot4-accent)]">{label}</p>
        <h3 className="mt-2 text-3xl leading-tight group-hover:underline group-hover:underline-offset-4">{post.title}</h3>
        <p className="mt-3 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 190)}</p>
      </div>
    </Link>
  )
}

export function RailPostCard({ post, href }: LegacyCardProps) {
  return (
    <Link href={href} className="group block w-56 shrink-0 snap-start border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)]">
      <div className="relative aspect-[4/3] overflow-hidden"><EditableImage src={getEditablePostImage(post)} alt={post.title} sizes="224px" /></div>
      <h3 className="line-clamp-3 p-4 text-lg leading-snug group-hover:underline group-hover:underline-offset-4">{post.title}</h3>
    </Link>
  )
}

export function CompactIndexCard({ post, href }: LegacyCardProps) {
  return (
    <Link href={href} className="group block min-w-0 border-b border-[var(--editable-border)] py-4">
      <h3 className="line-clamp-2 text-lg leading-snug group-hover:underline group-hover:underline-offset-4">{post.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 105)}</p>
    </Link>
  )
}

export function ArticleListCard({ post, href }: LegacyCardProps) {
  return (
    <Link href={href} className="group grid min-w-0 gap-5 border-b border-[var(--editable-border)] py-5 sm:grid-cols-[220px_minmax(0,1fr)]">
      <div className="relative aspect-[4/3] overflow-hidden"><EditableImage src={getEditablePostImage(post)} alt={post.title} sizes="(min-width: 640px) 220px, 100vw" /></div>
      <div className="min-w-0">
        <h2 className="line-clamp-3 text-2xl leading-tight group-hover:underline group-hover:underline-offset-4">{post.title}</h2>
        <p className="mt-3 line-clamp-3 text-sm text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 180)}</p>
      </div>
    </Link>
  )
}
