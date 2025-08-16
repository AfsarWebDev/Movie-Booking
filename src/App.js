import React, { useState } from 'react';
import MovieSelector from './components/MovieSelector';
import SeatSelector from './components/SeatSelector';
import BookingSummary from './components/BookingSummary';
import './styles.css';

function App() {
  const [selectedMovie, setSelectedMovie] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);

 const confirmBooking = () => {
    if (!selectedMovie || !selectedTime || selectedSeats.length === 0) {
      alert('Please select movie, time, and seats before confirming.');
      return;
    }

    alert(`🎉 Booking Confirmed!\nMovie: ${selectedMovie}\nTime: ${selectedTime}\nSeats: ${selectedSeats.join(', ')}`);
    setSelectedSeats([]);
  };

  return (
    <div className="App">

      <h1>🎬 Movie Ticket Booking 🎫</h1>
      <h3 className='subheading'>Select your perfect seats for the ultimate movie experience</h3>
      <div className="main-layout">
        <MovieSelector
          selectedMovie={selectedMovie}
          setSelectedMovie={setSelectedMovie}
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
        />
        <SeatSelector
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
        />
      </div>
      <BookingSummary
        selectedMovie={selectedMovie}
        selectedTime={selectedTime}
        selectedSeats={selectedSeats}
      />
      <button className="confirm-btn" onClick={confirmBooking}>
  Confirm Booking
</button>

    </div>
  );
}

export default App;