import { useEffect, useRef } from "react";

export default function Borning1() {
  const leftStandards = [
    "FDA",
    "BRCGS",
    "GRS",
    "DIN CERTCO",
    "TÜV OK Compost Industrial",
    "ISO 14001",
    "ISO 45001",
  ];

  const rightStandards = [
    "EU 10/2011",
    "FSC",
    "BPI",
    "TÜV OK Compost Home",
    "ISO 9001",
    "ISO 22000",
    "FSSC 22000",
  ];

  const titleRef = useRef(null);
  const descRef = useRef(null);
  const standardsRefs = useRef([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("borning1-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe title
    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    // Observe description
    if (descRef.current) {
      observer.observe(descRef.current);
    }

    // Observe all standards - use setTimeout to ensure refs are set
    setTimeout(() => {
      standardsRefs.current.forEach((ref) => {
        if (ref) observer.observe(ref);
      });
    }, 100);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#f3efe6] py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left - Title */}
          <div>
            <h2
              ref={titleRef}
              className="borning1-fade-up text-5xl md:text-6xl font-light text-[#1D1D1B] leading-tight"
            >
              Factory & Product Standards
            </h2>
          </div>

          {/* Right - Description */}
          <div>
            <p
              ref={descRef}
              className="borning1-fade-up text-lg text-[#1D1D1B] leading-relaxed"
              style={{ transitionDelay: "0.1s" }}
            >
              Our partners share our commitment to responsible practices, so you can trust that every product is held to the highest standards.
            </p>
          </div>
        </div>

        {/* Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-0">
            {leftStandards.map((standard, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el) standardsRefs.current[index] = el;
                }}
                className="borning1-fade-up"
                style={{ transitionDelay: `${(index + 2) * 0.1}s` }}
              >
                <div className="py-4">
                  <span className="text-lg text-[#1D1D1B]">{standard}</span>
                </div>
                {index < leftStandards.length - 1 && (
                  <div className="w-full h-px bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-0">
            {rightStandards.map((standard, index) => {
              const rightIndex = leftStandards.length + index;
              return (
                <div
                  key={index}
                  ref={(el) => {
                    if (el) standardsRefs.current[rightIndex] = el;
                  }}
                  className="borning1-fade-up"
                  style={{ transitionDelay: `${(rightIndex + 2) * 0.1}s` }}
                >
                  <div className="py-4">
                    <span className="text-lg text-[#1D1D1B]">{standard}</span>
                  </div>
                  {index < rightStandards.length - 1 && (
                    <div className="w-full h-px bg-gray-300"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

