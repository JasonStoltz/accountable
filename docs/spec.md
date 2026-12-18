# Spec: the Accountable MVP

What we're building and why is in `docs/intent.md`. This spec says exactly what the MVP does (requirements) and how it's built and looks (design). The stack is in `docs/TECH_STACK.md`, and the brand in `.claude/skills/brand/SKILL.md`.

## Decisions

These questions came up while writing the spec, and each was settled as described below.

1. **A deal's organization is required, but deleting an organization leaves its deals with none.** Decision: the organization is required when a deal is added or edited. A deal left without one by a delete shows "No organization", and must be given one the next time it's edited. Moving it on the board still works.
2. **There are six stages but five brand colors, and Raspberry also means "late".** The brand says to color things side by side with Sea Green, Marigold and Coral, then Cerulean and Raspberry. But six stages need six colors, Won should read as success, and a late deal has to stand out. Decision: New to Negotiation in four steps of Cerulean, from light to full, so the colors darken as deals move forward. Won is Sea Green, Lost is a muted gray-blue, and Raspberry is kept for late deals, overdue follow-ups and delete.
3. **White text on Cerulean or Raspberry is hard to read at small sizes.** It measures 3.96:1 and 3.62:1, below the 4.5:1 that small text needs. Decision: use white text on those colors only for large or bold text, such as buttons. Use the darker shades listed under Colors for small text and small badges.
4. **Google Fonts needs the internet, but the app must work without it.** Decision: bundle the three brand fonts with the app through the Fontsource npm packages. They're the same fonts, served locally.
5. **"One documented command" needs some setup first.** Node.js and uv have to be installed, and `npm install` run once. Decision: `docs/STATUS.md` lists these as one-time setup. `npm install` also runs `uv sync`. After that, `npm run dev` starts everything, creates the sample database the first time, and opens the dashboard in the browser.
6. **"How much value reaches each stage" can mean two things.** It can mean the value sitting in each stage now, or the value of every deal that ever got that far. Decision: the second, which is what a funnel usually shows. Each deal remembers the furthest stage it has reached, and counts towards that stage and every stage before it. A lost deal counts up to the stage it was lost from. The funnel covers deals added in the last 12 months, the same period as the charts.
7. **The Won and Lost columns fill up over time.** Decision: the board shows Won and Lost deals closed in the last 30 days. Older ones stay in the Deals table. Each column's figures cover the cards it shows.
8. **Timelines when links change.** If a deal's main contact changes, or a contact moves to another organization, where do the earlier activities show? Decision: timelines always follow the links as they are now, so earlier activities move with the deal or contact. Stage changes are shown wherever the deal's activities are shown: on the deal, its main contact and its organization.
9. **Moving a deal from Won or Lost back to an open stage.** Decision: its close date stays as it is, and so does its main contact's status. Both can be edited.

## Requirements

### General

- R1. The app has five sections in a sidebar: Dashboard, Organizations, Contacts, Deals and Pipeline. It opens on the Dashboard.
- R2. Every page has its own URL, so refresh and the browser's back button work.
- R3. Every change is saved straight away in the local database. It's still there after a refresh and after a restart.
- R4. Every table has a search box, columns you can sort by clicking their headings (click again to reverse), an "Add" button, and Edit and Delete on each row. Clicking a row's name opens its page.
- R5. Search matches part of a word, ignores upper and lower case, and filters as you type.
- R6. Delete always asks first, and says what will happen to the linked records (R30).
- R7. Forms check their fields before saving and say what's wrong next to the field.
- R8. Dates and amounts use US formats: `Dec 16, 2026`, `Dec 16, 2026, 2:30 PM`, `$12,500`, `75%`. Amounts are whole US dollars.
- R9. "Today" is the date on the computer the app runs on.

### Records

