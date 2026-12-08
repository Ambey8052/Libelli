import { Suspense } from 'react'
import { ContentProvider } from '@/context/content'
import { BookingProvider } from '@/context/booking'
import { useWebGL } from '@/hooks/useWebGL'
import { CardsCanvas } from '@/components/three/Lazy3D'
import { Progress } from '@/components/layout/Progress'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { MobileBar } from '@/components/layout/MobileBar'
import Home from '@/pages/Home'

export default function App() {
  const gl = useWebGL()
  return (
    <ContentProvider>
      <BookingProvider>
        {gl && <Suspense fallback={null}><CardsCanvas /></Suspense>}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-red">Skip to content</a>
        <Progress />
        <Nav />
        <Home />
        <Footer />
        <MobileBar />
      </BookingProvider>
    </ContentProvider>
  )
}
