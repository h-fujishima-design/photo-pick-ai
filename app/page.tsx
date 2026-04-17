import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
        <span className="text-xl font-bold text-gray-900">PhotoPickAI</span>
        <div className="flex items-center gap-6">
          <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900">How it works</a>
          <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
          <Link
            href="/tool"
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
          >
            Try Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-8 pt-20 pb-16 text-center">
        <div className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
          Built for summer camps & youth programs
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Stop spending 2 hours<br />picking camp photos manually
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Upload your entire photo batch. AI scores each photo for smile quality,
          face clarity, and image sharpness — then picks the best balanced set in seconds.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/tool"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 shadow-md"
          >
            Try it free →
          </Link>
          <a href="#how-it-works" className="text-gray-500 hover:text-gray-700 text-sm font-medium">
            See how it works
          </a>
        </div>
        <p className="text-sm text-gray-400 mt-4">No account needed · Free to try</p>
      </section>

      {/* Social proof strip */}
      <section className="bg-gray-50 py-8 text-center">
        <p className="text-gray-500 text-sm font-medium uppercase tracking-wide mb-4">Solves real problems for</p>
        <div className="flex justify-center gap-10 text-gray-600 font-medium">
          <span>⛺ Summer Camps</span>
          <span>🏫 Schools</span>
          <span>🏕️ Youth Programs</span>
          <span>📷 Event Photographers</span>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="max-w-5xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-red-50 rounded-2xl p-8">
          <div className="text-3xl mb-4">😩</div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">The old way</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>✗ Staff manually review 300+ photos</li>
            <li>✗ 2+ hours of clicking through each one</li>
            <li>✗ Forget to include some students</li>
            <li>✗ Miss blurry or bad expression photos</li>
            <li>✗ Everyone argues over which photos to use</li>
          </ul>
        </div>
        <div className="bg-green-50 rounded-2xl p-8">
          <div className="text-3xl mb-4">✅</div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">With PhotoPickAI</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>✓ Upload all photos at once</li>
            <li>✓ AI scores smiles, faces & sharpness</li>
            <li>✓ Best balanced set selected in seconds</li>
            <li>✓ Download selected photos instantly</li>
            <li>✓ Save 2 hours every event</li>
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", icon: "⬆️", title: "Upload your photos", desc: "Drag and drop your entire photo batch — JPG, PNG, or WEBP." },
              { step: "2", icon: "🤖", title: "AI analyzes each photo", desc: "Our AI scores every photo on smile quality, face count, and sharpness." },
              { step: "3", icon: "⬇️", title: "Download the best set", desc: "Get a curated selection with every student represented." },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-2">Step {item.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-4xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Simple pricing</h2>
        <p className="text-gray-500 text-center mb-12">Pay per event, or save with an annual plan</p>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Per event */}
          <div className="border border-gray-200 rounded-2xl p-8">
            <h3 className="font-bold text-gray-900 text-lg mb-1">Per Event</h3>
            <p className="text-gray-400 text-sm mb-6">Perfect for one-time use</p>
            <div className="text-4xl font-extrabold text-gray-900 mb-6">
              $49 <span className="text-lg font-normal text-gray-400">/ event</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-600 mb-8">
              <li>✓ Up to 500 photos per batch</li>
              <li>✓ AI scoring & selection</li>
              <li>✓ Download selected photos</li>
              <li>✓ No subscription needed</li>
            </ul>
            <Link href="/tool" className="block text-center border border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-blue-50">
              Get started
            </Link>
          </div>
          {/* Annual */}
          <div className="bg-blue-600 rounded-2xl p-8 text-white relative">
            <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">
              BEST VALUE
            </div>
            <h3 className="font-bold text-lg mb-1">Annual Plan</h3>
            <p className="text-blue-200 text-sm mb-6">For camps with multiple events</p>
            <div className="text-4xl font-extrabold mb-6">
              $299 <span className="text-lg font-normal text-blue-200">/ year</span>
            </div>
            <ul className="space-y-2 text-sm text-blue-100 mb-8">
              <li>✓ Unlimited events</li>
              <li>✓ Up to 500 photos per batch</li>
              <li>✓ Priority support</li>
              <li>✓ Save $289 vs per-event</li>
            </ul>
            <Link href="/tool" className="block text-center bg-white text-blue-700 px-6 py-3 rounded-xl font-medium hover:bg-blue-50">
              Start free trial
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to save 2 hours at your next event?</h2>
        <p className="text-blue-200 mb-8">No account required. Try it free right now.</p>
        <Link
          href="/tool"
          className="bg-white text-blue-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 inline-block"
        >
          Try PhotoPickAI free →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        <p>© 2026 Ringo Innovations · <a href="mailto:ringo144516@gmail.com" className="hover:text-gray-600">Contact</a></p>
      </footer>
    </div>
  );
}
