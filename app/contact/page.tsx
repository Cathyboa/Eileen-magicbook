import type { Metadata } from 'next';
import ContactForm from '../components/ContactForm';
import { motion } from 'framer-motion';

export const metadata: Metadata = {
  title: 'Get In Touch | Beneath the Moonlit Veil',
  description: 'Contact Ava Larkspur with questions, feedback, or collaboration inquiries about the Aravelle series.',
  openGraph: {
    title: 'Contact - Beneath the Moonlit Veil',
    description: 'Reach out to the author of the enchanting Aravelle fantasy series.',
    url: 'https://aravelle-novel.com/contact',
  },
};

export default function ContactPage() {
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
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-5xl font-display font-semibold tracking-tight text-white sm:text-6xl">
              Get In Touch
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Have questions about Aravelle? Want to collaborate or share your thoughts? I'd love to hear from you.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="mb-16 grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: '✉',
                title: 'Email',
                contact: 'hello@aravelle.com',
                desc: 'Direct message',
              },
              {
                icon: '📱',
                title: 'Social Media',
                contact: '@avabooks',
                desc: 'Instagram & Twitter',
              },
              {
                icon: '🌙',
                title: 'Newsletter',
                contact: 'Subscribe below',
                desc: 'Exclusive updates',
              },
            ].map((method) => (
              <div key={method.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-glow backdrop-blur-sm">
                <div className="mb-4 text-4xl">{method.icon}</div>
                <h3 className="text-xl font-semibold text-white">{method.title}</h3>
                <p className="mt-2 text-sm text-aurum">{method.contact}</p>
                <p className="mt-1 text-xs text-slate-400">{method.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-sm sm:p-12">
            <h2 className="mb-8 text-3xl font-semibold text-white">Send a Message</h2>
            <ContactForm />
          </div>

          {/* Additional Info */}
          <div className="mt-16 rounded-2xl border border-starlight/20 bg-starlight/5 p-8">
            <p className="text-center leading-8 text-slate-300">
              Whether you're a reader wanting to discuss the magic of Aravelle, a fellow author interested in collaboration, or a publisher curious about the series, I'm always happy to connect. Expected response time is 3-5 business days.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
