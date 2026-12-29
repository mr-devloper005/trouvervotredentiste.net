import { getTaskConfig, type TaskKey } from '@/lib/site-config'

const sectionLabels: Partial<Record<TaskKey, string>> = { listing: 'Businesses', pdf: 'Documents' }

/** Reader-facing plural name for a section. */
export const sectionLabel = (task: TaskKey) => sectionLabels[task] || getTaskConfig(task)?.label || task

export type TaskPageVoice = {
  eyebrow: string
  headline: string
  description: string
  filterLabel: string
  secondaryNote: string
  chips: string[]
}

export const taskPageVoices = {
  article: {
    eyebrow: 'Reading desk',
    headline: 'Articles',
    description: 'Essays, guides and explainers.',
    filterLabel: 'Choose article topic',
    secondaryNote: 'Browse by topic to find related reading.',
    chips: ['Guides', 'Stories', 'By topic'],
  },
  classified: {
    eyebrow: 'Notice board',
    headline: 'Classifieds',
    description: 'Offers, notices and time-sensitive posts.',
    filterLabel: 'Filter classified category',
    secondaryNote: 'Browse by topic to narrow the list.',
    chips: ['Offers', 'Notices', 'By topic'],
  },
  sbm: {
    eyebrow: 'Saved resources',
    headline: 'Bookmarks',
    description: 'Useful links and references, saved in one place.',
    filterLabel: 'Filter collection',
    secondaryNote: 'Browse by topic to find related links.',
    chips: ['Links', 'References', 'By topic'],
  },
  profile: {
    eyebrow: 'People and profiles',
    headline: 'Profiles',
    description: 'People, brands and organisations.',
    filterLabel: 'Filter profile category',
    secondaryNote: 'Browse by topic to find related profiles.',
    chips: ['People', 'Brands', 'By topic'],
  },
  pdf: {
    eyebrow: 'Document library',
    headline: 'Documents',
    description: 'Guides, brochures and reference PDFs to read online or download.',
    filterLabel: 'Filter document type',
    secondaryNote: 'Browse by topic to find related documents.',
    chips: ['Read online', 'Download', 'By topic'],
  },
  listing: {
    eyebrow: 'Business directory',
    headline: 'Businesses',
    description: 'Contact details, addresses and photos for businesses and services.',
    filterLabel: 'Filter business category',
    secondaryNote: 'Browse by topic to compare similar businesses.',
    chips: ['Contact details', 'Photos', 'Locations'],
  },
  image: {
    eyebrow: 'Visual gallery',
    headline: 'Images',
    description: 'Photographs and galleries.',
    filterLabel: 'Filter visual category',
    secondaryNote: 'Browse by topic to find related images.',
    chips: ['Photos', 'Galleries', 'By topic'],
  },
} satisfies Record<TaskKey, TaskPageVoice>
