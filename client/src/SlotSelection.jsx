
import { useState, useEffect } from "react";

function SlotSelection({ parking, onBack, onContinue }) {
    localStorage.removeItem("bookedSlots");

  const [selectedSlot, setSelectedSlot] = useState(null);
  const [duration, setDuration] = useState(1);

  const [slots, setSlots] = useState([
    { id: "A1", status: "available" },
    { id: "A2", status: "available" },
    { id: "A3", status: "occupied" },
    { id: "A4", status: "available" },
    { id: "B1", status: "available" },
    { id: "B2", status: "occupied" },
    { id: "B3", status: "available" },
    { id: "B4", status: "available" },
  ]);

  const totalPrice = parking.price * duration;

  // Check booked slots
  useEffect(() => {

    const bookedSlots =
      JSON.parse(
        localStorage.getItem("bookedSlots")
      ) || [];

    setSlots((oldSlots) =>
      oldSlots.map((slot) => {

        const booked = bookedSlots.some(
          (booking) =>
            booking.parkingName === parking.name &&
            booking.slot === slot.id
        );

        if (booked) {
          return {
            ...slot,
            status: "occupied",
          };
        }

        return slot;
      })
    );

  }, [parking.name]);


  return (
    <div className="app">

      <button
        className="back-btn"
        onClick={onBack}
      >
        ← Back
      </button>

      <div className="slot-page">

        <h1>Select Parking Slot</h1>

        <p>📍 {parking.name}</p>

        <div className="legend">
          <span>🟢 Available</span>
          <span>🔴 Occupied</span>
          <span>🔵 Selected</span>
        </div>

        <div className="slot-grid">

          {slots.map((slot) => (

            <button
              key={slot.id}

              className={`slot ${
                slot.status === "available"
                  ? "available"
                  : "occupied"
              } ${
                selectedSlot === slot.id
                  ? "selected"
                  : ""
              }`}

              disabled={
                slot.status === "occupied"
              }

              onClick={() =>
                setSelectedSlot(slot.id)
              }
            >
              {slot.id}
            </button>

          ))}

        </div>

        <div className="slot-summary">

          {selectedSlot && (
            <p className="selected-slot">
              🅿️ Selected Slot:{" "}
              <strong>
                {selectedSlot}
              </strong>
            </p>
          )}

          <div className="duration-group">

            <label>
              Parking Duration
            </label>

            <select
              value={duration}
              onChange={(e) =>
                setDuration(
                  Number(e.target.value)
                )
              }
            >
              <option value="1">
                1 Hour
              </option>

              <option value="2">
                2 Hours
              </option>

              <option value="3">
                3 Hours
              </option>

              <option value="4">
                4 Hours
              </option>
            </select>

          </div>

          <h3>Parking Details</h3>

          <p>
            📍 {parking.name}
          </p>

          <p>
            💰 ₹{parking.price} / hour
          </p>

          <p>
            ⭐ {parking.rating}
          </p>

          <p>
            ⏱️ Duration: {duration} hour(s)
          </p>

          <p>
            💵 Total Price: ₹{totalPrice}
          </p>

          <button
            className="continue-btn"
            disabled={!selectedSlot}
            onClick={() =>
              onContinue(
                selectedSlot,
                duration
              )
            }
          >
            Continue
          </button>

        </div>

      </div>

    </div>
  );
}

export default SlotSelection;