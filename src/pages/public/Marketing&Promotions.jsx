import GetInTouch from "./Marketing&Promotions/GetInTouch";
import HeroMerketing from "./Marketing&Promotions/heroMerketing";
import OurStories from "./Marketing&Promotions/ourStories";
import { stories } from "@/data/stories";
import OverviewSection from "./Marketing&Promotions/OverviewSection";
import OurProgress from "./Marketing&Promotions/OurProgress";
import PlaylistingBanner from "./Marketing&Promotions/PlaylistingBanner";
import WhyChooseUs from "./Marketing&Promotions/WhyChooseUs";
import Packages from "@/components/ui/Packages";
import {
  playlistingPackages,
  publicRelationsPackages,
  socialMediaMarketingPackages,
  socialMediaAdvertisingPackages,
  socialMediaPostingPackages,
  emailMarketingPackages,
  influencerMarketingPackages,
  blogPackages,
  merchandisePackages,
} from "@/data/marketingPackages";
import {
  streetMarketingPackages,
  recordPoolPackages,
  mixShowDJPackages,
  collegeTourPackages,
  musicVideoProductionPackages,
  musicVideoPromotionPackages,
  musicProductionPackages,
  songwritingPackages,
  artistFeaturePackages,
} from "@/data/additionalPackages";
import FaqSection from "./Marketing&Promotions/faqSection";

const MarketingPromotions = () => {
  return (
    <div className="min-h-screen">
      <HeroMerketing />
      <OverviewSection />
      <OurProgress />
      <PlaylistingBanner />

      {/* Playlisting Services */}
      <Packages
        sectionTag="Playlisting Services"
        sectionTitle="EDITORIAL PLAYLISTING SERVICES"
        sectionDescription="Choose the package that best fits your career stage and marketing goals."
        packages={playlistingPackages}
        gridCols={3}
      />

      {/* Public Relations Services */}
      <Packages
        sectionTag="PR Services"
        sectionTitle="PUBLIC RELATIONS PACKAGES"
        sectionDescription="Get featured and build credibility through strategic PR placement."
        packages={publicRelationsPackages}
        gridCols={2}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Social Media Marketing & Public Relations */}
      <Packages
        sectionTag="Social Media & PR"
        sectionTitle="SOCIAL MEDIA MARKETING & PUBLIC RELATIONS"
        sectionDescription="Comprehensive social media management with integrated PR strategy."
        packages={socialMediaMarketingPackages}
        gridCols={2}
      />

      {/* Social Media Advertising Packages */}
      <Packages
        sectionTag="Social Ads"
        sectionTitle="SOCIAL MEDIA ADVERTISING PACKAGES"
        sectionDescription="Targeted ad campaigns to boost visibility and grow your fanbase."
        packages={socialMediaAdvertisingPackages}
        gridCols={3}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Social Media Posting Packages */}
      <Packages
        sectionTag="Content Creation"
        sectionTitle="SOCIAL MEDIA POSTING PACKAGES"
        sectionDescription="Professional content creation for consistent social media presence."
        packages={socialMediaPostingPackages}
        gridCols={3}
      />

      {/* Email Marketing Campaign Packages */}
      <Packages
        sectionTag="Email Marketing"
        sectionTitle="EMAIL MARKETING CAMPAIGN PACKAGES"
        sectionDescription="Direct fan engagement through strategic email campaigns."
        packages={emailMarketingPackages}
        gridCols={3}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Influencer Marketing Packages */}
      <Packages
        sectionTag="Influencer Marketing"
        sectionTitle="INFLUENCER MARKETING PACKAGES"
        sectionDescription="Leverage influencer collaborations to amplify your reach and credibility."
        packages={influencerMarketingPackages}
        gridCols={2}
      />

      {/* Blog Creation & Management Packages */}
      <Packages
        sectionTag="Blog Services"
        sectionTitle="BLOG CREATION & MANAGEMENT PACKAGES"
        sectionDescription="Build your storytelling platform with professional blog services."
        packages={blogPackages}
        gridCols={3}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Merchandise Packages */}
      <Packages
        sectionTag="Merchandise"
        sectionTitle="MERCHANDISE PACKAGES"
        sectionDescription="Launch and scale your merchandise line with full e-commerce support."
        packages={merchandisePackages}
        gridCols={2}
      />

      {/* Street Marketing Packages */}
      <Packages
        sectionTag="Street Marketing"
        sectionTitle="STREET MARKETING PACKAGES"
        sectionDescription="Grassroots promotion through physical distribution in key markets."
        packages={streetMarketingPackages}
        gridCols={2}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Record Pool Campaign Packages */}
      <Packages
        sectionTag="Record Pool"
        sectionTitle="RECORD POOL CAMPAIGN PACKAGES"
        sectionDescription="Get your music into DJ networks for club and lounge exposure."
        packages={recordPoolPackages}
        gridCols={2}
      />

      {/* Mix Show DJ Campaign Packages */}
      <Packages
        sectionTag="Mix Show DJ"
        sectionTitle="MIX SHOW DJ CAMPAIGN PACKAGES"
        sectionDescription="Radio exposure through mix show DJ networks and syndicated programs."
        packages={mixShowDJPackages}
        gridCols={2}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* College Tour Packages */}
      <Packages
        sectionTag="College Tours"
        sectionTitle="COLLEGE TOUR PACKAGES"
        sectionDescription="Build grassroots buzz through strategic college campus tours."
        packages={collegeTourPackages}
        gridCols={3}
      />

      {/* Music Video Production Packages */}
      <Packages
        sectionTag="Video Production"
        sectionTitle="MUSIC VIDEO PRODUCTION PACKAGES"
        sectionDescription="Professional video production from concept to final cut."
        packages={musicVideoProductionPackages}
        gridCols={2}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Music Video Promotion Packages */}
      <Packages
        sectionTag="Video Promotion"
        sectionTitle="MUSIC VIDEO PROMOTION PACKAGES"
        sectionDescription="Amplify your video reach with strategic promotion campaigns."
        packages={musicVideoPromotionPackages}
        gridCols={2}
      />

      {/* Music Production Packages */}
      <Packages
        sectionTag="Music Production"
        sectionTitle="MUSIC PRODUCTION PACKAGES"
        sectionDescription="Work with top producers to create industry-standard tracks."
        packages={musicProductionPackages}
        gridCols={2}
        backgroundColor={{
          background:
            "linear-gradient(180deg, #000000 0%, #0A1525 50%, #000000 100%)",
        }}
      />

      {/* Songwriting Packages */}
      <Packages
        sectionTag="Songwriting"
        sectionTitle="SONGWRITING PACKAGES"
        sectionDescription="Collaborate with professional songwriters to craft your next hit."
        packages={songwritingPackages}
        gridCols={3}
      />

      {/* Artist Feature Packages */}
      <Packages
        sectionTag="Artist Features"
        sectionTitle="ARTIST FEATURE PACKAGES"
        sectionDescription="Collaborate with established artists to elevate your music."
        packages={artistFeaturePackages}
        gridCols={2}
      />

      <WhyChooseUs />
      <OurStories features={stories} />
      <FaqSection />
      <GetInTouch />
    </div>
  );
};

export default MarketingPromotions;
