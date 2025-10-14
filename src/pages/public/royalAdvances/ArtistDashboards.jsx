import React from "react";
import cashImage from "@/assets/images/cash.png";
import { Dot } from "lucide-react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const Benefit = ({ children }) => (
  <li className="flex items-start gap-2 text-gray-300 text-sm md:text-base">
    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center text-primary-500">
      <Dot className="h-7 w-7" />
    </span>
    <span>{children}</span>
  </li>
);

const ArtistDashboards = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full">
            <span className="flex items-center gap-2 text-primary-500 text-sm font-medium">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Royalty Advance
            </span>
          </div>
        </div>

        <h2 className="text-center text-3xl lg:text-5xl font-heading font-semibold text-primary-500 mb-10 uppercase text-golden-glow">
          What is a Royalty
          <br /> Advance?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left image */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-primary-500/20 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <img
                src={cashImage}
                alt="Artist dashboard preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right content */}
          <div>
            <p className="text-gray-300 text-sm md:text-base leading-7 mb-6">
              <span className="text-primary-500">Royalty advance</span> is
              upfront funding based on the earnings from your existing catalog
              and future expected revenue. It's not a loan. You don't pay
              monthly installments or interest. Instead, we recoup from your
              future streaming royalties until the advance is paid back — after
              that, you keep 100% again.
            </p>

            <h3 className="text-primary-500 text-lg md:text-[24px] font-heading font-semibold tracking-wide mb-4 uppercase">
              What You DON'T Give Up :
            </h3>
            <ul className="space-y-3">
              <Benefit>No Master Ownership</Benefit>
              <Benefit>No Long-Term Commitment</Benefit>
              <Benefit>No Publishing Rights</Benefit>
              <Benefit>No Personal Credit Checks</Benefit>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtistDashboards;
