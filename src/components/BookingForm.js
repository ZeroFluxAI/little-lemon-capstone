import { useState } from "react";

function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState(getTodayString());
  const [time, setTime] = useState(availableTimes[0] || "17:00");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState("Birthday");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    const today = getTodayString();

    if (!date) {
      nextErrors.date = "Please choose a reservation date.";
    } else if (date < today) {
      nextErrors.date = "Reservation date cannot be in the past.";
    }

    if (!time) {
      nextErrors.time = "Please select an available time slot.";
    }

    const guestCount = Number(guests);
    if (!guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 10) {
      nextErrors.guests = "Guests must be between 1 and 10.";
    }

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    dispatch({ type: "UPDATE_TIMES", date: selectedDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitForm({
      date,
      time,
      guests: Number(guests),
      occasion,
      fullName: fullName.trim(),
      email: email.trim(),
    });
  };

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table reservation form"
      noValidate
    >
      <div className="form-group">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          min={getTodayString()}
          value={date}
          onChange={handleDateChange}
          aria-invalid={Boolean(errors.date)}
          required
        />
        {errors.date && (
          <p className="form-error" role="alert" aria-live="polite">
            {errors.date}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-invalid={Boolean(errors.time)}
          required
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.time && (
          <p className="form-error" role="alert" aria-live="polite">
            {errors.time}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          min="1"
          max="10"
          placeholder="1"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          aria-invalid={Boolean(errors.guests)}
          required
        />
        {errors.guests && (
          <p className="form-error" role="alert" aria-live="polite">
            {errors.guests}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Casual Dining">Casual Dining</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="full-name">Full Name</label>
        <input
          type="text"
          id="full-name"
          placeholder="e.g. Maya Lin"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          aria-invalid={Boolean(errors.fullName)}
          required
        />
        {errors.fullName && (
          <p className="form-error" role="alert" aria-live="polite">
            {errors.fullName}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          placeholder="maya@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          required
        />
        {errors.email && (
          <p className="form-error" role="alert" aria-live="polite">
            {errors.email}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary"
        aria-label="Make Your reservation"
      >
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;
