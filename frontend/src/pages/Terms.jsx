export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto p-6 text-white">
      <h1 className="text-3xl font-serif text-amber-400 mb-4">Terms & Conditions</h1>
      <p className="text-sm text-gray-400 mb-6">Last updated: {new Date().toLocaleDateString("en-IN")}</p>

      <div className="space-y-5 text-gray-300 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">1. Business Details</h2>
          <p>Shiv Statues, owned by Ajitabh Soni, Kandivali East, Mumbai, Maharashtra - 400101, India.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">2. Products</h2>
          <p>Hum handcrafted Radium Shiva idols bechte hain. Product images aur descriptions approximate hain; handcrafted hone ki wajah se slight variations possible hain.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">3. Orders & Payment</h2>
          <p>Order place karne ke baad confirmation email/receipt milega. Online payment Cashfree ke through hota hai. COD available hai.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">4. Pricing</h2>
          <p>Saare prices INR me hain aur GST/include hain. Hum bina notice price change kar sakte hain, par confirmed orders pe apply nahi hoga.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">5. Liability</h2>
          <p>Product misuse ya delivery ke baad damage ke liye hum responsible nahi hain.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white mb-2">6. Contact</h2>
          <p>Kisi bhi sawaal ke liye: Ajitabh Soni, ajitabhsoni@example.com</p>
        </section>
      </div>
    </div>
  );
}