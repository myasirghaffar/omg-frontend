import starsgolden from "../../../assets/icons/starsgolden.svg";
const OurStoriesCard = ({
  title,
  subtitle,
  description,
  avatar,
  cardStyle = "bg-[#020305]",
  hoverGradient = "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.3) 0%, rgba(0, 0, 0, 0.8) 100%)",
}) => {
  return (
    <div
      className={`flex flex-col ${cardStyle} justify-center bg-[#0F131A] hover:bg-[${hoverGradient}] border border-primary-500/20 rounded-2xl p-8 transition-all duration-300 group hover:border-primary-500 relative overflow-hidden`}
    >
      {/* Gradient overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:backdrop-blur-[20px] transition-opacity duration-300"
        style={{
          background: hoverGradient,
        }}
      />
      {/* Content wrapper to stay above gradient */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {avatar ? (
          <img
            src={avatar}
            alt={title}
            className="w-14 h-14 rounded-full object-cover mb-4 border border-primary-500"
          />
        ) : (
          <div className="bg-[#D4AF371A] w-12 h-12 rounded-full border border-primary-500/50 mb-6" />
        )}
        <h3 className="text-[20px] md:text-[24px] text-white font-semibold mb-1 group-hover:text-primary-500">
          {title}
        </h3>
        {subtitle && (
          <p className="text-[12px] text-[#C6C6C6] mb-4">{subtitle}</p>
        )}
        {description && (
          <p className="text-gray-300 font-normal text-[14px] leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

const OurStories = ({
  tagline = "Our Story",
  heading = "Success Story",
  features = [],
  background = "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
  cardStyle,
  hoverGradient,
}) => {
  return (
    <section className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-primary-500/20 to-transparent opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Tagline */}
        {tagline && (
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center border border-primary-500 px-4 py-2 rounded-full select-text">
              <span className="flex items-center gap-2 text-primary-500 text-sm font-heading">
                <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
                {tagline}
              </span>
            </div>
          </div>
        )}

        {/* Main Heading */}
        {heading && (
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 text-center mb-10 font-heading select-text uppercase text-golden-glow">
            {heading.split("\n").map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </h2>
        )}

        {/* ourStories Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <OurStoriesCard
              key={index}
              title={feature.title}
              subtitle={feature.subtitle}
              description={feature.description}
              avatar={feature.avatar}
              cardStyle={cardStyle}
              hoverGradient={hoverGradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStories;
