import GetInTouch from "./royalAdvances/GetInTouch";
import HeroRoyal from "./royalAdvances/heroRoyal";
import ArtistDashboards from "./royalAdvances/ArtistDashboards";
import FinancialTransparency from "./royalAdvances/FinancialTransparency";
import SecretSauce from "@/components/ui/SecretSauce";
import { whyChooseRoyalty } from "@/data/whyChooseRoyalty";
import OurProgress from "./royalAdvances/OurProgress";
import ArtistDevelopment from "./royalAdvances/ArtistDevelopment";

const RoyalAdvances = () => {
  return (
    <div className="min-h-screen">
      <HeroRoyal />
      <ArtistDashboards />
      <SecretSauce
        features={whyChooseRoyalty}
        tagline="Why Choose Royalty"
        heading="WHY CHOOSE OMG ROYALTY ADVANCES?"
        description="We believe in fueling independent growth, not taking control. Our program is customized, non-predatory, and scalable for artists at every level."
      />
      <FinancialTransparency />
      <OurProgress />
      <ArtistDevelopment />
      <GetInTouch />
    </div>
  );
};

export default RoyalAdvances;
