const mongoose = require("mongoose");

const parkingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    distance: {
      type: String,
      required: true,
    },

    availableSlots: {
      type: Number,
      required: true,
    },

    totalSlots: {
      type: Number,
      required: true,
    },

    pricePerHour: {
      type: Number,
      required: true,
    },

    rating: {
      type: Number,
      default: 0,
    },

    operatingHours: {
      type: String,
      default: "24 Hours",
    },

    slots: [
      {
        slotNumber: String,
        status: {
          type: String,
          enum: ["available", "occupied"],
          default: "available",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Parking", parkingSchema);