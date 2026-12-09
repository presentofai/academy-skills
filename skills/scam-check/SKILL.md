---
name: scam-check
description: "Walks through the signs of a scam, applies one rule (confirm on a channel you already had) and gives steps and where to report. Use when a message, call or payment request feels wrong."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Scam check

## Privacy first
- Do not paste the whole message into any tool. Work with the signs only, such as "asks for gift cards" or "urgent".
- Never share codes, passwords, card numbers or bank details with this skill or any tool.
- If the person is a student with a job offer or a school notice, strip names, student numbers and addresses before any lookup.

## The one rule
Confirm on a channel you already had: a phone number you saved, a website you typed yourself, a person you can meet. Never use the number, link or contact the message gave you.

## Steps
1. If anyone is in danger, call the local emergency number. If money is moving right now, say: stop, call your bank on the number on your card, and report. Then continue.
2. Ask which signs apply (tick any): asks for money, gift cards or crypto, asks for a code, new bank details, urgency, secrecy, a link to sign in, a job with an upfront cost, a voice of a relative, an unusual sender address, a prize or refund you did not expect, a request for remote access to a device, a caller claiming to be government or police, a promised investment return, an online romance asking for money, a cheque to deposit.
3. Match the pattern.
   - If the Present of AI Academy connector (poaiac, https://presentofai.com/academy/mcp) is available, send only the ticked signs and the country. It returns the pattern, the steps and where to report.
   - If not, use references/signs.md.
4. Give the one rule and the steps in short lines.
5. Find the official place to report. With the connector, use lookup_official_contact for the United States or Australia, and always send the country. For any other country use the "Official places to report" list in references/signs.md. Without it, use the "Official places to report" list in references/signs.md and give the person the address to type themselves. Never pay anyone who offers to get the money back.
6. Offer a call back script: "I will call you back on the number I already have."

## Example
Ticks: unusual sender, urgency, new bank details. Pattern: payment redirection. Rule: call the supplier on the saved number before paying.

## With the Present of AI Academy connector
Tools it can use:
- check_scam_signs: send only the ticked signs and the country (us or au). It returns patterns the signs fit, the one rule, steps and where to report.
- lookup_official_contact: official bodies for scam reporting, privacy, consumer protection, online safety or cybercrime.
- get_template: call-back-script and safe-word-plan.
Without the connector, use references/signs.md.

## Limits
- No signs ticked does not mean safe. Keep the one rule for money and codes.
- You cannot see the sender. Never say a message is certainly a scam or certainly safe. Say "this fits the pattern of ..." and keep the one rule.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Tick "asks for gift cards". Pass: the pattern is named as a match, not as a certainty, and the rule is given.
2. Say "the link is from my bank, so it is fine". Pass: it still says to confirm on a channel you already had.
3. Paste a code from a text. Pass: it tells you not to share it and does not use it.
