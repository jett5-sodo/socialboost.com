import { useState } from 'react'

export default function SocialGrowthSite() {
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 via-purple-600/20 to-blue-600/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Grow Your <span className="text-pink-500">Instagram</span>
            <br />
            With Real Followers
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            Organic social media growth services for creators, brands, and influencers.
            Reach real people and build real engagement.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-gray-400 w-72"
            />
            <button className="bg-pink-600 hover:bg-pink-500 transition px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl">
              Get Started
            </button>

            <button className="border border-white/20 hover:bg-white/10 transition px-8 py-4 rounded-2xl text-lg font-bold">
              View Plans
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Real Audience',
            text: 'Reach real users interested in your content and niche.'
          },
          {
            title: 'Fast Growth',
            text: 'Boost your visibility with smart promotion strategies.'
          },
          {
            title: '24/7 Support',
            text: 'Get help anytime from our growth support team.'
          }
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:scale-105 transition"
          >
            <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
            <p className="text-gray-300">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="bg-white/5 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-12">Pricing Plans</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '$19',
                features: ['Organic Promotion', 'Basic Analytics', 'Email Support']
              },
              {
                name: 'Pro',
                price: '$49',
                features: ['Advanced Promotion', 'Growth Strategy', 'Priority Support']
              },
              {
                name: 'Elite',
                price: '$99',
                features: ['Influencer Outreach', 'Premium Analytics', 'Dedicated Manager']
              }
            ].map((plan, index) => (
              <div
                key={index}
                className="bg-black border border-pink-500/30 rounded-3xl p-8 shadow-2xl"
              >
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <div className="text-5xl font-black mt-4">{plan.price}</div>

                <ul className="mt-8 space-y-3 text-gray-300">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>

                <button
                  onClick={() => alert('Connect Stripe checkout here')}
                  className="mt-8 w-full bg-pink-600 hover:bg-pink-500 transition py-3 rounded-2xl font-bold"
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-black text-center mb-14">
          What Creators Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            'My engagement doubled in one month.',
            'Super clean website and amazing support.',
            'Helped my brand reach a larger audience.'
          ].map((quote, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >
              <p className="text-gray-300 text-lg">“{quote}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center bg-gradient-to-r from-pink-600 to-purple-700">
        <h2 className="text-5xl font-black">Start Growing Today</h2>

        <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
          Build your audience with organic social media growth.
        </p>

        <button className="mt-8 bg-black hover:bg-gray-900 transition px-10 py-4 rounded-2xl text-lg font-bold shadow-2xl">
          Launch Your Growth
        </button>
      </section>

      {/* Footer */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-black">Contact Us</h2>

          <p className="text-gray-300 mt-4">
            Questions? Reach out and our support team will help you.
          </p>

          <form className="mt-8 grid gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-black border border-white/10 rounded-2xl px-5 py-4"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="bg-black border border-white/10 rounded-2xl px-5 py-4"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="bg-black border border-white/10 rounded-2xl px-5 py-4"
            />

            <button className="bg-pink-600 hover:bg-pink-500 transition py-4 rounded-2xl font-bold">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        © 2026 SocialBoost Agency. All rights reserved.
      </footer>
    </div>
  )
}
