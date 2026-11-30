# Weekly Recommended Reading

Agreed with the user on 2026-11-29 (a grilling session). This is the spec for the weekly newspaper reading practice.
Setup steps: `apps-script/README.md` ("Weekly reading"). The Friday routine's prompt: `docs/weekly-reading-routine.md`.

## What it is

- Optional home practice for **S.3 and S.4**, one level for everyone. It is separate from the grammar league: its own points, no board.
- One page, `reading.html` ("Weekly Recommended Reading"), linked from both home-menu rows, the pop-up menu and the junior and S.4 grammar hubs.
- A new **SCMP Young Post** article goes live **every Monday**, with about 10–11 DSE Paper 1-style questions. **No timer**: it's practice.
- The page looks like a library: this week's article, the student's own reading (articles read, streak, points), then **every past article on a shelf per topic** (rows, no filter controls). Past articles stay open for review and catch-up.

## The article

- Students see **screenshots** of the article, stored in the teacher's Google Drive and sent **only to signed-in students**, one picture at a time, never stored on the public site or in the repo. The article's link and a credit line ("From SCMP Young Post") are always shown beside them.
  - Why: the site and repo are public. Republishing whole SCMP articles on the open web isn't allowed; showing them to the teacher's own signed-in students is like handing out a class copy. The user chose screenshots over article text (text was offered as easier on phones; it remains a small change if phone students struggle).
- Questions name paragraph numbers ("Paragraph 3"). The pictures come from Young Post's print view saved as PDF, run through `tools/reading-pages.py`, which numbers every paragraph in the margin, trims the browser's header and footer, and writes `paragraphs.txt` for writing the questions.
- **Phones (decided 2026-11-30, after seeing the example):** a whole page is too small to read at phone width, so each page is a button: tapping it opens the page full size (720px wide, text about the site's 17px) in a dialog that scrolls both ways, with Previous, Next and Close. Laptops show the article beside the questions.

## The questions

Closed types only, each with few accepted answers, marked on the server. Keys never reach the page until the student has handed in, and never go in the repo.

| Part | Items | Types |
|---|---|---|
| Opener | 3 marks | True / False / Not given (the DSE's highest-scoring type, so nobody bounces off item 1) |
| Rotating slot | 3 marks | Multiple choice (main idea, purpose, tone, word meaning, reference), matching (a mark per prompt), order of events (one mark), find the word |
| Summary | 4–5 marks | Summary cloze in the teacher's house style: first letter + meaning clue |

- Every item carries a skill tag (e.g. "Main idea", "Synonyms") so students learn the DSE names.
- A summary blank is right with or without its given first letter typed; capitals and full stops don't matter.
- `tools/reading-bank.js` refuses a set that breaks this shape, has an open type, a blank answer not starting with its letter, more than 3 alternatives, or a key that doesn't score full marks.

## Points, streak, shelf

- **Points:** the first finished try earns them. This week's article: **10 for finishing + up to 10 for the first-try score** (`round(10 × score / out of)`). A **past article: 5**. Retries are allowed and earn nothing. Students see only their own total.
- **Streak:** weeks in a row with that week's article finished in its own week. Past articles don't count. A **rest week** (no article) neither adds to nor breaks a streak. This week only breaks it once it is over.
- **Shelf:** every finished article is a filled, ticked book on its topic's shelf. The first finished article shows "Your first book is on the shelf!".
- No points board, no class race, no reminder emails (the user chose streak + shelf only; emails would share the 100-a-day quota the sign-in codes need).

## Each week

1. **Friday 09:00 HKT**: a cloud routine picks a recent Young Post article (last 2 weeks, about 400–800 words, a teen topic), drafts a set in the bank format and emails it to the teacher.
2. The teacher reads `review.html`, takes the screenshots into a Drive folder (`1.png`, `2.png`…), pastes `reading-sets.tsv` into the **Reading sets** tab with the folder link in **Images**, and sets **Status** to `approved` with the Monday in **Week**.
3. **Monday**: it goes live for S.3 and S.4 at once (both web apps read the same Reading sets tab).
4. **Backups:** keep two sets with Status `backup` (no week). If Monday comes with nothing approved, the first backup goes live and stays live for that week. With no backup left, the week is a **rest week** and the page says so.

## The teacher's view

**CLY League → Show weekly reading** writes a **Reading view** tab in each league Sheet: one row per student on the class list (class, number, this week's first try, streak, articles read, points, last read), with **Never started** for anyone who hasn't read one. The teacher uses it in lessons (e.g. a mention of the longest streaks).

## Sign-in and data

- The same school-email sign-in as the weekly challenge, per form. A student signed in to their league is already signed in here.
- Results go in each league Sheet's **Reading** tab (one row per student per article: first try, latest score, points, on time, tries, answers). It is cleared with the rest of the student data on 31 August. Reading sets are kept.
