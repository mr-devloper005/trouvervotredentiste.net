import type { Metadata } from 'next'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { Ads } from '@/lib/ads'
import { pagesContent } from '@/editable/content/pages.content'
import {
  EditableHomeHero,
  EditableMagazineSplit,
  EditableTimeCollections,
  planHome,
  uniqueByTitle,
  type HomeFeed,
} from '@/editable/sections/HomeSections'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/',
    title: pagesContent.home.metadata.title,
    description: pagesContent.home.metadata.description,
    openGraphTitle: pagesContent.home.metadata.openGraphTitle,
    openGraphDescription: pagesContent.home.metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...pagesContent.home.metadata.keywords],
  })
}

export default async function HomePage() {
  // One request per section: the unscoped feed mixes every content type, so its
  // newest page can contain none of the sections this site publishes.
  const sections = await Promise.all(
    SITE_CONFIG.tasks
      .filter((task) => task.enabled)
      .map(async (task): Promise<HomeFeed> => {
        const { posts } = await fetchPaginatedTaskPosts(task.key, { limit: 100 })
        return { task: task.key, posts: uniqueByTitle(posts) }
      })
  )
  const feeds = sections.filter((feed) => feed.posts.length)
  const { lead, rows, column, backdrop, rest } = planHome(feeds)
  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')

  return (
    <EditableSiteShell>
      <main>
        <SchemaJsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: baseUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${baseUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }}
        />
        <EditableHomeHero lead={lead} rows={rows} />
        <div className="editable-container"><Ads slot="header" showLabel eager className="mx-auto mb-10 w-full" /></div>
        <EditableMagazineSplit feeds={feeds} column={column} backdrop={backdrop} />
        <EditableTimeCollections feeds={rest} />
        <div className="editable-container"><Ads slot="sidebar" showLabel eager className="mx-auto mb-10 w-full" /></div>
      </main>
    </EditableSiteShell>
  )
}
