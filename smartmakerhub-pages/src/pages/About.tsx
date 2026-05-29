import { Link } from 'react-router-dom';
import { Lightbulb, TrendingUp, Heart } from 'lucide-react';

const beliefs = [
  {
    icon: <Lightbulb className="w-6 h-6 text-blue-500" />,
    title: 'Creators deserve simple tools',
    desc: "Complex dashboards built for accountants have no place in a creator's workflow. We keep things human.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-blue-500" />,
    title: 'Financial clarity drives better decisions',
    desc: 'When you know exactly where your money comes from, you can double down on what works.',
  },
  {
    icon: <Heart className="w-6 h-6 text-blue-500" />,
    title: "Free doesn't mean low quality",
    desc: "We built this because we needed it ourselves. The quality bar is set by what we'd actually use.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="pt-20 pb-16 px-4 text-center">
        <span className="inline-block bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Our Story
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 max-w-3xl mx-auto leading-tight">
          Built for creators, <span className="text-blue-500">by a creator</span>
        </h1>
      </section>

      {/* Story */}
      <section className="px-4 pb-20 max-w-2xl mx-auto">
        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            "I built SmartMaker Hub because I couldn't find a simple, affordable way to track my
            digital product sales and affiliate income in one place. Spreadsheets were messy.
            Analytics platforms were expensive. So I built exactly what I needed — and made it
            free for everyone."
          </p>
          <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
              N
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Neyo</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Founder — Cambridge, England</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-4 pb-20 text-center max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
        <p className="text-xl text-gray-500 dark:text-gray-400 italic leading-relaxed">
          "To give every digital creator financial clarity — so they can focus on creating, not counting."
        </p>
      </section>

      {/* Beliefs */}
      <section className="px-4 pb-20 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-10">What We Believe</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {beliefs.map((b) => (
            <div key={b.title} className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 text-center">
              <div className="flex justify-center mb-3">{b.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{b.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 text-center">
        <Link
          to="/auth"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors duration-200 shadow-md"
        >
          Join SmartMaker Hub — it's free
        </Link>
      </section>
    </main>
  );
}
