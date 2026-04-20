import React from 'react';

const ConfirmedBooking = ({ details, onNewBooking }) => {
  return (
    <div className="confirmation">
      <h2>✅ Reservation Confirmed!</h2>
      <div className="details">
        <p><strong>Name:</strong> {details.name}</p>
        <p><strong>Date:</strong> {details.date}</p>
        <p><strong>Time:</strong> {details.time}</p>
        <p><strong>Guests:</strong> {details.guests}</p>
        {details.occasion !== 'None' && <p><strong>Occasion:</strong> {details.occasion}</p>}
        <p><strong>Email:</strong> {details.email}</p>
      </div>
      
      <p>Thank you for choosing Little Lemon! We look forward to seeing you.</p>
      
      <button onClick={onNewBooking} className="new-booking-btn">
        Make Another Reservation
      </button>
    </div>
  );
};

export default ConfirmedBooking;