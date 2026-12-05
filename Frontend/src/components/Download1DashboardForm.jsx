import { useEffect, useState } from "react";
import { FaLongArrowAltLeft } from "react-icons/fa";

const Download1DashboardForm = ({
  title,
  buttonName,
  addFormData,
  firstValue,
  secondValue,
  currentFileUrl,
  fileRequired = false,
  formMarginTop = "mt-20",
}) => {
  const [revitVersion, setRevitVersion] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    setRevitVersion(firstValue || "");
    setDescription(secondValue || "");
  }, [firstValue, secondValue]);

  const handleSubmit = (e) => {
    e.preventDefault();

    addFormData({
      revitVersion,
      description,
      file,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full flex flex-col justify-center items-center gap-5 ${formMarginTop} relative`}
    >
      <p className="text-lg font-semibold">{title}</p>

      <button
        type="button"
        onClick={() => (window.location.href = "/admindashboard")}
        className="absolute flex justify-center items-center p-2 rounded-lg bg-green-600 bottom-[110%] right-[91%]"
      >
        <FaLongArrowAltLeft size="20px" color="white" />
        <p className="ml-2 font-semibold text-white">Back</p>
      </button>

      <input
        type="text"
        value={revitVersion}
        onChange={(e) => setRevitVersion(e.target.value)}
        required
        placeholder="Enter Revit Version (e.g. 2024)"
        className="w-120 rounded-lg px-4 py-2 border border-gray-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />

      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        placeholder="Enter Plugin Description"
        className="w-120 rounded-lg px-4 py-2 border border-gray-400 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />

      <div className="w-120">
        {currentFileUrl && (
          <div className="flex items-center gap-3 mb-3">
            <p className="text-gray-500">Current File:</p>
            <a
              href={currentFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Download Current File
            </a>
          </div>
        )}

        <p className="font-semibold mb-2 text-gray-700">
          Choose Plugin ZIP File {currentFileUrl ? "(Optional)" : ""}
        </p>

        <input
          type="file"
          accept=".zip,application/zip"
          required={fileRequired}
          onChange={(e) => setFile(e.target.files[0] || null)}
          className="w-full rounded-lg px-4 py-2 border border-gray-400"
        />

        {file && (
          <p className="mt-2 text-green-600 text-sm">
            Selected File: {file.name}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-120 bg-teal-700 px-4 py-2 rounded-lg font-semibold text-white hover:cursor-pointer"
      >
        {buttonName}
      </button>
    </form>
  );
};

export default Download1DashboardForm;
