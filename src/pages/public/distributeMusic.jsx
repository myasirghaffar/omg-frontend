import GetInTouch from "@/components/ui/GetInTouch";
import HeroDistribute from "./distributeMusic/heroDistribute";
import SystemWorks from "./distributeMusic/systemWorks";
import OverviewMetrics from "./distributeMusic/OverviewMetrics";
import ArtistDashboards from "./distributeMusic/ArtistDashboards";
import FinancialTransparency from "./distributeMusic/FinancialTransparency";

const DistributeMusic = () => {
  return (
    <div className="min-h-screen">
      <HeroDistribute />
      <OverviewMetrics />
      <SystemWorks />
      <ArtistDashboards />
      <FinancialTransparency />
      <GetInTouch />
    </div>
  );
};

export default DistributeMusic;
