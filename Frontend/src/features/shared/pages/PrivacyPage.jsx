import { useState } from "react";
import { useNavigate } from "react-router";

const SECTIONS = [
  {
    id: "collection",
    title: "Information We Collect",
    content: `When you shop on Snitch, we collect the information needed to process your order and improve your experience. This includes:

• Personal details: name, email address, phone number, and delivery address when you place an order or create an account.
• Payment information: we use third-party payment processors (Razorpay, UPI). We do not store your full card details on our servers.
• Browsing data: pages visited, products viewed, cart activity, and device information (browser type, IP address) to help us understand how our store performs.
• Communications: messages you send us via email or our contact form.

We only collect what we need. We don't buy or sell personal data lists.`,
  },
  {
    id: "use",
    title: "How We Use Your Information",
    content: `Your information is used to:

• Process, ship, and update you on your orders.
• Respond to your queries and support requests.
• Send order confirmations and delivery updates (these are transactional, not promotional).
• Improve our website, products, and customer experience.
• Send you marketing emails only if you've opted in — you can unsubscribe any time.
• Detect and prevent fraudulent transactions.

We will never sell your personal information to third parties for their own marketing purposes.`,
  },
  {
    id: "sharing",
    title: "Sharing Your Data",
    content: `We share your information only when necessary:

• Delivery partners: your name, address, and phone number are shared with our courier services to complete delivery.
• Payment processors: transaction data is handled by our payment partners under their own privacy policies.
• Service providers: we use trusted tools for email delivery, analytics, and cloud storage — all under data processing agreements.
• Legal obligations: we may disclose data if required by law, court order, or to protect rights and safety.

No data is sold or rented to advertisers or marketing agencies.`,
  },
  {
    id: "cookies",
    title: "Cookies",
    content: `We use cookies to make the site work and to understand usage:

• Essential cookies: required for the cart, checkout, and login to function. These cannot be disabled.
• Analytics cookies: help us understand traffic and product popularity (we use privacy-first analytics).
• Preference cookies: remember your settings like currency or size preferences.

You can manage or disable non-essential cookies in your browser settings. Disabling essential cookies may break checkout functionality.`,
  },
  {
    id: "rights",
    title: "Your Rights",
    content: `You have full control over your data:

• Access: request a copy of the personal data we hold about you.
• Correction: ask us to fix inaccurate or incomplete information.
• Deletion: request that we delete your account and associated data.
• Opt-out: unsubscribe from marketing emails at any time via the link in any email we send.
• Portability: request your data in a machine-readable format.

To exercise any of these rights, email us at privacy@snitch.in. We'll respond within 30 days.`,
  },
  {
    id: "security",
    title: "Data Security",
    content: `We take data security seriously:

• All data is transmitted over HTTPS/TLS encryption.
• Passwords are hashed and never stored in plain text.
• Access to customer data within our team is restricted on a need-to-know basis.
• We conduct regular security reviews of our systems and third-party integrations.

No system is 100% immune to breaches. In the unlikely event of a data breach affecting your information, we will notify you promptly in accordance with applicable laws.`,
  },
  {
    id: "retention",
    title: "How Long We Keep Data",
    content: `We retain your data only as long as needed:

• Order data is kept for 7 years for accounting and legal compliance.
• Account data is retained as long as your account is active. Deleting your account removes personal data within 30 days (except where legally required to retain).
• Analytics data is anonymised after 12 months.
• Support conversations are stored for 2 years.`,
  },
  {
    id: "contact",
    title: "Contact & Updates",
    content: `For any privacy-related questions, contact us at privacy@snitch.in.

This policy was last updated on May 2026. We may update it from time to time — significant changes will be communicated by email or via a notice on our website.

Snitch operates under Indian law. By using our website, you consent to the practices described in this policy.`,
  },
];

export default function PrivacyPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState("collection");

  return (
    <div
      className="min-h-screen bg-[#0f0f0f] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        .nav-item { transition: all 0.15s; }
        .nav-item:hover { color: rgba(255,255,255,0.7) !important; }
        .content-body { white-space: pre-line; }
      `}</style>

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

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="mb-10">
          <p className="text-[10px] text-white/20 uppercase tracking-widest mb-2">
            Legal
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-[11px] text-white/25">Last updated: May 2026</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar nav */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-1">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActive(s.id);
                    document
                      .getElementById(s.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`nav-item w-full text-left px-3 py-2.5 rounded-lg text-[12px] transition-all
                    ${
                      active === s.id
                        ? "bg-[#FFD700]/8 text-[#FFD700] border-l-2 border-[#FFD700]"
                        : "text-white/30 border-l-2 border-transparent"
                    }`}
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-10">
            <p className="text-sm text-white/40 leading-relaxed border-l-2 border-[#FFD700]/30 pl-4 py-1">
              At Snitch, your privacy matters. This policy explains what data we
              collect, how we use it, and the rights you have over it. Plain
              language — no legal fog.
            </p>
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id}>
                <h2 className="text-base font-bold text-white/90 mb-4 pb-3 border-b border-[#1a1a1a]">
                  {s.title}
                </h2>
                <p className="content-body text-sm text-white/45 leading-relaxed">
                  {s.content}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-[#1a1a1a] mt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/20">
          <span>© 2026 Snitch. All rights reserved.</span>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => navigate("/terms")}
              className="hover:text-white/50 transition-colors"
              style={{
                fontFamily: "'Poppins', sans-serif",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "inherit",
                fontSize: "inherit",
              }}
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="hover:text-white/50 transition-colors"
              style={{
                fontFamily: "'Poppins', sans-serif",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "inherit",
                fontSize: "inherit",
              }}
            >
              Contact
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
