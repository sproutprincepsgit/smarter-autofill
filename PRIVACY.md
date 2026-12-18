# SMARTER Privacy Notice

**Version 1.4 · effective 21 December 2026**
(1.1: anonymous weekly usage counts; 1.2: Access log sheet; 1.3: feedback, SMART check-ins, joins approved by the
maintainer during the pilot, what group sheets hold and who is responsible for them; 1.4: SMARTER on GitHub Pages, subgroups)
SMARTER and SMART Logbook Autofill · © 2026 sproutprincepsgit (the "Owner")

This notice explains what personal data SMARTER handles, under Thailand's Personal Data Protection Act
B.E. 2562 (PDPA). It goes with the [Terms of Use](TERMS.md) and the [End-User Licence](LICENSE).

## 1. Who is responsible

For the data in section 2A (your account, access, feedback and SMART check-ins), the Owner, sproutprincepsgit,
is the data controller. Contact: **smarter.app.th@gmail.com**.

For the records in your group sheet and your *My logbook* sheet (section 2B), SMARTER is a tool **you** use
inside **your own** Google account. Those sheets are owned by you or your group owner, and the Owner does
not receive, see or keep them. The group owner and the group's members decide what goes into them and are
responsible for them, under the faculty's and the hospitals' rules (section 2B).

## 2. What data, and where it is kept

### A. Kept by the Owner

| Data | Why | Where |
|---|---|---|
| Your `@g.swu.ac.th` email | To sign you in and check your access | Google (SMARTER's Script Properties) |
| The name you type when you ask for access, and an optional reason | The name becomes your name in your group; the reason helps a maintainer decide | Same; the reason is deleted once approved or declined (the name goes into the Access log) |
| Access log: one row per decision (your email and name, the day you asked, the group invite you came from, the terms version you agreed to, the decision, your last day, and the maintainer who decided). Decisions include approving, extending or ending access, adding you, and approving, declining or cancelling a join to a group | A record of access decisions, and statistics on how many people use SMARTER | A Google Sheet in the Drive of the Owner or a maintainer, shared only with maintainers |
| Your access period (last day), and which terms version you agreed to and when | To let you in or not, and to show you agreed | Script Properties |
| Groups you own (sheet name, your email and nickname, rotation) and join requests (email, nickname, when it was approved, and why adding you failed if it did) | So people can find and join groups, and so a stuck join can be fixed | Same |
| Feedback you send in SMARTER: what it is about, your text, the SMARTER version, and your email **only if you tick "Add my email"** | To fix problems and improve SMARTER | Script Properties until a maintainer moves it into the "SMARTER feedback" Google Sheet in the Owner's or a maintainer's Drive, shared only with maintainers |
| SMART check-ins: the course, place, setting and teacher lists and the form layout your SMART shows you (no patient data) | So SMARTER's menus match SMART's, for you at once and for everyone once confirmed | Your own copy: SMARTER's per-user storage, read only when you use SMARTER. Suggestions for everyone: Script Properties |
| Lists copied from SMART's own menus (courses, places, settings, procedures, and teachers' names) and ward names typed in groups | So SMARTER's menus match SMART's | Script Properties |
| Error messages, which may include your email | To fix problems | Google Apps Script logs, kept by Google for a limited time |
| Usage counts: how many people used SMARTER each week, new people, groups used, cases sent to SMART, autofill versions | To know whether SMARTER is used and keep it running | Script Properties. **Counts only, never who:** during the week each person is a short one-way code (from a salt that changes weekly), deleted when the week ends; only the totals are kept |

**Codes instead of emails.** Feedback and check-in suggestions are stored with a short code, not your email,
so the same person isn't counted twice. The code is made with a secret key kept inside SMARTER, so it can't
be worked out from a list of student emails. Maintainers see only the code unless you chose to add your email.

Maintainers listed by the Owner can see the access list (emails, names, reasons, dates), join requests,
feedback and suggestions.

### B. Your group sheet and *My logbook*: kept in your Google Drive, not by the Owner

Your group sheet holds the patients your group follows: a case label (at most a first name and a surname
initial: SMARTER cuts anything longer), **HN**, ward and bed, diagnosis and ICD-10 code, dates, procedures,
notes, and ward tasks (who added and ticked them; a ticked task is deleted 24 hours later). *My logbook* holds the cases you recorded. **This is health information about patients, a special
category of personal data (PDPA section 26).** It is kept because your faculty's logbook asks for these
details. It is there for the patient's care team and the students' own training records, nothing else.

- Members of your group can see the group sheet. If your group works in subgroups (10A, 11A…), the board opens on your
  subgroup, but everyone in the group can still see every subgroup's patients under All. The group owner shares it and must remove people who leave.
- Keep it only as long as the logbook needs it: end the group at the end of the rotation (SMARTER offers this)
  and delete what you no longer need, following the faculty's rules.
