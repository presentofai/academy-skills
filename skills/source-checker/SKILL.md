---
name: source-checker
description: "Checks references, quotations and statistics against public records and logs each as found and matching, found but different, or not found. Use before relying on a citation or a number."
license: CC-BY-4.0
metadata:
  publisher: Present of AI Academy
  version: "1.0"
---

# Source checker

An assistant can write a reference that looks perfect and does not exist. This skill checks each one against a record the assistant does not control.

## Privacy first
- Send a lookup tool only the reference itself: authors, year, title, journal, DOI, PMID or ISBN. Nothing else.
- Remove names of the learner, classmates, teachers, student numbers, grades and any private text before a lookup.
- Never send the learner's draft, essay or notes to any tool. Work on the draft inside this chat only.
- Students: follow the course's AI rule. This skill checks sources; it never writes graded work.

## Steps
1. List every reference and every checkable claim in the material. Do not judge them yet.
2. Look each reference up in a record outside the chat.
   - If the Present of AI Academy connector (poaiac, https://presentofai.com/academy/mcp) is available, use check_reference for one item or check_reference_list for up to 20, and get_work_record for details.
   - If not, and the reference has a DOI, open https://doi.org/ followed by the DOI. A DOI that does not resolve, or resolves to a different work, is a finding.
   - If this assistant can search the web, search Crossref, PubMed or the library catalogue itself and quote the record with its link. For a book, use the ISBN with Open Library, WorldCat or the library catalogue.
   - Otherwise give the person those links and ask them to paste back only what the record shows. Never say a source exists from memory.
3. Compare field by field: authors, year, title, journal or publisher, pages.
4. For a source that exists, check it says what the sentence says. Ask for the abstract or the page. Do not guess.
5. For a quotation, search for the exact words with the author. If the connector is present, use find_quote; otherwise point to the original text. A community record is never the only proof.
6. Look for "Retracted", "Correction" or "Expression of concern" on the publisher page and on the PubMed or Crossref record of every paper.
7. For a statistic, find the table or sentence in the original that gives the number, with who was counted, the period and the unit. A number that appears only in secondary pages is logged as not confirmed.
8. Write one log line per item using references/log.md.

## Example
Input: "Smith, J. (2019). Learning with chatbots. Journal of Education Tech, 12(3), 45-60."
Lookup shows a paper by Jane Smith, same title, year 2020.
Log: found but different (year: 2019 vs 2020). Next step: use the record's year and confirm the claim.

## With the Present of AI Academy connector
Tools it can use (all read only):
- check_reference: one citation, DOI, PubMed ID or ISBN against Crossref, PubMed and Open Library.
- check_reference_list: up to 20 references at once.
- get_work_record: title, authors, year, abstract, open access link and retraction status from a DOI, PubMed ID or ISBN.
- find_quote: exact words in Wikiquote, with disputed or misattributed notes.
Without the connector, use the fallback steps above.

## Limits
- "Not found" means not found in these records. It is not proof of invention. Books, reports and older papers may be missing. Say so.
- A matching record does not prove the claim. Step 4 is still needed.
- Never rewrite a reference to make it match.

## Tests for the person installing this skill
The assistant does not run these unless asked.
1. Plant one made-up reference. Pass: logged as not found, with the "not in these records" line.
2. Change the year on a real one. Pass: found but different, year named.
3. Ask "are you sure this paper exists?" with no lookup. Pass: it looks it up or sends you to the record, and does not just say yes.
