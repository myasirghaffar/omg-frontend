import React from "react";
import bannerImage from "@/assets/images/artist-dashboard.jpg";
import { Check } from "lucide-react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const Benefit = ({ children }) => (
  <li className="flex items-start gap-2 text-gray-300 text-sm md:text-base">
    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center text-primary-500">
      <Check className="h-5 w-5" />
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
            <span className="flex items-center gap-2 text-primary-500 text-sm font-poppins">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Artist Dashboards
            </span>
          </div>
        </div>

        <h2 className="text-center text-3xl lg:text-5xl font-heading font-semibold text-primary-500 mb-10 tracking-widest leading-relaxed md:leading-tight uppercase text-golden-glow">
          EMPOWER ARTISTS WITH
          <br /> TRANSPARENT TOOLS
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left image */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-primary-500/20 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
              <img
                src={bannerImage}
                alt="Artist dashboard preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right content */}
          <div>
            <p className="text-gray-300 text-sm md:text-base leading-7 mb-6">
              Give your artists full visibility into their music performance.
              Our dashboards provide a streamlined portal to track revenue,
              manage releases, and handle royalty splits—all under your
              white‑label brand.
            </p>

            <h3 className="text-primary-500 font-heading font-bold tracking-[0.3rem] mb-4">
              BENEFITS :
            </h3>
            <ul className="space-y-3">
              <Benefit>
                Transparent earnings tracking & export‑ready reports.
              </Benefit>
              <Benefit>
                Direct control over release timelines and metadata.
              </Benefit>
              <Benefit>
                View detailed royalty splits and collaborator shares.
              </Benefit>
              <Benefit>
                Easy navigation designed for artists of all levels.
              </Benefit>
              <Benefit>Diversity through world.</Benefit>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtistDashboards;
