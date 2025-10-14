import { useEffect, useRef, useState } from "react";
import {
  Music,
  Award,
  ShoppingBag,
  Building,
  Headphones,
  Users,
} from "lucide-react";
import Modal from "../../../components/ui/Modal";
import starsgolden from "../../../assets/icons/starsgolden.svg";

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  cardStyle = "bg-[#0F131A]",
  hoverGradient = "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
  onReadMore,
  isHighlighted = false,
}) => {
  return (
    <div
      className={`flex flex-col ${
        isHighlighted ? "bg-primary-500" : cardStyle
      } justify-between backdrop-blur-sm border border-primary-500/20 rounded-2xl p-6 transition-all duration-300 group hover:border-primary-500 relative overflow-hidden h-64`}
    >
      {/* Gradient overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:backdrop-blur-[20px] transition-opacity duration-300"
        style={{
          background: hoverGradient,
        }}
      />
      {/* Content wrapper to stay above gradient */}
      <div className="relative z-10 flex flex-col items-center text-center h-full justify-between">
        <div className="flex flex-col items-center">
          <div
            className={`${
              isHighlighted ? "bg-white/20" : "bg-[#D4AF371A]"
            } w-12 h-12 rounded-full flex items-center border border-primary-500/50 justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#FDC700] group-hover:to-[#FE9A00]`}
          >
            <Icon
              className={`w-6 h-6 ${
                isHighlighted ? "text-white" : "text-primary-500"
              } group-hover:text-black`}
            />
          </div>
          <h3
            className={`text-lg font-semibold ${
              isHighlighted ? "text-white" : "text-white"
            } group-hover:text-primary-500 mb-3 font-heading`}
          >
            {title}
          </h3>
          <p
            className={`${
              isHighlighted ? "text-white" : "text-white/80"
            } font-normal text-sm group-hover:text-white mb-4 flex-grow`}
          >
            {description}{" "}
            <button
              onClick={onReadMore}
              className="text-primary-500 text-sm font-semibold hover:text-primary-700 transition-colors inline"
            >
              Read More...
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

const OurFeatures = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const features = [
    {
      icon: Users,
      title: "Global Music Distribution",
      description:
        "We provide digital distribution to all major DSPs including Spotify, Apple Music, TikTok, YouTube, Amazon, Tidal, Pandora, and Deezer.",
      isHighlighted: false,
      details: `We provide digital distribution to all major DSPs including Spotify, Apple Music, TikTok, YouTube, Amazon, Tidal, Pandora, and Deezer.

Whether you're releasing a single or managing a catalog, you'll benefit from:
• Direct access to top platforms
• Full metadata control and asset management
• Real-time royalty tracking and payouts
• A backend trusted by elite indie labels worldwide

Your music. Our network. Global impact.`,
    },
    {
      icon: Award,
      title: "Industry-Grade Marketing & Promotion",
      description:
        "Led by industry veterans, our AM&P Division runs strategic, scalable campaigns that rival major-label execution.",
      isHighlighted: false,
      details: `Led by industry veterans, our AM&P Division runs strategic, scalable campaigns that rival major-label execution:

• Cross-platform marketing & paid media
• National/international campaign strategies
• Audience development & monetization
• Creative branding & digital activations

From viral buzz to long-term growth, we turn momentum into movement.`,
    },
    {
      icon: Award,
      title: "A Robust Artist Services Marketplace",
      description:
        "Need a playlist push? A viral TikTok campaign? A polished press rollout?",
      isHighlighted: false,
      details: `Need a playlist push? A viral TikTok campaign? A polished press rollout?

Our on-demand marketplace delivers:
• Playlist pitching & DSP support
• Publicity, blog coverage & media placements
• Paid ad campaigns on IG, TikTok, and YouTube
• Influencer marketing & email promotions
• Mix show DJ & Radio Marketing

Our AM&P partners are elite strategists behind some of the industry's most successful artists and global campaigns. Every service is professionally executed with built-in reporting, milestone tracking, and optional hands-on campaign management. Customize your rollout or collaborate with our AM&P team.`,
    },
    {
      icon: Award,
      title: "A Boutique Record Label Division",
      description:
        "Opulence Music Group selectively signs and develops rising talent.",
      isHighlighted: false,
      details: `Opulence Music Group selectively signs and develops rising talent. For our roster, we provide:

• Full-service rollout planning
• Tour and visual production
• Brand partnerships & licensing
• Content development & catalog strategy

It's a boutique label experience — backed by enterprise-grade support.`,
    },
    {
      icon: Award,
      title: "Grammy Award Winning Music Production & Song Writing",
      description:
        "Opulence Music Group offers Grammy Award–winning music production services powered by a network of Grammy-recognized producers.",
      isHighlighted: false,
      details: `Opulence Music Group offers Grammy Award–winning music production services powered by a network of Grammy-recognized producers, songwriters, vocal directors, and mix/master engineers. From concept to chart-ready master, we handle song development, vocal production, live instrumentation, sound design, orchestration, top-line writing, sample clearance, and delivery in stereo and Dolby Atmos.

Our team works across Pop, R&B, Hip-Hop, K-Pop, Rock, Country, Latin, Afrobeats, and contemporary crossover, aligning creative vision with A&R strategy, timelines, and budget to build records that connect and convert. With credits across Billboard-charting and RIAA-certified releases, we pair world-class studios with elite engineering to ensure radio, streaming, and sync-ready masters—complete with labeled stems, alt mixes, and metadata for seamless distribution.

Discreet, white-glove management and transparent rights administration keep your project protected while we elevate the sound. Bring us a voice note or a nearly finished track—we'll deliver a record worthy of your name.`,
    },
    {
      icon: Award,
      title: "Free 30-Minute A&R Consultation",
      description:
        "Ready to speak with our Sr. VPs of A&R? Submit the items below and, if approved, you'll receive a scheduling link.",
      isHighlighted: false,
      details: `Ready to speak with our Sr. VPs of A&R? Submit the items below and, if approved, you'll receive a scheduling link to book a free 30-minute call with our team.

What to submit (required):
• Music (streaming link or MP3/ZIP of 2–3 best songs)
• Artist Bio (100–300 words)
• Socials: Instagram & TikTok handles
• Contact: Full Name, AKA/Stage Name, Email, Phone`,
    },
  ];

  const handleReadMore = (feature) => {
    setSelectedFeature(feature);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFeature(null);
  };

  return (
    <section ref={sectionRef} className="py-20 relative bg-[#0A0E17]">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-primary-500/20 to-transparent opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Tagline */}
        <div
          className={`flex justify-center mb-6 enter-in ${
            inView ? "in-view" : ""
          }`}
          style={{ "--enter-delay": "50ms" }}
        >
          <div className="inline-flex items-center gap-2 border border-primary-500 px-4 py-2 rounded-full select-text">
            <span
              className={`flex items-center gap-2 text-primary-500 text-sm font-poppins split-in ${
                inView ? "in-view" : ""
              }`}
            >
              <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
              Our Features
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h2
          className={`text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 text-center mb-16 font-heading select-text split-in text-golden-glow ${
            inView ? "in-view" : ""
          }`}
        >
          PLATFORM FEATURES
        </h2>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`enter-in ${inView ? "in-view" : ""}`}
              style={{ "--enter-delay": `${index * 200}ms` }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                isHighlighted={feature.isHighlighted}
                onReadMore={() => handleReadMore(feature)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedFeature?.title}
        size="xl"
      >
        {selectedFeature && (
          <div className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                {selectedFeature.details}
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-gray-700">
              <button
                onClick={closeModal}
                className="px-6 py-2 bg-primary-500 text-black rounded-lg hover:bg-primary-400 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default OurFeatures;
