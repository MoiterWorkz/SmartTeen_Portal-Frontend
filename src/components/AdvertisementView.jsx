import React, { useState } from "react";
import { FileText, Check, X, RefreshCw, ArrowLeft } from "lucide-react";
import customConfirm from "./reusable/CustomConfirm";
import { approveEmployeeAction } from "../services/service";

export default function AdvertisementView({
  selectedAd,
  setSelectedAd,
//   fetchConfigurations,
}) {
  const [remarks, setRemarks] = useState("");
  const [currentAction, setCurrentAction] = useState(null);
  const [showModal, setShowModal] = useState(false);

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

  const handleActionClick = (actionStatus) => {
    setCurrentAction(actionStatus);
    setRemarks(selectedAd.remarks || "");
    setShowModal(true);
  };

  const submitAction = async () => {
    const confirmAction = await customConfirm(
      "Are you sure you want to continue?"
    );
    if (!confirmAction) return;

    const storedUsername = localStorage.getItem("username");

    try {
      // Validation
      if (currentAction === 3 && selectedAd.status !== 1) {
        alert("Recheck action is only allowed for pending ads.");
        return;
      }

      if ((currentAction === 2 || currentAction === 3) && remarks.trim() === "") {
        alert("Remarks are required for this action.");
        return;
      }

      // Payload for service
      const payload = {
        name: selectedAd.title,
        logId: selectedAd.logId,
        checker: storedUsername,
        actionStatus: currentAction,
        remarks,
      };

      const response = await approveEmployeeAction(payload);

      if (response?.status === 200) {
        alert("Advertisement action submitted successfully!");
        setShowModal(false);
        setRemarks("");
        // fetchConfigurations();
      } else {
        alert(response?.data?.message || "Approval not permitted.");
        setShowModal(false);
      }
    } catch (err) {
      console.error("Error submitting action:", err);
      alert("Something went wrong.");
      setShowModal(false);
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

        {/* Right */}
        <div className="right">
          <div className="card">
            <h4 className="up-section-title flex items-center gap-2">
              <RefreshCw size={18} className="primary-color" />
              Advertisement Review Actions
            </h4>

            <div className="button-group flex gap-2 mt-2 flex-wrap">
              {/* Recheck */}
              <button
                className="btn approval-btn-blue"
                onClick={() => handleActionClick(3)}
              >
                <RefreshCw className="w-4 h-4" /> Recheck Ad
              </button>

              {/* Approve */}
              <button
                className="btn approval-btn-green"
                onClick={() => handleActionClick(0)}
              >
                <Check className="w-4 h-4" /> Approve Ad
              </button>

              {/* Reject */}
              <button
                className="btn approval-btn-red"
                onClick={() => handleActionClick(2)}
                disabled={selectedAd.status === 3}
              >
                <X className="w-4 h-4" /> Reject Ad
              </button>
            </div>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-container">
              <h2 className="modal-title">
                {currentAction === 0 && "Confirm Ad Approval"}
                {currentAction === 2 && "Confirm Ad Rejection"}
                {currentAction === 3 && "Confirm Ad Recheck"}
              </h2>

              <p className="modal-subtext">
                Are you sure you want to{" "}
                <b>
                  {currentAction === 0
                    ? "approve"
                    : currentAction === 2
                    ? "reject"
                    : "recheck"}
                </b>{" "}
                advertisement <b>{selectedAd.title}</b>? This action cannot be
                undone.
              </p>

              <label className="modal-label">Remarks</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="modal-textarea"
                placeholder="Enter remarks..."
              />

              <div className="modal-footer flex flex-col md:flex-row gap-2">
                <button className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancel
                </button>

                <button
                  className={`btn-submit ${
                    currentAction === 0
                      ? "btn-approve-green"
                      : currentAction === 2
                      ? "btn-reject-red"
                      : "btn-recheck-blue"
                  }`}
                  onClick={submitAction}
                >
                  {currentAction === 0 && <Check className="w-4 h-4" />}
                  {currentAction === 2 && <X className="w-4 h-4" />}
                  {currentAction === 3 && <RefreshCw className="w-4 h-4" />}
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
