# Changelog

## 0.6.20
- Phones: ledger tables (My Logs and Company Ledger) now show each entry as a
  card with labelled lines, and the action icons at the bottom of the card, so
  nothing is hidden off to the right. Desktop is unchanged.
- "Where can it be found?" now asks for a link to where it is documented (for
  example OneNote or SharePoint). The "Ask Sam" example is gone. Plain text is
  still accepted, but nothing suggests it any more.

## 0.6.19
- Tab bar: Settings and How to use now sit together at the end, after the last rule, with
  nothing after them (Detronics skill r14). For admins the bar used to run on past How to use
  into the admin tabs and end with Settings; it now reads ... | Admin Dashboard · Manage Tasks &
  Categories · Custom Task Review | Settings · How to use. Employees and category admins, who have
  no Settings tab, keep How to use alone after the rule.

## 0.6.18
- Company Ledger: the filters start collapsed (and stay as you leave them), the
  Person column is hidden for everyone including admins, which gives the
  Description column more room. The "Hide names" setting is removed because
  names are now always hidden here.
- Table headers shortened: "Doc" (how well documented) and "Find it at".
  The CSV export column is also "Find it at".

## 0.6.17
- Relog and Edit are now round icon buttons (circular arrows, pencil), like
  Flag and Delete.
- "Evidence" is now "Where can it be found?" on the form and "Where to find
  it" in tables and the CSV export, because it is about where the
  documentation lives, not about proving anything.

## 0.6.16
- "Proof" is now "Documentation". The form asks "How well documented is it?"
  with the levels Not written down / Partly written down / Fully documented,
  because the tool records which gaps are filled and how much is written
  down, not whether anyone can prove it. Renamed in the form, tables, stats,
  flag reasons, CSV export (column "Documentation") and the How-to page.
  Points and stored data are unchanged.

## 0.6.15
- Delete is now a round trash-can icon button, like the flag, so the actions
  column is narrow and no longer gets cut off at the right edge. The
  buttons sit side by side.

## 0.6.14
- Fixed: the pinned Delete/Flag column added in 0.6.2 sat on top of the
  Evidence column. The real cause was a long unbroken piece of evidence or
  description text forcing the table wider than its box. Description and
  Evidence cells now wrap long text, so the table fits and the actions
  column is back to a normal column. Dates no longer wrap onto three lines.

## 0.6.13
- How-to page: the "Knowledge spreads" reason in "Why can everyone see the
  Company Ledger?" now also says the ledger shows people who want to help
  where help is needed.

## 0.6.12
- How-to page: "What is this tool for?" is now short - why we need it, what
  we are fixing, what you need to do. "What this tool is not" is its own
  section for anyone who wants it. Removed the invented examples (printer,
  client drawings, new hire, drawings-checked) from this section and from
  the Goodhart's law section.

## 0.6.11
- How-to page: refocused "What is this tool for?" on the company, after
  feedback from the first engineers using it. It is not a place to show off
  what you did; it is a place to record genuine gaps you filled so the
  company can reduce its risk as it grows. Replaced the "get seen and
  thanked" framing (now only a side effect), rewrote the mindset list around
  genuine gaps and the company, and added "Not a place to show off".

## 0.6.10
- How-to page: rewrote "What is this tool for?" around risk management.
  Work only one person does is a gap; if that person is sick, on leave or
  leaves, the work stops. The tool captures those gaps so the company can put
  backups in place, and the bigger the company gets the more this matters.
  Also replaced the "if you don't log it, nobody can be blamed" wording with
  a plain explanation of why it asks you to log it (you are the only one who
  knows what it took), without putting pressure on the person.

## 0.6.9
- How-to page: new section "Why this will only ever be a measuring tool".
  Explains Goodhart's law (when a measure becomes a target, it stops being
  a good measure) and commits that the tool is only used to gather data and
  is never connected to any target, bonus, quota, or ranking.

## 0.6.8
- How-to page: "Why can everyone see the Company Ledger?" gained a reason
  about knowledge spreading - seeing that someone already built an onboarding
  notebook or a bolt calculator lets people ask about it, use it, or add to
  it, instead of several people doing the same work in isolation.

## 0.6.7
- How-to page: "What is this tool for?" now ends with a clear commitment -
  if the tool ever turns into something it should not be, we stop.

## 0.6.6
- How-to page: "Why can everyone see the Company Ledger?" now also says that
  an open ledger means no single person decides how your work is seen, so
  you cannot get stuck under one person who does not like you.

## 0.6.5
- How-to page: restored the full explanations in "Why can everyone see the
  Company Ledger?" (0.6.4 had shortened them too much). Only the hard
  words were swapped for plain ones; the reasoning is kept in full.

