import artistIcon from "@/assets/icons/artistIcon.svg";
import marketingIcon from "@/assets/icons/marketingIcon.svg";
import productionIcon from "@/assets/icons/production.svg";
import networkingIcon from "@/assets/icons/networkingIcon.svg";
import React from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const items = [
  {
    icon: artistIcon,
    title: "Artist Development",
    desc: "Comprehensive career guidance from industry veterans with decades of experience",
  },
  {
    icon: marketingIcon,
    title: "Marketing & Promotion",
    desc: "Full‑scale marketing campaigns leveraging our executive network and industry connections",
  },
  {
    icon: productionIcon,
    title: "Production Support",
    desc: "Access to Grammy‑winning producers and world‑class recording facilities",
  },
  {
    icon: networkingIcon,
    title: "Industry Networking",
    desc: "Direct introductions to key industry players, from A&Rs to radio programmers",
  },
];

const Card = ({ icon, title, desc }) => (
  <div className="relative rounded-xl border-2 border-primary-500/50 bg-gradient-to-br from-[#ffd700]/15 to-black/80 backdrop-blur-sm p-6 md:p-7 hover:border-primary-500/50 transition-colors">
    <div className="flex items-start gap-4">
      <div className="h-16 w-16 shrink-0 rounded-full border border-primary-500/50 flex items-center justify-center bg-black/30 text-primary-500">
        {typeof icon === "string" ? (
          <img src={icon} alt="" className="h-8 w-8 object-contain" />
        ) : (
          React.createElement(icon, { className: "h-5 w-5" })
        )}
      </div>
      <div>
        <h3 className="text-white font-semibold text-lg mb-1">{title}</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  </div>
);

const ArtistDevelopment = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tag */}
        <div className="mb-4">
          <span className="flex items-center justify-center gap-2 border border-primary-500 px-4 py-2 rounded-full text-primary-500 text-sm font-poppins max-w-[180px]">
            <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />
            Meet Our Team
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl lg:text-5xl font-heading font-semibold text-primary-500 tracking-wider mb-8 text-golden-glow">
          ARTIST DEVELOPMENT
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {items.map((it, i) => (
            <Card key={i} {...it} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtistDevelopment;
