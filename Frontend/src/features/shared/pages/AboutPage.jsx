import { useNavigate } from "react-router";

const TEAM = [
  { name: "Aryan Shah", role: "Founder & Creative Director", initials: "AS" },
  { name: "Priya Mehta", role: "Head of Design", initials: "PM" },
  { name: "Rohan Verma", role: "Head of Operations", initials: "RV" },
];

const VALUES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Unapologetic Quality",
    desc: "Every stitch, every fabric, every finish — held to a standard most brands skip.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#FFD700" strokeWidth="1.8" />
        <path
          d="M12 6v6l4 2"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Built to Last",
    desc: "We design for longevity, not trends. Snitch pieces are made to outlive seasons.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="7" r="4" stroke="#FFD700" strokeWidth="1.8" />
        <path
          d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Community First",
    desc: "Snitch is worn by people who refuse to blend in. You're not a customer — you're the brand.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Conscious Craft",
    desc: "Ethical sourcing, responsible production, and no shortcuts on sustainability.",
  },
];

const STATS = [
  { value: "2019", label: "Founded" },
  { value: "50K+", label: "Orders Shipped" },
  { value: "12", label: "Collections" },
  { value: "100%", label: "Authentic" },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-[#0f0f0f] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        .fade-section { animation: fadeUp 0.6s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .value-card { transition: border-color 0.2s, background 0.2s; }
        .value-card:hover { border-color: rgba(255,215,0,0.2) !important; background: rgba(255,215,0,0.03) !important; }
      `}</style>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0f0f0f]/90 backdrop-blur-xl border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <a
            href="/"
            className="text-lg font-extrabold text-[#FFD700] tracking-[8px] uppercase no-underline"
          >
            Snitch
          </a>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-[11px] text-white/40 hover:text-white/70 transition-colors uppercase tracking-widest"
          >
            ← Shop
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-14 fade-section">
        <p className="text-[10px] text-white/20 uppercase tracking-widest mb-4">
          Est. 2019 — India
        </p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl mb-6">
          Wear What You <span className="text-[#FFD700]">Actually</span> Mean.
        </h1>
        <p className="text-base text-white/40 max-w-xl leading-relaxed">
          Snitch was born out of frustration — frustration with fast fashion,
          hollow drops, and clothes that look good in a thumbnail but feel like
          cardboard by week two. We built something different.
        </p>
      </section>

      {/* Stats bar */}
      <section
        className="border-t border-b border-[#1a1a1a]"
        style={{ animationDelay: "0.1s" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl md:text-3xl font-extrabold text-[#FFD700]">
                {s.value}
              </p>
              <p className="text-[10px] text-white/25 uppercase tracking-widest mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section
        className="max-w-7xl mx-auto px-6 lg:px-10 py-14 fade-section"
        style={{ animationDelay: "0.15s" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[10px] text-white/20 uppercase tracking-widest mb-3">
              Our Story
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight mb-5">
              Started in a bedroom.
              <br />
              Built for the streets.
            </h2>
            <div className="space-y-4 text-sm text-white/45 leading-relaxed">
              <p>
                Snitch started in 2019 with a single hoodie drop and a shaky
                website. The first 50 units sold out in four hours — not because
                of ads, but because the people wearing it told their friends.
              </p>
              <p>
                That word-of-mouth is still how we grow today. No
                mega-influencers. No paid hype. Just clothes worth talking
                about.
              </p>
              <p>
                Every collection is designed in-house, produced in small
                batches, and quality-checked before it ever reaches you. If it's
                not good enough for us to wear, it doesn't ship.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Small batch drops", sub: "Never overproduced" },
              { label: "In-house design", sub: "Original every time" },
              { label: "Ethically made", sub: "Fair wages, clean factories" },
              { label: "No fakes, ever", sub: "Verified authentic" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#111] border border-[#1a1a1a] rounded-xl p-5"
              >
                <p className="text-sm font-semibold text-white/80 mb-1">
                  {item.label}
                </p>
                <p className="text-[11px] text-white/30">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="border-t border-[#1a1a1a] fade-section"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <p className="text-[10px] text-white/20 uppercase tracking-widest mb-2">
            What We Stand For
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight mb-8">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="value-card bg-[#111] border border-[#1a1a1a] rounded-2xl p-6"
              >
                <div className="mb-4">{v.icon}</div>
                <p className="text-sm font-bold text-white/90 mb-2">
                  {v.title}
                </p>
                <p className="text-[12px] text-white/35 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="border-t border-[#1a1a1a] fade-section"
        style={{ animationDelay: "0.25s" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <p className="text-[10px] text-white/20 uppercase tracking-widest mb-2">
            The People
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight mb-8">
            Behind the Brand
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl">
            {TEAM.map((t) => (
              <div
                key={t.name}
                className="flex flex-col items-center text-center gap-3 bg-[#111] border border-[#1a1a1a] rounded-2xl p-6"
              >
                <div className="w-14 h-14 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center">
                  <span className="text-sm font-bold text-[#FFD700]">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80">
                    {t.name}
                  </p>
                  <p className="text-[11px] text-white/30 mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold mb-1">
              Ready to wear Snitch?
            </h3>
            <p className="text-sm text-white/35">
              Browse the latest collection.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-8 py-3.5 bg-[#FFD700] hover:bg-[#e6c200] text-[#0f0f0f] text-[12px] font-bold uppercase tracking-widest rounded-[9px] border-none cursor-pointer transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
}
