import mongoose from "mongoose";

const freeDownloadSchema = new mongoose.Schema({
  revitVersion: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  fileUrl: {
    type: String,
    required: true,
  },

  publicId: {
    type: String,
    required: true,
  },

  resourceType: {
    type: String,
    required: true,
  },
});

const FreeDownload = mongoose.model("FreeDownload", freeDownloadSchema);

export default FreeDownload;
