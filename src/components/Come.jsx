export default function Come() {
  return (
    <section className="w-full bg-[#f3efe6] py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-5xl md:text-10xl font-light text-[#1D1D1B] leading-tight text-center md:text-left">
              Committed to Excellence, always Innovating
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-[#1D1D1B] leading-relaxed">
              Remarkable packaging is our promise to you. What doesn't meet Yucca standards is refined until it does.
            </p>
            <div className="flex items-center gap-4">
             <button className="bg-black text-white px-3 py-0.7 text-lg font-medium rounded-full hover:bg-[#1D1D1B] hover:scale-105 hover:shadow-lg transition-all duration-200 ease-in-out cursor-pointer">
                About us
              </button>
             
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-300"></div>

        {/* Middle Section - Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">•</span>
              <h3 className="text-2xl font-medium text-[#1D1D1B]">Our Mission</h3>
            </div>
          </div>
          <div>
            <p className="text-lg text-[#1D1D1B] leading-relaxed">
              We provide world-class, compliant packaging from trusted global partners to food service, food processing, and agricultural businesses across the globe.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-300"></div>

        {/* Bottom Section - Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">•</span>
              <h3 className="text-2xl font-medium text-[#1D1D1B]">Our Vision</h3>
            </div>
          </div>
          <div>
            <p className="text-lg text-[#1D1D1B] leading-relaxed">
              To be the trusted, industry-leading packaging supplier, known for ethical practices, reliable supply and dedication to sustainable innovation.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

