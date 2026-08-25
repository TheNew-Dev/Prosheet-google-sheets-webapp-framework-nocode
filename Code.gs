/**
 * ============================================================================
 * Code.gs  -  CLIENT PROJECT (one per spreadsheet owner)
 * ----------------------------------------------------------------------------
 * SETUP - do these two things and you're done:
 *   1. Add the library: Editor (left sidebar) > Libraries > + > paste the
 *      Script ID you were given > choose latest version > identifier "DataLib".
 *   2. Replace SPREADSHEET_ID below with your own spreadsheet's ID (the long
 *      string in its URL: docs.google.com/spreadsheets/d/THIS_PART/edit).
 * Then Deploy > New deployment > Web app > Execute as "User accessing the
 * web app" who has access "Anyone with a Google Account"> share the resulting Web app URL with your users.
 * ============================================================================
 */

const SPREADSHEET_ID = 'PASTE_YOUR_SPREADSHEET_ID_HERE';

/** Serves the page.
 * Do not modify this function. 
 */
function doGet() {
  return DataLib.getAppUI(SPREADSHEET_ID);
}

function client_getData() {
  return DataLib.getMyData(SPREADSHEET_ID);
}

function client_updateRow(rowNumber, updates) {
  return DataLib.updateMyRow(SPREADSHEET_ID, rowNumber, updates);
}

function client_addRow(values) {
  return DataLib.addMyRow(SPREADSHEET_ID, values);
}

/** Fetches the full cascading option tree for one dynamic dropdown column. */
function client_getDropdownTree(columnName) {
  return DataLib.getDropdownTree(SPREADSHEET_ID, columnName);
}

function client_getUserEmail() {
  return Session.getActiveUser().getEmail();
}

function client_deleteRow(rowNumber, softDelete) {
  return DataLib.deleteMyRow(SPREADSHEET_ID, rowNumber, softDelete);
}
