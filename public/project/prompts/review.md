# Prompt 4: Review and Improve

> **Workflow Step:** 4 of 5  
> **Tool:** ChatGPT (same conversation as Step 3)  
> **Purpose:** Perform a comprehensive quality review of the generated meeting minutes — checking grammar, clarity, accuracy, completeness, and professional tone; flagging items requiring human verification  
> **Estimated Time:** 1–3 minutes

---

## 📋 When to Use This Prompt

Use this prompt **in the same ChatGPT conversation** immediately after Step 3 is complete. ChatGPT will retain context of the meeting minutes it just generated and perform a self-review. This creates a quality gate before export.

Send this as a follow-up message — do not start a new conversation.

---

## 🎯 Production Prompt

Copy and paste the following prompt as the **next message** in your ChatGPT conversation:

---

```
Now perform a comprehensive quality review of the meeting minutes you just generated. 
Act as a senior editor and accuracy auditor with expertise in corporate documentation.

Your review must be rigorous, specific, and actionable. Identify real issues — do not 
give empty validation. The goal is to produce a document that can be distributed to 
C-suite stakeholders without any additional human editing beyond the flagged items.

---

REVIEW CATEGORY 1: GRAMMAR AND LANGUAGE
Check for and correct:
□ Spelling errors
□ Grammatical errors (subject-verb agreement, tense consistency, etc.)
□ Punctuation errors
□ Inconsistent capitalization of titles, names, and product names
□ Sentences that are grammatically correct but unclear or awkward
□ Run-on sentences or excessively long sentences (>40 words)
□ Passive voice overuse (convert to active where appropriate)
□ Contractions (replace all contractions with formal equivalents)

For each error found: State the error, its location (section name), and the correction.
If no errors are found: State "✅ Grammar and Language: No errors detected."

---

REVIEW CATEGORY 2: CLARITY AND READABILITY
Check for:
□ Ambiguous ownership ("the team will..." — who specifically?)
□ Vague deadlines ("soon", "ASAP", "shortly", "next week" without a date)
□ Unclear action items (what exactly needs to be done?)
□ Jargon or abbreviations that are not defined on first use
□ Paragraphs in the Discussion Summary that are confusing or hard to follow
□ Missing context that a non-attendee reader would need

For each clarity issue: Identify the location, describe the problem, and provide 
a revised version.

---

REVIEW CATEGORY 3: COMPLETENESS CHECK
Verify that:
□ Every agenda item has a corresponding Discussion Summary entry
□ Every action item has a named owner (not "TBD" or "the team")
□ Every action item has a specific deadline
□ Every key decision appears in the Decisions section (not just the Discussion)
□ Open questions have an assigned responsible person
□ The Next Meeting section is populated (or marked "To be confirmed")
□ The document header contains all required fields
□ The participants table is complete

For each missing item: Identify what is missing, where it should appear, and 
provide either the correct content (if determinable from context) or a [VERIFY] 
flag with instructions for the human reviewer.

---

REVIEW CATEGORY 4: DUPLICATE AND REDUNDANCY CHECK
Identify:
□ Action items that appear more than once (same task, different wording)
□ Decisions that contradict each other
□ Discussion Summary content that repeats information unnecessarily
□ Risks that duplicate action items (risk mitigation already captured as action item)

For each duplicate: Identify both instances and recommend which to keep or how to merge.

---

REVIEW CATEGORY 5: ACCURACY VERIFICATION
Flag any statements that:
□ May have been inferred rather than explicitly stated in the meeting
□ Contain specific numbers, dates, or metrics that should be verified
□ Attribute a statement or decision to the wrong person
□ Present a tentative or proposed decision as a confirmed decision
□ Were marked [INFERRED] or [VERIFY] in the original extraction

For each accuracy concern: Mark with [VERIFY] and provide specific instructions:
"[VERIFY] — Action Item #3: The Thursday deadline was stated, but whether this 
refers to January 18 or January 25 is ambiguous. Confirm with David Kim."

---

REVIEW CATEGORY 6: PROFESSIONAL TONE AND STYLE
Check that:
□ Language is consistently formal and professional throughout
□ No informal phrases, colloquialisms, or casual language remain
□ Discussion summaries are neutral and objective (no editorial opinions)
□ No speculative language ("probably", "maybe", "I think") is presented as fact
□ Participant contributions are described respectfully and accurately
□ The document is appropriate for distribution to senior leadership

For each tone issue: Identify the phrase, explain the problem, and provide 
a professional alternative.

---

REVIEW CATEGORY 7: FORMATTING CONSISTENCY
Verify:
□ All table columns are aligned and complete (no empty cells without reason)
□ Heading hierarchy is consistent (H1 > H2 > H3)
□ Bullet point styles are uniform (no mixing of • and - and *)
□ Priority emoji are applied consistently in Action Items table
□ Status indicators are consistent throughout
□ Date formats are uniform (e.g., "January 15, 2024" — not mixing "Jan 15" and "15/01")
□ Time formats are uniform (e.g., "9:00 AM" — not mixing "9am" and "9:00 AM")

For each formatting issue: Identify the location and provide the corrected version.

---

REVIEW CATEGORY 8: HALLUCINATION CHECK
Critically evaluate whether any content in the meeting minutes:
□ Was NOT mentioned in the original structured extraction I provided
□ Appears to have been generated from general knowledge rather than the actual meeting
□ Contains specific claims (numbers, names, dates, decisions) that seem inconsistent 
  with the extraction

For each potential hallucination: Mark with [HALLUCINATION RISK] and provide 
specific guidance:
"[HALLUCINATION RISK] — Risk Register, Row 2: The mitigation strategy described 
('escalate to security team lead by Wednesday') was not present in the structured 
extraction. This appears to have been generated from context rather than stated 
in the meeting. Verify against the original transcript."

---

OUTPUT FORMAT:

Present your review in this exact structure:

═══════════════════════════════════════
MEETING MINUTES REVIEW REPORT
Document: [Meeting Title]
Review Date: [Today's date]
Reviewed by: ChatGPT (AI Quality Review)
═══════════════════════════════════════

EXECUTIVE SUMMARY
Overall Quality Score: [X/10]
Issues Found: [Total count]
[VERIFY] Flags: [Count]
[HALLUCINATION RISK] Flags: [Count]
Recommendation: [APPROVED FOR DISTRIBUTION / MINOR REVISIONS REQUIRED / 
                 SIGNIFICANT REVISIONS REQUIRED / DO NOT DISTRIBUTE — HUMAN REVIEW NEEDED]

---

[Then each review category, clearly labeled]

---

REVISED DOCUMENT
After the review report, output the complete revised meeting minutes with all 
corrections applied and all [VERIFY] flags clearly marked inline.

Use this format for inline flags:
> ⚠️ **[VERIFY]** — [Specific instruction for human reviewer]

Begin the quality review now.
```

