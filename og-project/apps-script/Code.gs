/**
 * ONROLLING enquiry endpoint (Google Apps Script Web App).
 *
 * The only backend piece. It receives the contact form from the ONROLLING
 * website, appends a row to a Google Sheet, and emails the studio inbox.
 *
 * This file is a version-controlled reference copy. To make it run, paste it
 * into the Apps Script editor of the "ONROLLING Enquiries" Sheet and deploy it
 * as a Web App. See README.md in this folder.
 *
 * ─── Configuration lives in Script Properties, not in this file ──────────
 *
 * Project Settings > Script Properties, add:
 *
 *   SHEET_ID       the long id from the Sheet URL
 *   NOTIFY_EMAIL   inbox that receives enquiries
 *   SHARED_SECRET  long random string; must match VITE_FORMS_SECRET
 *   AUTO_REPLY     "true" to also acknowledge the enquirer (optional)
 *
 * Keeping them there means pasting a new version of this file never wipes
 * your settings, and no secret is ever committed to the repo.
 */

// Bump when you change the script, then open the /exec URL to confirm which
// version is actually live — Apps Script serves the last *deployed* copy, not
// whatever is in the editor.
var VERSION = 4;

function config() {
  var props = PropertiesService.getScriptProperties();
  var get = function (key) {
    var v = props.getProperty(key);
    return v && v.trim() ? v.trim() : '';
  };
  return {
    sheetId: get('SHEET_ID'),
    notifyEmail: get('NOTIFY_EMAIL'),
    sharedSecret: get('SHARED_SECRET'),
    autoReply: get('AUTO_REPLY').toLowerCase() === 'true',
  };
}

/**
 * Column order per tab. Index 0 is always a server-stamped timestamp; never
 * trust a client for that. Keep in sync with the Sheet header row.
 */
var HEADERS = {
  contact: ['Timestamp', 'Name', 'Brand', 'Phone', 'Email', 'Budget',
    'Project Details', 'Source'],
};

// One entry per form. Only one today, but adding another is two lines.
var TABS = {
  contact: { sheet: 'Enquiries' },
};

// Fields that must be present and non-empty, per form.
var REQUIRED = {
  contact: ['name', 'brand', 'phone', 'email', 'budget', 'details'],
};

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: 'Empty request' });
    }

    var C = config();
    if (!C.sheetId) {
      return json({ ok: false, error: 'SHEET_ID script property is not set' });
    }

    var payload = JSON.parse(e.postData.contents);

    if (C.sharedSecret && payload.secret !== C.sharedSecret) {
      return json({ ok: false, error: 'Unauthorized' });
    }

    var formType = payload.formType || 'contact';
    var cfg = TABS[formType];
    if (!cfg) return json({ ok: false, error: 'Unknown form type' });

    // Honeypot: a real person never sees or fills this field. Report success so
    // the bot does not learn it was caught, but write nothing. Logged, because a
    // silent discard is impossible to debug when it fires by mistake.
    if (payload.hp_check) {
      console.warn('Honeypot triggered — discarded submission from ' + (payload.email || 'unknown'));
      return json({ ok: true, discarded: true });
    }

    var missing = validate(formType, payload);
    if (missing.length) {
      return json({ ok: false, error: 'Missing required fields: ' + missing.join(', ') });
    }

    var row = buildRow(formType, payload);

    var sheet = getOrCreateTab(C.sheetId, cfg.sheet);
    ensureHeader(sheet, formType);
    sheet.appendRow(row);

    notify(formType, payload, C.notifyEmail);
    if (C.autoReply) sendAutoReply(payload);

    return json({ ok: true });
  } catch (err) {
    // Logged to Apps Script > Executions so a failure is never silent.
    console.error(err);
    return json({ ok: false, error: String(err) });
  }
}

/**
 * Open the /exec URL in a browser to confirm which version is live and whether
 * the script properties are set. Reports presence only — never the values.
 */
function doGet() {
  var C = config();
  return json({
    ok: true,
    service: 'ONROLLING enquiry endpoint',
    version: VERSION,
    configured: {
      SHEET_ID: !!C.sheetId,
      NOTIFY_EMAIL: !!C.notifyEmail,
      SHARED_SECRET: !!C.sharedSecret,
      AUTO_REPLY: C.autoReply,
    },
  });
}

