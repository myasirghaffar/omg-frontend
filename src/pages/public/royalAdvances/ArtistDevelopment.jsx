import { TrendingUp, Users, DollarSign, Music } from "lucide-react";
import { GoGraph } from "react-icons/go";
import { HiOutlineMusicNote } from "react-icons/hi";
import starsgolden from "../../../assets/icons/starsgolden.svg";
import React from "react";

const items = [
  {
    icon: GoGraph,
    title: "Viral Moment Funding",
    desc: "Have a song blowing up on TikTok or Spotify and need funding to seize the moment? Strike while the iron is hot with immediate capital.",
  },
  {
    icon: Users,
    title: "Tour Support",
    desc: "Need tour support but don't want to sign a 360 deal? Get the funding you need while keeping your independence and rights.",
  },
  {
    icon: DollarSign,
    title: "Merchandise Investment",
    desc: "Need merch for an upcoming tour but don't want to pay 30-40% for a Shopify advance? Get better rates with our artist-friendly terms.",
  },
  {
    icon: HiOutlineMusicNote,
    title: "Recording Projects",
    desc: "Need to fund a follow-up recording but don't want to surrender your rights to a label or publisher? Keep creating on your terms.",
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
        <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  </div>
);

const ArtistDevelopment = () => {
  return (
    <section className="py-16 md:py-20 bg-[#0A0E17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tag */}
        <div className="mb-4">
          <span className="inline-flex items-center rounded-full border border-primary-500 px-3 py-1.5 text-primary-500 text-sm font-heading gap-2">
            <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
            When To Use
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl lg:text-5xl font-heading font-semibold text-primary-500 tracking-wider mb-8 uppercase text-golden-glow">
          When to Use RoyFi?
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
