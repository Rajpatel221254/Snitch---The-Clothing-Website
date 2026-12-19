import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router";
import { useProduct } from "../hook/useProduct";

function formatPrice(amount, currency) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount));
  } catch {
    return `${currency} ${amount}`;
  }
}

// ─── Derive all unique attribute keys from variants ───────────────────────────
// e.g. ["Color", "Size"]
function getAttributeKeys(variants) {
  const keys = new Set();
  variants.forEach((v) => {
    Object.keys(v.attributes || {}).forEach((k) => keys.add(k));
  });
  return Array.from(keys);
}

// ─── Get all unique values for a given attribute key ─────────────────────────
function getAttrValues(variants, key) {
  const vals = new Set();
  variants.forEach((v) => {
    if (v.attributes?.[key]) vals.add(v.attributes[key]);
  });
  return Array.from(vals);
}

// ─── Given current selections, find the matching variant ─────────────────────
function findMatchingVariant(variants, selections) {
  return (
    variants.find((v) =>
      Object.entries(selections).every(([k, val]) => v.attributes?.[k] === val),
    ) || null
  );
}

// ─── Check if a value is available given other current selections ─────────────
// e.g. is Size "XL" available when Color is "Brown"?
function isValueAvailable(variants, attrKey, attrValue, currentSelections) {
  const testSelections = { ...currentSelections, [attrKey]: attrValue };
  // Check if at least one variant matches these selections and has stock
  return variants.some(
    (v) =>
      Object.entries(testSelections).every(
        ([k, val]) => v.attributes?.[k] === val,
      ) && Number(v.stock) > 0,
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleGetProduct } = useProduct();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  // { Color: "Brown", Size: "M" }
  const [selections, setSelections] = useState({});

  useEffect(() => {
    if (!id) return;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await handleGetProduct(id);
        setProduct(data.product);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const variants = product?.variants || [];

  // Derive attribute keys and values from actual variant data
  const attrKeys = useMemo(() => getAttributeKeys(variants), [variants]);

  // The matched variant based on current selections
  const matchedVariant = useMemo(
    () =>
      Object.keys(selections).length === attrKeys.length && attrKeys.length > 0
        ? findMatchingVariant(variants, selections)
        : null,
    [selections, variants, attrKeys],
  );

  // Price to show: matched variant price, or base product price
  const displayPrice = matchedVariant?.price ?? product?.price;

  // Stock status
  const stockCount = matchedVariant ? Number(matchedVariant.stock) : null;

  // Images: use variant images if available and non-empty, else product images
  const activeImages =
    matchedVariant?.images?.length > 0
      ? matchedVariant.images
      : product?.images || [];

  // Reset selected image when images change
  useEffect(() => {
    setSelectedImage(0);
  }, [matchedVariant]);

  const handleSelect = (key, value) => {
    setSelections((prev) => {
      // If clicking same value, deselect
      if (prev[key] === value) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const isFullySelected =
    attrKeys.length > 0 && Object.keys(selections).length === attrKeys.length;
  const canAddToCart = isFullySelected && matchedVariant && stockCount > 0;

  if (loading) {
    return (
      <div
        className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 border-4 border-[#FFD700]/20 border-t-[#FFD700] rounded-full animate-spin" />
          <p className="text-xs text-white/30 uppercase tracking-widest">
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div
        className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="#f87171"
                strokeWidth="1.8"
              />
              <path
                d="M12 8V12M12 16H12.01"
                stroke="#f87171"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="text-white/50 text-sm mb-5">
            {error || "Product not found"}
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-5 py-2.5 border border-[#2a2a2a] rounded-[8px] text-[11px] text-white/40 hover:border-[#FFD700]/40 hover:text-[#FFD700] transition-all uppercase tracking-wide"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  const currentImage = activeImages[selectedImage]?.url || null;

  return (
    <div
      className="min-h-screen bg-[#0f0f0f] text-white"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        .variant-btn { transition: all 0.15s ease; }
        .variant-btn:hover:not(:disabled) { border-color: #FFD700 !important; color: #FFD700 !important; }
        .strikethrough { position: relative; }
        .strikethrough::after {
          content: '';
          position: absolute;
          left: 50%; top: 50%;
          transform: translate(-50%, -50%) rotate(-45deg);
          width: 80%; height: 1px;
          background: rgba(255,255,255,0.2);
        }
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
            ← Back to Shop
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* LEFT — Images */}
          <div className="space-y-3">
            <div
              className="relative bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden"
              style={{ aspectRatio: "3/2" }}
            >
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center opacity-10">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="8.5"
                      cy="8.5"
                      r="1.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M3 15L8 10L11 13L15 9L21 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              )}
              {/* Variant image badge */}
              {matchedVariant?.images?.length > 0 && (
                <div
                  className="absolute top-3 left-3 px-2 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    background: "rgba(255,215,0,0.15)",
                    color: "#FFD700",
                    border: "1px solid rgba(255,215,0,0.3)",
                  }}
                >
                  Variant Image
                </div>
              )}
            </div>

            {activeImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {activeImages.map((img, i) => (
                  <button
                    key={img._id?.$oid || img._id || i}
                    type="button"
                    onClick={() => setSelectedImage(i)}
                    className={`shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer
                      ${
                        i === selectedImage
                          ? "border-[#FFD700] shadow-[0_0_10px_rgba(255,215,0,0.2)]"
                          : "border-[#1a1a1a] hover:border-[#2a2a2a]"
                      }`}
                  >
                    <img
                      src={img.url}
                      alt={`thumb-${i}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — Product Info */}
          <div className="flex flex-col gap-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-[10px] text-white/20 uppercase tracking-widest">
              <a
                href="/"
                className="hover:text-white/40 transition-colors no-underline"
              >
                Home
              </a>
              <span>/</span>
              <span className="text-[#FFD700]">Product</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
              {product.title}
            </h1>

            {/* Price — updates when variant selected */}
            <div>
              <p className="text-[10px] text-white/25 uppercase tracking-widest mb-1">
                Price
              </p>
              <div className="flex items-baseline gap-3">
                <p className="text-2xl font-extrabold text-[#FFD700] tracking-tight">
                  {formatPrice(displayPrice?.amount, displayPrice?.currency)}
                </p>
                {/* Show base price as strikethrough if variant has different price */}
                {matchedVariant?.price &&
                  matchedVariant.price.amount !== product.price?.amount && (
                    <p className="text-base text-white/25 line-through">
                      {formatPrice(
                        product.price?.amount,
                        product.price?.currency,
                      )}
                    </p>
                  )}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-[10px] text-white/25 uppercase tracking-widest mb-2">
                Description
              </p>
              <p className="text-sm text-white/50 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* ── Variant Selectors ── */}
            {attrKeys.length > 0 && (
              <div className="space-y-4 py-4 border-t border-b border-[#1a1a1a]">
                {attrKeys.map((key) => {
                  const values = getAttrValues(variants, key);
                  const selectedVal = selections[key];

                  return (
                    <div key={key}>
                      <div className="flex items-center gap-2 mb-2.5">
                        <p className="text-[10px] text-white/30 uppercase tracking-widest">
                          {key}
                        </p>
                        {selectedVal && (
                          <span className="text-[10px] text-white/60 font-semibold">
                            — {selectedVal}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {values.map((val) => {
                          const available = isValueAvailable(
                            variants,
                            key,
                            val,
                            selections,
                          );
                          const isSelected = selectedVal === val;

                          return (
                            <button
                              key={val}
                              type="button"
                              disabled={!available}
                              onClick={() => handleSelect(key, val)}
                              className={`variant-btn relative px-4 py-2 rounded-[8px] text-[12px] font-medium border transition-all duration-150 cursor-pointer
                                ${!available ? "strikethrough opacity-30 cursor-not-allowed" : ""}
                                ${
                                  isSelected
                                    ? "border-[#FFD700] text-[#FFD700] bg-[#FFD700]/10"
                                    : available
                                      ? "border-[#2a2a2a] text-white/60 bg-transparent"
                                      : "border-[#1a1a1a] text-white/20 bg-transparent"
                                }`}
                              style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                              {val}
                              {isSelected && (
                                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#FFD700] rounded-full flex items-center justify-center">
                                  <svg
                                    width="8"
                                    height="8"
                                    viewBox="0 0 10 10"
                                    fill="none"
                                  >
                                    <path
                                      d="M2 5L4 7L8 3"
                                      stroke="#0f0f0f"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Stock / availability feedback */}
                {isFullySelected && (
                  <div className="mt-1">
                    {!matchedVariant ? (
                      <p className="text-[11px] text-red-400/70">
                        This combination is not available.
                      </p>
                    ) : stockCount === 0 ? (
                      <p className="text-[11px] text-red-400/70">
                        Out of stock for this combination.
                      </p>
                    ) : stockCount <= 10 ? (
                      <p className="text-[11px] text-[#FFD700]/80">
                        Only {stockCount} left in stock — order soon!
                      </p>
                    ) : (
                      <p className="text-[11px] text-green-400/60">In stock</p>
                    )}
                  </div>
                )}

                {/* Prompt if not fully selected */}
                {!isFullySelected && attrKeys.length > 0 && (
                  <p className="text-[11px] text-white/25 mt-1">
                    Select{" "}
                    {attrKeys.filter((k) => !selections[k]).join(" and ")} to
                    continue
                  </p>
                )}
              </div>
            )}

            {/* Product ID */}
            <div className="pb-1">
              <p className="text-[9px] text-white/15 uppercase tracking-widest mb-1">
                Product ID
              </p>
              <p className="text-[11px] text-white/20 font-mono">
                {product._id}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={attrKeys.length > 0 && !canAddToCart}
                className={`flex-1 px-6 py-3 rounded-[9px] text-[12px] font-bold uppercase tracking-[1.5px] transition-all duration-200 border-none
                  ${
                    canAddToCart || attrKeys.length === 0
                      ? "bg-[#FFD700] hover:bg-[#e6c200] active:scale-[0.98] text-[#0f0f0f] cursor-pointer"
                      : "bg-[#FFD700]/20 text-[#0f0f0f]/40 cursor-not-allowed"
                  }`}
              >
                {attrKeys.length > 0 && !isFullySelected
                  ? "Select options"
                  : stockCount === 0 && isFullySelected
                    ? "Out of Stock"
                    : "Add to Cart"}
              </button>
              <button
                type="button"
                className="flex-1 px-6 py-3 border border-[#2a2a2a] hover:border-[#FFD700]/40 rounded-[9px] text-[12px] font-semibold text-white/50 hover:text-[#FFD700] uppercase tracking-[1.2px] transition-all duration-200 cursor-pointer bg-transparent"
              >
                Add to Wishlist
              </button>
            </div>

            {/* Info rows */}
            <div className="pt-4 border-t border-[#1a1a1a] space-y-3">
              <div className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 mt-0.5"
                >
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
                <div>
                  <p className="text-xs font-semibold text-white/70 mb-0.5">
                    Authenticity Guaranteed
                  </p>
                  <p className="text-[11px] text-white/30">
                    100% original products, verified by Snitch
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 mt-0.5"
                >
                  <path
                    d="M23 19L16 12L23 5"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 19L1 12L8 5"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <p className="text-xs font-semibold text-white/70 mb-0.5">
                    Easy Returns
                  </p>
                  <p className="text-[11px] text-white/30">
                    30-day return policy on all products
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 mt-0.5"
                >
                  <path
                    d="M1 1H5L7.68 14.39C7.77 14.83 8.15 15.16 8.6 15.16H19.4C19.85 15.16 20.23 14.83 20.32 14.39L23 6H6"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="9"
                    cy="20"
                    r="1"
                    stroke="#FFD700"
                    strokeWidth="2"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="1"
                    stroke="#FFD700"
                    strokeWidth="2"
                  />
                </svg>
                <div>
                  <p className="text-xs font-semibold text-white/70 mb-0.5">
                    Free Shipping
                  </p>
                  <p className="text-[11px] text-white/30">
                    On orders above ₹2,000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
