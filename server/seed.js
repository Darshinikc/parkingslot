const mongoose = require("mongoose");
require("dotenv").config();

const Parking = require("./models/Parking");

const parkingData = [
  {
    name: "City Center Parking",
    location: "City Center",
    distance: "0.5 km",
    availableSlots: 24,
    totalSlots: 40,
    pricePerHour: 30,
    rating: 4.5,
    operatingHours: "24 Hours",
    slots: [
      { slotNumber: "A1", status: "available" },
      { slotNumber: "A2", status: "available" },
      { slotNumber: "A3", status: "occupied" },
      { slotNumber: "A4", status: "available" },
      { slotNumber: "B1", status: "available" },
      { slotNumber: "B2", status: "occupied" },
      { slotNumber: "B3", status: "available" },
      { slotNumber: "B4", status: "available" },
    ],
  },

  {
    name: "Central Mall Parking",
    location: "Central Mall",
    distance: "1.2 km",
    availableSlots: 15,
    totalSlots: 30,
    pricePerHour: 40,
    rating: 4.3,
    operatingHours: "6 AM - 11 PM",
    slots: [
      { slotNumber: "A1", status: "available" },
      { slotNumber: "A2", status: "occupied" },
      { slotNumber: "A3", status: "available" },
      { slotNumber: "A4", status: "available" },
      { slotNumber: "B1", status: "available" },
      { slotNumber: "B2", status: "available" },
    ],
  },

  {
    name: "Railway Station Parking",
    location: "Railway Station",
    distance: "2.0 km",
    availableSlots: 8,
    totalSlots: 20,
    pricePerHour: 25,
    rating: 4.6,
    operatingHours: "24 Hours",
    slots: [
      { slotNumber: "A1", status: "available" },
      { slotNumber: "A2", status: "occupied" },
      { slotNumber: "A3", status: "available" },
      { slotNumber: "A4", status: "occupied" },
    ],
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected ✅");

    await Parking.deleteMany();

    await Parking.insertMany(parkingData);

    console.log("Parking Data Added Successfully ✅");

    process.exit();
  } catch (error) {
    console.log("Error ❌");
    console.log(error.message);
    process.exit(1);
  }
}

seedDatabase();