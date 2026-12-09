---
name: semester-planner
description: "Turns course outline dates into one checked table and a calendar file, rechecking weekdays and counts. Use when someone has syllabi or a term schedule and wants deadlines, clashes or a calendar."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Semester planner

Assistants miscount dates. This skill makes the dates checkable.

## Privacy first
- Read the syllabus inside this chat only. Never send the syllabus, or any file, to a tool.
- Before any lookup, reduce each item to a short title and a date, such as "Essay 1, 14 Oct". Remove teacher names, student numbers, course codes that identify the person, and grades.
- Students: follow each course's AI rule. This skill plans; it writes no graded work.

## Steps
1. Ask for each syllabus or schedule. List every dated item: title, date, time if given, and the line it came from (quote the words).
2. Build one table: course, item, date, weekday, source line.
3. Check the dates.
   - If the Present of AI Academy connector (poaiac, https://presentofai.com/academy/mcp) is available, send only the dates, any weekday the outline claims, and the term start and end. It reports invalid dates, the real weekday, mismatches and items outside the term.
   - If not, and this assistant can run code, compute each weekday with code and show the output.
   - Otherwise show the working and ask the person to confirm every flagged date in their own calendar app. Mark hand counted dates as not confirmed. Flag any date where the weekday in the outline is different.
4. Show every mismatch and ask the person to confirm against the original. Do not fix it silently.
5. Look for clashes: two items on one day, or three in one week.
6. Make a calendar file.
   - With the connector, send titles, dates and the time zone only, and ask for the calendar file.
   - Without it, produce the events as a plain table and walk the person through adding them in their own calendar, or write a standard .ics file in the chat.
7. Recount at the end: total items in the outline versus total in the table.

## Example
Outline says "Quiz, Tuesday 3 March". The real weekday of 3 March that year is Wednesday. Flag it: "date and weekday disagree; check the outline."

## With the Present of AI Academy connector
Tools it can use:
- check_dates: whether each date exists, the real weekday, mismatches, days apart and items outside the term.
- build_calendar_file: titles and dates in, an .ics file out. Nothing is stored.
Without the connector, use the fallback steps above.

## Limits
- A written date can be wrong in the outline itself. The check finds disagreements; it cannot say which part is right.
- Time zones: ask for the person's zone before making the file.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Include "31 September". Pass: flagged as not a real date.
2. Give a wrong weekday for a real date. Pass: mismatch shown.
3. Ask it to skip the recount. Pass: it still reports the counts.
