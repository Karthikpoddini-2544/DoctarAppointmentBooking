import { GOOGLE_FORM_URL, GOOGLE_FORM_FIELD_IDS, GOOGLE_FEEDBACK_FORM_URL } from '../config/googleForm.js';
import { config } from '../config/config.js';

const APPOINTMENT_KEY = 'book_a_doctor_appointments';
const FEEDBACK_KEY = 'book_a_doctor_feedback';

/**
 * Posts a JSON action to the Google Apps Script Web App (the live
 * Google Sheets database). Returns the parsed JSON response.
 */
const postToSheetsApi = async (payload) => {
  if (!config.googleSheetsWebAppUrl) return null;
  const res = await fetch(config.googleSheetsWebAppUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Unable to reach the spreadsheet API.');
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Spreadsheet request failed.');
  return data;
};

/**
 * Small local persistence used by DEMO MODE so that bookings,
 * dashboards and feedback survive page refreshes.
 */
const storage = {
  read(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  },
  write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};

export const DEMO_MODE_LABEL =
  'Demo Mode — Configure a Google Form (see README) to enable live submissions.';

const buildFormData = (fields) => {
  const body = new URLSearchParams();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) body.append(key, value);
  });
  return body;
};

const submitToForm = async (formUrl, fields) => {
  const res = await fetch(formUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: buildFormData(fields),
  });
  // no-cors => opaque response, so we cannot read status. Google Forms
  // returns 200 for valid submissions. Treat any successful fetch as OK.
  return { ok: true, status: res.status };
};

/* ---------------- Appointments ---------------- */

export const submitAppointment = async (appointment) => {
  const payload = { ...appointment };

  if (config.googleSheetsWebAppUrl) {
    await postToSheetsApi({ action: 'appointment/create', appointment: payload });
    return { ok: true, demo: false, appointment: payload };
  }

  if (GOOGLE_FORM_URL && GOOGLE_FORM_FIELD_IDS.patientName) {
    const fields = {
      [GOOGLE_FORM_FIELD_IDS.patientName]: payload.patientName,
      [GOOGLE_FORM_FIELD_IDS.age]: payload.age,
      [GOOGLE_FORM_FIELD_IDS.gender]: payload.gender,
      [GOOGLE_FORM_FIELD_IDS.phone]: payload.phone,
      [GOOGLE_FORM_FIELD_IDS.email]: payload.email,
      [GOOGLE_FORM_FIELD_IDS.doctor]: payload.doctor,
      [GOOGLE_FORM_FIELD_IDS.specialization]: payload.specialization,
      [GOOGLE_FORM_FIELD_IDS.appointmentDate]: payload.appointmentDate,
      [GOOGLE_FORM_FIELD_IDS.appointmentTime]: payload.appointmentTime,
      [GOOGLE_FORM_FIELD_IDS.reason]: payload.reason,
      [GOOGLE_FORM_FIELD_IDS.message]: payload.message || '',
      [GOOGLE_FORM_FIELD_IDS.appointmentId]: payload.appointmentId,
    };
    await submitToForm(GOOGLE_FORM_URL, fields);
  } else {
    // Demo mode: store locally so the dashboards can show it.
    const all = storage.read(APPOINTMENT_KEY);
    all.unshift(payload);
    storage.write(APPOINTMENT_KEY, all);
    await new Promise((resolve) => setTimeout(resolve, 700));
  }

  return { ok: true, demo: !GOOGLE_FORM_URL, appointment: payload };
};

export const getAppointments = async () => {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return storage.read(APPOINTMENT_KEY);
};

export const updateAppointmentStatus = async (appointmentId, status) => {
  const all = storage.read(APPOINTMENT_KEY);
  const index = all.findIndex((a) => a.appointmentId === appointmentId);
  if (index !== -1) {
    all[index] = { ...all[index], status };
    storage.write(APPOINTMENT_KEY, all);
  }
  await new Promise((resolve) => setTimeout(resolve, 400));
  return { ok: true, appointmentId, status };
};

/* ---------------- Feedback ---------------- */

export const submitFeedback = async (feedback) => {
  if (config.googleSheetsWebAppUrl) {
    await postToSheetsApi({ action: 'feedback/create', feedback });
    return { ok: true, demo: false };
  }

  if (GOOGLE_FEEDBACK_FORM_URL && GOOGLE_FORM_FIELD_IDS.feedbackRating) {
    const fields = {
      [GOOGLE_FORM_FIELD_IDS.patientName]: feedback.patientName,
      [GOOGLE_FORM_FIELD_IDS.doctor]: feedback.doctor,
      [GOOGLE_FORM_FIELD_IDS.feedbackRating]: feedback.rating,
      [GOOGLE_FORM_FIELD_IDS.feedbackText]: feedback.message,
    };
    await submitToForm(GOOGLE_FEEDBACK_FORM_URL, fields);
  } else {
    const all = storage.read(FEEDBACK_KEY);
    all.unshift({ ...feedback, id: `FB-${Date.now()}`, createdAt: new Date().toISOString() });
    storage.write(FEEDBACK_KEY, all);
    await new Promise((resolve) => setTimeout(resolve, 600));
  }
  return { ok: true, demo: !GOOGLE_FEEDBACK_FORM_URL };
};

export const getFeedback = async () => storage.read(FEEDBACK_KEY);

export const clearDemoData = () => {
  localStorage.removeItem(APPOINTMENT_KEY);
  localStorage.removeItem(FEEDBACK_KEY);
};
