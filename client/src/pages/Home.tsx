import { Hero } from '@/components/sections/Hero'
import { Platforms } from '@/components/sections/Platforms'
import { Services } from '@/components/sections/Services'
import { Calculator } from '@/components/sections/Calculator'
import { Process } from '@/components/sections/Process'
import { Industries } from '@/components/sections/Industries'
import { Pricing } from '@/components/sections/Pricing'
import { International } from '@/components/sections/International'
import { Faq } from '@/components/sections/Faq'
import { Book } from '@/components/sections/Book'

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Platforms />
      <Services />
      <Calculator />
      <Process />
      <Industries />
      <Pricing />
      <International />
      <Faq />
      <Book />
    </main>
  )
}
