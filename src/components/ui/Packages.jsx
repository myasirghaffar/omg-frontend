import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import starsgolden from "../../assets/icons/starsgolden.svg";

const PackageCard = ({
  title,
  price,
  description,
  features,
  whatYouProvide,
  isPopular,
  fullWidth,
  moreDetails,
  onReadMore,
}) => {
  // Show only first 4 features on card, rest in modal
  const displayFeatures = features.slice(0, 4);
  const hasMoreFeatures = features.length > 4;

  return (
    <div className="relative w-full h-full min-h-[380px]">
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-[#FDC700] to-[#FE9A00] text-black text-sm font-medium px-4 py-1 rounded-full">
            MOST POPULAR
          </div>
        </div>
      )}
      <div
        className={`rounded-2xl p-6 sm:p-8 h-full min-h-[380px] border border-primary-500/20 relative overflow-hidden flex flex-col ${
          isPopular ? "" : "bg-[#0A0E15]"
        }`}
        style={
          isPopular
            ? {
                background:
                  "linear-gradient(125.6deg, rgba(0, 0, 0, 0.9) 0%, rgba(255, 215, 0, 0.15) 50%, rgba(0, 0, 0, 0.9) 100%)",
              }
            : {}
        }
      >
        <div className="relative z-10 flex flex-col h-full min-h-full">
          {/* Title */}
          <h3 className="text-xl sm:text-2xl text-primary-500 font-semibold mb-4">
            {title}
          </h3>

          {/* Description - Only show if no features or very short */}
          {description && !features.length && (
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              {description}
            </p>
          )}

          {/* Features List - Show only 4 */}
          <ul className="space-y-3 mb-4 flex-1">
            {displayFeatures.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm leading-relaxed">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          {/* Read More Link - Always show if moreDetails exists */}
          <div className="mt-auto pt-4">
            <button
              onClick={onReadMore}
              className="text-primary-500 hover:text-primary-400 transition-colors duration-300 font-medium text-left text-sm"
            >
              Read More...
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Packages = ({
  sectionTag = "✨ Package Comparison",
  sectionTitle = "PACKAGES",
  sectionDescription = "",
  packages = [],
  gridCols = 3,
  backgroundColor,
}) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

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

  // Determine if we need special layout
  const packageCount = packages.length;
  const useSpecialLayout =
    ((packageCount === 4 || packageCount === 5) && gridCols === 2) ||
    (packageCount === 4 && gridCols === 3);

  // For special layout: first 3 cards, then remaining cards centered
  const renderSpecialLayout = () => {
    const topRowPackages = packages.slice(0, 3);
    const bottomRowPackages = packages.slice(3);

    return (
      <>
        {/* Top Row - 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-8">
          {topRowPackages.map((pkg, index) => (
            <div
              key={index}
              className={`enter-in ${inView ? "in-view" : ""} flex w-full`}
              style={{ "--enter-delay": `${index * 300}ms` }}
            >
              <PackageCard
                {...pkg}
                onReadMore={() => setSelectedPackage(pkg)}
              />
            </div>
          ))}
        </div>

        {/* Bottom Row - Remaining cards centered with same width as top row */}
        {bottomRowPackages.length > 0 && (
          <div className="flex flex-wrap justify-center gap-8">
            {bottomRowPackages.map((pkg, index) => (
              <div
                key={index + 3}
                className={`enter-in ${
                  inView ? "in-view" : ""
                } flex w-full md:w-[calc(33.333%-1.33rem)]`}
                style={{ "--enter-delay": `${(index + 3) * 300}ms` }}
              >
                <PackageCard
                  {...pkg}
                  onReadMore={() => setSelectedPackage(pkg)}
                />
              </div>
            ))}
          </div>
        )}
      </>
    );
  };

  const gridColsClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  }[gridCols];

  return (
    <>
      <section
        ref={sectionRef}
        className="py-20 relative"
        style={
          backgroundColor || {
            background:
              "linear-gradient(180deg, #000000 0%, #101828 50%, #000000 100%)",
          }
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tag and Title */}
          <div className="text-center mb-16">
            <button
              className={`inline-flex items-center border border-primary-500 px-4 py-2 rounded-full mb-6 enter-in ${
                inView ? "in-view" : ""
              }`}
            >
              <span className="flex items-center gap-2 text-primary-500 text-sm font-heading">
                <img src={starsgolden} alt="Stars Golden" className="w-4 h-4" />{" "}
                {sectionTag}
              </span>
            </button>
            <h2
              className={`text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-500 font-heading mb-6 split-in text-golden-glow ${
                inView ? "in-view" : ""
              }`}
            >
              {Array.from(sectionTitle).map((ch, i) => (
                <span
                  key={i}
                  className="char"
                  style={{ animationDelay: `${i * 16}ms` }}
                >
                  {ch}
                </span>
              ))}
            </h2>
            {sectionDescription && (
              <p
                className={`text-gray-300 max-w-3xl mx-auto text-center enter-in ${
                  inView ? "in-view" : ""
                }`}
              >
                {sectionDescription}
              </p>
            )}
          </div>

          {/* Packages Grid */}
          {useSpecialLayout ? (
            renderSpecialLayout()
          ) : (
            <div className={`grid ${gridColsClass} gap-8 items-stretch`}>
              {packages.map((pkg, index) => (
                <div
                  key={index}
                  className={`enter-in ${inView ? "in-view" : ""} flex w-full ${
                    pkg.fullWidth ? "md:col-span-full" : ""
                  }`}
                  style={{ "--enter-delay": `${index * 300}ms` }}
                >
                  <PackageCard
                    {...pkg}
                    onReadMore={() => setSelectedPackage(pkg)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal for Package Details */}
      <Modal
        isOpen={!!selectedPackage}
        onClose={() => setSelectedPackage(null)}
        title={selectedPackage?.title || ""}
        size="lg"
      >
        {selectedPackage && (
          <div className="space-y-6">
            {/* Price */}
            {selectedPackage.price && (
              <div>
                <h4 className="text-primary-500 font-semibold mb-2">Price</h4>
                <p className="text-gray-300 text-lg">{selectedPackage.price}</p>
              </div>
            )}

            {/* Description */}
            {selectedPackage.description && (
              <div>
                <h4 className="text-primary-500 font-semibold mb-2">
                  Description
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {selectedPackage.description}
                </p>
              </div>
            )}

            {/* All Features */}
            {selectedPackage.features &&
              selectedPackage.features.length > 0 && (
                <div>
                  <h4 className="text-primary-500 font-semibold mb-3">
                    What's Included
                  </h4>
                  <ul className="space-y-2">
                    {selectedPackage.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* What You Provide */}
            {selectedPackage.whatYouProvide &&
              selectedPackage.whatYouProvide.length > 0 && (
                <div>
                  <h4 className="text-primary-500 font-semibold mb-3">
                    What You Provide
                  </h4>
                  <ul className="space-y-2">
                    {selectedPackage.whatYouProvide.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-primary-500 flex-shrink-0">
                          •
                        </span>
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Additional Details from moreDetails */}
            {selectedPackage.moreDetails && (
              <>
                {selectedPackage.moreDetails.overview && (
                  <div>
                    <h4 className="text-primary-500 font-semibold mb-2">
                      Overview
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedPackage.moreDetails.overview}
                    </p>
                  </div>
                )}

                {selectedPackage.moreDetails.benefits && (
                  <div>
                    <h4 className="text-primary-500 font-semibold mb-3">
                      Additional Benefits
                    </h4>
                    <ul className="space-y-2">
                      {selectedPackage.moreDetails.benefits.map(
                        (benefit, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300">{benefit}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

                {selectedPackage.moreDetails.deliverables && (
                  <div>
                    <h4 className="text-primary-500 font-semibold mb-3">
                      Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {selectedPackage.moreDetails.deliverables.map(
                        (item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300">{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

                {selectedPackage.moreDetails.timeline && (
                  <div>
                    <h4 className="text-primary-500 font-semibold mb-2">
                      Timeline
                    </h4>
                    <p className="text-gray-300">
                      {selectedPackage.moreDetails.timeline}
                    </p>
                  </div>
                )}

                {selectedPackage.moreDetails.notes && (
                  <div className="bg-primary-500/10 border border-primary-500/20 rounded-lg p-4">
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {selectedPackage.moreDetails.notes}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </Modal>
    </>
  );
};

export default Packages;
