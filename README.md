# Placement Tracker
This project aims to track a university student's placements they have applied to. It will list: company, role, deadline, status (not started, applied, online test, interview, offer, rejected) and notes (such as company info that will be useful for cover letters or interviews).

The app will list them, allow you to add, edit, delete them, filter by status, sort by deadline, and highlight positions that are closing soon.

**Status:** 

- A React page lists applications, one per row, sorted by deadline.
- You can filter by status and change an application's status from a dropdown.
- You can add an application from a form with company, role, deadline and status fields.
- A Not started application is flagged when its deadline is 7 days or fewer away (bold and red) or has passed (strikethrough).
- The colours are design tokens, with light and dark themes that follow your system setting.
- There are five tested functions: filter by status, sort by deadline, days left, urgency, and adding days to a date.
- There is no back end yet, so applications are held in memory: the list starts with sample data and resets when you reload the page.

**Limitations:**

- The rows shown are fake demo data, built from today's date.
- Added applications and status changes are not saved, so a reload resets the list to the demo rows.
- The add form does not check its fields, so an application can be added with a blank company, role or deadline.
- Dates use UTC, which can differ from the UK date just after midnight in summer.
- Each application has a single deadline, so a later deadline such as an online test can't be tracked separately.

**Tests:** 11 passing tests. Run them with `npm test --prefix client`.

**Planned:**

- Editing and deleting applications.
- Notes for each application, with a box for them on the add form.
- Checking the add form's fields before an application is added.
- A back end API.
- Saving data.
