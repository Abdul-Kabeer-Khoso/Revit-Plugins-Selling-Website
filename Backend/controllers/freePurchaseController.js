import { verifyExistingLicense } from "../services/freePurchaseService.js";
import { sendFreePluginEmail } from "../services/emailService.js";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

export const verifyFreePurchase = async (req, res) => {
  try {
    const { licenseKey, freePluginId } = req.body;

    if (!licenseKey || !freePluginId) {
      return res.status(400).json({
        success: false,
        message: "License key and plugin ID are required.",
      });
    }

    // Verify the previously purchased license.
    const { license, freePlugin } = await verifyExistingLicense({
      licenseKey,
      freePluginId,
    });

    // Send confirmation to the email associated with the old license.
    await sendFreePluginEmail({
      customerEmail: license.customerEmail,
      pluginName: freePlugin.description,
      downloadLink: freePlugin.fileUrl,
    });

    return res.status(200).json({
      success: true,
      message:
        "Your license was verified. Confirmation email sent successfully.",
    });
  } catch (err) {
    console.error("Free purchase verification error:", err);

    return res.status(400).json({
      success: false,
      message: err.message || "Unable to verify your purchase.",
    });
  }
};

export const downloadFreePlugin = async (req, res) => {
  try {
    const { licenseKey, freePluginId } = req.body;

    if (!licenseKey || !freePluginId) {
      return res.status(400).json({
        success: false,
        message: "License key and plugin ID are required.",
      });
    }

    // Verify the existing purchased license.
    const { freePlugin } = await verifyExistingLicense({
      licenseKey,
      freePluginId,
    });

    if (!freePlugin || !freePlugin.fileUrl) {
      return res.status(404).json({
        message: "Plugin file not found.",
      });
    }

    // Retrieve ZIP file from Cloudinary.
    const fileResponse = await fetch(freePlugin.fileUrl);

    if (!fileResponse.ok || !fileResponse.body) {
      return res.status(502).json({
        message: "Unable to retrieve plugin file.",
      });
    }

    const filename = `HamstrUK-Revit-${freePlugin.revitVersion}.zip`;

    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

    const contentLength = fileResponse.headers.get("content-length");

    if (contentLength) {
      res.setHeader("Content-Length", contentLength);
    }

    await pipeline(Readable.fromWeb(fileResponse.body), res);
  } catch (err) {
    console.error("Free plugin download error:", err);

    if (res.headersSent) {
      res.destroy(err);
      return;
    }

    return res.status(400).json({
      message: err.message || "Unable to download free plugin.",
    });
  }
};
