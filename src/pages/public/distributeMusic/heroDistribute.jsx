import vectorherobg from "../../../assets/icons/vectorherobg01.svg";
const heroDistribute = () => {
  return (
    <section className="relative min-h-[60vh] bg-[#0A0E17] flex items-center justify-center overflow-hidden z-10 pt-32 pb-12">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute"
          style={{
            width: "771.6652796528106px",
            height: "625.9072847179522px",
            top: "-150px",
            left: "-150px",
            transform: "rotate(-10deg)",
            // opacity: '.1',
          }}
        >
          <img
            src={vectorherobg}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Tagline Box */}
        {/* <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-8">
        
          <span className="text-primary-500 text-sm font-medium font-body">
            ✨ THE INDUSTRY'S MOST POWERFUL NETWORK
          </span>
        </div> */}

        {/* Main Heading */}
        <h1 className="text-3xl md:text-7xl lg:text-8xl font-semibold mb-8 leading-tight font-heading gap-8">
          <span className="text-primary-500 text-4xl md:text-[56px] lg:text-[76px] block leading-tight uppercase text-golden-glow">
            Distribute Now Your
            <br /> Music Globally
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-lg text-white/80 max-w-2xl mx-auto mt-8">
          Leverage our white-label platform powered by SonoSuite to deliver your
          music to 200+ DSPs, track your earnings, and build your brand—all
          under your own label.
        </p>
      </div>
    </section>
  );
};

export default heroDistribute;
