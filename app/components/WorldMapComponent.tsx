'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Location {
  id: string;
  name: string;
  description: string;
  x: number;
  y: number;
  color: string;
}

const locations: Location[] = [
  {
    id: 'aravelle',
    name: 'Aravelle',
    description: 'The Enchanted City where glowing lanterns whisper ancient secrets and magic flows through crystalline streams.',
    x: 50,
    y: 45,
    color: 'bg-aurum',
  },
  {
    id: 'moonwood',
    name: 'Moonwood Forest',
    description: 'An ancient forest where moonlight pools in silver glades. Home to creatures of wonder and forgotten spells.',
    x: 35,
    y: 30,
    color: 'bg-starlight',
  },
  {
    id: 'starfall',
    name: 'Starfall Heights',
    description: 'Towering mountains where stars seem to fall from the sky, touching ancient peaks with their celestial light.',
    x: 70,
    y: 25,
    color: 'bg-starlight',
  },
  {
    id: 'whisper',
    name: 'Whisper Marshes',
    description: 'Mystical wetlands where spirits speak in hushed tones and will-o-wisps guide lost travelers toward hope.',
    x: 25,
    y: 60,
    color: 'bg-aurum',
  },
  {
    id: 'vault',
    name: 'Eternal Vault',
    description: 'Hidden deep underground, this repository holds the oldest magic and wisest relics of the realm.',
    x: 60,
    y: 70,
    color: 'bg-white',
  },
];

export default function WorldMapComponent() {
  const [activeLocation, setActiveLocation] = useState<string | null>(locations[0].id);

  return (
    <div className="space-y-8">
      {/* Interactive Map */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-midnight/80 via-midnight to-starlight/5 p-8 shadow-glow"
      >
        {/* Map background with grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(168, 209, 255, 0.05) 25%, rgba(168, 209, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(168, 209, 255, 0.05) 75%, rgba(168, 209, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(168, 209, 255, 0.05) 25%, rgba(168, 209, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(168, 209, 255, 0.05) 75%, rgba(168, 209, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px',
        }} />

        {/* Map container */}
        <svg
          viewBox="0 0 100 100"
          className="relative z-10 aspect-video w-full"
          style={{ filter: 'drop-shadow(0 0 20px rgba(168, 209, 255, 0.15))' }}
        >
          {/* Decorative paths between locations */}
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(240, 201, 107, 0.3)" />
              <stop offset="100%" stopColor="rgba(168, 209, 255, 0.3)" />
            </linearGradient>
          </defs>

          {/* Connection lines */}
          {[
            [50, 45, 35, 30],
            [50, 45, 70, 25],
            [50, 45, 25, 60],
            [50, 45, 60, 70],
          ].map((line, i) => (
            <line
              key={i}
              x1={line[0]}
              y1={line[1]}
              x2={line[2]}
              y2={line[3]}
              stroke="url(#pathGradient)"
              strokeWidth="0.5"
              opacity="0.6"
            />
          ))}

          {/* Location markers */}
          {locations.map((loc) => (
            <motion.g
              key={loc.id}
              onMouseEnter={() => setActiveLocation(loc.id)}
              onClick={() => setActiveLocation(loc.id)}
              className="cursor-pointer"
              whileHover={{ scale: 1.3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {/* Outer ring */}
              <circle
                cx={loc.x}
                cy={loc.y}
                r="2.5"
                fill="none"
                stroke={loc.color === 'bg-aurum' ? '#f0c96b' : loc.color === 'bg-starlight' ? '#a8d1ff' : '#ffffff'}
                strokeWidth="0.3"
                opacity={activeLocation === loc.id ? 1 : 0.5}
              />
              {/* Center dot */}
              <circle
                cx={loc.x}
                cy={loc.y}
                r="1.2"
                fill={loc.color === 'bg-aurum' ? '#f0c96b' : loc.color === 'bg-starlight' ? '#a8d1ff' : '#ffffff'}
                opacity={activeLocation === loc.id ? 1 : 0.6}
              />
              {/* Glow */}
              <circle
                cx={loc.x}
                cy={loc.y}
                r="3"
                fill="none"
                stroke={loc.color === 'bg-aurum' ? '#f0c96b' : loc.color === 'bg-starlight' ? '#a8d1ff' : '#ffffff'}
                strokeWidth="0.1"
                opacity={activeLocation === loc.id ? 0.4 : 0}
                style={{
                  animation: activeLocation === loc.id ? 'pulse-ring 1.5s ease-out infinite' : 'none',
                }}
              />
            </motion.g>
          ))}
        </svg>

        {/* Pulsing animation */}
        <style jsx>{`
          @keyframes pulse-ring {
            0% {
              r: 3px;
              opacity: 0.4;
            }
            100% {
              r: 8px;
              opacity: 0;
            }
          }
        `}</style>
      </motion.div>

      {/* Location Details */}
      {activeLocation && (
        <motion.div
          key={activeLocation}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {locations.map((loc) => (
            <motion.div
              key={loc.id}
              onClick={() => setActiveLocation(loc.id)}
              className={`cursor-pointer overflow-hidden rounded-2xl border transition ${
                activeLocation === loc.id
                  ? 'border-white/30 bg-white/10'
                  : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
              }`}
            >
              <div className="p-6">
                <div className={`mb-3 inline-block h-2 w-2 rounded-full ${loc.color}`} />
                <h3 className="text-xl font-semibold text-white">{loc.name}</h3>
                {activeLocation === loc.id && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 text-sm leading-6 text-slate-300"
                  >
                    {loc.description}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
