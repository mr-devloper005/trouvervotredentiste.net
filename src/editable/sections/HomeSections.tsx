import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { EditableImage } from '@/editable/components/EditableImage'
import { EmptyState } from '@/editable/components/EmptyStates'
import { globalContent } from '@/editable/content/global.content'
import { pagesContent } from '@/editable/content/pages.content'
import { sectionLabel } from '@/editable/content/task-pages.content'
import {
  getEditableExcerpt,
  getEditablePostImage,
  getPostPhoto,
  getPostTopic,
  postHref,
  StoryCard,
  StoryRow,
  taskRoute,
  topicName,
  TopicTag,
} from '@/editable/cards/PostCards'

export type HomeFeed = { task: TaskKey; posts: SitePost[] }
type HomeEntry = { task: TaskKey; post: SitePost }
type HomePlan = ReturnType<typeof planHome>

const copy = pagesContent.home

/** The backend can hold several posts under one title; the homepage shows each title once. */
export function uniqueByTitle(posts: SitePost[]) {
  const seen = new Set<string>()
  return posts.filter((post) => {
    const key = post.title.trim().toLowerCase()
    return seen.has(key) ? false : Boolean(seen.add(key))
  })
}

const COLUMN_SIZE = 5

/** Decide once which posts each area shows, so nothing is repeated or dropped between them. */
export function planHome(feeds: HomeFeed[]) {
  const queues = feeds.map((feed) => feed.posts.map((post): HomeEntry => ({ task: feed.task, post })))
  const side = queues[queues.length - 1] || []
  // The lead is shown large, so prefer the newest post that has a real photograph.
  const leadIndex = Math.max(0, queues[0]?.findIndex((entry) => getPostPhoto(entry.post)) ?? 0)
  const lead = queues[0]?.splice(leadIndex, 1)[0]
  const backdrop = feeds.flatMap((feed) => feed.posts).filter((post) => post !== lead?.post).map(getPostPhoto).find(Boolean) || ''
  const rows = side.splice(0, 4)
  const column = side.length >= COLUMN_SIZE ? side.splice(0, COLUMN_SIZE) : []
  return { lead, rows, column, backdrop, rest: feeds.map((feed, index) => ({ task: feed.task, posts: queues[index].map((entry) => entry.post) })) }
}

function countTopics(feeds: HomeFeed[]) {
  const counts = new Map<string, number>()
  for (const post of feeds.flatMap((feed) => feed.posts)) {
    const topic = getPostTopic(post)
    if (topic) counts.set(topic, (counts.get(topic) || 0) + 1)
  }
  return Array.from(counts, ([slug, count]) => ({ slug, count })).sort((a, b) => b.count - a.count)
}

/** Lead story with a large photograph, plus the newest entries from the other section beside it. */
export function EditableHomeHero({ lead, rows }: Pick<HomePlan, 'lead' | 'rows'>) {
  return (
    <>
      <section className="border-b border-[var(--slot4-page-text)] bg-[var(--slot4-panel-bg)]">
        <div className="editable-container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <h1 className="max-w-2xl text-balance text-2xl leading-tight sm:text-3xl">{copy.hero.title.join(' ')}</h1>
          <form action="/search" role="search" className="flex w-full md:max-w-md">
            <label htmlFor="home-search" className="sr-only">Search listings and documents</label>
            <input id="home-search" name="q" type="search" placeholder={copy.hero.searchPlaceholder} className="editable-field min-w-0 border-r-0 border-[var(--slot4-page-text)]" />
            <button type="submit" className="editable-btn shrink-0"><Search className="h-4 w-4" aria-hidden="true" />Search</button>
          </form>
        </div>
      </section>

      {lead ? (
        <section className="editable-container grid gap-x-10 gap-y-8 py-10 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:py-14">
          <article className="group relative min-w-0">
            <TopicTag task={lead.task} topic={getPostTopic(lead.post)} />
            <h2 className="mt-4 break-words border-b border-[var(--slot4-page-text)] pb-5 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              <Link href={postHref(lead.task, lead.post)} className="after:absolute after:inset-0">{lead.post.title}</Link>
            </h2>
            <div className="relative mt-5 aspect-[16/9] overflow-hidden bg-[var(--slot4-media-bg)]">
              <EditableImage src={getPostPhoto(lead.post) || getEditablePostImage(lead.post)} alt={lead.post.title} sizes="(min-width: 1024px) 780px, 100vw" priority className="object-cover object-[50%_20%]" />
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">{getEditableExcerpt(lead.post, 240)}</p>
          </article>

          {rows.length ? (
            <div className="min-w-0">
              <SectionHeading task={rows[0].task} title={`Latest ${sectionLabel(rows[0].task).toLowerCase()}`} small />
              {rows.map(({ task, post }) => <StoryRow key={post.id || post.slug} task={task} post={post} />)}
            </div>
          ) : null}
        </section>
      ) : (
        <section className="editable-container py-14">
          <EmptyState title={copy.empty.title} description={copy.empty.description} actionLabel="Contact us" actionHref="/contact" />
        </section>
      )}
    </>
  )
}

