import { useState } from "react";
import api from "../api/axios";

const FreeRevitPurchase = ({ revitVersion, id }) => {
  const [showModal, setShowModal] = useState(false);
  const [licenseKey, setLicenseKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleVerify = async () => {
    if (!licenseKey.trim()) {
      setMessage("Please enter your previous license key.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setSuccess(false);

      const res = await api.post("/free-purchase/verify", {
        licenseKey,
        freePluginId: id,
      });

      setSuccess(true);
      setMessage(res.data.message);
    } catch (err) {
      setSuccess(false);
      setMessage(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;

    setShowModal(false);
    setLicenseKey("");
    setMessage("");
    setSuccess(false);
  };

  return (
    <>
      <div className="bg-gray-300 text-sm md:text-lg rounded-lg mt-3 mx-5 py-3 px-5 flex justify-between items-center font-bold border-amber-950">
        <p>FOR REVIT {revitVersion}</p>
        <p>User/Year</p>
        <p>Free</p>

        <button
          onClick={() => setShowModal(true)}
          className="bg-white p-2 rounded-lg hover:cursor-pointer"
        >
          Existing Key
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-center mb-5">
              Verify Previous Purchase
            </h2>

            <label className="block text-sm font-medium mb-2">
              Previous plugin purchased key
            </label>

            <input
              type="text"
              value={licenseKey}
              onChange={(e) => setLicenseKey(e.target.value)}
              placeholder="Enter your license key"
              disabled={loading || success}
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
            />

            {message && (
              <p
                className={`text-sm mt-3 ${
                  success ? "text-green-600" : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handleClose}
                disabled={loading}
                className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 hover:cursor-pointer"
              >
                Cancel
              </button>

              {!success && (
                <button
                  onClick={handleVerify}
                  disabled={loading}
                  className="px-5 py-2 rounded-lg bg-black text-white hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2 hover:cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Verifying...
                    </>
                  ) : (
                    "Verify"
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FreeRevitPurchase;
