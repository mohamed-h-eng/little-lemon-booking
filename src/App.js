import React, { useState } from 'react';
import BookingForm from './components/BookingForm';
import ConfirmedBooking from './components/ConfirmedBooking';
import './App.css';

function App() {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleBookingSubmit = (details) => {
    setBookingDetails(details);
    setIsConfirmed(true);
  };

  const handleNewBooking = () => {
    setIsConfirmed(false);
    setBookingDetails(null);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Little Lemon</h1>
        <p>Chicago's favorite Mediterranean restaurant</p>
      </header>

      {!isConfirmed ? (
        <BookingForm onSubmit={handleBookingSubmit} />
      ) : (
        <ConfirmedBooking 
          details={bookingDetails} 
          onNewBooking={handleNewBooking} 
        />
      )}
    </div>
  );
}

export default App;