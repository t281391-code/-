import { useState, useEffect, useRef } from "react";
import foodProcessingImg from "../zurag/food-processing-nav.jpg";
import foodServiceImg from "../zurag/yucca-packaging-for-cold-warm-hot-food-card.jpg";
import agricultureImg from "../zurag/yucca-packaging-agriculture-strawberry-blueberry-gooseberry-grapes-kiwi-avo.jpg";

export default function Footer2() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const logoRef = useRef(null);
  const cardsRef = useRef(null);

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);

      if (!sectionRef.current) return;

      const vh = window.innerHeight;
      const rect = sectionRef.current.getBoundingClientRect();

      // Calculate scroll progress
      const raw = (vh - rect.top) / (vh + rect.height);
      const t = clamp01(raw);

      // Animate text
      if (textRef.current) {
        const textMove = (1 - t) * 40;
        textRef.current.style.transform = `translateY(${textMove}px)`;
        textRef.current.style.opacity = t;
      }

      // Animate logo
      if (logoRef.current) {
        const logoMove = (1 - t) * 60;
        logoRef.current.style.transform = `translateY(${logoMove}px)`;
        logoRef.current.style.opacity = t;
      }

      // Animate cards with stagger
      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        Array.from(cards).forEach((card, index) => {
          const delay = index * 0.1;
          const cardT = Math.max(0, t - delay);
          const cardMove = (1 - cardT) * 60;
          card.style.transform = `translateY(${cardMove}px)`;
          card.style.opacity = cardT;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={sectionRef}
      className="w-full bg-gradient-to-b from-white via-[#f8f4ea] to-[#f3efe6] text-[#111111] shadow-inner"
    >
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 mb-12 sm:mb-16">
          {/* Left: Text */}
          <h2
            ref={textRef}
            className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold text-[#111111] tracking-tight will-change-transform transition-opacity duration-300"
            style={{ transform: "translateY(40px)", opacity: 0 }}
          >
            Innovated for Industry Leaders.
          </h2>

          {/* Right: Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className={`w-12 h-12 rounded-full border border-[#111111] bg-white/90 backdrop-blur flex items-center justify-center transition-all duration-300 ${
              showScrollTop
                ? "opacity-100 translate-y-0"
                : "opacity-0 pointer-events-none translate-y-2"
            } hover:bg-[#111111] hover:text-white hover:shadow-lg`}
            aria-label="Scroll to top"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 15L10 5M10 5L5 10M10 5L15 10"
                stroke="#1D1D1B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Central Content Section */}
        <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16 mb-12 sm:mb-16">
          {/* Left: Large Logo */}
          <div
            ref={logoRef}
            className="flex-shrink-0 will-change-transform transition-opacity duration-300 drop-shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
            style={{ transform: "translateY(60px)", opacity: 0 }}
          >
            <div className="relative">
              <svg
                width="80"
                height="80"
                className="sm:w-[100px] sm:h-[100px] lg:w-[120px] lg:h-[120px] text-[#1D1D1B]"
                viewBox="0 0 900 900"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M657.041 75.7912C676.826 56.0128 708.576 55.6956 727.957 75.0765L831.035 178.155C850.416 197.538 850.087 229.287 830.303 249.071L492.701 585.762C481.432 597.001 489.391 616.253 505.306 616.253H793.625C822.195 616.253 845.365 638.501 845.365 665.936V796.314C845.365 823.748 822.195 845.996 793.625 845.996H219.763C212.84 845.996 206.379 844.891 200.465 842.946C193.309 840.836 186.495 837.004 180.505 831.51C180.11 831.16 179.721 830.806 179.337 830.447C179.14 830.255 178.921 830.084 178.727 829.889L75.6478 726.81C56.265 707.427 54.2074 677.056 73.9917 657.272L242.95 488.751C249.97 481.749 249.939 470.368 242.88 463.404L75.0028 297.795C65.5485 288.468 60.22 275.739 60.22 262.459V110.587C60.222 83.1776 82.4413 60.9573 109.85 60.9561H240.141C267.55 60.9575 289.77 83.1777 289.772 110.587V399.053C289.772 414.945 308.976 422.915 320.228 411.693L657.041 75.7912Z"
                  fill="currentColor"
                />
              </svg>
              <span className="absolute bottom-0 right-0 text-xs text-[#111111] font-semibold">
                ™
              </span>
            </div>
          </div>

          {/* Right: Three Cards */}
          <div
            ref={cardsRef}
            className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5"
          >
            {/* Food Service */}
            <div
              className="relative w-full h-48 sm:h-64 rounded-2xl border border-[#111111]/15 bg-white/95 overflow-hidden cursor-pointer will-change-transform group hover:border-[#111111] hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition-all duration-300"
              style={{ transform: "translateY(60px)", opacity: 0 }}
            >
              <img
                src={foodServiceImg}
                alt="Food Service"
                className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-115 group-hover:brightness-150 group-hover:saturate-200 group-hover:contrast-125 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-white/95 group-hover:bg-black/10 transition-colors duration-500" />
              <span className="relative z-10 flex items-center justify-center w-full h-full text-base sm:text-lg font-semibold text-[#111111] tracking-tight group-hover:text-white group-hover:opacity-0 group-hover:-translate-y-2 transition-all duration-400">
                Food Service
              </span>
            </div>

            {/* Food Processing */}
            <div
              className="relative w-full h-48 sm:h-64 rounded-2xl border border-[#111111]/15 bg-white/95 overflow-hidden cursor-pointer will-change-transform group hover:border-[#111111] hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition-all duration-300"
              style={{ transform: "translateY(60px)", opacity: 0 }}
            >
              <img
                src={foodProcessingImg}
                alt="Food Processing"
                className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-115 group-hover:brightness-150 group-hover:saturate-200 group-hover:contrast-125 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-white/95 group-hover:bg-black/10 transition-colors duration-500" />
              <span className="relative z-10 flex items-center justify-center w-full h-full text-base sm:text-lg font-semibold text-[#111111] tracking-tight group-hover:text-white group-hover:opacity-0 group-hover:-translate-y-2 transition-all duration-400">
                Food Processing
              </span>
            </div>

            {/* Agriculture */}
            <div
              className="relative w-full h-48 sm:h-64 rounded-2xl border border-[#111111]/15 bg-white/95 overflow-hidden cursor-pointer will-change-transform group hover:border-[#111111] hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition-all duration-300"
              style={{ transform: "translateY(60px)", opacity: 0 }}
            >
              <img
                src={agricultureImg}
                alt="Agriculture"
                className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-115 group-hover:brightness-150 group-hover:saturate-200 group-hover:contrast-125 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-white/95 group-hover:bg-black/10 transition-colors duration-500" />
              <span className="relative z-10 flex items-center justify-center w-full h-full text-base sm:text-lg font-semibold text-[#111111] tracking-tight group-hover:text-white group-hover:opacity-0 group-hover:-translate-y-2 transition-all duration-400">
                Agriculture
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Footer */}
      <div className="border-t border-[#1D1D1B]/10 bg-white/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            {/* Left: Copyright */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="px-4 py-2 rounded-lg border border-[#111111]/15 bg-white shadow-sm">
                <span className="text-sm font-medium text-[#111111]">
                  © Yucca 2026. All Rights Reserved
                </span>
              </div>

              {/* Social Media Icons */}
              <div className="flex items-center gap-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-[#111111]/15 bg-white flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] transition-colors duration-200 shadow-sm hover:shadow-md"
                  aria-label="Facebook"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-[#111111]/15 bg-white flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] transition-colors duration-200 shadow-sm hover:shadow-md"
                  aria-label="Instagram"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5932 15.1514 13.8416 15.5297C13.0901 15.9079 12.2385 16.0396 11.4078 15.9059C10.5771 15.7723 9.80976 15.3801 9.21484 14.7852C8.61992 14.1902 8.22768 13.4229 8.09402 12.5922C7.96035 11.7615 8.09202 10.9099 8.47028 10.1584C8.84854 9.40685 9.45414 8.79374 10.2009 8.40624C10.9477 8.01874 11.7977 7.87659 12.63 8C13.4789 8.12588 14.2649 8.52146 14.8717 9.1283C15.4785 9.73515 15.8741 10.5211 16 11.37Z"
                      stroke="#1D1D1B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17.5 6.5H17.51"
                      stroke="#1D1D1B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-[#111111]/15 bg-white flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] transition-colors duration-200 shadow-sm hover:shadow-md"
                  aria-label="LinkedIn"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 9H2V21H6V9Z"
                      stroke="#1D1D1B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z"
                      stroke="#1D1D1B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Center: Navigation Links */}
            <div className="flex items-center gap-6 flex-wrap justify-center">
              <a
                href="/contact"
                className="text-sm font-medium text-[#111111] hover:text-[#555] transition-colors"
              >
                Contact Us
              </a>
              <a
                href="/privacy"
                className="text-sm font-medium text-[#111111] hover:text-[#555] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-sm font-medium text-[#111111] hover:text-[#555] transition-colors"
              >
                Terms & Conditions
              </a>
            </div>

            {/* Right: Chat Button */}
            <div className="flex items-center">
              <button
                className="w-12 h-12 rounded-full border border-[#111111]/20 bg-white flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] hover:text-white transition-colors duration-200 shadow-sm hover:shadow-md"
                aria-label="Chat"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
                    stroke="#1D1D1B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

