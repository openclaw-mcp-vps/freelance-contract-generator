export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Legal Compliance for Freelancers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Generate Freelance Contracts{" "}
          <span className="text-[#58a6ff]">in 2 Minutes</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Answer a few questions about your project and get a legally compliant
          contract with jurisdiction-specific clauses, payment terms, and IP
          protection — ready to sign and export as PDF.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $9/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">
          Cancel anytime &middot; Instant access &middot; No credit card surprises
        </p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "Multi-step wizard",
            "Jurisdiction-specific clauses",
            "IP & NDA protection",
            "Payment terms",
            "PDF export",
            "Unlimited contracts"
          ].map((f) => (
            <span
              key={f}
              className="px-4 py-1.5 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]"
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">
            Pro Plan
          </p>
          <p className="text-5xl font-bold text-white mb-1">
            $9
            <span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </p>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to protect your work</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited contract generation",
              "10+ project type templates",
              "US, UK, EU, CA jurisdictions",
              "Built-in payment & late-fee clauses",
              "IP assignment & NDA sections",
              "One-click PDF download",
              "Email delivery to client"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Are the contracts legally binding?",
              a: "Yes. Our templates are drafted by legal professionals and include all essential clauses required for enforceability in the US, UK, EU, and Canada. Always review with a local attorney for high-value engagements."
            },
            {
              q: "Can I customize the contract after it's generated?",
              a: "Absolutely. Every generated contract is fully editable before you export it as a PDF or send it to your client for signature."
            },
            {
              q: "What project types are supported?",
              a: "We cover web development, design, consulting, copywriting, marketing, photography, video production, and more — with templates tailored to each discipline."
            }
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} FreelanceContract. All rights reserved.
      </footer>
    </main>
  );
}
