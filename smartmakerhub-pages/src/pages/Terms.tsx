import { domain } from '../lib/domain';

export default function Terms() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 px-4 py-20">
      <div className="max-w-3xl mx-auto prose prose-gray dark:prose-invert">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-10">Last updated: 20 April 2026</p>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">1. Acceptance of Terms</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            By accessing or using SmartMaker Hub ("Service", "we", "us", "our") at {domain.termsUrl}, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. Description of Service</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            SmartMaker Hub is a free dashboard for digital creators to track affiliate earnings, digital product sales, expenses, and revenue forecasts. The Service is provided free of charge. We reserve the right to introduce optional premium features in the future.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. User Accounts and Responsibilities</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
            You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to:
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
            <li>Provide accurate and complete registration information</li>
            <li>Keep your password secure and notify us immediately of any unauthorised use</li>
            <li>Not share your account with third parties</li>
            <li>Be at least 18 years of age or have parental consent</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">4. Acceptable Use Policy</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-3">You agree not to use the Service to:</p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
            <li>Violate any applicable laws or regulations</li>
            <li>Transmit any harmful, offensive, or unlawful content</li>
            <li>Attempt to gain unauthorised access to our systems</li>
            <li>Reverse engineer or copy any part of the Service</li>
            <li>Use the Service for any fraudulent or deceptive purpose</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">5. Intellectual Property</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            All content, features, and functionality of the Service — including but not limited to design, code, text, graphics, and logos — are owned by SmartMaker Hub and protected by applicable intellectual property laws. You may not copy, reproduce, or distribute any part of the Service without our express written permission.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">6. Disclaimers and Limitation of Liability</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
            The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or free of viruses.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            To the fullest extent permitted by law, SmartMaker Hub shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service. Our total liability to you shall not exceed £100.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">7. Privacy</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Your use of the Service is also governed by our <a href="/privacy-policy" className="text-blue-500 hover:underline">Privacy Policy</a>, which is incorporated into these Terms by reference. By using the Service, you consent to the collection and use of information as described in the Privacy Policy.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">8. Termination</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            We reserve the right to suspend or terminate your account at any time, with or without notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties. You may delete your account at any time from within the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">9. Changes to Terms</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            We may update these Terms from time to time. We will notify users of material changes by updating the date at the top of this page. Continued use of the Service after changes constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">10. Governing Law</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            These Terms shall be governed by and construed in accordance with the laws of England and Wales. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">11. Contact</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            If you have any questions about these Terms, please contact us at:{' '}
            <a href={`mailto:${domain.supportEmail}`} className="text-blue-500 hover:underline">
              {domain.supportEmail}
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