- R10. **Organization:** name (required), website, industry, notes. Industry is free text, and the form suggests the industries already in use.
- R11. **Contact:** name (required), email (checked if given), phone, job title, organization (optional), status: Lead, Qualified or Customer (required, Lead by default).
- R12. **Deal:** name (required), organization (required, see decision 1), main contact (optional, any contact, with the organization's contacts listed first), stage (required), value in dollars (required, 0 or more), probability of close (0 to 100%), close date (required, 30 days from today by default).
- R13. **Activity:** type (Note, Call or Email), the one contact or deal it belongs to, description (required), when it happened (required, now by default), follow-up date (optional), done (only when there's a follow-up date).
- R14. Each stage has a usual probability: New 10%, Qualified 25%, Proposal 50%, Negotiation 75%, Won 100%, Lost 0%.
- R15. A deal is **open** when its stage isn't Won or Lost. An open deal is **late** when its close date is before today.
- R16. A deal's **expected revenue** is its value times its probability. Totals add up the deals' values and expected revenues.

### Stage changes

These apply however the stage changes: by dragging on the board, by adding a deal in a column, or in the deal's edit form.

- R17. The deal takes the new stage's usual probability. A probability set by hand is kept until the stage changes again. In the edit form, changing the stage fills in the new probability, and you can still change it before saving.
- R18. Moving to Won or Lost sets the close date to today. In the edit form, the date fills in, and you can still change it before saving.
- R19. Moving to Won makes the main contact a customer, if there is one and they aren't already.
- R20. Each change adds an entry such as "Moved from Proposal to Negotiation" to the deal's timeline and the dashboard's recent activity. These entries can't be edited or deleted on their own.

### Sections

- R21. **Dashboard:** see Design. Its figures always match the data, and they're current every time it's opened.
- R22. **Organizations table:** Name, Industry, Website, Contacts (count), Open deals (count), Open value. Search covers name, industry and website.
- R23. **Organization page:** its details and notes, its contacts, its deals, and its timeline (R27).
- R24. **Contacts table:** Name, Organization, Job title, Email, Phone, Status. Filter by status: All, Lead, Qualified, Customer, each with its count. Search covers name, email, phone, job title and organization.
- R25. **Contact page:** their details, their organization (linked), their deals as main contact, and their timeline (R27).
- R26. **Deals table:** Name, Organization, Main contact, Stage, Value, Probability, Expected revenue, Close date. Late deals stand out (R34). Search covers name, organization and main contact.
- R27. **Timelines**, newest first, with activities and stage changes:
  - A deal's: its own activities and stage changes.
  - A contact's: their own activities, plus the activities and stage changes of deals where they're the main contact.
  - An organization's: the activities of its contacts, and the activities and stage changes of its deals. Each entry shows once, even if it's linked twice.
  - Each entry says which contact or deal it belongs to when that isn't the page you're on.
- R28. **Logging activities:** a contact's page and a deal's page each have "Log activity". An activity can be edited and deleted from any timeline it appears in.
- R29. **Follow-ups:** an activity with a follow-up date that isn't done is a follow-up. It shows on the dashboard as overdue (date before today) or upcoming (today or the next 7 days) until it's marked done. It can be marked done from the dashboard or from a timeline.
- R30. **Deleting:**
  - An organization: its contacts and deals are kept, with no organization.
  - A contact: their activities are deleted. Their deals are kept, with no main contact.
  - A deal: its activities and stage changes are deleted.
  - An activity: only that activity.
- R31. **Pipeline board:** one column per stage. Won and Lost show deals closed in the last 30 days (decision 7).
  - Drag a card to another column to change its stage (R17 to R20). Drag it within a column to change its place. A card can be dropped anywhere in a column, and stays there after a refresh.
  - Each column has "Add deal", which adds a deal at that stage, at the top of the column.
  - The top of the board shows the number, total value and expected revenue of the open deals. Each column shows the same for its own cards. All of them change as soon as a card is dropped.
  - Dragging also works with the keyboard.
  - Clicking a card opens the deal's page.

### Data and running

- R32. `npm run dev` starts the backend and frontend and opens the dashboard. If there's no database yet, it creates one with the sample data.
- R33. `npm run seed` deletes the data and puts the sample data back. The sample data is described below.
- R34. A late deal is marked "Late" in Raspberry in the Deals table and on its card. Its close date is in Raspberry too.
- R35. With 1,000 records of each kind, pages load in under a second, and search, sort and drag respond with no noticeable delay.
- R36. Nothing is fetched from the internet while the app runs.

### Sample data

- R37. The sample data is the same every time it's made (a fixed random seed). Its dates are relative to the day it's made, so the charts always cover the last 12 months.
- R38. About 15 made-up organizations in at least six industries, such as healthcare, manufacturing, retail, financial services, logistics and education. No real company names.
- R39. About 50 contacts: about 20 leads, 12 qualified and 18 customers, with a few leads that have no organization.
- R40. About 60 deals of $5,000 to $250,000 for B2B software and services, such as "Analytics platform rollout" or "Support contract renewal":
  - About 20 won and 10 lost, closed across the last 12 months, with won deals in most months.
  - About 30 open, spread across New to Negotiation, most closing in the next three months, and 4 late.
  - Each with the stage changes that got it to its stage.
- R41. About 150 activities across contacts and deals over the last 12 months, with about 4 follow-ups overdue, 6 due in the next 7 days, a few later, and some done.

## Design

### Architecture

- The frontend (React, Vite, TypeScript) talks to the backend (FastAPI) through a JSON API under `/api`. In development, Vite passes `/api` on to the backend.
- The backend keeps the data in one SQLite file, `data/accountable.db`, which git ignores. Its path can be changed with the `ACCOUNTABLE_DB` setting, so tests use a database of their own.
- Tables are made with SQLAlchemy Core when the database is new. There's no migration tool in the MVP.
- All rules (R14 to R20, R30) live in the backend, so they apply the same way from every screen. The frontend fills in form defaults to show what will happen.
- Tables load all their rows at once (at most about 1,000), and search, sort and filter happen in the browser. That keeps them instant. They show 50 rows a page.
- The board updates as soon as a card is dropped, and goes back if the save fails, with a message.

### Libraries

| Need | Library |
| --- | --- |
| Routing | React Router |
| Fetching and caching data | TanStack Query |
| Tables | TanStack Table |
| Charts | Recharts |
| Drag and drop | dnd-kit (with keyboard support) |
| Dialogs, menus, selects | Radix UI primitives |
| Forms | React Hook Form |
| Dates | date-fns, and `Intl` for formatting |
| Icons | Lucide |
| Fonts | Fontsource (Instrument Sans, Instrument Serif, JetBrains Mono) |
| Running both servers | concurrently |
| Backend | FastAPI, Pydantic, SQLAlchemy Core, Uvicorn |

### Data model

All tables have `id` (integer), `created_at` and `updated_at`. Times are stored in UTC and shown in local time. Plain dates (close date, follow-up date) are stored as dates.

- **organizations:** `name`, `website`, `industry`, `notes`.
- **contacts:** `name`, `email`, `phone`, `job_title`, `organization_id` (nullable, set to null when the organization is deleted), `status` (`lead`, `qualified`, `customer`).
- **deals:** `name`, `organization_id` (nullable, set to null when the organization is deleted), `main_contact_id` (nullable, set to null when the contact is deleted), `stage` (`new`, `qualified`, `proposal`, `negotiation`, `won`, `lost`), `value` (whole dollars), `probability` (0 to 100), `close_date`, `position` (its place in its column), `furthest_stage` (for the funnel).
- **activities:** `type` (`note`, `call`, `email`), `contact_id` or `deal_id` (exactly one, deleted with it), `description`, `occurred_at`, `follow_up_date` (nullable), `done`.
- **stage_changes:** `deal_id` (deleted with the deal), `from_stage`, `to_stage`, `changed_at`.

Foreign keys are switched on in SQLite, so the database itself applies R30. Indexes cover every foreign key and `follow_up_date`.

### API

JSON field names are in snake_case, and the frontend's types use the same names.

| Method and path | Does |
| --- | --- |
| `GET /api/dashboard` | Every figure the dashboard shows, worked out by the backend |
| `GET, POST /api/organizations` | List (with contact and open deal counts and open value), add |
| `GET, PUT, DELETE /api/organizations/{id}` | One organization with its contacts, deals and linked counts for the delete message; edit; delete |
| `GET /api/organizations/{id}/timeline` | Its timeline (R27) |
| `GET, POST /api/contacts` | List (with organization name), add |
| `GET, PUT, DELETE /api/contacts/{id}` | One contact with their organization, deals and linked counts; edit; delete |
| `GET /api/contacts/{id}/timeline` | Their timeline |
| `GET, POST /api/deals` | List (with organization and main contact names, expected revenue, late), add |
| `GET, PUT, DELETE /api/deals/{id}` | One deal with its links and linked counts; edit (applies R17 to R20 if the stage changes); delete |
| `GET /api/deals/{id}/timeline` | Its timeline |
| `POST /api/deals/{id}/move` | Body: `stage` and `after_id` (the card it was dropped below, or null for the top). Changes its stage (R17 to R20) and place |
| `GET /api/pipeline` | The board's cards in order, with each column's figures |
| `POST /api/activities`, `PUT, DELETE /api/activities/{id}` | Add, edit, delete, mark done |

On a deal's `PUT`, if the stage changes and the request doesn't change the probability or close date, the backend fills them in by R17 and R18. Errors come back with a clear message, which the frontend shows.

### Pages

**App shell.** A sidebar on the left with the Accountable wordmark and the five sections, each with an icon, with the current one highlighted. Each page has a header with its title and its main action, such as "Add contact". Pages are laid out for screens 1280 px wide and up, and still work down to 1024 px.

**Dashboard.** Top to bottom:

1. Four figure tiles:
   - **Open pipeline:** the total value and number of open deals, with a thin bar split by stage underneath.
   - **Expected revenue:** of the open deals.
   - **Won this month:** revenue and number of deals, with the change from last month.
   - **Follow-ups:** the number overdue and the number due in the next 7 days.
2. **Revenue won** (line chart, wide) and **Deals won** (bar chart): by month for the last 12 months, including this one, by close date. Hovering a point shows the month and its exact figures.
3. **Sales funnel**: one bar per stage from New to Won, sized by the value that reached it (decision 6), with the value, the number of deals and the share that went on from the stage before.
4. **Follow-ups** (overdue first, in Raspberry, then upcoming), each with a checkbox to mark it done, its description, what it relates to (linked) and its date; and **Recent activity**: the 10 newest activities and stage changes, each linked to its record.

**Tables (Organizations, Contacts, Deals).** A white panel holding a search box, the filter chips on Contacts, the table, and pages of 50. Amounts and dates are right-aligned in table columns. Each row ends with a menu holding Edit and Delete. An empty search says "No contacts match 'xyz'".

**Record pages (Organization, Contact, Deal).**
- The header shows the name, the key facts (such as status, or stage, value and close date), and Edit and Delete.
- The left column holds the details and linked records as small lists, such as a contact's deals.
- The right, wider column holds the timeline, with "Log activity" at the top on contacts and deals.
- Timeline entries show an icon for their type (note, call, email, stage change), the description, the date and time, what they belong to, and a follow-up chip: "Follow up Dec 20, 2026", "Overdue" or "Done". A menu on each activity holds Edit, Mark done and Delete.

**Forms.**
- Add and edit open in a dialog over the page. The dialog's main button is "Save", and the first field has focus.
- Escape or "Cancel" closes without saving.
- After saving, a short message confirms it, such as "Deal saved".

**Delete confirmation.**
- A dialog names the record and says what happens to its links, in plain words. For example: "Delete Northwind Labs? Its 4 contacts and 3 deals will be kept, with no organization. This can't be undone."
- The buttons are "Cancel" and "Delete", with Delete in Raspberry.

**Pipeline.**
- A summary strip at the top shows the open deals' number, total value and expected revenue.
- Below it are six columns side by side, scrolling sideways if the screen is narrow. Each column header has the stage's color dot, its name, its number of cards, its total value and its expected revenue.
- Cards show the deal's name, organization, value, close date, probability and the main contact's initials. Late cards carry the Raspberry "Late" tag.
- "Add deal" sits at the top of each column.
- While dragging, the card lifts with a soft shadow and the place it will land is shown.

**Empty and error states.** Every list has an empty state that says what to do, such as "No deals yet. Add one to get started". If the backend can't be reached, a banner says so and offers "Try again".

### Visual design

Follows the brand skill.

**Fonts**
- Instrument Sans for headings and text.
- JetBrains Mono for amounts, percentages, dates in tables, and figures on tiles and charts, with figures the same width so columns line up.
- Instrument Serif only for the occasional accent, such as the dashboard's greeting line.

**Surfaces**
- The page background is `#F0F4F5`, and panels and cards are white.
- Panels have rounded corners (12 px) and no outline, with a very soft shadow to lift them. They have no colored edge and no line across the top of the page.
- Rows inside a table may have light dividers.
- No gradient fills, apart from a faint fill under the revenue line.

**Colors**
- Text is Midnight `#073B4C`. Quieter text is `#4E6A76`, which measures 5.2:1 on the page background.
- The main button is Sea Green `#06D6A0` with Midnight text. Other buttons are white with Midnight text. The delete button is Raspberry `#C8244D` with white text.
- Links and focus rings are Cerulean `#0D7396`.
- Sea Green and Marigold are too bright for text, so colored text on white uses darker shades, which all pass 4.5:1:

  | Color | Fill | Text on white |
  | --- | --- | --- |
  | Sea Green | `#06D6A0` | `#05795B` |
  | Marigold | `#FFC145` | `#8A6100` |
  | Coral | `#F78C6B` | `#B4471F` |
  | Cerulean | `#118AB2` | `#0D7396` |
  | Raspberry | `#EF476F` | `#C8244D` |

**Status badges.** Each is a soft tint of its color, with Midnight text and a dot in the full color. Lead is Coral, Qualified is Marigold and Customer is Sea Green, the brand's three side-by-side colors, running from warm to green.

**Stage colors** (decision 2):

| Stage | Color |
| --- | --- |
| New | Cerulean at 35% |
| Qualified | Cerulean at 55% |
| Proposal | Cerulean at 75% |
| Negotiation | Cerulean `#118AB2` |
| Won | Sea Green `#06D6A0` |
| Lost | `#9DB0B7` (Midnight, muted) |

**Charts**
- Revenue won is a Sea Green line. Deals won are Marigold bars. The funnel uses the stage colors.
- Gridlines are light, there are no outlines, and axes show short amounts such as `$250K` and `$1.2M`.
- Tooltips show the exact amounts.

**Words**
- Plain business English, short labels, sentence case.
- No exclamation marks or jargon.
- Amounts always show the dollar sign.

**Accessibility**
- All text meets 4.5:1 contrast, or 3:1 when large.
- Everything can be reached with the keyboard, with a visible focus ring.
- Color is never the only signal. Late deals also say "Late", and overdue follow-ups say "Overdue".

## Chosen mockup

To be recorded after the three mockups are made and one is chosen.
