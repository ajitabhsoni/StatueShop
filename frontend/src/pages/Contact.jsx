export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-white">
      <h1 className="text-3xl font-serif text-amber-400 mb-4">Contact Us</h1>
      <p className="text-gray-300 mb-6">
        For any questions, order inquiries, or feedback, please reach out to us. We typically respond within 24–48 hours.
      </p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 space-y-3 text-gray-300">
        <p><strong className="text-white">Business Name:</strong> Shiv Statues- KK Arts</p>
        <p><strong className="text-white">Owner:</strong> Ajitabh Kamlesh Soni</p>
        <p>
          <strong className="text-white">Email:</strong>{" "}
          <a href="mailto:rkajitabhsoni@example.com" className="text-amber-400 underline">
            rkajitabhsoni@example.com
          </a>
        </p>
        <p><strong className="text-white">Phone:</strong> +91-8850749603</p>
        <p><strong className="text-white">Address:</strong> Kandivali East, Mumbai, Maharashtra - 400101, India</p>
        <p><strong className="text-white">Business Hours:</strong> Monday to Saturday, 10:00 AM – 7:00 PM IST</p>
      </div>
    </div>
  );
}