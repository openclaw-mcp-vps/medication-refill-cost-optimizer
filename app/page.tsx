export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full mb-6">
          Prescription Price Tracker
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find the Cheapest Pharmacy for Your{" "}
          <span className="text-[#58a6ff]">Prescription Refills</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-8">
          Compare real-time prices across local and online pharmacies, track price changes, and get alerts when it&apos;s the perfect time to refill and save.
        </p>
        <a
          href={checkoutUrl}
          className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-200"
        >
          Start Saving – $7/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No hidden fees.</p>
      </section>

      {/* Pricing */}
      <section className="flex justify-center px-4 pb-24">
        <div className="border border-[#30363d] rounded-2xl bg-[#161b22] p-8 max-w-sm w-full text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stop overpaying</p>
          <div className="flex items-end justify-center gap-1 mb-6">
            <span className="text-5xl font-extrabold text-white">$7</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Compare prices across 50+ pharmacies",
              "Real-time price alerts via email",
              "Optimal refill timing suggestions",
              "Track up to 20 medications",
              "GoodRx & manufacturer coupon integration",
              "90-day price history charts"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does the price comparison work?</h3>
            <p className="text-[#8b949e] text-sm">We pull real-time pricing data from major pharmacy chains, independent pharmacies, and online mail-order services. Enter your medication name and dosage, and we instantly show you the lowest prices near you and online.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">When will I get refill timing alerts?</h3>
            <p className="text-[#8b949e] text-sm">We monitor price trends and notify you by email when a significant price drop occurs at a pharmacy, or when your refill window opens and a cheaper option is available — so you never miss a savings opportunity.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Is my health information kept private?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. We only store medication names and dosages you voluntarily enter. We never sell your data, share it with insurers, or use it for advertising. Your privacy is our top priority.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} MedRefill Optimizer. All rights reserved.
      </footer>
    </main>
  );
}
