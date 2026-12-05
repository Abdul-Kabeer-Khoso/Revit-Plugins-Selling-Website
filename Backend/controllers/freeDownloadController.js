import FreeDownload from "../models/freeDownloadModel.js";
import cloudinary from "../config/cloudinary.js";

export const getAllFreeDownloads = async (req, res) => {
  try {
    const allDownloads = await FreeDownload.find();
    return res.json(allDownloads);
  } catch (err) {
    console.error("Error in getAllFreeDownloads:", err);
    return res.status(500).json({
      message: "Unable to fetch free plugins",
    });
  }
};

export const getFreeDownload = async (req, res) => {
  try {
    const data = await FreeDownload.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        message: "Free plugin not found",
      });
    }

    return res.json({ data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Unable to fetch free plugin",
    });
  }
};

export const addFreeDownload = async (req, res) => {
  try {
    const data = await FreeDownload.create({
      revitVersion: req.body.revitVersion,
      description: req.body.description,
      fileUrl: req.body.fileUrl,
      publicId: req.body.publicId,
      resourceType: req.body.resourceType,
    });

    return res.status(201).json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Unable to add free plugin",
    });
  }
};

export const editFreeDownload = async (req, res) => {
  try {
    const download = await FreeDownload.findById(req.params.id);

    if (!download) {
      return res.status(404).json({
        message: "Free plugin not found",
      });
    }

    const updateData = {
      revitVersion: req.body.revitVersion,
      description: req.body.description,
    };

    if (req.body.fileUrl && req.body.publicId) {
      const oldPublicId = download.publicId;
      const oldResourceType = download.resourceType;

      updateData.fileUrl = req.body.fileUrl;
      updateData.publicId = req.body.publicId;
      updateData.resourceType = req.body.resourceType;

      if (oldPublicId) {
        try {
          await cloudinary.uploader.destroy(oldPublicId, {
            resource_type: oldResourceType,
          });
        } catch (err) {
          console.error("Unable to delete old file:", err.message);
        }
      }
    }

    const updatedDownload = await FreeDownload.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true },
    );

    return res.json(updatedDownload);
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Unable to update free plugin",
    });
  }
};

export const deleteFreeDownload = async (req, res) => {
  try {
    const download = await FreeDownload.findById(req.params.id);

    if (!download) {
      return res.status(404).json({
        message: "Free plugin not found",
      });
    }

    if (download.publicId) {
      try {
        await cloudinary.uploader.destroy(download.publicId, {
          resource_type: download.resourceType,
        });
      } catch (err) {
        console.error("Unable to delete file:", err.message);
      }
    }

    await FreeDownload.findByIdAndDelete(req.params.id);

    const downloadData = await FreeDownload.find();

    return res.json({ downloadData });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Unable to delete free plugin",
    });
  }
};
