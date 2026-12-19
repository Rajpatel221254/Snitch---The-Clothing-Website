import { useState } from "react";
import { useNavigate } from "react-router";

const CONTACT_ITEMS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="22,6 12,13 2,6"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "Email Us",
    value: "support@snitch.in",
    sub: "We reply within 24 hours",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "Call Us",
    value: "+91 98765 43210",
    sub: "Mon–Sat, 10am–7pm IST",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
          stroke="#FFD700"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="3" stroke="#FFD700" strokeWidth="1.8" />
      </svg>
    ),
    label: "Our Studio",
    value: "Mumbai, Maharashtra",
    sub: "By appointment only",
  },
];

const TOPICS = [
  "Order Issue",
  "Returns & Refunds",
  "Product Query",
  "Wholesale",
  "Collaboration",
  "Other",
];

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // TODO: await api.post("/contact", form)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div
      className="min-h-screen bg-[#0f0f0f] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        .contact-input { transition: border-color 0.15s; }
        .contact-input:focus { border-color: rgba(255,215,0,0.4) !important; outline: none; }
        .contact-input::placeholder { color: rgba(255,255,255,0.18); }
        .topic-btn { transition: all 0.15s; }
        .topic-btn:hover { border-color: rgba(255,215,0,0.3) !important; color: rgba(255,215,0,0.7) !important; }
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

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        {/* Header */}
        <div className="mb-12">
          <p className="text-[10px] text-white/20 uppercase tracking-widest mb-3">
            Get in Touch
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            We're Here
            <br />
            <span className="text-[#FFD700]">For You.</span>
          </h1>
          <p className="text-sm text-white/35 max-w-md leading-relaxed">
            Whether it's an order issue, a collab idea, or just a question — we
            read every message and reply fast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — contact info */}
          <div className="lg:col-span-2 space-y-4">
            {CONTACT_ITEMS.map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-4 bg-[#111] border border-[#1a1a1a] rounded-xl p-5"
              >
                <div className="mt-0.5 shrink-0">{c.icon}</div>
                <div>
                  <p className="text-[10px] text-white/25 uppercase tracking-widest mb-0.5">
                    {c.label}
                  </p>
                  <p className="text-sm font-semibold text-white/80">
                    {c.value}
                  </p>
                  <p className="text-[11px] text-white/30 mt-0.5">{c.sub}</p>
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-5">
              <p className="text-[10px] text-white/25 uppercase tracking-widest mb-3">
                Follow Us
              </p>
              <div className="flex gap-3">
                {["Instagram", "Twitter", "WhatsApp"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="px-3 py-2 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[11px] text-white/40 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 bg-[#111] border border-[#1a1a1a] rounded-2xl px-8">
                <div className="w-14 h-14 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 flex items-center justify-center mb-5">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 11L12 14L22 4"
                      stroke="#FFD700"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 12V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H16"
                      stroke="#FFD700"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-extrabold mb-2">
                  Message Received!
                </h3>
                <p className="text-sm text-white/35 mb-6 max-w-xs">
                  Thanks for reaching out. We'll get back to you within 24
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", topic: "", message: "" });
                  }}
                  className="text-[11px] text-[#FFD700]/60 hover:text-[#FFD700] transition-colors uppercase tracking-widest"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#111] border border-[#1a1a1a] rounded-2xl p-7 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] text-white/30 uppercase tracking-widest mb-2">
                      Name *
                    </label>
                    <input
                      required
                      className="contact-input w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-lg px-4 py-3 text-sm text-white"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/30 uppercase tracking-widest mb-2">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      className="contact-input w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-lg px-4 py-3 text-sm text-white"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-white/30 uppercase tracking-widest mb-2">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => set("topic", t)}
                        className={`topic-btn px-3 py-1.5 rounded-lg text-[11px] border transition-all
                          ${
                            form.topic === t
                              ? "border-[#FFD700]/50 text-[#FFD700] bg-[#FFD700]/8"
                              : "border-[#2a2a2a] text-white/35 bg-transparent"
                          }`}
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-white/30 uppercase tracking-widest mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="contact-input w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-lg px-4 py-3 text-sm text-white resize-none"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                    placeholder="Tell us what's up..."
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3.5 rounded-[9px] text-[12px] font-bold uppercase tracking-widest border-none transition-all
                    ${loading ? "bg-[#FFD700]/40 text-[#0f0f0f]/40 cursor-not-allowed" : "bg-[#FFD700] hover:bg-[#e6c200] text-[#0f0f0f] cursor-pointer"}`}
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
