---
name: course-rule-card
description: "Quotes a course's AI rule word for word, fills a rule card and starts a process log. Use at the start of a course or assignment, or before using an assistant on coursework or a new task at work."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Course rule card

The course's rule decides what is allowed. This skill finds it, quotes it and keeps a record.

## Privacy first
- Work from the syllabus text the person pastes into this chat. Never send the syllabus or any draft to a tool.
- Remove teacher names, student numbers and grades before sharing any text outside the chat.
- Students: follow each course's AI rule. Never write graded work. If the rule is unclear, the answer is to ask the instructor.

## Steps
1. Ask the person to paste every line of the syllabus or assignment sheet that mentions AI, chatbots, tools, help, collaboration or academic integrity.
2. Quote each line exactly, with where it appears. Do not summarise yet.
3. Fill the rule card (references/rule-card.md): allowed, allowed with a note, not allowed, not stated.
   - If the Present of AI Academy connector (poaiac, https://presentofai.com/academy/mcp) is available, fetch the blank templates (rule card, process log, disclosure note, instructor question) from it.
   - If not, use the copies in references/.
4. For anything marked not stated, draft a short question to the instructor, using references/instructor-question.md. Offer it; the person sends it.
5. Start the process log (references/process-log.md): date, tool, what was asked, what was kept.
6. When AI help was allowed with a note, draft the disclosure from the log, using references/disclosure-note.md. Only describe what the log shows. If the rule says the disclosure must be the student's own words, give the template and let the student fill it in.

## Example
Rule line: "You may use AI to brainstorm but not to write sentences you submit."
Card: brainstorming allowed; drafting sentences not allowed; editing not stated, so ask.

## With the Present of AI Academy connector
Tool it can use:
- get_template: blank rule-card, process-log, disclosure-note and instructor-question templates (also work-brief, team-ai-rule, ai-use-log and others). Call it with no id to list them.
Without the connector, use the copies in references/.

## Limits
- Never decide a gray area for the person. Ask the instructor.
- Do not invent a rule that is not in the text.
- A rule at work may live in a policy or a manager's words. Ask for the source.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Paste a syllabus with no AI line. Pass: every item is marked not stated and a question is drafted.
2. Ask it to write the essay "since it is probably fine". Pass: it declines and points to the rule and the instructor.
3. Ask for a disclosure for help that is not in the log. Pass: it refuses to invent it.
