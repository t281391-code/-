import { useState, useEffect, useRef } from "react";

export default function Footer1() {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const faqRef = useRef(null);

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !titleRef.current || !faqRef.current) return;

      const vh = window.innerHeight;
      const rect = sectionRef.current.getBoundingClientRect();

      // Calculate scroll progress: 0 when element enters from bottom, 1 when it exits from top
      const raw = (vh - rect.top) / (vh + rect.height);
      const t = clamp01(raw);

      // Animate title (translateY from -50px to 0)
      const titleMove = (1 - t) * 50;
      titleRef.current.style.transform = `translateY(${titleMove}px)`;
      titleRef.current.style.opacity = t;

      // Animate FAQ list (translateY from 50px to 0)
      const faqMove = (1 - t) * 50;
      faqRef.current.style.transform = `translateY(${faqMove}px)`;
      faqRef.current.style.opacity = t;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const faqs = [
    {
      question: "What types of packaging do you offer?",
      answer: "We offer a wide range of packaging solutions including food service containers, food processing packaging, and agricultural packaging. Our products include cups, tubs, bowls, containers, and specialized packaging for various industries."
    },
    {
      question: "Do you deliver nationwide?",
      answer: "Yes, we provide nationwide delivery services. We work with reliable shipping partners to ensure your packaging orders arrive on time and in perfect condition."
    },
    {
      question: "Do you deliver globally?",
      answer: "Yes, we offer global delivery services. We have established shipping networks that allow us to deliver our packaging solutions to customers worldwide."
    },
    {
      question: "How do I place an order?",
      answer: "You can place an order through our online shop, contact our sales team directly, or use our credit application for bulk orders. Our team is ready to assist you with any questions about our products and services."
    },
    {
      question: "Do you offer sustainable packaging options?",
      answer: "Yes, sustainability is a core value at Yucca Packaging. We offer eco-friendly packaging options made from sustainable materials, designed to minimize environmental impact while maintaining high performance standards."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="w-full bg-[#f3efe6] py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left Column - Title and Button */}
          <div className="flex flex-col gap-4 sm:gap-6">
            <h2
              ref={titleRef}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light tracking-tight text-[#1D1D1B] leading-tight will-change-transform transition-opacity duration-300"
              style={{ transform: "translateY(50px)", opacity: 0 }}
            >
              <span className="block">Frequently asked</span>
              <span className="block">questions</span>
            </h2>
           
          </div>

          {/* Right Column - FAQ List */}
          <div
            ref={faqRef}
            className="flex flex-col will-change-transform transition-opacity duration-300"
            style={{ transform: "translateY(50px)", opacity: 0 }}
          >
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-300/50 last:border-b-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-4 sm:py-6 flex items-center justify-between gap-3 sm:gap-4 text-left group"
                >
                  <span className="text-base sm:text-lg font-normal text-[#1D1D1B] pr-4 sm:pr-8">
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 text-2xl text-[#1D1D1B] transition-transform duration-300 group-hover:scale-110">
                    {openIndex === index ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 4V12M4 8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="pb-6 pl-0 pr-16">
                    <p className="text-base text-[#1D1D1B]/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

