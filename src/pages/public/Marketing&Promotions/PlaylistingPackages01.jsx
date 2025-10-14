import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const packageData = [
  {
    title: "Bronze Tier – $700",
    description:
      "Entry-Level Playlist Submission Package. Ideal for emerging artists wanting to test the waters.",
    features: [
      "Submission to 10 playlists (user-curated & genre-specific).",
      "Curator feedback and engagement data.",
      "Song metadata and profile optimization.",
      "Monthly performance insights.",
    ],
    reward:
      "Gives early traction, new listeners, and data to guide future marketing.",
  },
  {
    title: "Gold Tier – $1,500",
    isPopular: true,
    description:
      "Advanced Playlist Strategy + Editorial Prep: For artists with a strong single, fanbase, or launch plan.",
    features: [
      "Submission to 30 playlists, including high-traffic user lists.",
      "Editorial playlist consideration (Spotify for Artists pitch, verified profile setup).",
      "Social media profile review and optimization tips.",
      "Editorial pitch writing and metadata alignment.",
      "Expanded data analytics report.",
    ],
    reward: "Boosts playlist reach, streams, algorithms, and long-term growth.",
  },
  {
    title: "Platinum Tier – $3,000",
    description:
      "Premier Editorial Placement Campaign: For professional artists or high-priority singles.",
    features: [
      "Submission to 50+ playlists across major platforms.",
      "Guaranteed editorial playlist placements via insider networks and verified pitch partners.",
      "Artist brand and streaming profile audit.",
      "Personalized editorial playlist roll-out calendar.",
      "Dedicated campaign manager and real-time updates.",
      "Full analytics, ROI tracking, and next-step consultation.",
    ],
    reward:
      "Immediate legitimacy with rapid growth, income, and data for future opportunities.",
  },
];

const PackageCard = ({ title, description, features, reward, isPopular }) => {
  return (
    <div className="relative">
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-[#FDC700] to-[#FE9A00] text-black text-sm font-medium px-4 py-1 rounded-full">
            MOST POPULAR
          </div>
        </div>
      )}
      <div
        className={`rounded-2xl p-8 h-full border-2 border-primary-500/30 relative overflow-hidden flex flex-col ${
          isPopular ? "" : "bg-[#0F131A]"
        }`}
        style={
          isPopular
            ? {
                background:
                  "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 20%, rgba(0, 0, 0, 0.8) 100%)",
              }
            : {}
        }
      >
        <div className="relative z-10 flex flex-col h-full">
          <h3 className="text-2xl text-primary-500 font-semibold mb-4">
            {title}
          </h3>
          <p className="text-gray-300 text-sm mb-6 leading-relaxed">
            {description}
          </p>

          <ul className="space-y-4 mb-6 flex-1">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-gray-700 pt-4 mt-auto">
            <h4 className="text-white font-semibold mb-2">Reward</h4>
            <p className="text-gray-300 text-sm">{reward}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PlaylistingPackages = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      className="py-20 relative"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tag and Title */}
        <div className="text-center mb-16">
          <button
            className={`inline-flex items-center gap-2 border border-primary-500 px-4 py-2 rounded-full mb-6 enter-in ${
              inView ? "in-view" : ""
            }`}
          >
            <span className="flex items-center gap-2 text-primary-500 text-sm font-heading">
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Package Comparison
            </span>
          </button>
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 font-heading mb-6 split-in text-golden-glow ${
              inView ? "in-view" : ""
            }`}
          >
            {Array.from("MEDIA MARKETING PACKAGES").map((ch, i) => (
              <span
                key={i}
                className="char"
                style={{ animationDelay: `${i * 16}ms` }}
              >
                {ch}
              </span>
            ))}
          </h2>
          <p
            className={`text-gray-300 max-w-3xl mx-auto text-center enter-in ${
              inView ? "in-view" : ""
            }`}
          >
            Work with Grammy-winning producers and world-class engineers who've
            crafted hits for the biggest names in music.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch min-h-[600px]">
          {packageData.map((pkg, index) => (
            <div
              key={index}
              className={`enter-in ${inView ? "in-view" : ""} h-full flex`}
              style={{ "--enter-delay": `${index * 300}ms` }}
            >
              <PackageCard {...pkg} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlaylistingPackages;
