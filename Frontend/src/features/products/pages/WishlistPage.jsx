import { useState, useMemo } from "react";
import { useNavigate } from "react-router";

// ── Mock wishlist data — replace with your API/context ──────────────────────
const MOCK_WISHLIST = [
  {
    _id: "w1",
    title: "Haunted Top",
    price: { amount: "4500", currency: "INR" },
    images: [
      {
        url: "https://ik.imagekit.io/mbrc221254/snitch/Screenshot_2026-03-09_201839_ba7cKhoZs6.png",
      },
    ],
    category: "Tops",
  },
  {
    _id: "w2",
    title: "Shadow Hoodie",
    price: { amount: "3200", currency: "INR" },
    images: [
      {
        url: "https://ik.imagekit.io/mbrc221254/snitch/Screenshot_2026-03-09_201915_v_OLFNTqgj.png",
      },
    ],
    category: "Hoodies",
  },
  {
    _id: "w3",
    title: "Void Cargo Pants",
    price: { amount: "2800", currency: "INR" },
    images: [
      {
        url: "https://ik.imagekit.io/mbrc221254/snitch/Screenshot_2026-03-09_203750_SfUcbvLedN.png",
      },
    ],
    category: "Bottoms",
  },
  {
    _id: "w4",
    title: "Eclipse Jacket",
    price: { amount: "6500", currency: "INR" },
    images: [],
    category: "Jackets",
  },
];

function formatPrice(amount, currency) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount));
  } catch {
    return `₹${amount}`;
  }
}

export default function WishlistPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState(MOCK_WISHLIST);
  const [search, setSearch] = useState("");
  const [removing, setRemoving] = useState(null); // id being removed (for animation)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.title.toLowerCase().includes(q));
  }, [items, search]);

  const handleRemove = (id) => {
    setRemoving(id);
    setTimeout(() => {
      setItems((prev) => prev.filter((i) => i._id !== id));
      setRemoving(null);
    }, 320);
  };

  const handleClearAll = () => {
    setItems([]);
    setSearch("");
  };

  return (
    <div
      className="min-h-screen bg-[#0f0f0f] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        .wishlist-card { transition: opacity 0.3s ease, transform 0.3s ease; }
        .wishlist-card.removing { opacity: 0; transform: scale(0.95) translateX(20px); }
        .search-input::placeholder { color: rgba(255,255,255,0.2); }
        .search-input:focus { border-color: rgba(255,215,0,0.4) !important; }
        .remove-btn { transition: all 0.15s ease; }
        .remove-btn:hover { background: rgba(224,82,82,0.15) !important; border-color: rgba(224,82,82,0.5) !important; color: #e05252 !important; }
        .cart-btn { transition: all 0.15s ease; }
        .cart-btn:hover { background: #e6c200 !important; }
        .item-link { transition: color 0.15s ease; }
        .item-link:hover { color: #FFD700 !important; }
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

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] text-white/20 uppercase tracking-widest mb-1">
              Your Collection
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Wishlist
              {items.length > 0 && (
                <span className="ml-3 text-base font-normal text-white/30">
                  ({items.length} items)
                </span>
              )}
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-[11px] text-white/25 hover:text-red-400/70 transition-colors uppercase tracking-widest self-start sm:self-auto"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Search */}
        {items.length > 0 && (
          <div className="relative mb-8 max-w-md">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M16.5 16.5L21 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product title..."
              className="search-input w-full bg-[#111] border border-[#1e1e1e] rounded-xl pl-11 pr-4 py-3 text-sm text-white outline-none"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                style={{ fontSize: 18, lineHeight: 1 }}
              >
                ×
              </button>
            )}
          </div>
        )}

        {/* Empty state */}
        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full border border-[#1e1e1e] flex items-center justify-center mb-5 opacity-40">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="text-white/30 text-sm mb-2">Your wishlist is empty</p>
            <p className="text-white/15 text-xs mb-6">
              Save items you love and find them here
            </p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-6 py-2.5 bg-[#FFD700] text-[#0f0f0f] text-xs font-bold uppercase tracking-widest rounded-[8px] border-none cursor-pointer"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Browse Products
            </button>
          </div>
        )}

        {/* No search results */}
        {items.length > 0 && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-white/30 text-sm mb-1">
              No results for "{search}"
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="text-[11px] text-[#FFD700]/60 hover:text-[#FFD700] transition-colors mt-2 uppercase tracking-widest"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <div
                key={item._id}
                className={`wishlist-card group bg-[#111] border border-[#1a1a1a] rounded-2xl overflow-hidden flex flex-col
                  ${removing === item._id ? "removing" : ""}`}
              >
                {/* Image */}
                <div
                  className="relative bg-[#0a0a0a] overflow-hidden cursor-pointer"
                  style={{ aspectRatio: "3/2" }}
                  onClick={() => navigate(`/products/${item._id}`)}
                >
                  {item.images?.[0]?.url ? (
                    <img
                      src={item.images[0].url}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center opacity-10">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="3"
                          stroke="white"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="8.5"
                          cy="8.5"
                          r="1.5"
                          stroke="white"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M3 15L8 10L11 13L15 9L21 15"
                          stroke="white"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                  )}
                  {/* Category badge */}
                  {item.category && (
                    <span
                      className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider"
                      style={{
                        background: "rgba(0,0,0,0.6)",
                        color: "rgba(255,255,255,0.5)",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      {item.category}
                    </span>
                  )}
                  {/* Remove overlay on hover */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(item._id);
                    }}
                    className="remove-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{
                      background: "rgba(0,0,0,0.7)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "rgba(255,255,255,0.5)",
                      backdropFilter: "blur(4px)",
                    }}
                    title="Remove from wishlist"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M18 6L6 18M6 6L18 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                {/* Info */}
                <div className="flex flex-col flex-1 p-4 gap-3">
                  <div className="flex-1">
                    <p
                      className="item-link text-sm font-semibold text-white/80 leading-snug cursor-pointer"
                      onClick={() => navigate(`/products/${item._id}`)}
                    >
                      {item.title}
                    </p>
                    <p className="text-base font-extrabold text-[#FFD700] mt-1">
                      {formatPrice(item.price?.amount, item.price?.currency)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="cart-btn flex-1 py-2.5 bg-[#FFD700] text-[#0f0f0f] text-[11px] font-bold uppercase tracking-wider rounded-[8px] border-none cursor-pointer"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item._id)}
                      className="remove-btn px-3 py-2.5 rounded-[8px] border border-[#2a2a2a] text-white/30 cursor-pointer bg-transparent flex items-center justify-center"
                      title="Remove"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <polyline
                          points="3 6 5 6 21 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M19 6l-1 14H6L5 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 11v6M14 11v6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M9 6V4h6v2"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
