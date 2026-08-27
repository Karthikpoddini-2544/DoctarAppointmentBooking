/**
 * =====================================================================
 * BOOK A DOCTOR — Google Apps Script Web App
 * =====================================================================
 *
 * This script exposes a tiny REST-style JSON API over a Google Sheet so
 * the frontend (React) can read appointments and update their status
 * WITHOUT ever seeing your private Google credentials.
 *
 * SETUP (10 minutes):
 *   1. Create a Google Sheet named "DoctorAppointments" with the
 *      following columns (row 1 = headers):
 *
 *        Timestamp | Appointment ID | Patient Name | Age | Gender |
 *        Phone | Email | Doctor | Specialization | Appointment Date |
 *        Appointment Time | Reason | Message | Status
 *
 *   2. Open Extensions > Apps Script. Delete the default code and paste
 *      this file. Rename the script project to "BookADoctor".
 *
 *   3. In the script editor, click the "Variables" section below and set
 *      SPREADSHEET_ID to your Google Sheet's ID (the long token in the
 *      sheet's URL after /d/ and before /edit).
 *
 *   4. Click Deploy > New deployment > Web app.
 *        - Description: "BookADoctor API"
 *        - Execute as: Me
 *        - Who has access: Anyone
 *      Click "Deploy", authorise the requested permissions, then copy
 *      the generated /exec URL.
 *
 *   5. Paste that URL into the frontend as VITE_GOOGLE_SHEETS_WEBAPP_URL
 *      (see .env.example).
 *
 * SECURITY NOTE:
 *   "Execute as: Me" means the script runs with YOUR credentials, so no
 *   service-account JSON is ever shipped to the browser. Anyone with the
 *   /exec URL can read appointment data — this is acceptable for a
 *   college demonstration. For production, protect the web app with an
 *   auth token (compare a request header against a value in Script
 *   Properties) before you deploy publicly.
 *
 * ENDPOINTS:
 *   GET  <URL>?action=appointments                    -> list of appointments
 *   GET  <URL>?action=doctors                         -> (optional) doctor rows
 *   POST <URL>  body {action:"appointment/create", appointment:{...}}
 *   POST <URL>  body {action:"appointment/status", appointmentId, status}
 *   POST <URL>  body {action:"feedback/create", feedback:{...}}
 * The "DoctorAppointments" and "Feedback" sheets (and their headers) are
 * created automatically the first time a record is written.
 */

// =============================================================
// VARIABLES — configure these
// =============================================================
var SPREADSHEET_ID = '1XQlR-LrKNbg0R7i1VgVjPkGoed5WbDxyBmqpfJDlxuc';

// If you also store doctors in a second sheet ("Doctors"), give its name.
// Leave as '' to fall back to static doctor data in the frontend.
var DOCTORS_SHEET_NAME = '';

// Optional: if set, only requests carrying this token succeed.
// Leave '' to disable (demo mode). Set via Script Properties is safer.
var API_TOKEN = '';

// Sheet names inside the workbook.
var APPOINTMENTS_SHEET_NAME = 'DoctorAppointments';
var FEEDBACK_SHEET_NAME = 'Feedback';

// Column headers created automatically on the first write.
var APPOINTMENT_HEADERS = [
  'Timestamp', 'Appointment ID', 'Patient Name', 'Age', 'Gender',
  'Phone', 'Email', 'Doctor', 'Specialization', 'Appointment Date',
  'Appointment Time', 'Reason', 'Message', 'Status',
];

var FEEDBACK_HEADERS = [
  'Timestamp', 'Feedback ID', 'Patient Name', 'Doctor', 'Rating', 'Message',
];

// =============================================================
// Entry point — handles both GET and POST
// =============================================================
function doGet(e) {
  return handleRequest(e.parameter);
}

function doPost(e) {
  var params = {};
  try {
    params = JSON.parse(e.postData.contents);
  } catch (err) {
    return jsonResponse({ success: false, message: 'Invalid JSON body.' }, 400);
  }
  return handleRequest(params);
}

