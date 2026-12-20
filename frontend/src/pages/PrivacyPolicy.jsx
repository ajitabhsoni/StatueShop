export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto p-6 text-white">
      <h1 className="text-3xl font-serif text-amber-400 mb-2">Privacy Policy, Terms & Policies</h1>
      <p className="text-sm text-gray-400 mb-8">
        Last updated: {new Date().toLocaleDateString("en-IN")}
      </p>

      <div className="space-y-8 text-gray-300 text-sm leading-relaxed">
        {/* Business Info */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">1. Business Information</h2>
          <p>
            Shiv Statues is owned and operated by <strong>Ajitabh Kamlesh Soni</strong>, located at
            Kandivali East, Mumbai, Maharashtra - 400101, India. We sell handcrafted Radium Shiva idols.
          </p>
        </section>

        {/* Privacy */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">2. Privacy Policy</h2>
          <p>
            We collect your name, email, phone number, shipping address, and payment details only to process
            your orders and provide customer support. We do not sell or share your personal data with third
            parties, except for payment processing and delivery partners.
          </p>
          <p className="mt-2">
            Online payments are processed securely through Cashfree Payment Gateway. We do not store your
            card or UPI details. Basic cookies/localStorage are used to keep your cart and login session active.
          </p>
        </section>

        {/* Terms */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">3. Terms & Conditions</h2>
          <p>
            By using this website, you agree to our terms. All products are handcrafted, so slight variations
            in color or finish are possible. Prices are listed in INR. We reserve the right to update prices
            or product availability without prior notice. Confirmed orders will not be affected by price changes.
          </p>
        </section>

        {/* Refund & Cancellation */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">4. Refund & Cancellation Policy</h2>
          <p>
            Orders can be cancelled before shipping. Once shipped, cancellation is not possible. If you receive
            a damaged or incorrect product, please contact us within 48 hours of delivery with an unboxing video.
            Approved refunds are processed within 5–7 business days to the original payment method.
          </p>
        </section>

        {/* Shipping */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">5. Shipping Policy</h2>
          <p>
            We ship across India. Orders are usually dispatched within 2–3 business days and delivered within
            5–7 business days (remote areas may take longer). Shipping charges, if applicable, are shown at checkout.
            Tracking details will be shared after dispatch.
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">6. Contact</h2>
          <p>
            For any privacy, refund, or order-related queries, contact:<br />
            <strong>Ajitabh Kamlesh Soni</strong><br />
            Kandivali East, Mumbai, Maharashtra - 400101, India<br />
            Email: <a href="mailto:rkajitabhsoni@example.com" className="text-amber-400 underline">rkajitabhsoni@example.com</a><br />
            Phone: +91-8850749603
          </p>
        </section>
      </div>
    </div>
  );
}