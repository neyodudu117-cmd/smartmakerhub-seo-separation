import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const features = [
  'Affiliate earnings tracking',
  'Digital product sales dashboard',
  'Revenue forecasting with AI insights',
  'Expense tracking',
  'Goal setting & progress tracking',
  'AI-powered financial insights (Gemini)',
  'Export reports',
  'Unlimited data',
];

const faqs = [
  {
    q: 'Is it really free?',
    a: 'Yes. SmartMaker Hub is completely free to use. No hidden fees, no trials, no credit card required.',
  },
  {
    q: 'Will it always be free?',
    a: "Our core features are free. We may introduce optional premium features in the future, but you'll always have access to everything you need to track your creator income.",
  },
  {
    q: 'Is my data safe?',
    a: 'Yes. Your data is encrypted and stored securely. We never sell your data. See our Privacy Policy for full details.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left text-gray-900 dark:text-white font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
}

export default function Pricing() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="pt-20 pb-12 px-4 text-center">
        <span className="inline-block bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Pricing
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Free for creators. Always.
        </p>
      </section>

      {/* Plan Card */}
      <section className="px-4 pb-20 flex justify-center">
        <div className="relative w-full max-w-md">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="bg-blue-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow">
              The Only Plan You Need
            </span>
          </div>
          <div className="bg-white dark:bg-gray-900 border-2 border-blue-500 rounded-2xl shadow-xl p-8 pt-10">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">FREE</h2>
              <div className="flex items-end justify-center gap-1">
                <span className="text-5xl font-extrabold text-gray-900 dark:text-white">£0</span>
                <span className="text-gray-500 dark:text-gray-400 mb-2">/ month</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">No credit card required</p>
            </div>
            <ul className="space-y-3 mb-8">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{f}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/auth"
              className="block w-full text-center bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200 shadow-md"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-24 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>
    </main>
  );
}
