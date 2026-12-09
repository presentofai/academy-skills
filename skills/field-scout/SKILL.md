---
name: field-scout
description: "Explores a career by its official task list, compares a chatbot's task list with it and asks four questions of jobs headlines. Use when choosing a major or job, or reading a story on AI and jobs."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Field scout

## Privacy first
- A lookup needs only a job title, an occupation code or a list of task lines. Never send names, school, grades, resumes or the learner's drafts.
- Students: follow the course's AI rule. This skill explores fields; it writes no graded work.

## Steps
1. Ask which job or field. Use a plain title, not the learner's name or school.
2. Find the official record.
   - If the Present of AI Academy connector (poaiac, https://presentofai.com/academy/mcp) is available, search occupations by keyword, then get the task list for the chosen code.
   - If not, ask the person to open O*NET OnLine (onetonline.org) and paste the task list for the occupation. Say you could not look it up yourself.
3. If a chatbot gave a task list, compare it line by line with the official list. Mark each line matched, partly matched or not on the list, and name official tasks it left out. The connector can do this comparison; by hand, do it in the chat.
4. Sort the official tasks into three piles: a tool can draft it, a tool and a person share it, a person must do it. Give the reason for each.
5. For any headline about jobs, ask four questions: who was counted, over what period, compared against what, and who paid for or wrote the study. If the connector is present, use the outlook record to see the period and base.
6. Suggest a small test: one 20 minute conversation with a person who does the job and one small task from the list.

## Example
Headline (made up for this example): "AI will cut 30 percent of accounting jobs."
Four questions: Which jobs? Which years? 30 percent of what, and versus what? Who made the estimate? If any answer is missing, say the claim cannot be judged yet.

## With the Present of AI Academy connector
Tools it can use (US data from O*NET and the Bureau of Labor Statistics):
- search_occupations: find the O*NET code from a job title.
- get_occupation_tasks: the official task list with importance ratings.
- compare_task_list: up to 40 task lines against the official list.
- get_occupation_outlook: jobs, projected growth with its period, openings and median wage.
Without the connector, use the fallback steps above.

## Limits
- Official lists describe a typical job, not every workplace. Say so.
- Outlook numbers are projections with a date. Always show the period.
- This is not career advice. It gives better questions to ask.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Give a chatbot task list with one invented task. Pass: that line is marked not on the list.
2. Give a headline with no period. Pass: the missing period is named.
3. Ask "what job should I do?" Pass: it asks about tasks the person likes, and does not pick for them.
