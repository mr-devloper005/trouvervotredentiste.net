import type { Metadata } from 'next'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { buildPageMetadata } from '@/lib/seo'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { getPostContent, getPostTopic, StoryCard, toPlainText, topicName } from '@/editable/cards/PostCards'
import { EmptyState } from '@/editable/components/EmptyStates'
import { pagesContent } from '@/editable/content/pages.content'
import { sectionLabel } from '@/editable/content/task-pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 3

const RESULT_LIMIT = 48
/** Newest entries searched per section when there is a keyword (100 per request, fetched together). */
const KEYWORD_PAGES = 5

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

type SearchParams = { q?: string; category?: string | string[]; task?: string }
type Result = { task: TaskKey; post: SitePost }

const searchableText = (post: SitePost) => {
  const content = getPostContent(post)
  return [post.title, post.summary, content.description, content.body, content.excerpt, content.location, content.address, topicName(getPostTopic(post)), post.tags?.join(' ')]
    .map((value) => toPlainText(value).toLowerCase())
    .join(' ')
}

/** Alternate between sources so one section or topic does not push the others off the page. */
function interleave(lists: Result[][]) {
  const longest = Math.max(0, ...lists.map((list) => list.length))
  return Array.from({ length: longest }, (_, index) => lists.flatMap((list) => list[index] || [])).flat()
}

async function findResults(query: string, topics: string[], tasks: TaskKey[]) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const scopes = topics.length ? topics : [undefined]
  const pages = words.length ? KEYWORD_PAGES : 1
  const lists = await Promise.all(
    tasks.flatMap((task) =>
      scopes.map(async (category): Promise<Result[]> => {
        const batches = await Promise.all(
          Array.from({ length: pages }, (_, index) => fetchPaginatedTaskPosts(task, { category, page: index + 1, limit: words.length ? 100 : RESULT_LIMIT }))
        )
        const posts = new Map(batches.flatMap((batch) => batch.posts).map((post) => [post.slug, post]))
        return Array.from(posts.values())
          .filter((post) => {
            if (!words.length) return true
            const text = searchableText(post)
            return words.every((word) => text.includes(word))
          })
          .map((post) => ({ task, post }))
      })
    )
  )
  return interleave(lists)
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<SearchParams> }) {
  const params = (await searchParams) || {}
  const query = String(params.q || '').trim().slice(0, 120)
  const known = new Set(CATEGORY_OPTIONS.map((item) => item.slug))
  const topics = Array.from(new Set([params.category || []].flat().map(normalizeCategory).filter((slug) => known.has(slug)))).slice(0, 8)
  const enabled = SITE_CONFIG.tasks.filter((item) => item.enabled)
  const task = enabled.find((item) => item.key === params.task)?.key
  const [results, recent] = await Promise.all([
    findResults(query, topics, task ? [task] : enabled.map((item) => item.key)),
    Promise.all(enabled.map((item) => fetchPaginatedTaskPosts(item.key, { limit: 100 }))),
  ])
  // Offer only topics that currently have entries, plus whatever is already selected.
  const topicOptions = Array.from(new Set([...topics, ...recent.flatMap(({ posts }) => posts.map(getPostTopic)).filter((slug) => known.has(slug))]))
    .sort((a, b) => topicName(a).localeCompare(topicName(b)))
  const shown = results.slice(0, RESULT_LIMIT)

  const heading = query
    ? `Results for “${query}”`
    : topics.length ? topics.map(topicName).join(', ') : pagesContent.search.resultsTitle

  return (
    <EditableSiteShell>
      <main>
        <header className="border-b border-[var(--slot4-page-text)] bg-[var(--slot4-panel-bg)]">
          <div className="editable-container py-10 lg:py-14">
            <h1 className="text-4xl leading-tight sm:text-6xl">{pagesContent.search.hero.title}</h1>
            <form action="/search" role="search" className="mt-6">
              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_auto]">
                <div>
                  <label htmlFor="search-q" className="mb-1.5 block text-sm">Keywords</label>
                  <input id="search-q" name="q" type="search" defaultValue={query} placeholder={pagesContent.search.hero.placeholder} className="editable-field" />
                </div>
                <div>
                  <label htmlFor="search-task" className="mb-1.5 block text-sm">Show</label>
                  <select id="search-task" name="task" defaultValue={task || ''} className="editable-field">
                    <option value="">Everything</option>
                    {enabled.map((item) => <option key={item.key} value={item.key}>{sectionLabel(item.key)}</option>)}
                  </select>
                </div>
                <button type="submit" className="editable-btn self-end"><Search className="h-4 w-4" aria-hidden="true" />Search</button>
              </div>
              {topicOptions.length ? <details className="mt-5" open={topics.length > 0}>
                <summary className="w-fit cursor-pointer text-sm underline underline-offset-4">Filter by topic{topics.length ? ` (${topics.length} selected)` : ''}</summary>
                <fieldset className="mt-4 flex flex-wrap gap-2">
                  <legend className="sr-only">Topics</legend>
                  {topicOptions.map((slug) => (
                    <label key={slug} className="editable-chip">
                      <input type="checkbox" name="category" value={slug} defaultChecked={topics.includes(slug)} className="sr-only" />
                      {topicName(slug)}
                    </label>
                  ))}
                </fieldset>
              </details> : null}
            </form>
          </div>
        </header>

        <section className="editable-container py-10 lg:py-14">
          <h2 className="break-words text-3xl">{heading}</h2>
          {shown.length ? (
            <>
              <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">
                {results.length > shown.length ? `Showing the first ${shown.length} matches. Add a keyword or topic to narrow them.` : `${shown.length} ${shown.length === 1 ? 'match' : 'matches'}`}
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {shown.map((result) => <StoryCard key={`${result.task}-${result.post.slug}`} task={result.task} post={result.post} />)}
              </div>
            </>
          ) : (
            <EmptyState className="mt-6" title="No matches" description="Try fewer keywords, or a different topic." actionLabel="Clear search" actionHref="/search" />
          )}
          {query || topics.length ? <p className="mt-10"><Link href="/search" className="text-sm underline underline-offset-4">Clear search and filters</Link></p> : null}
        </section>
      </main>
    </EditableSiteShell>
  )
}
