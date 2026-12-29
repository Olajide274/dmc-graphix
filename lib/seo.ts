import type { Metadata } from 'next'

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.startsWith('http') ? explicit : `https://${explicit}`
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  if (vercelHost) return `https://${vercelHost}`
  return 'http://localhost:3000'
}

export const siteUrl = resolveSiteUrl()

export const siteName = 'DMC Graphix Studios'

export const siteDescription =
  'Design, video and AI-assisted films by DMC Graphix Studios, a creative studio in Kaduna, Nigeria.'

export const shareImage = {
  url: '/images/og-image.png',
  width: 1200,
  height: 630,
  alt: 'DMC Graphix Studios share card: the studio logo and the words Your idea, made impossible to scroll past beside an Azure Fashion still on a black and gold background.',
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const socialTitle = `${title} — ${siteName}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_NG',
      url: path,
      siteName,
      title: socialTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [shareImage],
    },
  }
}
