// Seeded pseudo-random generator used by the Little Lemon booking API
const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

/**
 * Returns available reservation time slots for a given Date object.
 */
export function fetchAPI(date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(`${i}:00`);
    }
    if (random() < 0.5) {
      result.push(`${i}:30`);
    }
  }
  return result.length > 0 ? result : ["17:00", "18:30", "20:00"];
}

/**
 * Simulates submitting a table reservation to the backend API.
 */
export function submitAPI(formData) {
  return Boolean(formData && formData.date && formData.time && formData.guests >= 1);
}

/**
 * Reducer initializer for available booking times on today's date.
 */
export function initializeTimes() {
  return fetchAPI(new Date());
}

/**
 * Reducer function updating available times when the selected date changes.
 */
export function updateTimes(state, action) {
  if (action.type === "UPDATE_TIMES" && action.date) {
    return fetchAPI(new Date(action.date));
  }
  return state;
}
