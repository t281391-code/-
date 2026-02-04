// Marquee.jsx
import marqueeImg from "../assets/1c9fd89a470793175cfc7f14a7a6e6dc.webp";

export default function Marquee() {
  const items = [
    "Yucca Rewards",
    "Yucca Direct (B2B)",
    "Quality Branding",
    "Custom Packaging",
    "Sustainable Innovation",
    "Partnerships",
  ];

  const itemsReverse = [
    "Partnerships",
    "Custom Packaging",
    "Sustainable Innovation",
  ];

  return (
    <section className="relative w-full bg-[#f3efe6] overflow-hidden min-h-[100vh] sm:min-h-screen transition-all duration-300 ease-in-out">
      {/* Background Image - covers viewport, scrolls with content */}
      <div className="absolute inset-0 w-full min-h-[100vh] sm:h-screen flex items-center justify-center pointer-events-none transition-all duration-300 ease-in-out">
        <img
          src={marqueeImg}
          alt="Yucca packaging background"
          className="w-full h-full object-cover opacity-50 transition-all duration-300 ease-in-out"
        />
      </div>
      
      {/* Scrolling Text - Centered Vertically */}
      <div className="relative z-10 min-h-[100vh] sm:h-screen flex flex-col items-center justify-center overflow-hidden gap-8 sm:gap-12 py-20 sm:py-0 transition-all duration-300 ease-in-out">
        {/* First Marquee - scrolling left */}
        <div className="flex items-center gap-8 marquee-wrapper">
          {/* First set - scrolling left */}
          <div className="flex items-center gap-8 marquee-track">
            {items.map((item, index) => (
              <div key={`first-${index}`} className="flex items-center gap-8 flex-shrink-0 transition-all duration-300 ease-in-out">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#1D1D1B] whitespace-nowrap transition-all duration-300 ease-in-out">
                  {item}
                </span>
              </div>
            ))}
          </div>
          
          {/* Duplicate set for seamless loop */}
          <div className="flex items-center gap-8 marquee-track" aria-hidden="true">
            {items.map((item, index) => (
              <div key={`second-${index}`} className="flex items-center gap-8 flex-shrink-0 transition-all duration-300 ease-in-out">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#1D1D1B] whitespace-nowrap transition-all duration-300 ease-in-out">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Second Marquee - scrolling right (reverse) */}
        <div className="flex items-center gap-8 marquee-wrapper-reverse">
          {/* First set */}
          <div className="flex items-center gap-8 marquee-track">
            {itemsReverse.map((item, index) => (
              <div key={`reverse-first-${index}`} className="flex items-center gap-8 flex-shrink-0 transition-all duration-300 ease-in-out">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#1D1D1B] whitespace-nowrap transition-all duration-300 ease-in-out">
                  {item}
                </span>
              </div>
            ))}
          </div>
          
          {/* Duplicate set for seamless loop */}
          <div className="flex items-center gap-8 marquee-track" aria-hidden="true">
            {itemsReverse.map((item, index) => (
              <div key={`reverse-second-${index}`} className="flex items-center gap-8 flex-shrink-0 transition-all duration-300 ease-in-out">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#1D1D1B] whitespace-nowrap transition-all duration-300 ease-in-out">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