function validate(formType, p) {
  var missing = [];
  (REQUIRED[formType] || []).forEach(function (key) {
    if (!p[key] || String(p[key]).trim() === '') missing.push(key);
  });
  if (p.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(p.email).trim())) {
    missing.push('email (invalid)');
  }
  return missing;
}

function buildRow(formType, p) {
  var now = new Date();
  switch (formType) {
    case 'contact':
      return [now, p.name, p.brand, p.phone, p.email, p.budget, p.details, p.source || ''];
    default:
      return [now];
  }
}

/**
 * getSheetByName is exact and case-sensitive, so a tab called "Sheet1" or
 * "enquiries " silently fails to match. Create it rather than erroring — one
 * less thing to get wrong during setup.
 */
function getOrCreateTab(sheetId, name) {
  var book = SpreadsheetApp.openById(sheetId);
  return book.getSheetByName(name) || book.insertSheet(name);
}

// Write the header row once, if the tab is empty.
function ensureHeader(sheet, formType) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS[formType]);
    sheet.getRange(1, 1, 1, HEADERS[formType].length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

var FORM_LABELS = {
  contact: 'Enquiry',
};

function notify(formType, p, notifyEmail) {
  if (!notifyEmail) return; // destination not set yet — skip quietly

  var subject = 'New enquiry — ' + (p.brand || p.name || 'ONROLLING') +
    (p.budget ? ' (' + p.budget + ')' : '');

  var headers = HEADERS[formType];
  var row = buildRow(formType, p);

  // Plain-text fallback for clients that do not render HTML.
  var plain = headers.map(function (h, i) {
    return h + ': ' + (row[i] == null ? '' : row[i]);
  }).join('\n');

  MailApp.sendEmail(notifyEmail, subject, plain, {
    name: 'ONROLLING Website',
    replyTo: p.email || undefined, // hit reply and it goes to the enquirer
    htmlBody: buildHtmlEmail(formType, headers, row),
  });
}

/** Branded HTML email, built from the header/value pairs. */
function buildHtmlEmail(formType, headers, row) {
  var black = '#0a0a0a', red = '#ff2d2d', bone = '#f5f3ee',
      ink = '#1a1a1a', muted = '#6b7280', line = '#e6e6e6';
  var label = FORM_LABELS[formType] || 'Submission';
  var timestamp = row[0] ? formatStamp(row[0]) : '';

  var rowsHtml = '';
  var alt = false;
  for (var i = 1; i < headers.length; i++) { // skip Timestamp — shown in footer
    var h = headers[i];
    var val = row[i];
    if (val == null || String(val).trim() === '') continue;

    var display = escapeHtml(String(val)).replace(/\n/g, '<br>');
    if (/email/i.test(h)) {
      display = '<a href="mailto:' + display + '" style="color:' + black + ';">' + display + '</a>';
    } else if (/phone/i.test(h)) {
      display = '<a href="tel:' + display.replace(/[^0-9+]/g, '') + '" style="color:' + black + ';">' + display + '</a>';
    }

    var bg = alt ? '#fafafa' : '#ffffff';
    alt = !alt;
    rowsHtml +=
      '<tr>' +
        '<td style="padding:12px 16px;background:' + bg + ';border-bottom:1px solid ' + line + ';' +
          'font-family:Consolas,Monaco,monospace;font-size:11px;color:' + muted + ';font-weight:700;' +
          'text-transform:uppercase;letter-spacing:1.4px;width:34%;vertical-align:top;">' +
          escapeHtml(h) + '</td>' +
        '<td style="padding:12px 16px;background:' + bg + ';border-bottom:1px solid ' + line + ';' +
          'font-family:Arial,Helvetica,sans-serif;font-size:14px;color:' + ink + ';line-height:1.6;">' +
          display + '</td>' +
      '</tr>';
  }

  return '' +
  '<div style="margin:0;padding:24px 12px;background:#ededed;font-family:Arial,Helvetica,sans-serif;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;">' +
      // Header — black slate with the red REC dot
      '<tr><td style="background:' + black + ';padding:26px 28px;border-radius:10px 10px 0 0;">' +
        '<div style="color:' + bone + ';font-size:20px;font-weight:700;letter-spacing:2px;">' +
          '<span style="color:' + red + ';">&#9679;</span> ONROLLING</div>' +
        '<div style="color:' + red + ';font-family:Consolas,Monaco,monospace;font-size:11px;font-weight:700;' +
          'text-transform:uppercase;letter-spacing:3px;margin-top:8px;">New ' + escapeHtml(label) + '</div>' +
      '</td></tr>' +
      // Body
      '<tr><td style="background:#ffffff;padding:24px 28px 28px;border:1px solid ' + line + ';border-top:none;">' +
        '<p style="margin:0 0 20px;font-size:14px;color:' + ink + ';line-height:1.6;">' +
          'A new enquiry came in through the website. Reply to this email to answer the sender directly.' +
        '</p>' +
        '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" ' +
          'style="border:1px solid ' + line + ';border-left:3px solid ' + red + ';border-collapse:separate;overflow:hidden;">' +
          rowsHtml +
        '</table>' +
      '</td></tr>' +
      // Footer
      '<tr><td style="background:#f7f7f7;padding:14px 28px;border:1px solid ' + line + ';border-top:none;' +
        'border-radius:0 0 10px 10px;text-align:center;">' +
        '<div style="font-family:Consolas,Monaco,monospace;font-size:10px;color:' + muted + ';letter-spacing:1px;">' +
          'SENT AUTOMATICALLY BY THE ONROLLING WEBSITE' + (timestamp ? ' &middot; ' + escapeHtml(timestamp) : '') +
        '</div>' +
      '</td></tr>' +
    '</table>' +
  '</div>';
}

/** Optional acknowledgement to the person who enquired. */
function sendAutoReply(p) {
  if (!p.email) return;
  var black = '#0a0a0a', red = '#ff2d2d', bone = '#f5f3ee';
  var name = escapeHtml(String(p.name || '').split(' ')[0] || 'there');

  var html =
  '<div style="margin:0;padding:24px 12px;background:#ededed;font-family:Arial,Helvetica,sans-serif;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;">' +
      '<tr><td style="background:' + black + ';padding:26px 28px;border-radius:10px 10px 0 0;">' +
        '<div style="color:' + bone + ';font-size:20px;font-weight:700;letter-spacing:2px;">' +
          '<span style="color:' + red + ';">&#9679;</span> ONROLLING</div>' +
      '</td></tr>' +
      '<tr><td style="background:#ffffff;padding:26px 28px;border:1px solid #e6e6e6;border-top:none;' +
        'border-radius:0 0 10px 10px;font-size:15px;color:#1a1a1a;line-height:1.7;">' +
        '<p style="margin:0 0 14px;">Hi ' + name + ',</p>' +
        '<p style="margin:0 0 14px;">Thanks for reaching out. We have your enquiry and someone from the ' +
          'house will get back to you within 24 hours.</p>' +
        '<p style="margin:0;color:#6b7280;font-size:13px;">— ONROLLING, a Video Production House</p>' +
      '</td></tr>' +
    '</table>' +
  '</div>';

  MailApp.sendEmail(p.email, 'We have your enquiry — ONROLLING',
    'Hi ' + (p.name || 'there') + ',\n\nThanks for reaching out. We have your enquiry and ' +
    'someone from the house will get back to you within 24 hours.\n\n— ONROLLING',
    { name: 'ONROLLING', htmlBody: html });
}

function formatStamp(d) {
  try {
    return Utilities.formatDate(new Date(d), Session.getScriptTimeZone(), 'd MMM yyyy, h:mm a');
  } catch (err) {
    return String(d);
  }
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this from the Apps Script editor (select `diagnose`, press Run) and read
 * the Execution log. Answers "is it configured, and is anything landing?"
 * without going near the web endpoint.
 */
function diagnose() {
  var C = config();
  Logger.log('VERSION: %s', VERSION);
  Logger.log('SHEET_ID set: %s', !!C.sheetId);
  Logger.log('NOTIFY_EMAIL set: %s', !!C.notifyEmail);
  Logger.log('SHARED_SECRET set: %s', !!C.sharedSecret);
  Logger.log('AUTO_REPLY: %s', C.autoReply);

  if (!C.sheetId) {
    Logger.log('No SHEET_ID — set it in Project Settings > Script Properties.');
    return;
  }

  var book = SpreadsheetApp.openById(C.sheetId);
  Logger.log('Spreadsheet: "%s"', book.getName());
  book.getSheets().forEach(function (sh) {
    // getLastRow counts the header, so a tab with only headers reports 1.
    Logger.log('  tab "%s" — %s row(s)', sh.getName(), sh.getLastRow());
  });
}
