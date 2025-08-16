import React from 'react';

const BookingSummary = ({ selectedMovie, selectedTime, selectedSeats }) => {
  return (
    <div className="booking-summary">
      <h2>📋 Booking Summary</h2>
      <p><strong>Movie:</strong> {selectedMovie || 'None'}</p>
      <p><strong>Time:</strong> {selectedTime || 'None'}</p>
      <p><strong>Seats:</strong> {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</p>
    </div>
  );
};

export default BookingSummary;