import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customerEmail: {
      type: String,
      required: true,
    },

    pluginId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Download",
      required: true,
    },

    pluginName: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "usd",
    },

    exchangeRate: {
      type: Number,
      default: null,
    },

    aedPrice: {
      type: Number,
      default: null,
    },

    stripeSessionId: {
      type: String,
      unique: true,
      sparse: true,
    },

    paymentIntentId: {
      type: String,
      default: null,
    },

    paymentStatus: {
      type: String,
      default: "paid",
    },

    orderType: {
      type: String,
      enum: ["PAID", "FREE"],
      default: "PAID",
    },

    licenseKey: {
      type: String,
      default: "",
    },

    downloadCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
