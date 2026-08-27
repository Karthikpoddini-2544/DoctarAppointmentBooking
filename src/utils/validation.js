export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());

export const isValidPhone = (phone) =>
  /^\+?[0-9]{10,15}$/.test(String(phone || '').trim());

export const required = (value) => {
  const text = String(value || '').trim();
  return text.length > 0 ? null : 'This field is required.';
};

export const minLength = (value, min) => {
  const text = String(value || '').trim();
  return text.length >= min ? null : `Must be at least ${min} characters.`;
};

export const validateEmail = (value) => {
  const text = String(value || '').trim();
  if (!text) return 'Email is required.';
  if (!isValidEmail(text)) return 'Please enter a valid email address.';
  return null;
};

export const validatePhone = (value) => {
  const text = String(value || '').trim();
  if (!text) return 'Phone number is required.';
  if (!isValidPhone(text)) return 'Please enter a valid phone number (10-15 digits).';
  return null;
};

export const validateAge = (value) => {
  const num = Number(value);
  if (value === '' || value === null || value === undefined) return 'Age is required.';
  if (!Number.isFinite(num)) return 'Please enter a valid age.';
  if (num < 1 || num > 120) return 'Age must be between 1 and 120.';
  return null;
};

export const validateName = (value) => {
  const text = String(value || '').trim();
  if (!text) return 'Full name is required.';
  if (text.length < 2) return 'Name must be at least 2 characters.';
  return null;
};

export const validatePassword = (value) => {
  const text = String(value || '');
  if (!text) return 'Password is required.';
  if (text.length < 6) return 'Password must be at least 6 characters.';
  return null;
};

export const validateConfirmPassword = (password, confirm) => {
  const c = String(confirm || '');
  if (!c) return 'Please confirm your password.';
  if (c !== String(password || '')) return 'Passwords do not match.';
  return null;
};

export const validateDateNotPast = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Please select a valid date.';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date < today) return 'Appointment date cannot be in the past.';
  return null;
};

export const validateDoctorSelection = (value) => {
  if (!value) return 'Please select a doctor.';
  return null;
};

export const validateTimeSlot = (value) => {
  if (!value) return 'Please select an appointment time.';
  return null;
};
