import { useState } from 'react';
import { domain } from '../lib/domain';
import { Mail, Twitter, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Wire up to your email/form backend (e.g. Resend, Formspree, Supabase Edge Function)
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 px-4 py-20">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            Contact
          </span>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Get in Touch</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>

        {/* Email */}
        <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl px-5 py-4 mb-8 border border-blue-100 dark:border-blue-800">
          <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">Email us directly</p>
            <a
              href={`mailto:${domain.supportEmail}`}
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              {domain.supportEmail}
            </a>
          </div>
        </div>

        {/* Form */}
        {submitted ? (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
            <div className="text-4xl mb-3">✅</div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Message sent!</h2>
            <p className="text-gray-500 dark:text-gray-400">
              We typically respond within 1–2 business days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition-colors duration-200 shadow-md"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
            <p className="text-xs text-center text-gray-400 dark:text-gray-500">
              We typically respond within 1–2 business days.
            </p>
          </form>
        )}

        {/* Social */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Find us on</p>
          <div className="flex justify-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
            >
              <Twitter className="w-4 h-4" /> Twitter / X
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
