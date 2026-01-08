import React, { useEffect, useState } from "react";
import "../../styles/styles.css";
import { TrendingUp, UserCheck2Icon, EyeIcon, ChevronRight, ChevronLeft, Filter, Search, Target, Zap, MousePointerClick } from "lucide-react";
import { primaryColor } from "../../constants";
import { getDashboardData } from "../../services/service";

import { paginationStyle } from "../../constants";
import AdvertisementView from "../../components/AdvertisementView";
function Advertisement() {

  const [configurations, setConfigurations] = useState([]);
  const [data, setData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [SelectedAdvertisement, setSelectedAdvertisement] = useState(null);
  const itemsPerPage = 8;
  const fetchData = async () => {
    const res = await getDashboardData("Export/user-wallet-cards");
    setData(res?.data);
  };


  const dummyAds = [
  {
    adId: "AD001",
    title: "Diwali 20% Cashback Offer",
    target: "All Users",
    duration: "7 Days",
    status: 1,
    clicks: 1200,
    impressions: 45000,
    previewUrl: "https://i.imgur.com/JP5YwDd.png",
    remarks: "",
    logId: 101,
  },
  {
    adId: "AD002",
    title: "Welcome Bonus Promo",
    target: "New Users",
    duration: "30 Days",
    status: 1,
    clicks: 760,
    impressions: 22000,
    previewUrl: "https://i.imgur.com/VS3aK7H.png",
    remarks: "",
    logId: 102,
  },
  {
    adId: "AD003",
    title: "Prime Membership Boost",
    target: "Prime Users",
    duration: "15 Days",
    status: 1,
    clicks: 980,
    impressions: 30500,
    previewUrl: "https://i.imgur.com/o7E3z5L.png",
    remarks: "",
    logId: 103,
  },
  {
    adId: "AD004",
    title: "Bill Payment Cashback",
    target: "Utility Users",
    duration: "5 Days",
    status: 1,
    clicks: 430,
    impressions: 18000,
    previewUrl: "https://i.imgur.com/J4ZHJH7.png",
    remarks: "",
    logId: 104,
  }
];

  useEffect(() => {
    setConfigurations(dummyAds);
  }, []);




  // ✅ Filter + Search logic
  const filteredConfigurations = configurations.filter((cfg) => {
    if (cfg.status !== 1) return false; // Only include pending Advertisements

    const query = searchQuery.toLowerCase();
    const matchesSearch = Object.values(cfg).some(
      (value) => value && value.toString().toLowerCase().includes(query)
    );

    const matchesProgramType = ""
    // !selectedProgramType ||
    // cfg.programType?.toLowerCase() === selectedProgramType.toLowerCase() || "";

    const matchesPriority = ""
    // !selectedPriority ||
    // cfg.priority?.toLowerCase() === selectedPriority.toLowerCase();

    return matchesSearch && matchesProgramType && matchesPriority;
  });
  const totalPages = Math.ceil(filteredConfigurations.length / itemsPerPage);

  const paginatedConfigurations = filteredConfigurations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };



  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <p>Loading...</p>;

  const walletConfig = [
    { index: 3, icon: Target, color: "#03fa2cff" },
    { index: 1, icon: Zap, color: primaryColor },
    { index: 4, icon: MousePointerClick, color: "#05df72" },
    { index: 2, icon: TrendingUp, color: "#ff00ffff" },
  ];
  const getStatusLabel = (value) => {
    switch (value) {
      case 0:
        return "Approved";
      case 1:
        return "Pending";
      case 2:
        return "Disapproved";
      case 3:
        return "Recheck";
      default:
        return "Unknown";
    }
  };
  return (
    <>
      {SelectedAdvertisement ? (
        <>
          <AdvertisementView
            selectedAd={SelectedAdvertisement}
            setSelectedAd={setSelectedAdvertisement}
            // fetchConfigurations={fetchConfigurations}
          />
        </>
      ) : (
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
                    {data[index]?.walletCategory}
                  </h3>
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div className="[line-height:23px]">
                  <p className="submenu-card-value " style={{ color }}>
                    {data[index]?.activeWallets?.toLocaleString("en-IN")}
                  </p>
                  <span className="text-[#94a3b8] text-[11px]">Active wallets</span>
                </div>
              </div>
            ))}
          </div>


          {/* Filters & Pagination */}
          <div className="tables-search-card rounded-xl p-3 flex flex-col gap-3 items-center md:items-start mt-6">
            {/* Search + Reset */}
            <div
              className="flex flex-col items-center md:items-start md:flex-row gap-2 w-full"
              style={{ alignItems: "center" }}
            >
              {/* Search */}
              <div className=" relative flex-1">
                <Search
                  size="14"
                  className="absolute left-3 top-2 text-gray-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="search-input-approval !w-full md:w-auto"
                  placeholder="Search Advertisements..."
                />
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="reset-btn"
              >
                <Filter className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center md:justify-start gap-2 w-full">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-6 h-6 flex items-center justify-center rounded-md transition ${currentPage === 1
                  ? "bg-[#0f131d] text-gray-500 cursor-not-allowed"
                  : "bg-[#0f131d] text-white hover:border hover:border-[var(--primary-color)]"
                  }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className={paginationStyle}>{currentPage}</span>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-6 h-6 flex items-center justify-center rounded-md transition ${currentPage === totalPages
                  ? "bg-[#0f131d] text-gray-500 cursor-not-allowed"
                  : "bg-[#0f131d] text-white hover:border hover:border-[var(--primary-color)]"
                  }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          {/* Table */}
          <div className="table-card mt-[18px]">
            <div className="table-header">
              <div className="flex items-center gap-2 primary-color">
                <UserCheck2Icon className="w-4 h-4" />
                <p className="user-table-header">Pending Advertisement Approvals</p>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Preview</th>
                    <th>Ad ID</th>
                    <th>Title</th>
                    <th>Duration</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {configurations.length > 0 ? (
                    configurations.map((cfg, idx) => (
                      <tr key={idx}>
                        <td>
                          <img src={cfg.previewUrl} alt="preview" className="w-12 h-8 rounded" />
                        </td>
                        <td>{cfg.adId}</td>
                        <td>{cfg.title}</td>
                        <td>{cfg.duration}</td>
                        <td>
                          <span
                            className={`px-2 py-1 rounded text-[10px] ${cfg.status === 0
                              ? "checker"
                              : cfg.status === 1
                                ? "infra"
                                : cfg.status === 2
                                  ? "superuser"
                                  : "maker"
                              }`}
                          >
                            {getStatusLabel(cfg.status)}
                          </span>
                        </td>
                        <td className="table-content">
                          <div className="flex gap-2">
                            <button
                              className="header-icon-box"
                              onClick={() => setSelectedAdvertisement(cfg)}
                            >
                              <EyeIcon className="primary-color w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="9"
                        className="text-center py-4 text-gray-500"
                      >
                        No Advertisements found for Approval.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>)}
    </>
  );
}

export default Advertisement;
