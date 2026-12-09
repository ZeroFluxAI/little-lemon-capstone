import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookingForm from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./utils/bookingAPI";

describe("Booking API helpers", () => {
  test("initializeTimes returns a non-empty array of time slots", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test("updateTimes returns updated time slots for a given date", () => {
    const initialState = ["17:00", "18:00"];
    const nextState = updateTimes(initialState, {
      type: "UPDATE_TIMES",
      date: "2026-12-20",
    });
    expect(Array.isArray(nextState)).toBe(true);
    expect(nextState.length).toBeGreaterThan(0);
  });
});

describe("BookingForm component", () => {
  const mockTimes = ["17:00", "18:00", "19:00"];
  const mockDispatch = jest.fn();
  const mockSubmit = jest.fn();

  test("renders all required form labels and submit button", () => {
    render(
      <MemoryRouter>
        <BookingForm
          availableTimes={mockTimes}
          dispatch={mockDispatch}
          submitForm={mockSubmit}
        />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /make your reservation/i })).toBeInTheDocument();
  });

  test("shows validation errors when submitted with empty name and invalid email", () => {
    render(
      <MemoryRouter>
        <BookingForm
          availableTimes={mockTimes}
          dispatch={mockDispatch}
          submitForm={mockSubmit}
        />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));
    expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  test("submits form data when all fields are valid", () => {
    render(
      <MemoryRouter>
        <BookingForm
          availableTimes={mockTimes}
          dispatch={mockDispatch}
          submitForm={mockSubmit}
        />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Maya Lin" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "maya@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /make your reservation/i }));

    expect(mockSubmit).toHaveBeenCalledTimes(1);
    expect(mockSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: "Maya Lin",
        email: "maya@example.com",
        guests: 2,
      })
    );
  });
});
