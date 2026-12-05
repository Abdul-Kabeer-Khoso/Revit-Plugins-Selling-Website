import DownloadDashboard from "./DownlaodDashboard";
import Download1Dashboard from "./Download1Dashboard";
import FamiliesDashboard from "./FamiliesDashboard";
import HomeDashboard from "./HomeDashboard";
import PluginPurchaseLogDashboard from "./PluginPurchaseLogDashboard";
import ReviewsDashboard from "./ReviewsDashboard";

const DashboardMain = ({ activeDashboard }) => {
  return (
    <div className="w-[74%] h-full p-5 bg-white rounded-lg overflow-y-auto">
      {activeDashboard == "Home" && <HomeDashboard />}
      {activeDashboard == "Downloads" && <DownloadDashboard />}
      {activeDashboard == "Download-1" && <Download1Dashboard />}
      {activeDashboard == "Families" && <FamiliesDashboard />}
      {activeDashboard == "Plugin" && <PluginPurchaseLogDashboard />}
      {activeDashboard == "Reviews" && <ReviewsDashboard />}
    </div>
  );
};

export default DashboardMain;
