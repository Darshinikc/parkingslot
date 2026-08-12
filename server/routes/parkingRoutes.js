const express = require("express");
const Booking = require("../models/Booking");
const Parking = require("../models/Parking");

const router = express.Router();

// ==========================================
// CREATE NEW BOOKING
// ==========================================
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

    // Check required fields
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

    // Find parking
    const parking = await Parking.findById(parkingId);

    if (!parking) {
      return res.status(404).json({
        message: "Parking location not found",
      });
    }

    // Find slot
    const slot = parking.slots.find(
      (item) => item.slotNumber === slotNumber
    );

    if (!slot) {
      return res.status(404).json({
        message: "Parking slot not found",
      });
    }

    // Check availability
    if (slot.status === "occupied") {
      return res.status(400).json({
        message: "This slot is already occupied",
      });
    }

    // ==========================================
    // UPDATE SLOT DIRECTLY IN MONGODB
    // ==========================================

    const updatedParking = await Parking.findOneAndUpdate(
      {
        _id: parkingId,
        "slots.slotNumber": slotNumber,
        "slots.status": "available",
      },
      {
        $set: {
          "slots.$.status": "occupied",
        },
        $inc: {
          availableSlots: -1,
        },
      },
      {
        new: true,
      }
    );

    if (!updatedParking) {
      return res.status(400).json({
        message: "Unable to reserve this slot. It may already be occupied.",
      });
    }

    // Generate booking ID
    const bookingId =
      "PKG-" + Date.now().toString().slice(-8);

    // Create booking
    const booking = new Booking({
      bookingId,
      parkingName: parkingName || parking.name,
      parkingLocation:
        parkingLocation || parking.location,
      slotNumber,
      vehicleNumber: vehicleNumber || "",
      vehicleType: vehicleType || "Car",
      entryTime,
      exitTime,
      duration,
      totalPrice,
    });

    // Save booking
    const savedBooking = await booking.save();

    // Send response
    res.status(201).json({
      message: "Booking confirmed successfully",
      booking: savedBooking,
      parking: updatedParking,
    });

  } catch (error) {
    console.error("Booking Error:", error);

    res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
});


// ==========================================
// GET ALL BOOKINGS
// ==========================================
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.json(bookings);

  } catch (error) {
    console.error("Fetch Bookings Error:", error);

    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
});


module.exports = router;