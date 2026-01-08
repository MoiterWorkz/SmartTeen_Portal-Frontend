
import { primaryColor } from "../../constants";
import { TrendingUp, UserCheck2Icon, EyeIcon, ChevronRight, ChevronLeft, Filter, Search, Target, Zap, MousePointerClick } from "lucide-react";
// import FilterBar from "./Rewards/RewardsFilterbar";
import RewardsTable from "../SmartTeenz/Rewards/RewardsTable"

function Rewards() {

    const walletConfig = [
    { index: 3, icon: Target, color: "#03fa2cff" },
    { index: 1, icon: Zap, color: primaryColor },
    { index: 4, icon: MousePointerClick, color: "#05df72" },
    { index: 2, icon: TrendingUp, color: "#ff00ffff" },
  ];
  return (
    <div>
    {/* Header */}
          <div className="card-header flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
            {/* Left section */}
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="header-icon-box">
                <UserCheck2Icon className="primary-color w-4 h-4" />
              </div>
              <div>
                <h1 className="user-title">Advertisement Approvals</h1>
                <p className="user-subtitle text-nowrap">
                  Review and approve Advertisement configurations
                </p>
              </div>
            </div>

            {/* Right section */}
            <div className="card-header-right flex justify-center sm:justify-end w-full">
              <div className="portal-info text-center sm:text-right">
                <p className="portal-label text-center sm:text-right">
                  {/* {configurations.length} total */}
                </p>
                <p className="portal-link">Checker Portal</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {walletConfig.map(({ index, icon: Icon, color }, i) => (
              <div
                key={i}
                className="stat-card-dx91u corner-box p-4 shadow-md rounded-lg"
              >
                <div className="card-header-dx91u flex items-center justify-between mb-2">
                  <h3 className="submenu-card-label">
                    {/* {data[index]?.walletCategory} */}
                  </h3>
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div className="[line-height:23px]">
                  <p className="submenu-card-value " style={{ color }}>
                    {/* {data[index]?.activeWallets?.toLocaleString("en-IN")} */}
                  </p>
                  <span className="text-[#94a3b8] text-[11px]">Active wallets</span>
                </div>
              </div>
            ))}
          </div>
          {/* <FilterBar/> */}
          <RewardsTable/>
    </div>
  );
}

export default Rewards;
