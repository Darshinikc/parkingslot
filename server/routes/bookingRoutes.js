const express = require("express");
const Booking = require("../models/Booking");
const Parking = require("../models/Parking");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      parkingId,
      parkingName,
      parkingLocation,
      slotNumber,
      vehicleNumber,
      vehicleType,
      entryTime,
      exitTime,
      duration,
      totalPrice,
    } = req.body;

    if (!parkingId) {
      return res.status(400).json({
        message: "Parking ID is missing",
      });
    }

    if (!slotNumber) {
      return res.status(400).json({
        message: "Slot number is missing",
      });
    }

    const parking = await Parking.findById(parkingId);

    if (!parking) {
      return res.status(404).json({
        message: "Parking location not found",
      });
    }

    const slot = parking.slots.find(
      (item) => item.slotNumber === slotNumber
    );

    if (!slot) {
      return res.status(404).json({
        message: "Parking slot not found",
      });
    }

    if (slot.status === "occupied") {
      return res.status(400).json({
        message: "This slot is already occupied",
      });
    }

    const bookingId =
      "PKG-" + Date.now().toString().slice(-8);

    const booking = new Booking({
      bookingId,
      parkingName,
      parkingLocation,
      slotNumber,
      vehicleNumber: vehicleNumber || "",
      vehicleType: vehicleType || "Car",
      entryTime,
      exitTime,
      duration,
      totalPrice,
    });

    const savedBooking = await booking.save();

    slot.status = "occupied";

    parking.availableSlots = parking.slots.filter(
      (item) => item.status === "available"
    ).length;

    await parking.save();

    res.status(201).json({
      message: "Booking confirmed successfully",
      booking: savedBooking,
      parking: parking,
    });

  } catch (error) {
    console.error("BOOKING ERROR:", error);

    res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
});

module.exports = router;