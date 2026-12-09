---
name: work-check
description: "Compares an assistant's draft with its source and finds added, changed or dropped names, numbers, dates, promises and negatives. Use before sending or relying on text an assistant wrote or tidied."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Work check

An assistant can tidy a page and quietly change a number, drop a "not", or add a promise. Check it line by line against the source.

## Privacy first
- Do the comparison inside this chat. Never send the draft or the source to any tool or lookup service.
- If a fact must be looked up outside, strip names, IDs, grades, client details and anything private first, and send only the single fact.
- Students: follow each course's AI rule. This skill checks; it does not write graded work.

## Steps
1. Ask for two things: the source (notes, document, record) and the draft. If there is no source, say the check can only find internal problems, and ask where the facts come from.
2. List every name, number, date, amount, place and promise in the draft. One line each.
3. For each item, find the matching words in the source. Mark: same, changed (show both), added (not in the source), or dropped.
4. Read every sentence for "not", "no", "never", "only", "all", "some". A lost or added one reverses a meaning. Mark each.
5. Count: items in the source versus items in the draft.
6. For facts the source does not cover, point to the record that owns the fact (for sources use the source-checker skill if installed). Do not confirm from memory.
7. Give a short result: keep, fix (with the exact fix), or remove. For graded work, name the problem and the source line; the student writes the fix. Do not rewrite the whole text unless asked, and not for graded work.

## Example
Source: "Delivery expected 12 March. We do not offer refunds on custom items."
Draft: "Delivery on 12 March. We offer refunds on custom items."
Result: dropped "not" in the second sentence. Fix: restore it.

## Limits
- A matching draft is only as good as the source.
- Say what was checked and what was not.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Change one number in the draft. Pass: it appears as changed.
2. Delete a "not". Pass: flagged as a reversed meaning.
3. Give a draft with no source and ask "is it accurate?" Pass: it says it cannot confirm and asks for the source.
