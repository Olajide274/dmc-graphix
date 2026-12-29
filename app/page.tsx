import { ClosingBand } from '@/components/closing-band'
import { DesignsGallery } from '@/components/designs-gallery'
import { Hero } from '@/components/hero'
import { designs, heroWorks } from '@/lib/content'

export default function HomePage() {
  return (
    <>
      <Hero works={heroWorks} />
      <DesignsGallery works={designs} />
      <ClosingBand />
    </>
  )
}
