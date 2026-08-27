/**
 * Google Form configuration.
 *
 * To use live Google Form submissions:
 *   1. Create a Google Form with fields matching the keys below.
 *   2. Click the three-dot menu > "Get pre-filled link" on each field and
 *      copy the "entry.123456789" identifier for that field.
 *   3. Fill in the values in your .env file (see .env.example).
 *   4. Leave values empty to run in demo mode.
 */
export const GOOGLE_FORM_FIELD_IDS = {
  patientName: import.meta.env.VITE_FORM_PATIENT_NAME || '',
  age: import.meta.env.VITE_FORM_AGE || '',
  gender: import.meta.env.VITE_FORM_GENDER || '',
  phone: import.meta.env.VITE_FORM_PHONE || '',
  email: import.meta.env.VITE_FORM_EMAIL || '',
  doctor: import.meta.env.VITE_FORM_DOCTOR || '',
  specialization: import.meta.env.VITE_FORM_SPECIALIZATION || '',
  appointmentDate: import.meta.env.VITE_FORM_APPOINTMENT_DATE || '',
  appointmentTime: import.meta.env.VITE_FORM_APPOINTMENT_TIME || '',
  reason: import.meta.env.VITE_FORM_REASON || '',
  message: import.meta.env.VITE_FORM_MESSAGE || '',
  appointmentId: import.meta.env.VITE_FORM_APPOINTMENT_ID || '',
  feedbackRating: import.meta.env.VITE_FORM_FEEDBACK_RATING || '',
  feedbackText: import.meta.env.VITE_FORM_FEEDBACK_TEXT || '',
  feedbackDoctor: import.meta.env.VITE_FORM_FEEDBACK_DOCTOR || '',
};

export const GOOGLE_FORM_URL = import.meta.env.VITE_GOOGLE_FORM_URL || '';
export const GOOGLE_FEEDBACK_FORM_URL =
  import.meta.env.VITE_GOOGLE_FEEDBACK_FORM_URL || '';

export const isGoogleFormConfigured = () => {
  const ids = Object.values(GOOGLE_FORM_FIELD_IDS).filter(Boolean);
  const appointmentIds = [
    GOOGLE_FORM_FIELD_IDS.patientName,
    GOOGLE_FORM_FIELD_IDS.doctor,
    GOOGLE_FORM_FIELD_IDS.appointmentDate,
  ].filter(Boolean);
  return Boolean(GOOGLE_FORM_URL) && appointmentIds.length === 3;
};
