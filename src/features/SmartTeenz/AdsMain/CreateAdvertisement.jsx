import React, { useEffect, useState } from "react";
import { Eye, Save, Upload, MapPin, AlertCircle } from "lucide-react";
import { AdvertisementCreate, AdvertisementUpdate } from "../../../services/service";

const CreateAdvertisement = ({ onCancel, data, setSelectedAd }) => {
  const [title, setTitle] = useState(data?.title || "");
  const [description, setDescription] = useState(data?.description || "");
  const [preview, setPreview] = useState(data?.previewUrl || "");
  const [placement, setPlacement] = useState(data?.placement || "Mid-Page Section");
  const [startDate, setStartDate] = useState(data?.startDate || "");
  const [endDate, setEndDate] = useState(data?.endDate || "");
  const [imageBase64, setImageBase64] = useState("");

  const username = localStorage.getItem("username") || "guest";
  // ---------- Convert selected image to Base64 ----------
  const handleImageUpload = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result.split(",")[1]); // remove prefix
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (data) {
      setTitle(data.title || "");
      setDescription(data.description || "");
      setPreview(data.previewUrl || "");
      setPlacement(data.placement || "Mid-Page Section");
      setStartDate(data.startDate || "");
      setEndDate(data.endDate || "");
    }
  }, [data]);
  // ---------- Save Advertisement to API ----------
const handleSave = async () => {
  const formatDateForApi = (date) => date.split("T")[0];

  let payload;

  if (isEditMode) {
    // ✏️ EDIT MODE
    payload = {
      advertisementId: data?.raw?.advertisement_Id || 0,
      title,
      description,
      adPlacement: placement,
      campaignStartDate: formatDateForApi(startDate),
      campaignEndDate: formatDateForApi(endDate),
      updatedBy: username,
    };

    // ✅ add image ONLY if user uploaded a new one
    if (imageBase64) {
      payload.advertisementImage = imageBase64;
    }

  } else {
    // ➕ CREATE MODE
    payload = {
      advertisementId: 0,
      title,
      description,

      // ✅ image is mandatory on create
      advertisementImage: imageBase64 || "",

      adPlacement: placement,
      campaignStartDate: formatDateForApi(startDate),
      campaignEndDate: formatDateForApi(endDate),
      updatedBy: username,
    };
  }

  let response;
  if (isEditMode) {
    response = await AdvertisementUpdate(payload);
  } else {
    response = await AdvertisementCreate(payload);
  }

  if (response.status === 200 || response.status === 201) {
    alert(isEditMode ? "Advertisement Updated Successfully!" : "Advertisement Created Successfully!");
    setSelectedAd(null);
    onCancel();
  } else {
    alert("Failed: " + (response.data?.message || "Unknown Error"));
  }
};

  const isEditMode = !!data;


  return (
    <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-white text-lg sm:text-xl md:text-2xl font-bold">
            Create Advertisement
          </h1>
          <p className="submenu-card-label mt-1">
            Create a new advertisement for Smart Teenx
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-wrap sm:flex-nowrap gap-2">
          <button
            onClick={() => {
              setSelectedAd?.(null);
              onCancel();
            }}
            className="btn-outline px-4 py-1.5"
          >
            Cancel
          </button>

          <button className="btn-primary px-4 py-1.5" onClick={handleSave}>
            <Save className="w-4 h-4 mr-1" />
            Save
          </button>
        </div>
      </div>

      {/* BODY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* LEFT COLUMN */}
        <div className="space-y-5 sm:space-y-6">
          {/* IMAGE UPLOAD */}
          <div className="p-4 sm:p-6 four-corner-stroke space-y-3">
            <label className="white-color-font text-sm">
              Advertisement Image
            </label>

            <label className="block cursor-pointer">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setPreview(URL.createObjectURL(file));
                    handleImageUpload(file);
                  }
                }}
              />

              {preview ? (
                <img
                  src={preview}
                  className="rounded-xl w-full h-40 object-cover border border-border/40"
                  alt="Preview"
                />
              ) : (
                <div className="border border-dashed border-border/40 rounded-xl p-6 sm:p-10 text-center">
                  <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-foreground text-sm">Click to upload image</p>
                </div>
              )}
            </label>
          </div>

          {/* TITLE */}
          <div className="p-4 sm:p-6 four-corner-stroke space-y-2">
            <label className="white-color-font text-sm">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input p-2 text-sm sm:text-base"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="p-4 sm:p-6 four-corner-stroke space-y-2">
            <label className="white-color-font text-sm">Description</label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-input p-2 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-5 sm:space-y-6">
          {/* AD PLACEMENT */}
          <div className="p-4 sm:p-6 four-corner-stroke space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <label className="white-color-font text-sm">
                Ad Placement <span className="text-primary">*</span>
              </label>
            </div>

            <select
              value={placement}
              onChange={(e) => setPlacement(e.target.value)}
              className="w-full bg-background border border-border/40 rounded-lg px-3 py-2.5 text-sm"
            >
              <option>Mid-Page Section</option>
              <option>Top Banner</option>
              <option>Footer Banner</option>
            </select>
          </div>

          {/* CAMPAIGN DURATION */}
          <div className="p-4 sm:p-6 four-corner-stroke space-y-4">
            <label className="white-color-font text-sm">Campaign Duration</label>

            <div>
              <label className="white-color-font text-xs">Start Date</label>
              <input
                type="date"
                value={startDate ? startDate.split("T")[0] : ""}
                onChange={(e) => setStartDate(e.target.value)}
                className="form-input p-2 text-sm"
              />
            </div>

            <div>
              <label className="white-color-font text-xs">End Date</label>
              <input
                type="date"
                value={endDate ? endDate.split("T")[0] : ""}
                onChange={(e) => setEndDate(e.target.value)}
                className="form-input p-2 text-sm"
              />
            </div>
          </div>

          {/* PENDING APPROVAL */}
          <div className="p-4 sm:p-6 four-corner-stroke">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-yellow-400" />
              </div>

              <div>
                <p className="white-color-font text-sm font-medium">Pending Approval</p>
                <p className="submenu-card-label text-xs mt-1">
                  Your ad will be sent to Checker for review and activation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAdvertisement;
