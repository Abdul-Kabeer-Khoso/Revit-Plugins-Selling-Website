import License from "../models/licenseModel.js";
import Download from "../models/downloadModel.js";

export const verifyExistingLicense = async ({ licenseKey, freePluginId }) => {
  const license = await License.findOne({
    licenseKey: licenseKey.trim().toUpperCase(),
  });

  if (!license) {
    throw new Error("Invalid license key.");
  }

  if (license.status === "BLOCKED") {
    throw new Error("This license has been blocked.");
  }

  if (license.status !== "ACTIVE") {
    throw new Error("This license is not active.");
  }

  if (new Date() > license.expiryDate) {
    throw new Error("Your existing license has expired.");
  }

  const freePlugin = await Download.findById(freePluginId);

  if (!freePlugin) {
    throw new Error("Free plugin not found.");
  }

  return {
    license,
    freePlugin,
  };
};
