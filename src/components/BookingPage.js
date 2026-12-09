import BookingForm from "./BookingForm";

function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-page" aria-labelledby="booking-heading">
      <div className="container">
        <div className="booking-card">
          <h1 id="booking-heading">Reserve a Table</h1>
          <p className="booking-lead">
            Select your preferred date, seating time, and party size at Little Lemon Chicago.
          </p>
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />
        </div>
      </div>
    </section>
  );
}

export default BookingPage;
