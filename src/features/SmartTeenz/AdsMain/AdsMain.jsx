import React, { useEffect, useState } from "react";
import AdvertisementHeader from "./AdvertisementHeader";
import CreateAdvertisement from "./CreateAdvertisement";
import {
  ChevronLeft,
  ChevronRight,
  EyeIcon,
  Filter,
  MousePointerClick,
  Search,
  Target,
  TrendingUp,
  UserCheck2Icon,
  Zap,
} from "lucide-react";
import { getAdvertisementsDashboard, getDashboardData } from "../../../services/service";
import { paginationStyle, primaryColor } from "../../../constants";
import MakerAdvertisementView from "../../../components/MakerAdvertisementView";

const AdsMain = () => {
  const [view, setView] = useState("list"); // list | create
  const [configurations, setConfigurations] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [SelectedAdvertisement, setSelectedAdvertisement] = useState(null);
  const [editAd, setEditAd] = useState(null);
  const itemsPerPage = 8;

  const hexToBase64 = (hex) => {
    try {
      if (!hex || typeof hex !== "string") return null;

      // Remove leading \x
      hex = hex.replace(/^\\x/, "");

      // Must be even-length
      if (hex.length < 2 || hex.length % 2 !== 0) return null;

      const bytes = new Uint8Array(
        hex.match(/.{1,2}/g).map((byte) => parseInt(byte, 16))
      );

      return `data:image/png;base64,${btoa(
        String.fromCharCode(...bytes)
      )}`;
    } catch (error) {
      console.error("Error converting hex to image:", error);
      return null;
    }
  };

  useEffect(() => {
    const loadAds = async () => {
      const res = await getAdvertisementsDashboard();
      if (!res?.data?.advertisements) return;

      const mapped = res.data.advertisements.map((ad) => {
        const previewUrl = hexToBase64(ad.image);

        const start = new Date(ad.start_Date);
        const end = new Date(ad.end_Date);
        const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + " Days";

        return {
          adId: ad.ad_Code,
          title: ad.title,
          placement: ad.placement?.replace(/_/g, " "),
          startDate: ad.start_Date,
          endDate: ad.end_Date,
          duration,
          status: ad.status === "Pending Approval" ? 1 : 0,
          previewUrl,
          raw: ad,
        };
      });

      setConfigurations(mapped);
    };

    loadAds();
  }, []);


  // ✅ Filter + Search logic
  const filteredConfigurations = configurations.filter((cfg) => {
    if (cfg.status !== 1) return false; // Only include pending Advertisements

    const query = searchQuery.toLowerCase();
    const matchesSearch = Object.values(cfg).some(
      (value) => value && value.toString().toLowerCase().includes(query)
    );

    const matchesProgramType = "";
    // !selectedProgramType ||
    // cfg.programType?.toLowerCase() === selectedProgramType.toLowerCase() || "";

    const matchesPriority = "";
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


  if (!configurations) return <p>Loading...</p>;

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
      {/* VIEW MODE */}
      {view === "view" && SelectedAdvertisement && (
        <MakerAdvertisementView
          selectedAd={SelectedAdvertisement}
          setSelectedAd={() => {
            setSelectedAdvertisement(null);
            setView("list");
          }}
        />
      )}

      {/* EDIT MODE */}
      {view === "edit" && (
        <CreateAdvertisement
          data={editAd}
          onCancel={() => {
            setEditAd(null);
            setView("list");
          }}
          setSelectedAd={setSelectedAdvertisement}
        />
      )}

      {/* CREATE MODE */}
      {view === "create" && (
        <CreateAdvertisement
          onCancel={() => setView("list")}
          setSelectedAd={setSelectedAdvertisement}
        />
      )}

      {view === "list" && !SelectedAdvertisement && (
        <div className="flex-1">
          {view === "list" && (
            <AdvertisementHeader onCreate={() => setView("create")} />
          )}

          {view === "create" && (
            <CreateAdvertisement
              onCancel={() => setView("list")}
              setSelectedAd={setSelectedAdvertisement}
            />
          )}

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
                <p className="user-table-header">
                  Pending Advertisement Approvals
                </p>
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
                          <img
                            src={cfg.previewUrl}
                            alt="preview"
                            className="w-12 h-8 rounded"
                          />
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
                            {/* VIEW BUTTON */}
                            <button
                              className="header-icon-box"
                              onClick={() => {
                                setSelectedAdvertisement(cfg);
                                setView("view");
                              }}
                            >
                              <EyeIcon className="primary-color w-4 h-4" />
                            </button>

                            {/* EDIT BUTTON */}
                            <button
                              className="header-icon-box"
                              onClick={() => {
                                setEditAd(cfg);
                                setView("edit");
                              }}
                            >
                              ✎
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
        </div>
      )}
    </>
  );
};

export default AdsMain;
