'use client';

import { motion } from 'framer-motion';
import BookCover from './components/BookCover';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const sectionTransition = { duration: 0.8, ease: 'easeOut' };

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-night-sky text-lunar">
      <div className="pointer-events-none absolute inset-0 bg-night-sky" />
      <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
        <div className="particle top-[10%] left-[15%]" />
        <div className="particle top-[20%] left-[70%]" />
        <div className="particle top-[50%] left-[40%]" />
        <div className="particle top-[70%] left-[20%]" />
        <div className="particle top-[65%] left-[80%]" />
      </div>

      <section className="relative min-h-screen px-6 pb-20 pt-20 sm:px-10 lg:px-20">
        <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={sectionTransition} className="mx-auto max-w-5xl text-center">
          <span className="mb-6 inline-block rounded-full border border-starlight/30 bg-starlight/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-starlight">
            New novel launch
          </span>
          <h1 className="mt-4 text-5xl font-display font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Beneath the Moonlit Veil
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            A spellbound tale of love, courage, and friendship where every heart must learn to shine in the darkness.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#book-cover" className="rounded-full bg-aurum px-8 py-3 text-sm font-semibold text-midnight shadow-glow transition hover:bg-yellow-400">
              View Book Cover
            </a>
            <a href="/world-map" className="rounded-full border border-starlight/40 px-8 py-3 text-sm font-semibold text-starlight transition hover:bg-white/10">
              Explore World Map
            </a>
          </div>
        </motion.div>
      </section>

      {/* Book Cover Section */}
      <motion.section id="book-cover" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeIn} transition={sectionTransition} className="relative border-t border-white/10 px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Coming Summer 2026</p>
              <h2 className="text-4xl font-display font-semibold text-white sm:text-5xl">
                A captivating cover that whispers of magic and adventure.
              </h2>
              <p className="text-base leading-8 text-slate-300">
                The cover art of "Beneath the Moonlit Veil" captures the essence of Aravelle—a world where moonlight touches ancient forests, where courage blooms in darkness, and where every heart can find its magic.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row pt-4">
                <button className="rounded-full bg-aurum px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-yellow-400">
                  Pre-order Now
                </button>
                <button className="rounded-full border border-starlight/40 px-6 py-3 text-sm font-semibold text-starlight transition hover:bg-white/10">
                  Add to Wishlist
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <BookCover />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={fadeIn} transition={sectionTransition} className="relative border-t border-white/10 px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="space-y-6 lg:w-1/2">
            <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">About the world</p>
            <h2 className="text-4xl font-display font-semibold text-white sm:text-5xl">
              A realm where hidden magic blooms in the hum of twilight.
            </h2>
            <p className="text-base leading-8 text-slate-300">
              In the enchanted city of Aravelle, glowing lanterns whisper secrets and ancient forests guard the fragile bond between light and shadow. Here, young hearts are drawn to a destiny shaped by friendship, daring journeys, and the irresistible pull of forgotten wonders.
            </p>
            <a href="/world-map" className="inline-block rounded-full border border-starlight/40 px-6 py-3 text-sm font-semibold text-starlight transition hover:bg-white/10">
              Explore the Interactive Map →
            </a>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow lg:w-1/2">
            <div className="absolute -right-10 top-4 h-32 w-32 rounded-full bg-aurum/15 blur-3xl" />
            <div className="absolute -left-10 bottom-10 h-28 w-28 rounded-full bg-starlight/10 blur-3xl" />
            <div className="space-y-4">
              <p className="text-lg leading-8 text-slate-100">
                Ancient libraries hold forgotten spells, moonlit rivers carry whispered promises, and every choice reveals the courage that lives inside ordinary hearts.
              </p>
              <p className="text-lg leading-8 text-slate-100">
                The book invites readers into an emotional adventure where love shapes the magic itself.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="characters" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn} transition={sectionTransition} className="relative px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Main characters</p>
            <h2 className="mt-4 text-4xl font-display font-semibold text-white sm:text-5xl">
              Heroes with tender hearts and restless souls.
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: 'Elowen',
                role: 'Dreambound seeker',
                detail: 'A brave young apprentice whose magic awakens through compassion and resolve.',
              },
              {
                name: 'Caius',
                role: 'Guardian of the moon gate',
                detail: 'A loyal friend willing to cross the threshold between worlds for those he loves.',
              },
              {
                name: 'Sera',
                role: 'Warden of stories',
                detail: 'A storyteller with a gentle grace and an unbreakable belief in wonder.',
              },
            ].map((character) => (
              <div key={character.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-sm">
                <span className="text-sm uppercase tracking-[0.35em] text-starlight/70">{character.role}</span>
                <h3 className="mt-4 text-2xl font-semibold text-white">{character.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{character.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section id="magic" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn} transition={sectionTransition} className="relative border-t border-white/10 px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Magic system</p>
              <h2 className="mt-4 text-4xl font-display font-semibold text-white sm:text-5xl">
                Light, memory, and emotion weave the true magic.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-300">
                The magic of Aravelle listens to feelings. Courage sparks luminous protection, love gently heals hidden wounds, and friendship reveals pathways through enchanted storms.
              </p>
              <ul className="mt-10 space-y-4 text-slate-200">
                <li className="flex gap-3 text-sm leading-7">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-aurum" />
                  Light Weaving: summon starlight to guard against shadowed fears.
                </li>
                <li className="flex gap-3 text-sm leading-7">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-starlight" />
                  Echo of Hearts: magic shaped by honesty and compassion.
                </li>
                <li className="flex gap-3 text-sm leading-7">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-white" />
                  Hidden Runes: ancient symbols that only reveal themselves to trust.
                </li>
              </ul>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-sm">
              <div className="space-y-6">
                <div className="rounded-3xl bg-gradient-to-br from-white/10 via-transparent to-white/5 p-6">
                  <h3 className="text-xl font-semibold text-white">The Moonlit Veil</h3>
                  <p className="mt-4 text-slate-300 leading-7">
                    A shimmering veil between worlds that responds to the true intent of its travelers.
                  </p>
                </div>
                <div className="rounded-3xl bg-white/5 p-6">
                  <h3 className="text-xl font-semibold text-white">Adventure & discovery</h3>
                  <p className="mt-4 text-slate-300 leading-7">
                    Every spell is a choice, and every choice is a step closer to who they were always meant to become.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="trailer" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn} transition={sectionTransition} className="relative px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Book trailer</p>
          <h2 className="mt-4 text-4xl font-display font-semibold text-white sm:text-5xl">
            A cinematic glimpse into the adventure ahead.
          </h2>
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-glow">
            <div className="aspect-video bg-[radial-gradient(circle_at_center,_rgba(240,201,107,0.18),_transparent_45%)] p-8 sm:p-12">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-[#081a2b] p-8 text-left">
                <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm text-starlight">
                  <span className="h-2 w-2 rounded-full bg-aurum" />
                  Coming soon
                </div>
                <h3 className="text-3xl font-semibold text-white">A tender journey through moonlit forests and unspoken promises.</h3>
                <p className="mt-4 max-w-2xl text-slate-300 leading-7">Feel the pulse of the novel through shimmering visions, hidden spells, and a promise that courage will light the way.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="newsletter" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn} transition={sectionTransition} className="relative border-t border-white/10 px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-md">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Newsletter</p>
              <h2 className="mt-4 text-4xl font-display font-semibold text-white">Join the circle of dreamers.</h2>
              <p className="mt-4 text-slate-300 leading-7">Be the first to receive exclusive excerpts, release updates, and behind-the-scenes spells from the world of Aravelle.</p>
            </div>
            <form className="space-y-4 text-left">
              <label className="block text-sm font-medium text-starlight/90">Email address</label>
              <input type="email" placeholder="you@example.com" className="w-full rounded-3xl border border-white/10 bg-[#0f1f3a] px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-aurum focus:ring-2 focus:ring-aurum/20" />
              <button type="submit" className="w-full rounded-full bg-aurum px-6 py-4 text-sm font-semibold text-midnight transition hover:bg-yellow-400">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </motion.section>

      <motion.section id="author" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn} transition={sectionTransition} className="relative px-6 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Author introduction</p>
              <h2 className="mt-4 text-4xl font-display font-semibold text-white sm:text-5xl">Meet the storyteller behind the veil.</h2>
              <p className="mt-6 text-base leading-8 text-slate-300">A writer inspired by whispered legends, heartfelt journeys, and the quiet magic that blooms when people dare to believe in themselves.</p>
              <p className="mt-6 text-base leading-8 text-slate-300">This book is an invitation to explore how courage and friendship can transform even the darkest corners of the heart.</p>
              <a href="/contact" className="mt-6 inline-block rounded-full border border-starlight/40 px-6 py-3 text-sm font-semibold text-starlight transition hover:bg-white/10">
                Get In Touch →
              </a>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-white/5 via-transparent to-white/10 p-10 text-center shadow-glow">
              <div className="mx-auto mb-6 h-40 w-40 rounded-full border border-white/10 bg-[#0c1b33] shadow-[inset_0_0_30px_rgba(168,209,255,0.15)]" />
              <p className="text-sm uppercase tracking-[0.35em] text-starlight/80">Author</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">Ava Larkspur</h3>
              <p className="mt-4 text-slate-300 leading-7">A modern fantasy author who writes with warmth, wonder, and the belief that every story can light a path.</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.footer initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeIn} transition={sectionTransition} className="border-t border-white/10 px-6 py-12 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-white">Explore</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li><a href="/" className="hover:text-white transition">Home</a></li>
                <li><a href="/world-map" className="hover:text-white transition">World Map</a></li>
                <li><a href="#characters" className="hover:text-white transition">Characters</a></li>
                <li><a href="#magic" className="hover:text-white transition">Magic System</a></li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Connect</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">Twitter / X</a></li>
                <li><a href="#" className="hover:text-white transition">Newsletter</a></li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Info</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition">About the Book</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-xs text-slate-500">© 2026 Beneath the Moonlit Veil. All magic reserved. A novel by Ava Larkspur.</p>
          </div>
        </div>
      </motion.footer>
    </main>
  );
}
