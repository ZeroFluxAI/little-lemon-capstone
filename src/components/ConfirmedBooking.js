import { Link, useLocation } from "react-router-dom";

function ConfirmedBooking() {
  const { state } = useLocation();

  return (
    <section className="booking-page" aria-labelledby="confirmed-heading">
      <div className="container">
        <div className="booking-card confirmation-box">
          <h1 id="confirmed-heading">Booking Confirmed!</h1>
          <p className="booking-lead">
            Thank you for reserving with Little Lemon. We look forward to hosting you.
          </p>

          {state && (
            <div className="confirmation-details">
              <p><strong>Guest:</strong> {state.fullName}</p>
              <p><strong>Email:</strong> {state.email}</p>
              <p><strong>Date:</strong> {state.date}</p>
              <p><strong>Time:</strong> {state.time}</p>
              <p><strong>Party Size:</strong> {state.guests}</p>
              <p><strong>Occasion:</strong> {state.occasion}</p>
            </div>
          )}

          <Link to="/" className="btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
