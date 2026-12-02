import { verifyExistingLicense } from "../services/freePurchaseService.js";
import { sendFreePluginEmail } from "../services/emailService.js";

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
