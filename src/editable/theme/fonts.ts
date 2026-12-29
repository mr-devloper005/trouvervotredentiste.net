import { Inter, Tinos } from 'next/font/google'

// Self-hosted at build time: the site's CSP blocks third-party stylesheets, so
// @import from Google Fonts never loads.
const sans = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-site-sans', display: 'swap' })
const serif = Tinos({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--font-site-serif', display: 'swap' })

export const editableFontClass = `${sans.variable} ${serif.variable}`
