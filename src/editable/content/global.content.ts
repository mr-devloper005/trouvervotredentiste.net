import { slot4BrandConfig } from '@/editable/theme/brand.config'
import { SITE_CONFIG } from '@/lib/site-config'

const navLabels: Partial<Record<string, string>> = { listing: 'Businesses', pdf: 'Documents' }

// Only sections this site actually publishes, so no menu item leads to an empty area.
const sectionLinks = SITE_CONFIG.tasks
  .filter((task) => task.enabled)
  .map((task) => ({ label: navLabels[task.key] || task.label, href: task.route }))

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Independent reading platform',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: slot4BrandConfig.tagline,
    primaryLinks: [
      { label: 'Home', href: '/' },
      ...sectionLinks,
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Search', href: '/search' },
      secondary: { label: 'Submit', href: '/create' },
    },
  },
  footer: {
    tagline: slot4BrandConfig.tagline,
    description: 'Business listings and documents, organised by topic.',
    columns: [
      { title: 'Explore', links: [...sectionLinks, { label: 'Search', href: '/search' }] },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
          { label: 'Submit', href: '/create' },
        ],
      },
    ],
    bottomNote: 'All rights reserved.',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
