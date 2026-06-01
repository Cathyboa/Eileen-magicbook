import type { Metadata } from 'next';
import WorldMapComponent from '../components/WorldMapComponent';

export const metadata: Metadata = {
  title: 'World Map | Beneath the Moonlit Veil',
  description: 'Explore the enchanted realm of Aravelle through an interactive world map. Discover the magical locations, hidden paths, and secret corners of this mystical fantasy world.',
  openGraph: {
    title: 'Explore Aravelle - Interactive World Map',
    description: 'Discover the magical locations in the world of Beneath the Moonlit Veil',
    url: 'https://aravelle-novel.com/world-map',
  },
};

export default function WorldMapPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-night-sky text-lunar pt-20">
      {/* Background particles */}
      <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
        <div className="particle top-[10%] left-[15%]" />
        <div className="particle top-[20%] left-[70%]" />
        <div className="particle top-[50%] left-[40%]" />
        <div className="particle top-[70%] left-[20%]" />
        <div className="particle top-[65%] left-[80%]" />
      </div>

      <section className="relative px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-16 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Interactive Map</p>
            <h1 className="mt-4 text-5xl font-display font-semibold tracking-tight text-white sm:text-6xl">
              Explore the Realm of Aravelle
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-300">
              Journey through enchanted cities, ancient forests, mystical peaks, and hidden sanctuaries. Hover over locations to uncover the secrets and wonders that await in every corner of this magical world.
            </p>
          </div>

          {/* World Map Component */}
          <WorldMapComponent />

          {/* Info Section */}
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-white">The Lands Beyond</h3>
              <p className="mt-4 leading-7 text-slate-300">
                The world of Aravelle is vast and interconnected. Each location holds unique magic, ancient histories, and pivotal moments from the story. The paths you see represent the journeys taken by our heroes.
              </p>
            </div>

            <div className="rounded-2xl border border-aurum/20 bg-aurum/5 p-8 shadow-glow backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-white">Discover More</h3>
              <p className="mt-4 leading-7 text-slate-300">
                These are just the major locations featured in "Beneath the Moonlit Veil." The book itself reveals hidden paths, secret passages, and unexplored territories that shape the destiny of our characters.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