## 0.6.4
- How-to page: new section "Why can everyone see the Company Ledger?" -
  why it is open (colleagues can spot mistakes, good work gets noticed,
  you learn what counts, it keeps things honest) and what stays private
  (points, names, who flagged, rankings). Plain wording on purpose.

## 0.6.3
- How-to page: new first section, "What is this tool for? (and what it is
  not)". States the aim (the company can only thank and support effort it
  knows about, so log your own), the mindset we want from people using it,
  and a plain list of what the tool is not (not a bonus tool, competition,
  timesheet, lie detector, performance review, etc.).

## 0.6.2
- Fixed: on a wide entries table (My Logs, Company Ledger), the Relog/Edit/
  Delete/Flag buttons could scroll out of view with no visible way back to
  them. That action column is now pinned to the right edge of the table
  while you scroll it sideways, so it's always reachable.
- Your own CSV export (My Logs) no longer repeats your email in every row
  under both "Person" and "Email" - those columns are the same value for a
  password-sign-in account. It's now stated once at the top of the file
  instead ("Export for: you@..."). The admin's company-wide export is
  unchanged, since it covers multiple people and still needs per-row identity.
- Reworded the three Proof levels around how much effort went into the
  proof itself, not just whether it exists: #1 (Trust me) is purely verbal -
  your word, or someone vouching for it out loud; #2 (A reference) is some
  effort put into a record - an email, meeting minutes; #3 (The full record)
  is effort captured in an actual document/presentation/tool others can see
  and use. "A person who can vouch" moved from #2 to #1, where it belongs.

## 0.6.1
- Any employee can now export their own logged entries as a CSV, from a new
  "Export" panel on "My Logs" - previously CSV export was admin-only.

## 0.6.0
- Removed the competition aspect, per the app's original scope (this is a
  measurement instrument, not a bonus/ranking tool): "My Stats" no longer
  shows an employee's ranking position against everyone else, and the
  standalone admin "Leaderboard" page is gone entirely. Employees still see
  their own points/breakdown on My Stats - that stays, since the idea is
  improving against yourself, not against colleagues. Admins can still see
  who scores what, per category - the Admin Dashboard's existing "By
  person" table already covers that (scoped to an admin's own categories
  for category-scoped admins), so a separate ranked page wasn't needed.

## 0.5.6
- Removed the "By task" breakdown from Company Stats - with 60+ tasks now
  in the list, that table could grow to a screen-length line-item dump for
  every employee. Category-scoped admins can already see it per-category on
  the Admin Dashboard, and it stays on My Stats and the (full) Admin
  Dashboard. Company Stats keeps "By category".

## 0.5.5
- Evidence now has its own column on every entries table (My Logs, Company
  Ledger), instead of being squeezed onto the end of Description. A link
  renders as a compact "View" (full URL still in the href/hover title); a
  plain-text description of the evidence just displays in full.

## 0.5.4
- Fixed: the daily entry cap (and the weekly points / once-a-week impact-5
  caps) were keyed on when you hit submit, not on the date you were logging
  for - so catching up on several different backlogged days in one sitting
  incorrectly tripped the daily cap, while the actual goal (stopping
  multiple entries piling onto one single date) still needed protecting.
  Now keyed on the entry's own "when did you do it" date. Moved the date
  logic into a tested pure function (limits.js summarizeRecentActivity) and
  fixed a real timezone bug found while testing it: week-boundary dates were
  computed via `toISOString()`, which silently shifts a day backward for
  anyone in a positive UTC offset (this app's own users included).
- How-to page explains the submit-day vs. logged-date distinction for all
  three caps.

## 0.5.3
- Data: recategorized two drifted tasks ("Build a tool or system to support
  engineer development" and "Support the graduate programme" both moved to
  Learning & Capability), reworded two Operations tasks to fit its narrowed
  scope, and added a "Build a tool or system to support <purpose>" task to
  every one of the 10 categories - including Operations and Engineering
  Excellence, corrected from an earlier assumption that tool-building
  couldn't belong there at all (it can, when the tool's purpose matches the
  category). seed/tasks-and-categories.json regenerated from live Firestore.
- How-to page: fixed the "What does each category actually cover?" table
  and the tool-categorizing rule below it to match - a tool belongs to
  whichever category its purpose serves, on every category, not just some.

## 0.5.2
- Info tooltips (the (i) icons) now keep working after the first page
  navigation - fixes a bug where the shared tooltip element got silently
  detached from the page on every nav click and never showed again.
- Shortened the Log Effort "impact" tooltip; the full 1-5 reach guide moved
  to the How-to page instead of being duplicated inline.
- Rewrote the whole How-to page in plainer language (fewer stiff/clever
  phrases, shorter sentences) - same sections and behaviour, just clearer.
