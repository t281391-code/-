import { useEffect, useState } from "react";

export default function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      // доошоо их гүйлгэвэл header-г нуух
      if (currentY > 120 && currentY > lastY) {
        setIsHidden(true);   // доошоо
      } else {
        setIsHidden(false);  // дээшээ / дээш буцаж ирэхэд
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-20
        border-b border-black/5
        bg-white/0 backdrop-blur
        transition-all duration-300
        hover:bg-white/90
        ${isHidden ? "-translate-y-full opacity-10" : "translate-y-0 opacity-100"}
      `}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3 sm:gap-6 justify-between">
        {/* LOGO */}
<a
  href="/"
  aria-label="Home"
  className="flex items-center gap-2 sm:gap-3 text-[#1D1D1B]"
>
  {/* LOGO ICON */}
  <span className="inline-flex items-center justify-center">
    <svg
      viewBox="0 0 900 900"
      className="w-7 h-7 sm:w-9 sm:h-9"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M657.041 75.7912C676.826 56.0128 708.576 55.6956 727.957 75.0765L831.035 178.155C850.416 197.538 850.087 229.287 830.303 249.071L492.701 585.762C481.432 597.001 489.391 616.253 505.306 616.253H793.625C822.195 616.253 845.365 638.501 845.365 665.936V796.314C845.365 823.748 822.195 845.996 793.625 845.996H219.763C212.84 845.996 206.379 844.891 200.465 842.946C193.309 840.836 186.495 837.004 180.505 831.51C180.11 831.16 179.721 830.806 179.337 830.447C179.14 830.255 178.921 830.084 178.727 829.889L75.6478 726.81C56.265 707.427 54.2074 677.056 73.9917 657.272L242.95 488.751C249.97 481.749 249.939 470.368 242.88 463.404L75.0028 297.795C65.5485 288.468 60.22 275.739 60.22 262.459V110.587C60.222 83.1776 82.4413 60.9573 109.85 60.9561H240.141C267.55 60.9575 289.77 83.1777 289.772 110.587V399.053C289.772 414.945 308.976 422.915 320.228 411.693L657.041 75.7912Z"
        fill="#1D1D1B"
      />
    </svg>
  </span>

  {/* LOGO TEXT */}
  <span className="leading-tight">
    <span className="block text-[14px] sm:text-[17px] font-medium tracking-tight">
      Yucca
    </span>
    <span className="block text-[13px] sm:text-[16px] font-normal tracking-tight">
      Packaging
    </span>
  </span>
</a>


        {/* NAV MENU - Desktop */}
        <nav className="nav hidden md:block">
          <ul className="n-menu flex items-center gap-4 lg:gap-6 text-xs sm:text-sm">
            {/* SHOP */}
            <li className="n-item n-item-has-submenu n-item-shop" data-id="shop">
              <a href="/shop" className="n-link flex items-center gap-1 group">
                <span className="n-text split relative overflow-hidden">
                  <span className="line line-normal block translate-y-0 group-hover:-translate-y-full transition-transform duration-150">
                    Shop
                  </span>
                  <span className="line line-hover block absolute left-0 top-full group-hover:-translate-y-full transition-transform duration-150">
                    Shop
                  </span>
                </span>
              </a>
            </li>

            {/* PACKAGING SOLUTIONS */}
            <li
              className="n-item n-item-has-submenu n-item-solutions"
              data-id="solutions"
            >
              <span className="n-link flex items-center gap-1 group cursor-pointer">
                <span className="n-text split relative overflow-hidden">
                  <span className="line line-normal block translate-y-0 group-hover:-translate-y-full transition-transform duration-150 whitespace-nowrap">
                    Packaging Solutions
                  </span>
                  <span className="line line-hover block absolute left-0 top-full group-hover:-translate-y-full transition-transform duration-150 whitespace-nowrap">
                    Packaging Solutions
                  </span>
                </span>
              </span>
            </li>

            {/* COMPANY */}
            <li className="n-item n-item-company" data-id="about">
              <span className="n-link flex items-center gap-1 group cursor-pointer">
                <span className="n-text split relative overflow-hidden">
                  <span className="line line-normal block translate-y-0 group-hover:-translate-y-full transition-transform duration-150 whitespace-nowrap">
                    Company
                  </span>
                  <span className="line line-hover block absolute left-0 top-full group-hover:-translate-y-full transition-transform duration-150 whitespace-nowrap">
                    Company
                  </span>
                </span>
              </span>
            </li>

            {/* RESOURCES */}
            <li
              className="n-item n-item-has-submenu n-item-resources"
              data-id="resources"
            >
              <span className="n-link flex items-center gap-1 group cursor-pointer">
                <span className="n-text split relative overflow-hidden">
                  <span className="line line-normal block translate-y-0 group-hover:-translate-y-full transition-transform duration-150">
                    Resources
                  </span>
                  <span className="line line-hover block absolute left-0 top-full group-hover:-translate-y-full transition-transform duration-150">
                    Resources
                  </span>
                </span>
              </span>
            </li>

            {/* CONTACT */}
            <li className="n-item n-item-contact" data-id="contact">
              <span className="n-link flex items-center gap-1 group cursor-pointer">
                <span className="n-text split relative overflow-hidden">
                  <span className="line line-normal block translate-y-0 group-hover:-translate-y-full transition-transform duration-150 whitespace-nowrap">
                    Contact Us
                  </span>
                  <span className="line line-hover block absolute left-0 top-full group-hover:-translate-y-full transition-transform duration-150 whitespace-nowrap">
                    Contact Us
                  </span>
                </span>
              </span>
            </li>
          </ul>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menu"
        >
          <span className={`w-5 h-0.5 bg-[#1D1D1B] transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-5 h-0.5 bg-[#1D1D1B] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-5 h-0.5 bg-[#1D1D1B] transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {/* RIGHT SIDE: Credit Application + Cart + Account */}
        <div className="hidden md:flex items-center gap-1 sm:gap-2">
          {/* CREDIT APPLICATION */}
          <a
            href="/wp-content/uploads/2025/09/Credit-Application-YUCCA.pdf"
            className="credit-application hidden sm:inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium text-[#707767] transition"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              width="18"
              height="10"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.66053 7.24356V6.16023H14.3401V7.24356H7.66053ZM7.66053 9.64752V8.56419H14.3401V9.64752H7.66053ZM10.4362 17.5834H5.00033C4.55699 17.5834 4.18227 17.4303 3.87616 17.1242C3.57005 16.8181 3.41699 16.4434 3.41699 16V13.0963H5.41699V2.41669H16.5837V8.80294L15.5003 9.86544V3.50002H6.50033V13.0963H12.2487L11.1653 14.1794H4.50033V16C4.50033 16.1417 4.54824 16.2604 4.64408 16.3563C4.73991 16.4521 4.85866 16.5 5.00033 16.5H10.4362V17.5834ZM12.0966 17.5834V15.5898L16.9235 10.7838L18.888 12.7852L14.0993 17.5834H12.0966ZM12.8401 16.8398H13.7776L16.3576 14.2675L15.8914 13.7884L15.441 13.3142L12.8401 15.9023V16.8398ZM15.8914 13.7884L15.441 13.3142L16.3576 14.2675L15.8914 13.7884Z"
                fill="#707767"
              ></path>
            </svg>
            <span className="credit-application-text text-xs">
              Credit Application
            </span>
          </a>

          {/* CART */}
          <div className="h-cart flex items-center gap-1">
            <span className="h-cart-amount text-xs">0</span>

            <a
              href="/cart"
              className="h-cart-btn h-btn relative inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-black/20 bg-white/0 transition group"
              aria-label="Cart"
            >
              <span className="h-btn-icon normal group-hover:rotate-[360deg] transition-transform duration-500 ease-in-out">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.20708 17.4231C5.84681 17.4231 5.54222 17.2972 5.29333 17.0452C5.04444 16.7934 4.92 16.4873 4.92 16.1269C4.92 15.7666 5.0459 15.462 5.29771 15.2131C5.54965 14.9642 5.85576 14.8398 6.21604 14.8398C6.57632 14.8398 6.8809 14.9657 7.12979 15.2175C7.37868 15.4694 7.50313 15.7756 7.50313 16.1358C7.50313 16.4961 7.37722 16.8007 7.12542 17.0496C6.87347 17.2986 6.56736 17.4231 6.20708 17.4231ZM14.9506 17.4231C14.5903 17.4231 14.2858 17.2972 14.0369 17.0452C13.788 16.7934 13.6635 16.4873 13.6635 16.1269C13.6635 15.7666 13.7894 15.462 14.0413 15.2131C14.2932 14.9642 14.5993 14.8398 14.9596 14.8398C15.3199 14.8398 15.6244 14.9657 15.8733 15.2175C16.1222 15.4694 16.2467 15.7756 16.2467 16.1358C16.2467 16.4961 16.1208 16.8007 15.869 17.0496C15.617 17.2986 15.3109 17.4231 14.9506 17.4231ZM5.74188 5.08333L7.58333 9.33979H13.8542L15.6987 5.08333H5.74188ZM5.28854 4H17.2773L14.5929 10.4231H7.1875L6.08813 12.3398H16.2467V13.4231H4.19396L6.47271 9.50646L3.71167 3.08333H2V2H4.43438L5.28854 4Z"
                    fill="#1D1D1B"
                  ></path>
                </svg>
              </span>
            </a>
          </div>

          {/* ACCOUNT ICON */}
          <div className="h-account">
            <a
              href="/my-account"
              className="h-account-btn h-btn relative inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-black/20 bg-white/0 transition group"
              aria-label="Account"
            >
              <span className="h-btn-icon normal group-hover:rotate-[360deg] transition-transform duration-500 ease-in-out">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.99935 9.74333C9.2806 9.74333 8.67039 9.49249 8.16872 8.99083C7.66692 8.48902 7.41602 7.87874 7.41602 7.15999C7.41602 6.44124 7.66692 5.83104 8.16872 5.32937C8.67039 4.82756 9.2806 4.57666 9.99935 4.57666C10.7181 4.57666 11.3283 4.82756 11.83 5.32937C12.3318 5.83104 12.5827 6.44124 12.5827 7.15999C12.5827 7.87874 12.3318 8.48902 11.83 8.99083C11.3283 9.49249 10.7181 9.74333 9.99935 9.74333ZM4.41602 15.4229V13.9035C4.41602 13.6483 4.49213 13.4023 4.64435 13.1656C4.79657 12.929 5.00949 12.7241 5.2831 12.551C6.00949 12.1334 6.77296 11.8132 7.57352 11.5904C8.37407 11.3676 9.18122 11.2562 9.99497 11.2562C10.8087 11.2562 11.6173 11.3676 12.4208 11.5904C13.2243 11.8132 13.9892 12.1334 14.7156 12.551C14.9892 12.7102 15.2021 12.9116 15.3543 13.1552C15.5066 13.3988 15.5827 13.6483 15.5827 13.9035V15.4229H4.41602Z"
                    fill="#1D1D1B"
                  ></path>
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* MOBILE MENU OVERLAY */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-[60px] bg-white/95 backdrop-blur-xl z-30 overflow-y-auto">
            <nav className="px-6 py-8">
              <ul className="flex flex-col gap-6 text-base">
                <li>
                  <a href="/shop" className="text-[#1D1D1B] hover:text-[#707767] transition-colors">
                    Shop
                  </a>
                </li>
                <li>
                  <span className="text-[#1D1D1B] cursor-pointer">Packaging Solutions</span>
                </li>
                <li>
                  <span className="text-[#1D1D1B] cursor-pointer">Company</span>
                </li>
                <li>
                  <span className="text-[#1D1D1B] cursor-pointer">Resources</span>
                </li>
                <li>
                  <span className="text-[#1D1D1B] cursor-pointer">Contact Us</span>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
