function ParkingResults({ onBack, onBook }) {
  const parkingLocations = [
    {
      _id: "1",
      name: "City Center Parking",
      location: "City Center",
      distance: "0.5 km",
      availableSlots: 24,
      totalSlots: 40,
      pricePerHour: 30,
      rating: 4.5,
      operatingHours: "24 Hours",
    },
    {
      _id: "2",
      name: "Central Mall Parking",
      location: "Central Mall",
      distance: "1.2 km",
      availableSlots: 15,
      totalSlots: 30,
      pricePerHour: 40,
      rating: 4.3,
      operatingHours: "6 AM - 11 PM",
    },
    {
      _id: "3",
      name: "Railway Station Parking",
      location: "Railway Station",
      distance: "2.0 km",
      availableSlots: 8,
      totalSlots: 20,
      pricePerHour: 25,
      rating: 4.6,
      operatingHours: "24 Hours",
    },
  ];

  return (
    <div className="app">

      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      <div className="results-page">

        <h1>Available Parking 🚗</h1>

        <p>Select a parking location to continue.</p>

        <div className="parking-grid">

          {parkingLocations.map((parking) => (
            <div
              className="parking-card"
              key={parking._id}
            >

              <h2>{parking.name}</h2>

              <p>📍 Location: {parking.location}</p>

              <p>📏 Distance: {parking.distance}</p>

              <p>
                🟢 Available Slots:{" "}
                {parking.availableSlots}
              </p>

              <p>
                🅿️ Total Slots:{" "}
                {parking.totalSlots}
              </p>

              <p>
                💰 ₹{parking.pricePerHour} / hour
              </p>

              <p>⭐ Rating: {parking.rating}</p>

              <p>
                🕐 {parking.operatingHours}
              </p>

              <button
                onClick={() => onBook(parking)}
              >
                Book Now
              </button>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default ParkingResults;