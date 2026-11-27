import './global.css'
import type { Metadata } from 'next'
import { Martian_Mono, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Navbar } from './components/nav'
import Footer from './components/footer'
import { baseUrl } from './sitemap'

const display = Martian_Mono({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
})

const body = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

const description =
  'efe, reverse engineer and developer. roblox systems, discord bots, apis and tools.'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'rvk! · efe',
    template: '%s | rvk!',
  },
  description,
  openGraph: {
    title: 'rvk! · efe',
    description,
    url: baseUrl,
    siteName: 'rvk!',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        <div className="frame">
          <Navbar />
          <div className="content">
            <main>{children}</main>
            <Footer />
          </div>
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