- New How-to section "What does each category actually cover?": a full
  Purpose/Focus and Not-part-of-this-topic table for all 10 categories, plus
  the rule for categorizing a tool by what it does, not by who later uses
  its output.

## 0.5.1
- Admins panel now lists everyone with admin access and their level (full,
  or which categories), with a "Revoke access" button per row - reverses
  the earlier "no client can ever remove an admins doc" rule. A full admin
  can revoke anyone else's access (with a confirm prompt); their own row
  has no revoke button, to prevent a self-lockout. firestore.rules updated
  (delete allowed for a full admin, never on their own doc) and redeployed.

## 0.5.0
- Company Ledger filters: date range (From/To) instead of a single exact
  date, a "Turn filters off" toggle that keeps your selections while
  showing everything, and the whole Filters panel now collapses.
- New: flag an entry for a second look. Any entry that isn't your own gets
  a "Flag" button on the Company Ledger (reason + optional note). More
  than one person can independently flag the same entry - the Admin
  Dashboard's "Flagged entries" panel groups these into one row per entry
  with a headcount ("Flagged by 2") and every distinct reason/note, and an
  admin can move all of an entry's flags to Under review / Updated /
  Rejected at once. Whoever raised a flag is never shown to the entry's
  owner or to other employees - only to admins, and to the person who
  raised it (their own status on "My Logs"). New `flags` Firestore
  collection and `js/flags.js`; rules redeployed.

## 0.4.1
- Deleting a logged entry is now reserved for full ("All categories")
  admins only - a category-scoped admin no longer sees the Delete button
  on the Company Ledger, even within their own category, since deletion
  is destructive in a way editing isn't.
- Granting admin access now has an explicit "All categories" checkbox
  (locks out the individual category boxes while ticked) instead of the
  old implicit "leave everything unchecked for full admin" convention.
- Deleting a task or category now asks for confirmation first; its
  Archive button reads "Restore" once archived.
- How-to page: added an everyone-visible note that weight/scoring changes
  are never retroactive, and expanded the admin section on Delete vs.
  Archive and on how category weight now works (contribution types, not
  a per-category number - this text had gone stale).
- Fixed: the Relog and Edit buttons on My Logs switched the page to Log
  Effort but left the nav bar's highlight on "My Logs" - same root cause
  as the earlier nav-highlight bug (changing the active tab needs a full
  shell re-render, not just the page content).

## 0.4.0
- "Relog" button on My Logs: pre-fills a new Log Effort entry (dated today)
  from a past one, for fast repeat submissions.
- Company Ledger: filters by Date, Category and Task; Points column removed.
- Company Stats: all points columns/stat-cards removed (activity/category/
  task counts and impact/proof distributions stay visible).
- My Stats: shows the employee's own company-wide ranking position.
- Leaderboard: dropped the redundant "Name" column (it was just the email
  again) - Email is now the only identity column.
- All admins (full and category-scoped) now reach the Admin Dashboard; a
  scoped admin's copy (stats, by-person, needs-validation, CSV export) is
  itself scoped to their own categories.
- Removed the "Excluded from ledger" checkbox and the whole R&R-exclusion
  pilot rule it belonged to (it had no other way to be set). In its place,
  an admin can delete an entry directly from the Company Ledger (e.g. a
  mistake or duplicate) - a full admin any entry, a category-scoped admin
  only within their own categories. This replaces the ledger's earlier
  no-exceptions "not even an admin can delete" rule.

## 0.3.0
- Switched sign-in from Google to admin-provisioned email/password accounts
  (no self-service signup), matching a Microsoft/Outlook shop.
- Real branding, light/dark/system theme toggle, and a dedicated "How to
  use" tab (with extra sections for admins) instead of inline help text.
- Admin-configurable pilot rules (daily/weekly caps, once-a-week impact-5,
  R&R exclusion, ledger anonymization, management validation) via a new
  Settings tab; the How-to page reflects whichever are on.
- Company Ledger's Person column is hidden from non-admins by default
  (it was showing a plain-text sign-in email).
- Category-scoped admins: an admin can be granted access to just one or
  more categories instead of full access, enforced in firestore.rules.
- Replaced per-category weight with three admin-adjustable contribution
  types (Cultural / Operational / Leadership), set once on Settings.
- New admin Leaderboard, filterable by category.
- New admin CSV export of the full ledger.
- Admin task/category management: category filter, visible/editable
  category-per-task, wrapping name/description fields, mobile-safe tables.
- Grouped top nav with hairline separators between kinds of page.

## 0.2.0
- Initial pilot build: log-effort form, My Logs, Company Ledger, My Stats,
  Company Stats, admin dashboard, task/category management with weights,
  and a custom-task review queue.
