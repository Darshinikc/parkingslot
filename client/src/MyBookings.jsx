
import { useState, useEffect } from "react";

function MyBookings({ onBack }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const savedBookings =
      JSON.parse(localStorage.getItem("myBookings")) || [];

    const savedSlots =
      JSON.parse(localStorage.getItem("bookedSlots")) || [];

    // If myBookings already has data, use it
    if (savedBookings.length > 0) {
      setBookings(savedBookings);
      return;
    }

    // If only bookedSlots has data, create booking cards
    if (savedSlots.length > 0) {
      const convertedBookings = savedSlots.map(
        (item, index) => ({
          bookingId:
            "PKG-" +
            (index + 1)
              .toString()
              .padStart(4, "0"),

          parkingName:
            item.parkingName || "Parking Area",

          location:
            item.location ||
            item.parkingLocation ||
            item.parkingName ||
            "Parking Location",

          slot:
            item.slot ||
            item.slotNumber ||
            "N/A",

          duration:
            item.duration || 1,

          totalPrice:
            item.totalPrice ||
            item.price ||
            0,

          date:
            item.date ||
            new Date().toLocaleDateString(),

          time:
            item.time ||
            new Date().toLocaleTimeString(),
        })
      );

      setBookings(convertedBookings);
      return;
    }

    setBookings([]);
  };


  return (
    <div className="app">

      <div className="my-bookings-page">

        <button
          className="back-btn"
          onClick={onBack}
        >
          ← Back to Home
        </button>

        <h1>
          Your Parking Reservations
        </h1>

        {bookings.length === 0 ? (

          <div className="confirmation-card">

            <div
              style={{
                fontSize: "50px",
                textAlign: "center",
              }}
            >
              📋
            </div>

            <h2
              style={{
                textAlign: "center",
              }}
            >
              No Bookings Yet
            </h2>

            <p
              style={{
                textAlign: "center",
              }}
            >
              Your confirmed parking
              bookings will appear here.
            </p>

            <button
              className="confirm-btn"
              onClick={onBack}
            >
              Find Parking
            </button>

          </div>

        ) : (

          <div className="booking-list">

            {bookings.map(
              (booking, index) => (

                <div
                  className="booking-card"
                  key={index}
                >

                  <h3>
                    🚗{" "}
                    {booking.parkingName}
                  </h3>

                  <p>
                    📍 <strong>
                      Location:
                    </strong>{" "}
                    {booking.location}
                  </p>

                  <p>
                    🅿️ <strong>
                      Slot:
                    </strong>{" "}
                    {booking.slot}
                  </p>

                  <p>
                    ⏱️ <strong>
                      Duration:
                    </strong>{" "}
                    {booking.duration} hour(s)
                  </p>

                  <p>
                    💰 <strong>
                      Amount:
                    </strong>{" "}
                    ₹{booking.totalPrice}
                  </p>

                  <p>
                    🎫 <strong>
                      Booking ID:
                    </strong>{" "}
                    {booking.bookingId}
                  </p>

                  <p>
                    📅 <strong>
                      Date:
                    </strong>{" "}
                    {booking.date}
                  </p>

                  <p>
                    🕐 <strong>
                      Time:
                    </strong>{" "}
                    {booking.time}
                  </p>

                  <div
                    style={{
                      marginTop: "15px",
                      padding: "10px",
                      background: "#dcfce7",
                      color: "#15803d",
                      borderRadius: "8px",
                      textAlign: "center",
                      fontWeight: "700",
                    }}
                  >
                    ✓ Booking Confirmed
                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default MyBookings;
