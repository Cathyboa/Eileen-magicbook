'use client';

import { motion } from 'framer-motion';

export default function BookCover() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-sm"
    >
      {/* Book Cover */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-aurum/20 via-midnight to-starlight/10 p-1 shadow-glow">
        {/* Glow effect */}
        <div className="absolute -right-32 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-aurum/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-48 w-48 rounded-full bg-starlight/10 blur-3xl" />

        {/* Cover content */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-b from-midnight/95 via-midnight to-midnight/90 p-8 text-center">
          {/* Decorative elements */}
          <div className="absolute top-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-aurum to-transparent opacity-40" />
          <div className="absolute bottom-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-starlight to-transparent opacity-40" />

          {/* Cover text */}
          <div className="flex h-full flex-col items-center justify-center space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-starlight/70">A new novel</p>
              <h2 className="text-5xl font-display font-bold leading-tight text-white">
                Beneath
                <br />
                the Moonlit
                <br />
                Veil
              </h2>
            </div>

            {/* Decorative stars */}
            <div className="flex gap-3">
              <span className="text-xl text-aurum">✦</span>
              <span className="text-xl text-starlight">✦</span>
              <span className="text-xl text-aurum">✦</span>
            </div>

            <p className="max-w-xs text-sm leading-6 text-slate-300">
              A tale of courage, friendship, and the magic that blooms in darkness.
            </p>

            <div className="space-y-2 text-xs text-slate-400">
              <p>By Ava Larkspur</p>
              <p>Coming Summer 2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3D perspective effect on hover */}
      <style jsx>{`
        @media (hover: hover) {
          div:hover {
            transform: perspective(1200px) rotateY(-5deg) rotateX(2deg);
            transition: transform 0.6s ease-out;
          }
        }
      `}</style>
    </motion.div>
  );
}
