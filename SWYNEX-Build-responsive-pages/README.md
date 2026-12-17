# ServiceHub — SWYNEX Task 1

A responsive, accessible service directory built for the SWYNEX Web Development Internship, Task 1: **Build responsive pages**. This is a fictional practice project, not a real client engagement.

## Pages
- `index.html` — home page and project overview
- `services.html` — service directory with search and available-slot filter
- `about.html` — data workflow, assumptions and limitations
- `contact.html` — project information and scope note

## Run locally
1. Extract the project folder.
2. Open the folder in Visual Studio Code.
3. Start a local static server (for example, the VS Code Live Server extension).
4. Open `index.html` using the local server URL.
5. Visit Services and confirm that the 24 records load.

Do not open `services.html` directly as a `file://` URL; browsers may block `fetch()` for local JSON files. No backend, credentials, API key or external account is required.

## Original-to-output workflow
1. Original supplied input: `input/practice-data.csv` (24 records).
2. Field reference: `input/data-dictionary.csv`.
3. Working output: `data/services.json`, converted from the original CSV without changing field names or values.
4. Presentation: `services.html` and `js/app.js` load the JSON and render accessible service cards.
5. Validation: `evidence/validation-results.csv` and `evidence/validation-log.txt`.

## Data fields
| Field | Meaning / unit |
|---|---|
| `service_id` | Synthetic identifier; preserve as text |
| `name` | Fictional practice name |
| `duration_min` | Duration in minutes |
| `price` | Fictional practice value; no currency specified |
| `available_slot` | Available slot as supplied text |

## Assumptions and decisions
- The supplied practice data is fictional and is used without adding real customer or personal information.
- All five source field names are retained.
- `duration_min` is displayed with the `min` unit.
- `price` is displayed as a plain numeric value because the data dictionary does not specify a currency.
- `available_slot` is displayed exactly as supplied.
- Records are displayed only when required fields are present, duration is a positive integer, and price is a non-negative number. Invalid records are not silently altered.
- The three sample names (Sample A/B/C) remain unchanged; no unsupported service descriptions are invented.
- The page is designed for responsive layouts and semantic keyboard-accessible navigation.

## Validation
See `evidence/validation-results.csv` for the required three cases:
- Normal supplied input
- Empty input
- Constraint violation (duration must be a positive integer)

The validation log records expected and observed outcomes. These are data-validation checks; browser screenshots should be captured separately after running the site locally.

## Limitations
- No live booking, payment, authentication, customer records or API integration is included.
- The task input does not define a currency, so no currency symbol is shown.
- The sample data does not describe the real-world meaning of Sample A/B/C.
- The pages require a local static server to fetch the JSON data in the browser.

## Folder guide
- `input/` — untouched supplied source files and task instructions
- `data/` — working JSON output
- `css/`, `js/` — presentation and browser behavior
- `tests/` — repeatable validation script
- `evidence/` — validation results and log
- `docs/` — workflow and assumptions summary
