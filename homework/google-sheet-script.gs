// Homework collector for the Python Lab homework pages.
//
// Setup (about 5 minutes, once):
//  1. Make a new Google Sheet (sheets.new). Name it something like "Python homework".
//  2. In the Sheet: Extensions > Apps Script. Delete what's there and paste this whole file. Save.
//  3. Deploy > New deployment > gear icon > Web app.
//       Execute as: Me
//       Who has access: Anyone
//     Click Deploy and allow access when Google asks.
//  4. Copy the "Web app URL" (it ends in /exec) and put it in SHEET_URL near the
//     top of each homework page's script (homework/shapes.html and html/homework.html).
//
// Each Submit adds one row to the "Submissions" tab. Students never see the Sheet.

const HEADERS = ["Time", "Name", "Homework", "Problem", "Checks", "Picture", "Code", "Output"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("Submissions") || ss.insertSheet("Submissions");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    const d = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      clean(d.name, 100),
      clean(d.homework, 100),
      clean(d.problem, 100),
      clean(d.checks, 100),
      d.picture ? "yes" : "no",
      clean(d.code, 40000),
      clean(d.output, 40000)
    ]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Visit the Web app URL in a browser to check that it's running.
function doGet() {
  return reply({ ok: true, message: "Homework collector is running." });
}

// Keep cells as plain text, so nothing a student types can run as a formula.
function clean(value, max) {
  let s = String(value == null ? "" : value).slice(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
