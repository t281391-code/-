import { useEffect, useRef, useState } from "react";

import bgFoodService from "../assets/yucca-packaging-for-food-service-takeout-catering-deli-smoothies-coffee-desserts-1200x853.jpg";
import bgFoodProcessing from "../assets/yucca-packaging-meat-poultry-seafood-mince-steak-chicken-and-more-1200x853.jpg";
import bgAgriculture from "../assets/yucca-packaging-agriculture-strawberry-blueberry-gooseberry-grapes-kiwi-avo-card.jpg";

const ITEMS = [
  {
    key: "food-service",
    title: "Food Service",
    description:
      "Deliver meals that look good, travel well and impress customers with attention to detail. We can help you customise packaging so it matches the quality of your food and reflects the image you want to exude.",
    bg: bgFoodService,
  },
  {
    key: "food-processing",
    title: "Food Processing",
    description:
      "Keep products fresh and protected through processing with packaging tailored to performance, safety and presentation.",
    bg: bgFoodProcessing,
  },
  {
    key: "agriculture",
    title: "Agriculture",
    description:
      "Protect produce and agricultural goods with packaging solutions designed for transport, shelf-life and brand appeal.",
    bg: bgAgriculture,
  },
];

// ✅ Нэг газар удирдъя: hover дээр бүгд адилхан томорно
const HOVER_SCALE = "1.06";

function InactiveCard({ title }) {
  return (
    <div
      className={`
        h-[180px] sm:h-[280px] md:h-[400px] rounded-2xl bg-white/35 backdrop-blur-md shadow-sm border border-white/30
        flex items-center justify-center
        transform-gpu origin-center
        transition-colors duration-[900ms] ease-in-out
        group-hover/item:bg-white/45
      `}
    >
      <span className="text-white text-xl sm:text-2xl font-light tracking-tight">
        {title}
      </span>
    </div>
  );
}

function ActiveCard({ title, description }) {
  return (
    <div
      className={`
        h-[180px] sm:h-[280px] md:h-[400px] rounded-2xl bg-[#fffdf7] shadow-lg border border-black/5 p-4 sm:p-6 md:p-8
        flex flex-col justify-between
        transform-gpu origin-center
        transition-shadow duration-[900ms] ease-in-out
        group-hover/item:shadow-2xl
      `}
    >
      <div className="flex-1">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight">{title}</h2>
        <p className="mt-2 sm:mt-4 text-xs sm:text-sm md:text-[15px] leading-relaxed text-black/70">
          {description}
        </p>
      </div>

      <div className="mt-3 sm:mt-6 flex items-center justify-between border-t border-black/10 pt-2 sm:pt-4 flex-shrink-0">
        <span className="text-sm sm:text-base md:text-lg font-medium">Tell me more</span>
        <span className="text-xl sm:text-2xl leading-none transition-transform duration-300 ease-out group-hover/item:translate-x-1">
          →
        </span>
      </div>
    </div>
  );
}

export default function FoodService() {
  const [active, setActive] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);

  const FADE_MS_ENTER = 5000;  // илүү удаан, smooth
  const FADE_MS_LEAVE = 7000;  // илүү удаан, smooth
  const HOVER_DELAY_MS = 180;

  const hoverTimer = useRef(null);
  const leaveTimer = useRef(null);

  const [prevBg, setPrevBg] = useState(ITEMS[0].bg);
  const [nextBg, setNextBg] = useState(ITEMS[0].bg);
  const [showNext, setShowNext] = useState(true);
  const [fadeDuration, setFadeDuration] = useState(FADE_MS_ENTER);

  useEffect(() => {
    const newBg = ITEMS[active].bg;
    if (newBg === nextBg) return;

    // Smooth transition without blink
    setPrevBg(nextBg);
    setNextBg(newBg);
    setShowNext(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    };
  }, []);

  const handleEnter = (idx) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (leaveTimer.current) clearTimeout(leaveTimer.current);

    setIsLeaving(false);
    setFadeDuration(FADE_MS_ENTER);

    hoverTimer.current = setTimeout(() => {
      setActive(idx);
    }, HOVER_DELAY_MS);
  };

  // ✅ leave дээр буцаахгүй (active хэвээр)
  const handleLeave = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  return (
    <section className="relative w-full min-h-screen sm:h-[90vh] sm:min-h-[620px] overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 fs-bg-layer">
        <img
          src={prevBg}
          alt=""
          style={{ 
            transitionDuration: `${fadeDuration}ms`,
            transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            opacity: showNext ? 0 : 1
          }}
          className="absolute inset-0 w-full h-full object-cover transition-opacity will-change-opacity"
          draggable="false"
        />

        <img
          src={nextBg}
          alt=""
          style={{
            transitionDuration: `${fadeDuration}ms`,
            transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            opacity: showNext ? 1 : 0
          }}
          className="absolute inset-0 w-full h-full object-cover transition-opacity will-change-opacity"
          draggable="false"
        />

        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen sm:h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-center group py-8 sm:py-0">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-full grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 overflow-visible mx-auto">
          {ITEMS.map((item, idx) => {
            const isActive = idx === active;

            return (
              <div
                key={item.key}
                className="group/item relative cursor-pointer"
                onMouseEnter={() => handleEnter(idx)}
                onMouseLeave={handleLeave}
              >
                <div className={`relative transition-transform duration-[900ms] ease-in-out ${
                  isActive 
                    ? "group-hover/item:z-20 scale-100" 
                    : "scale-75 group-hover/item:scale-100"
                }`}>
                  {isActive ? (
                    <div className="fs-card fs-card-active">
                      <ActiveCard
                        title={item.title}
                        description={item.description}
                      />
                    </div>
                  ) : (
                    <div className="fs-card">
                      <InactiveCard title={item.title} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
