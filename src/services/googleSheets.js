import { config } from '../config/config.js';

/**
 * Google Sheets access via the Google Apps Script Web App.
 *
 * The Apps Script (see google-apps-script/Code.gs) acts as a secure proxy:
 * it reads/writes the spreadsheet with its own credentials, so the frontend
 * never sees private Google credentials. When no web app is configured,
 * every function degrades gracefully to demo data stored locally.
 */

const getAppointmentsFromSheets = async () => {
  if (!config.googleSheetsWebAppUrl) return null;
  const res = await fetch(`${config.googleSheetsWebAppUrl}?action=appointments`);
  if (!res.ok) throw new Error('Sheets request failed.');
  const data = await res.json();
  return data.success ? data.appointments : null;
};

const updateStatusInSheets = async (appointmentId, status) => {
  if (!config.googleSheetsWebAppUrl) return null;
  const res = await fetch(config.googleSheetsWebAppUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'appointment/status', appointmentId, status }),
  });
  if (!res.ok) throw new Error('Status update failed.');
  return res.json();
};

const getDoctorsFromSheets = async () => {
  if (!config.googleSheetsWebAppUrl) return null;
  const res = await fetch(`${config.googleSheetsWebAppUrl}?action=doctors`);
  if (!res.ok) throw new Error('Doctors request failed.');
  const data = await res.json();
  return data.success ? data.doctors : null;
};

/**
 * Fetch appointments. Tries the live web app first; falls back to the
 * demo mode data stored by googleForms.js.
 */
export const fetchAppointments = async () => {
  try {
    const live = await getAppointmentsFromSheets();
    if (live) return { appointments: live, source: 'live' };
  } catch {
    /* fall through to demo */
  }
  const { getAppointments } = await import('./googleForms.js');
  const demo = await getAppointments();
  return { appointments: demo, source: 'demo' };
};

export const fetchDoctors = async () => {
  try {
    const live = await getDoctorsFromSheets();
    if (live) return { doctors: live, source: 'live' };
  } catch {
    /* fall through */
  }
  return { doctors: null, source: 'demo' };
};

export const updateStatus = async (appointmentId, status) => {
  try {
    const live = await updateStatusInSheets(appointmentId, status);
    if (live) return { ok: true, source: 'live' };
  } catch {
    /* fall through */
  }
  const { updateAppointmentStatus } = await import('./googleForms.js');
  await updateAppointmentStatus(appointmentId, status);
  return { ok: true, source: 'demo' };
};
