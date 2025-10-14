import React from "react";
import singergirlImg from "@/assets/images/singergirl.jpg"; // Replace with your own image

const MasteringSection = () => (
  <section
    className="w-full flex flex-col md:flex-row items-center justify-center gap-8 py-12 px-4 "
    style={{
      background:
        "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
      maxWidth: "1920px",
      margin: "0 auto",
    }}
  >
    {/* Right: Image */}
    <div className="flex-1 flex justify-center items-center max-w-xl w-full">
      <img
        src={singergirlImg}
        alt="Recording Studio"
        className="rounded-2xl shadow-lg object-cover w-full max-w-xl h-[220px] sm:h-[300px] md:h-[340px] lg:h-[400px] xl:h-[420px]"
      />
    </div>
    {/* Left: Text Content */}
    <div className="flex-1 flex flex-col justify-center max-w-xl w-full">
      <h2 className="text-2xl lg:text-5xl font-semibold text-primary-500 mb-4 tracking-wide uppercase text-golden-glow">
        5. MASTERING
      </h2>
      <p className="text-gray-300 mb-6 text-md lg:text-lg">
        Finalize your music with professional mastering that provides the
        perfect loudness, clarity, and punch for commercial release. Our
        mastering engineers ensure your track is ready to compete globally
        across all major platforms.
      </p>
      <div className="flex gap-6 flex-wrap">
        <div
          className="flex flex-col items-left bg-transparent border border-primary-500 rounded-lg px-8 py-4 min-w-[120px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 215, 0, 0.08) 0%, rgba(0, 0, 0, 0) 60%)",
            boxShadow: "inset 0 12px 48px rgba(255, 215, 0, 0.06)",
          }}
        >
          <span
            className="text-primary-500 text-xl lg:text-[34px]"
            style={{
              fontFamily: "Poppins, serif",
              fontWeight: 600,
              fontStyle: "SemiBold",
              lineHeight: "36px",
              letterSpacing: "0%",
              verticalAlign: "middle",
            }}
          >
            50%
          </span>
          <span
            className="text-gray-300 mt-1 text-center text-xs"
            style={{
              fontFamily: "Poppins, ui-sans-serif, system-ui",
              fontWeight: 400,
              fontStyle: "Regular",
              lineHeight: "20px",
              letterSpacing: "0%",
              textAlign: "left",
              verticalAlign: "middle",
            }}
          >
            Loudness Optimization
          </span>
        </div>
        <div
          className="flex flex-col items-left bg-transparent border border-primary-500 rounded-lg px-8 py-4 min-w-[120px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 215, 0, 0.08) 0%, rgba(0, 0, 0, 0) 60%)",
            boxShadow: "inset 0 12px 48px rgba(255, 215, 0, 0.06)",
          }}
        >
          <span
            className="text-primary-500 text-xl lg:text-[34px]"
            style={{
              fontFamily: "Poppins, serif",
              fontWeight: 600,
              fontStyle: "SemiBold",
              lineHeight: "36px",
              letterSpacing: "0%",
              verticalAlign: "middle",
            }}
          >
            80%
          </span>
          <span
            className="text-gray-300 mt-1 text-center"
            style={{
              fontFamily: "Segoe UI Symbol, ui-sans-serif, system-ui",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "12px",
              lineHeight: "20px",
              letterSpacing: "0%",
              textAlign: "center",
              verticalAlign: "middle",
            }}
          >
            Cross-Platform Compatibility
          </span>
        </div>
      </div>
    </div>
  </section>
);

export default MasteringSection;
