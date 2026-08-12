const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
    },

    parkingName: {
      type: String,
      required: true,
    },

    parkingLocation: {
      type: String,
      required: true,
    },

    slotNumber: {
      type: String,
      required: true,
    },

    vehicleNumber: {
      type: String,
      default: "",
    },

    vehicleType: {
      type: String,
      default: "Car",
    },

    entryTime: {
      type: String,
      required: true,
    },

    exitTime: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    totalPrice: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);