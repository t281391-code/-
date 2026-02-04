// Hero.jsx
import desktopImg from "../assets/yucca-packaging-homepage-intro-plastic-cups-for-iced-chilled-drinks-2.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f3efe6]">

     
      <div className="pointer-events-none absolute inset-y-0 right-0 block w-full sm:w-[100%] sm:min-w-[560px]">
        <img
          src={desktopImg}
          alt="Iced coffee on pedestal"
           className="w-full h-full object-cover object-[70%_center] sm:object-[70%_center] hero-bg-desktop opacity-60 sm:opacity-100"
        />
      </div>

     
      <div className="relative z-10 h-full">
        <div className="mx-auto max-w-6xl h-full px-4 sm:px-6 pt-20 sm:pt-28 pb-20 sm:pb-40 flex flex-col justify-between">
         
          <div className="max-w-[650px] space-y-1 sm:space-y-2 lg:space-y-3">
            <h1 className="hero-line hero-line-1 text-[40px] sm:text-[48px] lg:text-[72px] leading-[1.05] sm:leading-[0.98] tracking-tight font-light">
              Packaging that
            </h1>
            <h1 className="hero-line hero-line-2 text-[40px] sm:text-[48px] lg:text-[72px] leading-[1.05] sm:leading-[0.98] tracking-tight font-light">
              Performs.
            </h1>
            <h1 className="hero-line hero-line-3 text-[40px] sm:text-[48px] lg:text-[72px] leading-[1.05] sm:leading-[0.98] tracking-tight font-light">
              Innovated for
            </h1>
            <h1 className="hero-line hero-line-4 text-[40px] sm:text-[48px] lg:text-[72px] leading-[1.05] sm:leading-[0.98] tracking-tight font-light">
              Industry Leaders.
            </h1>
          </div>

         
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-[1050px]">
            
            <button
              type="button"
              className="
                hero-card hero-card-1
                h-[200px] sm:h-[270px]
                rounded-[16px]
                bg-white/20
                backdrop-blur-xl
                shadow-[0_26px_70px_rgba(0,0,0,0.22)]
                flex flex-col items-start
                justify-between
                p-4 sm:p-6
                transition-all duration-200 ease-in-out
                hover:bg-white/30
                group
                relative
                overflow-hidden
              "
            >
              <span className="text-xl sm:text-2xl font-lighting tracking-tight opacity-100 group-hover:opacity-0 transition-opacity duration-200 ease-in-out">
                Food Service
              </span>
              
              <div className="w-full absolute inset-0 p-4 sm:p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 blur-sm group-hover:blur-0 translate-y-6 group-hover:translate-y-0 transition-all duration-200 ease-in-out">
                <p className="text-xs sm:text-sm leading-relaxed text-left">
                  Food service packaging is an extension of your brand experience. Cups, tubs, and bowls for takeout, catering, and deli food. Standard, customised, or scratch-designed containers.
                </p>
                <div>
                  <div className="w-full h-px bg-black/20 mb-4"></div>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span>Tell me more</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </button>

           
            <button
              type="button"
              className="
                hero-card hero-card-2
                h-[200px] sm:h-[270px]
                rounded-[16px]
                bg-white/20
                backdrop-blur-xl
                shadow-[0_26px_70px_rgba(0,0,0,0.22)]
                flex flex-col items-start
                justify-between
                p-4 sm:p-6
                transition-all duration-200 ease-in-out
                hover:bg-white/30
                group
                relative
                overflow-hidden
              "
            >
              <span className="text-xl sm:text-2xl font-light tracking-tight opacity-100 group-hover:opacity-0 transition-opacity duration-200 ease-in-out">
                Food Processing
              </span>
              
              <div className="w-full absolute inset-0 p-4 sm:p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 blur-sm group-hover:blur-0 translate-y-6 group-hover:translate-y-0 transition-all duration-200 ease-in-out">
                <p className="text-xs sm:text-sm leading-relaxed text-left">
                  Keep meat, poultry, and seafood fresh for longer with packaging that minimises leaks and reduces waste. For ready meals, opt for ultra-convenient, retail-ready packaging, designed to go from freezer to oven with ease.
                </p>
                <div>
                  <div className="w-full h-px bg-black/20 mb-4"></div>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span>Tell me more</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </button>

            {/* CARD 3 */}
            <button
              type="button"
              className="
                hero-card hero-card-3
                h-[200px] sm:h-[270px]
                rounded-[16px]
                bg-white/20
                backdrop-blur-xl
                shadow-[0_26px_70px_rgba(0,0,0,0.22)]
                flex flex-col items-start
                justify-between
                p-4 sm:p-6
                transition-all duration-200 ease-in-out
                hover:bg-white/30
                group
                relative
                overflow-hidden
              "
            >
              <span className="text-xl sm:text-2xl font-lighting tracking-tight opacity-100 group-hover:opacity-0 transition-opacity duration-200 ease-in-out">
                Agriculture
              </span>
              
              <div className="w-full absolute inset-0 p-4 sm:p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 blur-sm group-hover:blur-0 translate-y-6 group-hover:translate-y-0 transition-all duration-200 ease-in-out">
                <p className="text-xs sm:text-sm leading-relaxed text-left">
                  Ensure that your produce remains crisp and fresh from the harvesting phase to the moment it hits store shelves. Growers, packhouses, exporters, and retailers trust Yucca Packaging to match shape, size, and material to their needs.
                </p>
                <div>
                  <div className="w-full h-px bg-black/20 mb-4"></div>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span>Tell me more</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