function handleRequest(params) {
  try {
    if (API_TOKEN && params.token !== API_TOKEN) {
      return jsonResponse({ success: false, message: 'Unauthorized.' }, 401);
    }

    var action = params.action || 'appointments';

    if (action === 'appointments') {
      return jsonResponse({ success: true, appointments: readAppointments() });
    }

    if (action === 'appointment/create') {
      var appointment = params.appointment || {};
      if (!appointment.appointmentId) {
        return jsonResponse({ success: false, message: 'appointmentId required.' }, 400);
      }
      appendRecord(APPOINTMENTS_SHEET_NAME, APPOINTMENT_HEADERS, {
        'Timestamp': new Date(),
        'Appointment ID': appointment.appointmentId || '',
        'Patient Name': appointment.patientName || '',
        'Age': appointment.age || '',
        'Gender': appointment.gender || '',
        'Phone': appointment.phone || '',
        'Email': appointment.email || '',
        'Doctor': appointment.doctor || '',
        'Specialization': appointment.specialization || '',
        'Appointment Date': appointment.appointmentDate || '',
        'Appointment Time': appointment.appointmentTime || '',
        'Reason': appointment.reason || '',
        'Message': appointment.message || '',
        'Status': String(appointment.status || 'pending').toLowerCase(),
      });
      return jsonResponse({ success: true, appointmentId: appointment.appointmentId });
    }

    if (action === 'feedback/create') {
      var feedback = params.feedback || {};
      appendRecord(FEEDBACK_SHEET_NAME, FEEDBACK_HEADERS, {
        'Timestamp': new Date(),
        'Feedback ID': 'FB-' + new Date().getTime(),
        'Patient Name': feedback.patientName || '',
        'Doctor': feedback.doctor || '',
        'Rating': feedback.rating || '',
        'Message': feedback.message || '',
      });
      return jsonResponse({ success: true });
    }

    if (action === 'doctors') {
      var doctors = readDoctors();
      return jsonResponse({ success: true, doctors: doctors });
    }

    if (action === 'appointment/status') {
      var appointmentId = String(params.appointmentId || '').trim();
      var status = String(params.status || '').trim().toLowerCase();
      var allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
      if (!appointmentId) return jsonResponse({ success: false, message: 'appointmentId required.' }, 400);
      if (allowed.indexOf(status) === -1) {
        return jsonResponse({ success: false, message: 'Invalid status.' }, 400);
      }
      var updated = updateAppointmentStatus(appointmentId, status);
      return jsonResponse({ success: updated, appointmentId: appointmentId, status: status });
    }

    return jsonResponse({ success: false, message: 'Unknown action.' }, 400);
  } catch (err) {
    return jsonResponse({ success: false, message: 'Server error: ' + err.message }, 500);
  }
}

// =============================================================
// Data helpers
// =============================================================
function getSheet(name) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(name);
  if (!sheet) throw new Error('Sheet "' + name + '" not found in spreadsheet.');
  return sheet;
}

function sheetExists(name) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  return ss.getSheetByName(name) !== null;
}

/**
 * Returns the named sheet, creating it (with headers) if it does not exist.
 */
function ensureSheet(name, headers) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(name);
  if (sheet) return sheet;
  sheet = ss.insertSheet(name);
  if (headers && headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

/**
 * Appends one row to a sheet, mapping record keys against the existing
 * header row (creating the sheet + headers on first use).
 */
function appendRecord(sheetName, headers, record) {
  var sheet = ensureSheet(sheetName, headers);
  var values = sheet.getDataRange().getValues();
  var rowHeaders = values.length >= 1 ? values[0] : headers;
  var row = [];
  for (var i = 0; i < rowHeaders.length; i++) {
    var key = String(rowHeaders[i]).trim();
    row.push(record[key] !== undefined ? record[key] : '');
  }
  sheet.appendRow(row);
  return true;
}

function sheetToObjects(sheet) {
  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  var headers = values[0].map(function (h) { return String(h).trim().toLowerCase().replace(/\s+/g, ''); });
  var rows = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    // Skip fully empty rows
    if (row.join('').trim() === '') continue;
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j] !== undefined ? row[j] : '';
    }
    rows.push(obj);
  }
  return rows;
}

function readAppointments() {
  if (!sheetExists(APPOINTMENTS_SHEET_NAME)) return [];
  var sheet = getSheet(APPOINTMENTS_SHEET_NAME);
  var rows = sheetToObjects(sheet);
  // Normalise column names to the camelCase used by the frontend.
  return rows.map(function (r) {
    return {
      appointmentId: r.appointmentid || r['appointmentid'] || '',
      patientName: r.patientname || '',
      age: r.age || '',
      gender: r.gender || '',
      phone: r.phone || '',
      email: r.email || '',
      doctor: r.doctor || '',
      specialization: r.specialization || '',
      appointmentDate: r.appointmentdate || r.date || '',
      appointmentTime: r.appointmenttime || r.time || '',
      reason: r.reason || '',
      message: r.message || '',
      status: String(r.status || 'pending').toLowerCase(),
      createdAt: r.timestamp || '',
    };
  });
}

function updateAppointmentStatus(appointmentId, status) {
  var sheet = getSheet(APPOINTMENTS_SHEET_NAME);
  var values = sheet.getDataRange().getValues();
  // Find the column index of "Appointment ID" (usually column B).
  var idCol = -1;
  for (var c = 0; c < values[0].length; c++) {
    if (String(values[0][c]).trim().toLowerCase().replace(/\s+/g, '') === 'appointmentid') {
      idCol = c;
      break;
    }
  }
  if (idCol === -1) throw new Error('"Appointment ID" column not found.');

  for (var r = 1; r < values.length; r++) {
    if (String(values[r][idCol]).trim() === appointmentId) {
      // Find "Status" column (usually column N).
      var statusCol = -1;
      for (var sc = 0; sc < values[0].length; sc++) {
        if (String(values[0][sc]).trim().toLowerCase().replace(/\s+/g, '') === 'status') {
          statusCol = sc;
          break;
        }
      }
      if (statusCol === -1) throw new Error('"Status" column not found.');
      sheet.getRange(r + 1, statusCol + 1).setValue(status);
      return true;
    }
  }
  return false; // Appointment ID not found
}

function readDoctors() {
  if (!DOCTORS_SHEET_NAME) return null;
  try {
    var sheet = getSheet(DOCTORS_SHEET_NAME);
    return sheetToObjects(sheet);
  } catch (e) {
    return null;
  }
}

// =============================================================
// JSON helpers
// =============================================================
function jsonResponse(payload, code) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
