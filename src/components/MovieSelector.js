import React from 'react';

const movies = [
  { name: 'Inception', poster: 'https://image.tmdb.org/t/p/original/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg' },
  { name: 'Tenet', poster: 'https://image.tmdb.org/t/p/w92/k68nPLbIST6NP96JmTxmZijEvCA.jpg' },
  { name: 'Matrix', poster: 'https://image.tmdb.org/t/p/w92/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
];

const times = ['10:00 AM', '1:00 PM', '6:00 PM'];

const MovieSelector = ({ selectedMovie, setSelectedMovie, selectedTime, setSelectedTime }) => {
  return (
    <div className="movie-selector">
      <h2>🎬 Book Your Seat</h2>

      {/* Selected Movie Display */}
      {selectedMovie ? (
        <div className="selected-movie">
          <strong>Selected Movie:</strong> {selectedMovie}
        </div>
      ) : (
        <div className="selected-movie">Please select a movie below</div>
      )}

      {/* Clickable Posters */}
      <div className="movie-posters">
        {movies.map((movie) => (
          <div
            key={movie.name}
            className={`poster-row ${selectedMovie === movie.name ? 'selected' : ''}`}
            onClick={() => setSelectedMovie(movie.name)}
          >
            <img src={movie.poster} alt={movie.name} />
            <span>{movie.name}</span>
          </div>
        ))}
      </div>

      {/* Time Dropdown */}
      <label htmlFor="time-select">Select Time:</label>
      <select
        id="time-select"
        value={selectedTime}
        onChange={(e) => setSelectedTime(e.target.value)}
      >
        <option value="">-- Choose a time --</option>
        {times.map((time) => (
          <option key={time} value={time}>
            {time}
          </option>
        ))}
      </select>
    </div>
  );
};

export default MovieSelector;
