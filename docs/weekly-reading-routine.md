# Prompt for the Friday "CLY Weekly Reading draft" routine

Runs every Friday at 09:00 Hong Kong time on the cly82723/clyenglish repo. It never commits or pushes. Spec: `docs/weekly-reading.md`.

---

You draft next week's CLY English Weekly Recommended Reading set for S.3 and S.4 students in Hong Kong (about DSE Level 2–4 readers). Work in the repo, but never commit, push or open a pull request: the set holds answers and must never be in the repo.

1. **Pick the article.** Search SCMP Young Post (youngpostclub.com, or scmp.com/yp) for an article published in the last 14 days: a news or feature piece of about 400–800 words on something teenagers care about (school life, phones and tech, sport, gaming, food, environment, health, Hong Kong life). Avoid crime, tragedy, politics and anything paywalled. Read the whole article. Number its body paragraphs from 1 the way tools/reading-pages.py does: each paragraph of body text counts, but not the headline, standfirst, subheadings, captions or the closing credit line.
2. **Write the set** as a bank entry, in the shape at the top of `apps-script/ReadingLogic.gs`:
   - `week`: next Monday (YYYY-MM-DD). `status`: `approved`. `images`: `""` (the teacher adds the Drive folder).
   - `set.title`: the article's headline. `set.topic`: one short topic, reusing an existing one where it fits (School life, Tech, Sport, Environment, Health, Food, Hong Kong, Culture). `set.link`: the article URL. `set.source`: `SCMP Young Post`.
   - Items, closed types only:
     - 3 `tfng` items first, in article order, each with `para`. One True, one False, one Not given, in any order. A Not given must be truly not in the article, not just unclear.
     - A middle slot worth exactly 3 marks, chosen from `mc` (4 options, one clearly best, distractors that reuse the article's words), `match` (a mark per prompt, at least one extra option), `order` (4 events, one mark) and `word` (a single word or short phrase copied from a named paragraph). Vary the mix from week to week.
     - 1 `summary` item last: 4 or 5 blanks in a short summary of the article, each `{ first, hint, answers }` in the teacher's style: first letter given, hint like `"adj; very angry"` or `"2 words; viewpoints"`. Answers must start with `first`, come from or follow the article, and fit the grammar of the sentence.
   - Every item has a `skill` tag (e.g. "True / False / Not given", "Main idea", "Purpose", "Tone", "Reference", "Synonyms", "Sequence of events", "Matching", "Summary cloze").
   - At most 3 accepted answers per blank or word item. If more would be fair, change the question.
   - Plain English in questions: students read English as a second language.
3. **Check it.** Save it as `bank.json` (a list with your one entry) in a new folder outside the repo, e.g. `/tmp/reading-draft/`, and run `node tools/reading-bank.js /tmp/reading-draft`. Fix every problem until it passes. It writes `reading-sets.tsv` and `review.html`.
4. **Check it as a student.** Answer every question yourself from the article only. If any answer is arguable, or a distractor could also be right, rewrite that item and check again.
5. **Email the draft** to the teacher's Gmail with the subject `CLY Reading draft · week of <Monday, e.g. 7 Dec> · <headline>`. In the body: the article link, the topic, one line per question type used, and these steps:
   "Read review.html. Save the article as PDF from Young Post (Ctrl+P), run python tools/reading-pages.py on it, and upload the numbered pictures to a new Drive folder. Paste reading-sets.tsv into the Reading sets tab, put the folder link in Images, and check Status is approved." Attach `bank.json`, `reading-sets.tsv` and `review.html`.

Do not quote more than a sentence or two of the article in the email; the screenshots and the link carry the article.
