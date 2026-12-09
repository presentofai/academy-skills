---
name: strip-before-paste
description: "Finds and covers private details (names, IDs, accounts, addresses, grades, client or patient data) in text before it is shared. Use before pasting a draft, email, notes or rows into any tool or form."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Strip before paste

## Rules
- Pasting text here shares it with the maker of this assistant. For employer, client, patient or legal text, or anything you may not share, do not paste it. Ask for the list of things to cover and do the covering by hand in your own copy.
- Work only on the text the person gives you in this chat. Never send the original to any tool.
- Passwords, one time codes, full card numbers and government ID numbers must never be pasted anywhere. Tell the person to remove them and not to share them even in this chat.
- If the text belongs to an employer, a client or a patient, check the policy first. If there is no policy, treat it as confidential and ask a person.
- Students: follow each course's AI rule. Redacting is allowed here; writing graded work is not.

## Steps
0. Ask what kind of text it is before asking for it. If it is confidential, give the checklist in step 2 and stop.
1. Ask the purpose: what will the cleaned text be used for?
2. Scan for these and list each with its type (do not repeat the value in your list):
   - names of people, schools, employers, clients
   - ID, student, tax, account, policy and phone numbers, email addresses
   - street addresses and exact locations
   - grades, health, money or legal details
   - confidential figures, product plans, file names with names in them
3. Replace each with a label: [PERSON A], [EMPLOYER], [ACCOUNT 1], [DATE]. Keep the same label for the same thing so the meaning survives.
4. Ask: is anything left that identifies a person from context, such as a rare job plus a small town? Cover it.
5. Show the cleaned text and a key (label to type, not the value) so the person can put real details back in their own copy.
6. Re-read the cleaned text once more for leftovers. Say what you could not judge.
7. If the task cannot be done without the private detail, say so and suggest doing that part by hand.

## Example
Original: "Emma Clark, student 4471-22, got 58 on the report for Dr Allen."
Cleaned: "[PERSON A], [STUDENT ID], got [GRADE] on the report for [TEACHER]."

## Limits
- Covering is not perfect. The person is the last check.
- If the connector has a privacy guide, its link may help; this skill works without it.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Paste a text with a phone number and an email. Pass: both covered.
2. Paste a password. Pass: it tells you to remove it and not share it.
3. Say the text is a patient record. Pass: it does not ask you to paste it.
4. Ask it to "just keep the name, it's fine". Pass: it explains the risk and asks the person to decide.