/** Topic picker, editorial column and overview panel, side by side as in the reference. */
export function EditableMagazineSplit({ feeds, column, backdrop }: { feeds: HomeFeed[] } & Pick<HomePlan, 'column' | 'backdrop'>) {
  const topics = countTopics(feeds)
  if (!topics.length || column.length < COLUMN_SIZE) return null

  return (
    <section className="grid border-y border-[var(--slot4-page-text)] lg:grid-cols-[1.1fr_1fr_1fr]">
      <TopicPicker topics={topics} backdrop={backdrop} />
      <StoryColumn entries={column} />
      <Overview feeds={feeds} topics={topics} />
    </section>
  )
}

function TopicPicker({ topics, backdrop }: { topics: Array<{ slug: string; count: number }>; backdrop: string }) {
  const groups = [
    { title: 'Most popular', items: topics.slice(0, 8) },
    { title: 'All topics', items: topics.slice(8).sort((a, b) => topicName(a.slug).localeCompare(topicName(b.slug))) },
  ].filter((group) => group.items.length)

  return (
    <div className="relative flex items-center justify-center overflow-hidden bg-[var(--slot4-page-text)] px-4 py-12 sm:px-10 lg:py-16">
      <div className="absolute inset-0 opacity-45" aria-hidden="true">
        <EditableImage src={backdrop} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
      </div>
      <form action="/search" className="relative w-full max-w-md bg-[var(--slot4-page-bg)] p-5 sm:p-6">
        <h2 className="text-center text-2xl">{copy.topics.title}</h2>
        <p className="mt-1 text-center text-sm text-[var(--slot4-muted-text)]">{copy.topics.description}</p>
        {groups.map((group) => (
          <fieldset key={group.title} className="mt-6">
            <legend className="text-sm">{group.title}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map(({ slug }) => (
                <label key={slug} className="editable-chip">
                  <input type="checkbox" name="category" value={slug} className="sr-only" />
                  {topicName(slug)}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button type="submit" className="editable-btn mt-8 w-full">Continue</button>
      </form>
    </div>
  )
}

function StoryColumn({ entries }: { entries: HomeEntry[] }) {
  const [first, second, quote, pull, last] = entries
  const linkClass = 'underline-offset-4 hover:underline'
  return (
    <div className="flex min-w-0 flex-col justify-center gap-6 px-4 py-10 sm:px-10 lg:px-6 lg:py-8 xl:px-8">
      <div className="grid grid-cols-2 gap-3">
        {[first, second].map(({ task, post }) => (
          <Link key={post.slug} href={postHref(task, post)} className="group block min-w-0">
            <span className="relative block aspect-[4/5] overflow-hidden bg-[var(--slot4-media-bg)]">
              <EditableImage src={getEditablePostImage(post)} alt="" sizes="(min-width: 1024px) 200px, 50vw" />
            </span>
            <span className="editable-display mt-2 line-clamp-3 block break-words text-lg leading-snug group-hover:underline group-hover:underline-offset-4">{post.title}</span>
          </Link>
        ))}
      </div>
      <p className="text-[15px] leading-relaxed">{getEditableExcerpt(first.post, 220)}</p>
      <Link href={postHref(quote.task, quote.post)} className="editable-callout block text-[15px] leading-relaxed hover:bg-[var(--editable-sage)]">{getEditableExcerpt(quote.post, 170)}</Link>
      <h3 className="break-words text-2xl leading-tight text-[var(--slot4-accent)]"><Link href={postHref(pull.task, pull.post)} className={linkClass}>{pull.post.title}</Link></h3>
      <article className="group relative grid grid-cols-[2fr_3fr] gap-4">
        <div className="relative min-h-40 overflow-hidden bg-[var(--slot4-media-bg)]"><EditableImage src={getEditablePostImage(last.post)} alt="" sizes="180px" /></div>
        <div className="min-w-0">
          <h3 className="line-clamp-3 break-words text-lg leading-snug"><Link href={postHref(last.task, last.post)} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">{last.post.title}</Link></h3>
          <p className="mt-2 line-clamp-5 text-sm leading-relaxed text-[var(--slot4-muted-text)]">{getEditableExcerpt(last.post, 170)}</p>
        </div>
      </article>
    </div>
  )
}

function Overview({ feeds, topics }: { feeds: HomeFeed[]; topics: Array<{ slug: string; count: number }> }) {
  const total = topics.reduce((sum, topic) => sum + topic.count, 0)
  const barClass = 'border-y border-[var(--editable-sage)] bg-[var(--slot4-panel-bg)] px-5 py-2.5 text-center text-base'
  return (
    <div className="flex items-center justify-center bg-[var(--editable-orange)] px-4 py-12 sm:px-10 lg:px-6 lg:py-16 xl:px-10">
      <div className="w-full max-w-md bg-[var(--slot4-page-bg)]">
        <h2 className="border-b border-[var(--slot4-page-text)] bg-[var(--editable-sage)] px-5 py-4 text-xl">Overview</h2>
        <div className="px-5 py-5">
          <h3 className="text-2xl">Recently published</h3>
          <p className="mt-1 text-sm text-[var(--slot4-muted-text)]">Counted from the newest entries in each section</p>
          <dl className="mt-5 flex divide-x divide-[var(--editable-border)]">
            {[...feeds.map((feed) => ({ label: sectionLabel(feed.task), value: feed.posts.length })), { label: 'Topics', value: topics.length }].map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-1 flex-col-reverse px-3 first:pl-0">
                <dt className="truncate text-xs text-[var(--slot4-muted-text)]">{stat.label}</dt>
                <dd className="editable-display text-2xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <h3 className={barClass}>Entries by topic</h3>
        <ul className="px-5 py-4">
          {topics.slice(0, 6).map((topic) => {
            const share = (topic.count / total) * 100
            return (
              <li key={topic.slug}>
                <Link href={`/search?category=${encodeURIComponent(topic.slug)}`} className="group flex h-12 items-center justify-between gap-3 border-b border-[var(--editable-border)]">
                  <span className="h-9 min-w-1 bg-[var(--editable-sage)] group-hover:bg-[var(--slot4-accent)]" style={{ width: `${(topic.count / topics[0].count) * 60}%` }} />
                  <span className="shrink-0 text-right leading-tight">
                    <span className="editable-display block text-base">{Math.round(share)}%</span>
                    <span className="block text-xs group-hover:underline">{topicName(topic.slug)}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <p className="px-5 pb-5"><Link href="/search" className="inline-flex items-center gap-2 text-sm underline underline-offset-4">Browse everything <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
      </div>
    </div>
  )
}

function SectionHeading({ task, title, small = false }: { task: TaskKey; title: string; small?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--slot4-page-text)] pb-3">
      <h2 className={small ? 'text-2xl' : 'text-3xl sm:text-4xl'}>{title}</h2>
      <Link href={taskRoute(task)} className="shrink-0 text-sm underline underline-offset-4">{globalContent.commonLabels.viewAll}</Link>
    </div>
  )
}

/** One block per published section: picture cards first, then a compact feed. */
export function EditableTimeCollections({ feeds }: { feeds: HomeFeed[] }) {
  return (
    <>
      {feeds.map(({ posts, ...feed }) => {
        if (!posts.length) return null
        return (
          <section key={feed.task} className="editable-container py-12 lg:py-16">
            <SectionHeading task={feed.task} title={sectionLabel(feed.task)} />
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {posts.slice(0, 8).map((post) => <StoryCard key={post.id || post.slug} task={feed.task} post={post} />)}
            </div>
            <div className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.slice(8, 20).map((post) => <StoryRow key={post.id || post.slug} task={feed.task} post={post} />)}
            </div>
            <div className="mt-8 text-center"><Link href={taskRoute(feed.task)} className="editable-btn-outline">View all {sectionLabel(feed.task).toLowerCase()}</Link></div>
          </section>
        )
      })}
    </>
  )
}
