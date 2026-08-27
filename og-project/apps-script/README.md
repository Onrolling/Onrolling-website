# ONROLLING enquiry endpoint

`Code.gs` is a version-controlled copy of the Google Apps Script that receives the
website contact form. Editing it here changes nothing on its own — it has to be
pasted into the Apps Script editor and **re-deployed**.

## Setup

**1. Create the Sheet**

New Google Sheet named `ONROLLING Enquiries`. You do not need to rename the tab —
the script creates an `Enquiries` tab if one is not there, then writes and freezes
the header row on the first submission.

The Sheet ID is the long string in its URL:
`docs.google.com/spreadsheets/d/`**`<THIS PART>`**`/edit`

**2. Add the script**

In that Sheet: **Extensions → Apps Script**. Delete the placeholder and paste all
of `Code.gs`. There is nothing to edit in the file.

**2b. Set the configuration**

**Project Settings** (gear, left sidebar) → **Script Properties** → add:

| Property | Value |
|---|---|
| `SHEET_ID` | the long id from the Sheet URL |
| `NOTIFY_EMAIL` | inbox that receives enquiries |
| `SHARED_SECRET` | a long random string |
| `AUTO_REPLY` | `true` to also acknowledge the enquirer (optional) |

Config lives here rather than in the file for two reasons: pasting a new version
of `Code.gs` can never wipe your settings, and no secret is ever committed to the
repo.

**3. Deploy**

**Deploy → New deployment → Web app**

- Execute as: **Me**
- Who has access: **Anyone**

"Anyone" is required — the website posts without a Google login. The endpoint is
protected by the shared secret, the honeypot, and server-side validation instead.

Authorize when prompted (it needs Sheets and Gmail). Copy the `/exec` URL.

**4. Point the site at it**

In `og-project/.env`:

```
VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/AKfy…/exec
VITE_FORMS_SECRET=<the same string as SHARED_SECRET>
```

Restart the dev server — Vite only reads `.env` at startup.

## Verifying

Open the `/exec` URL in a browser. You should see:

```json
{"ok":true,"service":"ONROLLING enquiry endpoint","version":3,
 "configured":{"SHEET_ID":true,"NOTIFY_EMAIL":true,"SHARED_SECRET":true,"AUTO_REPLY":false}}
```

Any `false` under `configured` is a script property you have not set yet. The
values themselves are never reported.

If the version is not what you expect, the editor has changes you never deployed.
**Apps Script serves the last deployed copy**, so after every edit use
**Deploy → Manage deployments → edit → Version: New version**. Bump `VERSION` in
the script so this check stays meaningful.

Failures are logged under **Executions** in the Apps Script editor.

## Two things worth knowing

**The secret is not authentication.** Any `VITE_`-prefixed variable is compiled
into the public JavaScript bundle, so anyone reading the page source can find it.
It stops drive-by bots, nothing more. The honeypot field and the required-field
validation do the real work. If you ever need genuine protection, put a real
backend or a Cloudflare Worker in front.

**The form must post as `text/plain`.** Apps Script does not answer CORS preflight
requests, so an `application/json` content type fails before it ever arrives.
`Contact.jsx` sends `text/plain;charset=utf-8`, which browsers treat as a simple
request; the body is still JSON and is parsed as such. Do not "fix" that header.

## Adding another form later

Three additions, all near the top of `Code.gs`: an entry in `HEADERS`, one in
`TABS` naming its Sheet tab, one in `REQUIRED`, and a `case` in `buildRow`. The
client then posts a different `formType`.
