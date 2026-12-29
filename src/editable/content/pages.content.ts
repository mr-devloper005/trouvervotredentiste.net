import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Businesses and documents by topic',
      description: 'Find business contact details and read practical documents, organised by topic.',
      openGraphTitle: 'Businesses and documents by topic',
      openGraphDescription: 'Find business contact details and read practical documents, organised by topic.',
      keywords: ['business listings', 'business directory', 'pdf documents', 'guides'],
    },
    hero: {
      title: ['Find a business, or read up', 'before you choose one.'],
      searchPlaceholder: 'Name, service or topic',
    },
    topics: {
      title: 'Choose your interests',
      description: 'Select one or more topics to see matching entries',
    },
    empty: {
      title: 'The first entries are on their way',
      description: 'Businesses and documents appear here as soon as they are published.',
    },
    intro: {
      paragraphs: ['Browse businesses for contact details and photos, or open documents to read online and download.'],
    },
  },
  about: {
    title: `About ${slot4BrandConfig.siteName}`,
    description: `${slot4BrandConfig.siteName} brings business listings and practical documents together, organised by topic.`,
    paragraphs: [
      'Each business page gathers the details its owner has shared: what they do, where they are, photos, and how to get in touch.',
      'Each document can be read on the page or downloaded. Documents and businesses share the same topics, so you can move from reading about a subject to finding someone who works in it.',
    ],
    values: [
      { title: 'Find a business', description: 'See contact details, photos and a map.', href: '/listing', action: 'Browse businesses' },
      { title: 'Read a document', description: 'Open a PDF in your browser or save it for later.', href: '/pdf', action: 'Browse documents' },
      { title: 'Correct or add an entry', description: 'Tell us what needs to change or what is missing.', href: '/contact', action: 'Contact us' },
    ],
  },
  contact: {
    title: 'Contact us',
    description: 'Ask a question, correct an entry, or suggest a business or document to add.',
    formTitle: 'Send a message',
    topics: [
      { title: 'Correct an entry', description: 'Include the page address and the detail that should change.' },
      { title: 'Suggest an entry', description: 'Send the business name and website, or a link to the document.' },
      { title: 'Anything else', description: 'Leave a phone number too if you would rather have a call.' },
    ],
  },
  search: {
    metadata: { title: 'Search', description: 'Search businesses and documents by keyword or topic.' },
    hero: { title: 'Search', placeholder: 'Name, service or topic' },
    resultsTitle: 'Latest entries',
  },
  create: {
    metadata: { title: 'Submit', description: 'Prepare a business listing or document entry.' },
    locked: {
      title: 'Log in to prepare an entry',
      description: 'You need an account on this device to write and keep drafts.',
    },
    hero: {
      title: 'Prepare an entry',
      description: 'Fill in the details and save them as a draft. Drafts stay in this browser and are not published; use the contact page to send us an entry.',
    },
    formTitle: 'Entry details',
    submitLabel: 'Save draft',
    successTitle: 'Draft saved in this browser.',
  },
  auth: {
    login: {
      metadataDescription: 'Log in to your account.',
      title: 'Log in',
      description: 'Your account and drafts are kept in this browser.',
      submitLabel: 'Log in',
      noAccount: 'That email and password do not match an account on this device. Check them, or create an account.',
      success: 'Logged in. Taking you to the homepage…',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create an account.',
      title: 'Create an account',
      description: 'Your account is kept in this browser only, so choose a password you do not use elsewhere.',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created. Taking you to the homepage…',
      loginCta: 'Log in',
    },
  },
  detailPages: {
    article: { relatedTitle: 'Related articles', fallbackTitle: 'Article details' },
    listing: { relatedTitle: 'Related listings', fallbackTitle: 'Listing details' },
    image: { relatedTitle: 'Related visuals', fallbackTitle: 'Image details' },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit official site',
    },
  },
} as const
