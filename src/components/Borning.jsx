import containerImg from "../zurag/1c9fd89a470793175cfc7f14a7a6e6dc.webp";

export default function Borning() {
  const ctaText = "Not sure what's possible? Get in touch to find out.";

  return (
    <section className="w-full min-h-[600px] bg-[#1A2E1A] text-white">
      {/* Upper Section - Main Content */}
      <div className="relative w-full min-h-[600px] flex items-center justify-between px-8 py-24">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Block */}
          <div className="space-y-6 flex flex-col justify-center">
            <h3 className="text-sm font-medium text-white/80 uppercase tracking-wide">
              Custom Solutions
            </h3>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight text-white">
              Brands that thrive invest in<br />
              custom-designed packaging.<br />
              Let us help bring your vision to life.
            </h2>
          </div>

          {/* Right Side - Product Image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <img
                src={containerImg}
                alt="Custom packaging container"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Lower Section - Call-to-Action Strip */}
      <div className="border-t border-white/20">
        <div className="relative overflow-hidden py-6">
          {/* Scrolling Marquee */}
          <div className="flex items-center gap-8 marquee-wrapper">
            {/* First set */}
            <div className="flex items-center gap-8 marquee-track">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={`first-${i}`} className="flex items-center gap-4 flex-shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      d="M5 15L15 5M15 5H5M15 5V15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-lg font-medium text-white whitespace-nowrap">
                    {ctaText}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Duplicate set for seamless loop */}
            <div className="flex items-center gap-8 marquee-track" aria-hidden="true">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={`second-${i}`} className="flex items-center gap-4 flex-shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      d="M5 15L15 5M15 5H5M15 5V15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-lg font-medium text-white whitespace-nowrap">
                    {ctaText}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/20"></div>
      </div>
    </section>
  );
}
