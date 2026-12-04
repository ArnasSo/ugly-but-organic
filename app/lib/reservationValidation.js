// available pickup times used by both the selector and validation
export const pickupTimes = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

// validates one field and returns an error message if needed
export function validateField(name, value) {
  // remove unnecessary spaces before validating
  const text = String(value || "").trim();

  if (name === "name") {
    if (!text) {
      return "Enter your full name.";
    }

    // check that the name contains at least one unicode letter
    // this allows letters from different languages
    if (!/\p{L}/u.test(text)) {
      return "Enter a name containing letters.";
    }
  }

  if (name === "email") {
    if (!text) {
      return "Enter your email address.";
    }

    // check the basic structure of an email address
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
      return "Enter a valid email address.";
    }
  }

  if (name === "phone") {
    if (!text) {
      return "Enter your phone number.";
    }

    // remove formatting characters to count the actual digits
    const digits = text.replace(/\D/g, "");

    // allow international prefixes, spaces, brackets and hyphens
    if (
      !/^\+?[\d\s()-]+$/.test(text) ||
      digits.length < 7 ||
      digits.length > 15
    ) {
      return "Enter a valid phone number.";
    }
  }

  if (name === "pickup_time") {
    // includes() checks if the selected time exists in our array
    if (!pickupTimes.includes(text)) {
      return "Select a pickup time.";
    }
  }

  // an empty string means the field passed validation
  return "";
}

// validates all reservation fields before submitting to supabase
export function validateReservation(values) {
  const errors = {};

  const fields = [
    "name",
    "email",
    "phone",
    "pickup_time",
  ];

  // validate each field using the same function
  fields.forEach((field) => {
    const error = validateField(field, values[field]);

    if (error) {
      errors[field] = error;
    }
  });

  return errors;
}