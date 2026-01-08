import React, { useState } from "react";
import { FileText, ArrowLeft } from "lucide-react";

export default function MakerAdvertisementView({
  selectedAd,
  setSelectedAd,
//   fetchConfigurations,
}) {

  if (!selectedAd) return null;

  const getStatusLabel = (value) => {
    switch (value) {
      case 0:
        return "Approved";
      case 1:
        return "Pending";
      case 2:
        return "Rejected";
      case 3:
        return "Recheck";
      default:
        return "Unknown";
    }
  };

  


  return (
    <>
      <div className="card-header mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        {/* Back Button + Icon */}
        <div className="flex items-center gap-3">
          <button
            className="approval-back-button flex items-center gap-1"
            onClick={() => setSelectedAd(null)}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Advertisements
          </button>

          <div className="header-icon-box">
            <FileText className="primary-color w-4 h-4" />
          </div>

          <div>
            <h1 className="header-title">Advertisement Approvals</h1>
            <p className="header-subtext">
              Review and take action on submitted advertisements
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="portal-info">
          <span
            className={`px-2 py-1 rounded text-[10px] ${
              selectedAd.status === 0
                ? "checker"
                : selectedAd.status === 1
                ? "infra"
                : selectedAd.status === 2
                ? "superuser"
                : selectedAd.status === 3
                ? "maker"
                : ""
            }`}
          >
            {getStatusLabel(selectedAd.status)}
          </span>
        </div>
      </div>

      <div className="container">
        {/* Left */}
        <div className="left">
          <div className="card">
            <h4 className="section-title">Advertisement Details</h4>

            <div className="info-grid">
              <div className="info-block">
                <p className="label">Advertisement ID</p>
                <p className="value">{selectedAd.adId}</p>
              </div>

              <div className="info-block">
                <p className="label">Title</p>
                <p className="value">{selectedAd.title}</p>
              </div>

              <div className="info-block">
                <p className="label">Target Audience</p>
                <p className="value">{selectedAd.target}</p>
              </div>

              <div className="info-block">
                <p className="label">Duration</p>
                <p className="value">{selectedAd.duration}</p>
              </div>

              <div className="info-block">
                <p className="label">Clicks</p>
                <p className="value">{selectedAd.clicks}</p>
              </div>

              <div className="info-block">
                <p className="label">Impressions</p>
                <p className="value">{selectedAd.impressions}</p>
              </div>

              <div className="info-block">
                <p className="label">Remarks</p>
                <p className="value">{selectedAd.remarks || "-"}</p>
              </div>

              <div className="info-block">
                <p className="label">Preview</p>
                <img
                  src={selectedAd.previewUrl}
                  className="w-32 rounded shadow"
                  alt="ad preview"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
