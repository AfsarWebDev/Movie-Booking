import React from 'react';

const seats = ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B5', 'C1', 'C2', 'C3', 'C4', 'C5', 'D1','D2','D3', 'D4', 'D5'];
const takenSeats = ['A2', 'B3'];

const SeatSelector = ({ selectedSeats, setSelectedSeats }) => {
  const toggleSeat = (seat) => {
    if (takenSeats.includes(seat)) return;
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  return (
    <div className="seat-selector">
      <h2>🪑 Select Your Seats</h2>
      <h3 className="subtitle">Choose your preferred seats and enjoy the show in comfort!</h3>

      <div className="screen">
                <div className="screen-display">
                    SCREEN
                </div>
            </div>


      <div className="seats-grid">
        {seats.map((seat) => {
          const isTaken = takenSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
          return (
            <div
              key={seat}
              className={`seat-icon ${isTaken ? 'taken' : isSelected ? 'selected' : ''}`}
              onClick={() => toggleSeat(seat)}
              title={seat}
            >
              {seat}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="seat-legend">
        <div><span className="seat-icon legend available">A</span> Available</div>
        <div><span className="seat-icon legend selected">S</span> Selected</div>
        <div><span className="seat-icon legend taken">T</span> Taken</div>
      </div>
    </div>
  );
};

export default SeatSelector;
