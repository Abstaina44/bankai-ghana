export default function Home() {
  const features = [
    ["💬", "AI Customer Support", "Instant answers to common banking questions, 24/7."],
    ["📱", "WhatsApp Integration", "Help customers directly through WhatsApp."],
    ["👨‍💼", "Human Escalation", "Connect customers to human support when needed."],
    ["🏦", "Bank Knowledge Base", "Bank-specific products, services and branch information."],
    ["📊", "Admin Dashboard", "Manage support content and monitor activity."],
    ["🔐", "Security First", "Privacy-focused and responsible AI practices."]
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="h-2 bg-gradient-to-r from-[#CE1126] via-[#FCD116] to-[#006B3F]"></div>
      <nav className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#006B3F] text-xl font-bold text-white">B</div>
            <span className="text-xl font-bold">BankAI <span className="text-[#CE1126]">Ghana</span></span>
          </div>
          <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#security">Security</a>
          </div>
          <a href="mailto:hello@bankai-ghana.com" className="rounded-lg bg-[#006B3F] px-5 py-3 text-sm font-semibold text-white">Contact us</a>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <div className="mb-6 inline-flex rounded-full bg-[#fff0d0] px-4 py-2 text-sm font-medium text-[#006B3F]">● AI-powered banking support</div>
          <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Banking support, <span className="text-[#006B3F]">reimagined</span> with AI.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Meet the intelligent customer service platform built for Ghanaian banks. Answer questions, support customers and connect people to assistance, 24/7.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="mailto:hello@bankai-ghana.com" className="rounded-lg bg-[#006B3F] px-7 py-4 font-semibold text-white">Request a demo →</a>
            <a href="#features" className="rounded-lg border border-slate-300 px-7 py-4 font-semibold">Explore features</a>
          </div>
          <p className="mt-8 text-sm text-slate-500">Built for Ghana. Designed for modern banking.</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-[#fffaf0] p-5 shadow-2xl md:p-8">
          <div className="rounded-2xl bg-white shadow-lg">
            <div className="flex items-center gap-3 border-b p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#006B3F] font-bold text-white">B</div>
              <div>
                <h3 className="font-bold">BankAI Assistant</h3>
                <p className="text-xs text-green-600">● Online · Ready to help</p>
              </div>
            </div>
            <div className="space-y-5 p-5">
              <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-slate-100 p-4 text-sm leading-6">Hello! 👋 Welcome to BankAI. How can I help you today?</div>
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-none bg-[#006B3F] p-4 text-sm leading-6 text-white">What documents do I need to open a bank account?</div>
              <div className="max-w-[90%] rounded-2xl rounded-tl-none bg-slate-100 p-4 text-sm leading-6">
                You may generally need:
                <ul className="mt-3 list-inside list-disc">
                  <li>A valid Ghana Card</li>
                  <li>Contact information</li>
                  <li>Proof of address, if required</li>
                </ul>
                Requirements vary by bank and account type.
              </div>
              <div className="rounded-xl border p-3 text-sm text-slate-400">Ask BankAI a question... <span className="float-right rounded-lg bg-[#006B3F] px-3 py-1 text-white">↑</span></div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400">Example conversation · Demonstration only</p>
        </div>
      </section>

      <section id="features" className="bg-[#fffaf0] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-semibold uppercase tracking-widest text-[#CE1126]">Our platform</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Everything your customers need.</h2>
            <p className="mt-4 text-slate-600">One intelligent platform for faster, simpler banking support.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map(([icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-5 text-3xl">{icon}</div>
                <h3 className="mb-3 text-xl font-bold">{title}</h3>
                <p className="leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Banking assistance in three steps.</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["01", "Customer asks", "A customer sends a question through the bank website or WhatsApp."],
              ["02", "AI responds", "BankAI uses approved bank information to provide an answer."],
              ["03", "Support continues", "Customers can be connected to a human support representative."]
            ].map(([number, title, description]) => (
              <div key={number}>
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#006B3F] text-xl font-bold text-white">{number}</div>
                <h3 className="mb-3 text-xl font-bold">{title}</h3>
                <p className="mx-auto max-w-sm leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="bg-[#006B3F] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mb-5 text-4xl">🔐</div>
          <h2 className="text-3xl font-bold md:text-4xl">Customer trust comes first.</h2>
          <p className="mt-5 leading-8 text-blue-100">
            BankAI is designed around responsible AI, privacy and secure information handling. The initial platform will not request customer PINs or passwords or initiate financial transactions.
          </p>
        </div>
      </section>

      <footer className="border-t px-6 py-8 text-center text-sm text-slate-500">
        ★ GHANA ★ 2026 BankAI Ghana. All rights reserved.
      </footer>
    </main>
  );
}