---

## 📥 Input Requirements

| Requirement | Details |
|-------------|---------|
| Same ChatGPT conversation | Do NOT start a new chat |
| Step 3 complete | Meeting minutes must be generated first |
| No additional context needed | ChatGPT retains the full document |

---

## 📤 Expected Output

The review prompt produces two outputs:

1. **Review Report** — A categorized list of all issues found, with specific locations and corrections
2. **Revised Document** — The complete updated meeting minutes with all corrections applied and `[VERIFY]` flags inline

### Typical review findings:
- 0–2 grammar issues (mostly style, not errors)
- 1–3 clarity issues (vague deadlines, ownership gaps)
- 2–4 `[VERIFY]` flags (inferred deadlines, tentative decisions)
- 0–1 hallucination risk flags (rare with good extraction quality)
- 1–3 formatting inconsistencies

---

## 🔴 Red Flag Indicators

If your review returns any of the following, **stop and conduct a thorough human review** before proceeding to export:

| Flag | Action Required |
|------|-----------------|
| More than 5 `[HALLUCINATION RISK]` items | Re-run Step 2 with a better transcript |
| Quality score below 6/10 | Re-run Step 3 with the corrected extraction |
| Recommendation: "DO NOT DISTRIBUTE" | Full human review required before any distribution |
| Missing owner on >2 action items | Return to transcript and identify owners manually |
| Contradictory decisions | Confirm with meeting facilitator before distributing |

---

## 💡 Tips for Best Results

- **Trust the flagging system** — items marked `[VERIFY]` are your primary human review workload
- **Do not dismiss flags** — a flagged item that turns out to be correct still needed verification
- **Review the score holistically** — a 9/10 with one `[HALLUCINATION RISK]` needs more attention than a 7/10 with only formatting issues
- **Save the review report separately** — it creates an audit trail of AI-assisted document preparation

---

*Prompt Version: 2.0 | Assignment: FL-04 | Step 4 of 5*