- Never put photos, ID card numbers, phone numbers or addresses in SMARTER (the Terms of Use).
- What SMARTER sends to SMART is what SMART's own form asks for, and you check each case before it is saved.

### C. SMARTER on GitHub Pages

SMARTER's screens load from GitHub Pages (`sproutprincepsgit.github.io/smarter-autofill/app/`). When you sign in, Google
gives that page a token for your own account, kept on your device for up to an hour (Sign out on this device removes it).
Every call goes from your browser straight to Google, which runs SMARTER as you, exactly like the classic Apps Script link.
GitHub only sends the page's files: it never receives your group's data, but like any website it sees your IP address and
browser when the page loads (GitHub's own privacy statement covers that).

### D. In your browser: the autofill

The autofill saves your settings, laptop key and a copy of the abbreviation list in your browser. It reads
and fills SMART pages you open, and talks only to SMART and to SMARTER (Google). During a rotation check-in it
opens SMART's *Add* form, reads its menus and presses *Cancel*, so nothing is saved in SMART, and sends
SMARTER only the menu differences (section 2A). It sends nothing else to the Owner.

## 3. Legal basis

- **Providing SMARTER to you** (PDPA section 24(3), contract): sign-in, access, groups, your name in your group,
  and your own SMART check-in.
- **Legitimate interests** (section 24(5)): keeping SMARTER secure, preventing misuse, fixing errors, the Access
  log, usage totals, check-in suggestions, and keeping teachers' names from SMART's menus so entries match
  SMART. Teachers can ask the Owner about this or object at the contact above.
- **Consent** (section 19): your email on feedback, only when you tick "Add my email". You can withdraw it at
  any time; feedback itself is optional.
- **Future paid Add-ons**: payment records needed by law (section 24(6)); payment details will be handled by a
  payment provider named in SMARTER, with what it receives, before you pay.

Your email, access details and a name are needed to use SMARTER. The reason on *Ask for access* is optional.

The Owner does not use your data for advertising, does not sell it, and does not use your logbook records for
any purpose.

**The pilot.** While SMARTER is piloted with the faculty, only the weekly totals above and anything you choose
to answer in a separate survey are used to judge how it went. Any use for research or publication beyond that
will first get the approvals it needs and a new version of this notice.

## 4. Who else receives it

- **Google** stores and runs SMARTER (Apps Script, Sheets, Drive). Google's servers may be outside Thailand.
  This transfer is needed to provide SMARTER to you (PDPA section 28), and Google applies its own safeguards and
  terms.
- **GitHub** hosts SMARTER's page files (section 2C). It receives no data from SMARTER.
- **Maintainers** appointed by the Owner, to approve access and joins and to read feedback. When a maintainer
  stops, they hand over or delete the Access log and feedback sheets in their Drive.
- **Authorities**, only if the law requires it.

## 5. How long it is kept

- Access requests: until a maintainer approves or declines them.
- Access log rows: while you have an access record, and for 1 year after each decision.
- Access period and agreement: while you have access, then up to 1 year so a renewal can be checked, unless
  you ask for deletion earlier.
- Group cards and join requests: while the group exists; done and old join requests are trimmed automatically.
- Feedback: in Script Properties until a maintainer moves it to the feedback sheet (or it expires); maintainers
  delete sheet rows 1 year after they are resolved.
- SMART check-ins: your own copy is replaced at each check-in (it holds only SMART's menu names); suggestions
  are deleted once they are added to everyone's lists or decided by a maintainer, or automatically after a while.
- Usage: the weekly codes are deleted when each week ends; the weekly totals (no personal data) are kept.
- Group sheets and *My logbook*: as long as you or the group owner keep them in Google Drive (section 2B).

## 6. Security

SMARTER runs inside Google's systems as your own account. Group sheets are shared only with their members.
The published autofill is scrambled and talks only to SMART and SMARTER. No system is perfectly secure: keep
your Google account and laptop key safe, and lock your phone. If a breach affects your data, the Owner will
report it to the PDPC within 72 hours where the law requires, and tell you without delay if it puts you at
high risk. If you think a group sheet was shared with the wrong person, remove them and tell your group owner
and the Owner straight away.

## 7. Your rights

Under the PDPA you can ask the Owner to: see or get a copy of your data; correct it; delete it or stop using
it; object to its use; or withdraw consent where consent is the basis. Write to **smarter.app.th@gmail.com**
from your `@g.swu.ac.th` account. The Owner will answer within 30 days. Deleting your access record means you
can no longer use SMARTER until you ask again.

For data in your own Google Drive (section 2B), you or your group owner control it directly.

You can also complain to the Office of the Personal Data Protection Committee (PDPC), Thailand.

## 8. Changes

The Owner may update this notice. When it changes, SMARTER shows the new version and asks you to read it
before you continue.
