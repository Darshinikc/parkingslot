
import { useState, useEffect } from "react";
import "./App.css";
import SlotSelection from "./SlotSelection";
import BookingConfirmation from "./BookingConfirmation";

function App() {
  const [page, setPage] = useState("home");

  const [selectedParking, setSelectedParking] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);

  const [username, setUsername] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [entryTime, setEntryTime] = useState("");
  const [exitTime, setExitTime] = useState("");

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  /*
    Search result parking data
  */
  const parkingLocations = [
    {
      id: "1",
      name: "City Center Parking",
      location: "City Center",
      distance: "0.5 km",
      availableSlots: 24,
      totalSlots: 40,
      price: 30,
      rating: 4.5,
      operatingHours: "24 Hours",
    },
    {
      id: "2",
      name: "Central Mall Parking",
      location: "Central Mall",
      distance: "1.2 km",
      availableSlots: 15,
      totalSlots: 30,
      price: 40,
      rating: 4.3,
      operatingHours: "6 AM - 11 PM",
    },
    {
      id: "3",
      name: "Railway Station Parking",
      location: "Railway Station",
      distance: "2.0 km",
      availableSlots: 8,
      totalSlots: 20,
      price: 25,
      rating: 4.6,
      operatingHours: "24 Hours",
    },
  ];

  /*
    Fetch My Bookings
  */
  const loadBookings = async () => {
    setLoadingBookings(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings"
      );

      if (!response.ok) {
        throw new Error("Failed to load bookings");
      }

      const data = await response.json();

      setBookings(data);
    } catch (error) {
      console.error("My Bookings Error:", error);
      setBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  /*
    When My Bookings page opens
  */
  useEffect(() => {
    if (page === "bookings") {
      loadBookings();
    }
  }, [page]);

  /*
    Booking confirmation page
  */
  if (bookingDetails) {
    return (
      <BookingConfirmation
        parking={bookingDetails.parking}
        slot={bookingDetails.slot}
        duration={bookingDetails.duration}
        onBack={() => {
          setBookingDetails(null);
          setPage("search");
        }}
      />
    );
  }

  /*
    Slot Selection page
  */
  if (selectedParking) {
    return (
      <SlotSelection
        parking={selectedParking}
        onBack={() => {
          setSelectedParking(null);
          setPage("search");
        }}
        onContinue={(slot, duration) => {
          setBookingDetails({
            parking: selectedParking,
            slot,
            duration,
          });
        }}
      />
    );
  }

  /*
    My Bookings page
  */
  if (page === "bookings") {
    return (
      <div className="app">

        <header className="header">
          <div
            className="logo"
            onClick={() => setPage("home")}
          >
            🚗 Parkly
          </div>

          <button
            className="my-bookings-btn"
            onClick={() => setPage("home")}
          >
            ← Home
          </button>
        </header>

        <main className="bookings-page">

          <h1>My Bookings</h1>

          <p className="page-subtitle">
            View your parking reservations
          </p>

          {loadingBookings ? (
            <div className="empty-bookings">
              <h2>Loading bookings...</h2>
            </div>
          ) : bookings.length === 0 ? (
            <div className="empty-bookings">
              <div className="empty-icon">📋</div>

              <h2>No Bookings Yet</h2>

              <p>
                Your confirmed parking bookings
                will appear here.
              </p>

              <button
                className="primary-btn"
                onClick={() => setPage("home")}
              >
                Find Parking
              </button>
            </div>
          ) : (
            <div className="booking-list">

              {bookings.map((booking) => (
                <div
                  className="booking-card"
                  key={booking._id}
                >

                  <div className="booking-card-header">

                    <div>
                      <h2>
                        {booking.parkingName}
                      </h2>

                      <p>
                        📍 {booking.parkingLocation}
                      </p>
                    </div>

                    <span className="confirmed-badge">
                      ✓ Confirmed
                    </span>

                  </div>

                  <div className="booking-info">

                    <div>
                      <span>Booking ID</span>
                      <strong>
                        {booking.bookingId}
                      </strong>
                    </div>

                    <div>
                      <span>Parking Slot</span>
                      <strong>
                        🅿️ {booking.slotNumber}
                      </strong>
                    </div>

                    <div>
                      <span>Duration</span>
                      <strong>
                        ⏱️ {booking.duration} hour(s)
                      </strong>
                    </div>

                    <div>
                      <span>Total Amount</span>
                      <strong className="booking-price">
                        ₹{booking.totalPrice}
                      </strong>
                    </div>

                  </div>

                  <div className="booking-footer">
                    <span>
                      🚗 {booking.vehicleType || "Car"}
                    </span>

                    <span>
                      Entry: {booking.entryTime}
                    </span>

                    <span>
                      Exit: {booking.exitTime}
                    </span>
                  </div>

                </div>
              ))}

            </div>
          )}

        </main>
      </div>
    );
  }

  /*
    Search Parking page
  */
  if (page === "search") {
    return (
      <div className="app">

        <header className="header">

          <div
            className="logo"
            onClick={() => setPage("home")}
          >
            🚗 Parkly
          </div>

          <button
            className="my-bookings-btn"
            onClick={() => setPage("bookings")}
          >
            📋 My Bookings
          </button>

        </header>

        <main className="search-results-page">

          <button
            className="back-home-btn"
            onClick={() => setPage("home")}
          >
            ← Back to Home
          </button>

          <div className="results-heading">

            <h1>
              Available Parking Locations
            </h1>

            <p>
              {location
                ? `Parking near ${location}`
                : "Choose a parking location"}
            </p>

          </div>

          <div className="search-summary">

            <div>
              <span>👤 Username</span>
              <strong>
                {username || "Guest"}
              </strong>
            </div>

            <div>
              <span>📍 Location</span>
              <strong>
                {location || "Any Location"}
              </strong>
            </div>

            <div>
              <span>📅 Date</span>
              <strong>
                {date || "Today"}
              </strong>
            </div>

            <div>
              <span>🕐 Time</span>
              <strong>
                {entryTime || "--:--"} -{" "}
                {exitTime || "--:--"}
              </strong>
            </div>

          </div>

          <div className="parking-grid">

            {parkingLocations.map((parking) => (

              <div
                className="parking-card"
                key={parking.id}
              >

                <div className="card-top">

                  <div>
                    <h3>
                      {parking.name}
                    </h3>

                    <p>
                      📍 {parking.location}
                    </p>
                  </div>

                  <span className="rating">
                    ⭐ {parking.rating}
                  </span>

                </div>

                <div className="parking-details">

                  <div>
                    <span>Distance</span>
                    <strong>
                      📏 {parking.distance}
                    </strong>
                  </div>

                  <div>
                    <span>Available</span>
                    <strong className="green-text">
                      🟢 {parking.availableSlots}
                    </strong>
                  </div>

                  <div>
                    <span>Price</span>
                    <strong className="blue-price">
                      ₹{parking.price}/hr
                    </strong>
                  </div>

                  <div>
                    <span>Hours</span>
                    <strong>
                      🕐 {parking.operatingHours}
                    </strong>
                  </div>

                </div>

                <button
                  className="book-button"
                  onClick={() => {
                    setSelectedParking(parking);
                  }}
                >
                  Select Slot →
                </button>

              </div>

            ))}

          </div>

        </main>

      </div>
    );
  }

  /*
    HOME PAGE
  */
  return (
    <div className="app">

      <header className="header">

        <div
          className="logo"
          onClick={() => setPage("home")}
        >
          🚗 Parkly
        </div>

        <button
          className="my-bookings-btn"
          onClick={() => setPage("bookings")}
        >
          📋 My Bookings
        </button>

      </header>

      <main className="hero">

        <h1>
          Find Your Perfect Parking Spot
        </h1>

        <p>
          Book a parking space quickly and easily.
        </p>

        <div className="search-box">

          <div className="input-group">

            <label>👤 Username</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

          </div>

          <div className="input-group">

            <label>📍 Location</label>

            <input
              type="text"
              placeholder="Where do you want to park?"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
            />

          </div>

          <div className="input-group">

            <label>📅 Date</label>

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
            />

          </div>

          <div className="input-group">

            <label>🕐 Entry Time</label>

            <input
              type="time"
              value={entryTime}
              onChange={(e) =>
                setEntryTime(e.target.value)
              }
            />

          </div>

          <div className="input-group">

            <label>🕐 Exit Time</label>

            <input
              type="time"
              value={exitTime}
              onChange={(e) =>
                setExitTime(e.target.value)
              }
            />

          </div>

          <button
            className="search-button"
            onClick={() => setPage("search")}
          >
            🔍 Search Parking
          </button>

        </div>

      </main>

      <section className="home-info">

        <div>
          <span>🅿️</span>
          <h3>Easy Parking</h3>
          <p>
            Find available parking spaces
            instantly.
          </p>
        </div>

        <div>
          <span>⚡</span>
          <h3>Quick Booking</h3>
          <p>
            Reserve your parking slot
            in seconds.
          </p>
        </div>

        <div>
          <span>🔒</span>
          <h3>Secure</h3>
          <p>
            Your booking details are
            safely stored.
          </p>
        </div>

      </section>

    </div>
  );
}

export default App;

