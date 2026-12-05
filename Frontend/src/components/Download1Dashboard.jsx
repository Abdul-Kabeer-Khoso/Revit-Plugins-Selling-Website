import { useEffect, useState } from "react";
import Download1AdminList from "./Download1AdminList";
import Download1DashboardForm from "./Download1DashboardForm";
import api from "../api/axios";
import { toast } from "react-toastify";

const Download1Dashboard = () => {
  const [addRecord, setAddRecord] = useState(false);
  const [editRecord, setEditRecord] = useState(false);
  const [showRecords, setShowRecords] = useState(true);

  const [revitVersion, setRevitVersion] = useState("");
  const [description, setDescription] = useState("");

  const [currentFileUrl, setCurrentFileUrl] = useState("");

  const [revitData, setRevitData] = useState([]);
  const [editId, setEditId] = useState("");

  const handleAddRecord = () => {
    setShowRecords(false);
    setAddRecord(true);
    setEditRecord(false);

    setRevitVersion("");
    setDescription("");
    setCurrentFileUrl("");
  };

  const getEditData = async (id) => {
    setEditId(id);

    try {
      const res = await api.get(`/download1/${id}`);
      const download = res.data.data;

      setRevitVersion(download.revitVersion);
      setDescription(download.description);
      setCurrentFileUrl(download.fileUrl);
    } catch (err) {
      console.error(err);
      toast.error("Unable to fetch plugin details");
    }
  };

  const handleEditRecord = ({ show, edit, id }) => {
    setShowRecords(show);
    setAddRecord(false);
    setEditRecord(edit);
    getEditData(id);
  };

  // Fetch free plugins
  useEffect(() => {
    api
      .get("/download1")
      .then((res) => {
        setRevitData(res.data);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Unable to fetch free plugins");
      });
  }, []);

  const uploadToCloudinary = async (file, asAttachment = false) => {
    try {
      const { data } = await api.get("/cloudinary/signature");

      const formData = new FormData();

      formData.append("file", file);
      formData.append("api_key", data.apiKey);
      formData.append("timestamp", data.timestamp);
      formData.append("signature", data.signature);
      formData.append("folder", "revit-downloads");

      if (asAttachment) {
        formData.append("flags", "attachment");
      }

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${data.cloudName}/auto/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error?.message || "File upload failed");
      }

      return result;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const addDownload = async (data) => {
    try {
      if (!data.file) {
        toast.error("Please select a plugin ZIP file");
        return;
      }

      const uploadResult = await uploadToCloudinary(data.file, true);

      await api.post("/download1", {
        revitVersion: data.revitVersion,
        description: data.description,
        fileUrl: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        resourceType: uploadResult.resource_type,
      });

      toast.success("Free plugin added successfully");

      const res = await api.get("/download1");
      setRevitData(res.data);

      setAddRecord(false);
      setShowRecords(true);
    } catch (err) {
      console.error(err);
      toast.error("Unable to add free plugin");
    }
  };

  const updateDownload = async (data) => {
    try {
      const payload = {
        revitVersion: data.revitVersion,
        description: data.description,
      };

      if (data.file) {
        const uploadResult = await uploadToCloudinary(data.file, true);

        payload.fileUrl = uploadResult.secure_url;
        payload.publicId = uploadResult.public_id;
        payload.resourceType = uploadResult.resource_type;
      }

      await api.put(`/download1/${editId}`, payload);

      toast.success("Free plugin updated successfully");

      const res = await api.get("/download1");
      setRevitData(res.data);

      setShowRecords(true);
      setEditRecord(false);
    } catch (err) {
      console.error(err);
      toast.error("Unable to update free plugin");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/download1/${id}`);

      toast.success("Free plugin deleted successfully");

      const res = await api.get("/download1");
      setRevitData(res.data);
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Unable to delete free plugin",
      );
    }
  };

  return (
    <div>
      <div className="w-full h-auto p-2 rounded-md bg-amber-200 text-lg font-semibold flex justify-center items-center">
        DOWNLOAD 1 DASHBOARD
      </div>

      <div className="w-full flex justify-end items-center py-2 mt-4">
        {!editRecord && !addRecord && (
          <button
            onClick={handleAddRecord}
            className="bg-green-500 p-2 rounded-lg font-semibold text-white"
          >
            Add New
          </button>
        )}
      </div>

      {showRecords && (
        <div className="flex flex-col justify-center items-center gap-4 mt-10">
          {revitData.map((elem) => (
            <Download1AdminList
              key={elem._id}
              id={elem._id}
              revitVersion={elem.revitVersion}
              description={elem.description}
              handleEditRecord={handleEditRecord}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {addRecord && (
        <Download1DashboardForm
          title="ADD NEW FREE PLUGIN"
          buttonName="Add Plugin"
          addFormData={addDownload}
          fileRequired={true}
          formMarginTop="mt-10"
        />
      )}

      {editRecord && (
        <Download1DashboardForm
          title="EDIT FREE PLUGIN"
          buttonName="Update Plugin"
          addFormData={updateDownload}
          firstValue={revitVersion}
          secondValue={description}
          currentFileUrl={currentFileUrl}
          fileRequired={false}
          formMarginTop="mt-0"
        />
      )}
    </div>
  );
};

export default Download1Dashboard;
