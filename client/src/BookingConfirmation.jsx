
import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function BookingConfirmation({
  parking,
  slot,
  duration,
  onBack,
}) {
  const [confirmed, setConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const totalPrice = parking.price * duration;

  const handleConfirmBooking = () => {
    try {
      // Create booking ID
      const newBookingId =
        "PKG-" + Date.now().toString().slice(-8);

      // Save booking
      const oldBookings =
        JSON.parse(
          localStorage.getItem("myBookings")
        ) || [];

      const newBooking = {
        bookingId: newBookingId,
        parkingName: parking.name,
        location:
          parking.location || parking.name,
        slot: slot,
        duration: duration,
        price: parking.price,
        totalPrice: totalPrice,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
      };

      oldBookings.push(newBooking);

      localStorage.setItem(
        "myBookings",
        JSON.stringify(oldBookings)
      );

      // Save booked slot
      const oldBookedSlots =
        JSON.parse(
          localStorage.getItem("bookedSlots")
        ) || [];

      const alreadyBooked =
        oldBookedSlots.some(
          (item) =>
            item.parkingName === parking.name &&
            item.slot === slot
        );

      if (!alreadyBooked) {
        oldBookedSlots.push({
          parkingName: parking.name,
          slot: slot,
        });

        localStorage.setItem(
          "bookedSlots",
          JSON.stringify(oldBookedSlots)
        );
      }

      // Set booking ID first
      setBookingId(newBookingId);

      // Then show success page
      setConfirmed(true);

    } catch (error) {
      console.error(
        "Booking Error:",
        error
      );

      alert(
        "Booking save failed. Please try again."
      );
    }
  };


  /* =========================
     BOOKING CONFIRMED
  ========================= */

  if (confirmed) {
    return (
      <div className="app">

        <div className="success-page">

          <div className="success-icon">
            ✓
          </div>

          <h1>
            Booking Confirmed!
          </h1>

          <p>
            Your parking slot has been
            successfully reserved.
          </p>

          <div className="confirmation-card">

            <h2>
              {parking.name}
            </h2>

            <p>
              📍 Location:{" "}
              {parking.location ||
                parking.name}
            </p>

            <p>
              🅿️ Slot:{" "}
              <strong>{slot}</strong>
            </p>

            <p>
              ⏱️ Duration:{" "}
              {duration} hour(s)
            </p>

            <p>
              💰 Total Amount:{" "}
              <strong>
                ₹{totalPrice}
              </strong>
            </p>

            <p>
              🎫 Booking ID:{" "}
              <strong>
                {bookingId}
              </strong>
            </p>

            <div className="qr-placeholder">

              {bookingId && (
                <QRCodeCanvas
                  value={bookingId}
                  size={180}
                />
              )}

              <p>
                Scan for Booking ID
              </p>

            </div>

            <button
              className="back-confirm-btn"
              onClick={onBack}
            >
              ← Back to Home
            </button>

          </div>

        </div>

      </div>
    );
  }


  /* =========================
     CONFIRMATION SCREEN
  ========================= */

  return (
    <div className="app">

      <div className="confirmation-page">

        <h1>
          Booking Confirmation 🎫
        </h1>

        <p>
          Please check your booking
          details before confirming.
        </p>

        <div className="confirmation-card">

          <h2>
            {parking.name}
          </h2>

          <p>
            📍 Location:{" "}
            {parking.location ||
              parking.name}
          </p>

          <p>
            🅿️ Slot Number:{" "}
            {slot}
          </p>

          <p>
            ⏱️ Duration:{" "}
            {duration} hour(s)
          </p>

          <p>
            💰 Price: ₹
            {parking.price} / hour
          </p>

          <hr />

          <h2>
            Total: ₹{totalPrice}
          </h2>

          <button
            className="confirm-btn"
            onClick={
              handleConfirmBooking
            }
          >
            Confirm Booking
          </button>

          <button
            className="back-confirm-btn"
            onClick={onBack}
          >
            ← Back
          </button>

        </div>

      </div>

    </div>
  );
}

export default BookingConfirmation;
