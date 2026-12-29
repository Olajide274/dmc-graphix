import { AiFilm } from '@/components/ai-film'
import { ClosingBand } from '@/components/closing-band'
import { ConceptCommercials } from '@/components/concept-commercials'
import { DesignsGallery } from '@/components/designs-gallery'
import { Hero } from '@/components/hero'
import { NovelFeature } from '@/components/novel-feature'
import { conceptCommercials, designs, heroWorks } from '@/lib/content'

export default function HomePage() {
  return (
    <>
      <Hero works={heroWorks} />
      <DesignsGallery works={designs} />
      <ConceptCommercials works={conceptCommercials} />
      <AiFilm />
      <NovelFeature />
      <ClosingBand />
    </>
  )
}
