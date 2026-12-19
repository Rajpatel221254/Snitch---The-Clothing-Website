import { useState } from "react";
import { useNavigate } from "react-router";

const SECTIONS = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content: `By accessing or using the Snitch website (snitch.in) or placing an order, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.

These terms apply to all visitors, customers, and users of the site. We reserve the right to update these terms at any time — continued use of the site after changes constitutes acceptance.`,
  },
  {
    id: "eligibility",
    title: "Eligibility",
    content: `To use Snitch and make purchases:

• You must be at least 18 years of age, or have consent from a parent or guardian.
• You must provide accurate, complete, and current information during registration and checkout.
• You must not use the site for any illegal or unauthorized purpose.
• You are responsible for maintaining the confidentiality of your account credentials.

We reserve the right to refuse service or cancel accounts at our discretion if terms are violated.`,
  },
  {
    id: "products",
    title: "Products & Pricing",
    content: `All products listed on Snitch are subject to availability. We reserve the right to:

• Discontinue any product at any time.
• Limit quantities of any product.
• Correct pricing errors — if a product is mispriced, we will contact you before processing the order.

Prices are listed in Indian Rupees (INR) and include applicable taxes unless stated otherwise. Shipping charges are additional and shown at checkout.

Product images are representative. Minor variations in colour or texture may occur due to screen settings or manufacturing processes.`,
  },
  {
    id: "orders",
    title: "Orders & Payment",
    content: `When you place an order:

• You are making an offer to purchase — we confirm acceptance via email when your order is dispatched.
• We use secure third-party payment gateways. By submitting payment, you authorise the charge.
• We reserve the right to refuse or cancel any order for reasons including product unavailability, pricing errors, or suspected fraud.
• Order confirmation emails are automatically generated and do not constitute a binding contract until dispatch.

If payment fails, your order will not be processed. Please retry or contact support.`,
  },
  {
    id: "shipping",
    title: "Shipping & Delivery",
    content: `We ship across India. Delivery timelines are estimates and not guaranteed:

• Standard delivery: 5–7 business days.
• Express delivery: 2–3 business days (available in select cities).
• Free shipping on orders above ₹2,000.

Risk of loss and title for items passes to you upon delivery. Snitch is not liable for delays caused by courier partners, weather, or circumstances beyond our control.

For international shipping enquiries, contact us at support@snitch.in.`,
  },
  {
    id: "returns",
    title: "Returns & Refunds",
    content: `We want you to love what you buy. Our return policy:

• Returns accepted within 30 days of delivery for unused, unwashed items with original tags attached.
• Items must be in original condition — worn, washed, or damaged items are not eligible.
• Sale items are final sale and not eligible for return unless defective.
• Refunds are processed within 7–10 business days of receiving the returned item.
• Shipping charges for returns are borne by the customer unless the item is defective or incorrectly sent.

To initiate a return, email returns@snitch.in with your order number and reason.`,
  },
  {
    id: "ip",
    title: "Intellectual Property",
    content: `All content on Snitch — including logos, product photography, copy, design, and graphics — is owned by or licensed to Snitch and protected under copyright law.

You may not:

• Reproduce, distribute, or create derivative works from any content on this site.
• Use our branding, name, or imagery without written permission.
• Scrape or systematically extract data from the site.

Unauthorised use may result in legal action.`,
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: `To the maximum extent permitted by law:

• Snitch's total liability for any claim arising from use of the site or purchase of products shall not exceed the amount you paid for the relevant order.
• We are not liable for indirect, incidental, special, or consequential damages — including lost profits or data.
• We do not warrant that the site will be uninterrupted, error-free, or free of viruses.

Nothing in these terms limits liability for death, personal injury, or fraud caused by negligence.`,
  },
  {
    id: "governing",
    title: "Governing Law",
    content: `These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.

If any provision of these terms is found to be unenforceable, the remaining provisions continue in full force and effect.

For any legal notices or formal complaints, contact us at legal@snitch.in.`,
  },
];

export default function TermsPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState("acceptance");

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
            Terms of Service
          </h1>
          <p className="text-[11px] text-white/25">Last updated: May 2026</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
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
              Please read these terms carefully before using Snitch. They
              explain your rights and our responsibilities clearly — no
              unnecessary jargon.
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

            <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-6">
              <p className="text-sm font-semibold text-white/70 mb-1">
                Questions about our terms?
              </p>
              <p className="text-[12px] text-white/30 mb-4">
                Our team is happy to clarify anything.
              </p>
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="px-5 py-2.5 bg-[#FFD700] text-[#0f0f0f] text-[11px] font-bold uppercase tracking-widest rounded-[8px] border-none cursor-pointer"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-[#1a1a1a] mt-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/20">
          <span>© 2026 Snitch. All rights reserved.</span>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => navigate("/privacy")}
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
              Privacy Policy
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
