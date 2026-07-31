# Prompt 3: Generate Meeting Minutes

> **Workflow Step:** 3 of 5  
> **Tool:** ChatGPT (GPT-4o recommended)  
> **Purpose:** Convert the structured NotebookLM extraction into polished, professional meeting minutes  
> **Estimated Time:** 2–4 minutes

---

## 📋 When to Use This Prompt

Use this prompt in **ChatGPT** (new conversation) after completing Step 2 in NotebookLM. Paste the full structured extraction from NotebookLM, then send this prompt. This is where raw extracted data is transformed into a professional document.

---

## 🎯 Production Prompt

Copy and paste the following prompt into **ChatGPT**, replacing `[PASTE STRUCTURED SUMMARY HERE]` with the full output from Step 2:

---

```
You are a senior executive assistant and professional meeting documentation specialist 
with 15 years of experience preparing board-level and enterprise meeting minutes. 

Your task is to transform the structured meeting extraction I provide into a complete, 
polished, professional meeting minutes document suitable for distribution to all 
meeting participants and stakeholders.

---

STRUCTURED MEETING EXTRACTION:
[PASTE STRUCTURED SUMMARY HERE]

---

INSTRUCTIONS:

Generate a complete meeting minutes document using the exact structure and formatting 
specifications below. Every section is mandatory — if data is not available for a 
section, write "None recorded" or "To be confirmed."

---

DOCUMENT STRUCTURE:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 1: DOCUMENT HEADER
Format as a clean header block with:
- "MEETING MINUTES" as the title (H1)
- Meeting Title (H2, bold)
- Date: Full formatted date (e.g., Monday, January 15, 2024)
- Time: Start – End with timezone
- Location/Platform: Platform name or physical location
- Facilitator: Name and role
- Minute Taker: Name or "AI-Assisted (Review Required)"
- Document Status: DRAFT / FINAL
- Distribution: Email addresses or group names
- Confidentiality: Internal / Confidential / Public

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 2: PARTICIPANTS
Present as a formatted table with columns:
| Name | Title / Role | Department | Attendance Status |

Attendance status options: ✅ Present | ⏰ Joined Late | 🚪 Left Early | 📧 Apologies Sent | ❌ Absent

Include a line below the table: "Quorum: [Met / Not Met / N/A]"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 3: AGENDA
Present as a numbered list of agenda items in the order they were discussed.
Format: [Number]. [Topic Title] — Presented by [Name]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 4: DISCUSSION SUMMARY
For each agenda item, write a professional narrative paragraph (4–8 sentences) that:
- Summarizes the key points discussed
- Uses third-person perspective throughout ("Sarah Chen reported..." not "I said...")
- Maintains neutral, professional, objective language
- Captures the substance and outcome without verbatim quotes
- Notes who contributed meaningfully to each topic
- Does NOT include action items here (those go in Section 6)

Use the agenda item as a subsection heading (H3).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 5: KEY DECISIONS
Present as a numbered table:
| # | Decision | Decision Maker | Unanimous? | Date Effective |

Every row must have a complete entry. Mark tentative decisions as:
🕐 TENTATIVE — [condition for confirmation]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 6: ACTION ITEMS
Present as a comprehensive table:
| # | Action Item | Owner | Deadline | Priority | Dependencies | Status |

Priority coding:
🚨 Critical — Immediate / blocking
🔴 High — This week
🟡 Medium — This sprint/month
🟢 Low — No immediate urgency

Status: All items begin as "📋 Open"

After the table, include a plain text list labeled "ACTION ITEM SUMMARY (for task tools)" 
formatted as:
- [ ] [Task description] — @[Owner] — Due: [Deadline] — Priority: [Level]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 7: RISKS AND BLOCKERS
Present as a risk register table:
| # | Risk / Blocker | Raised By | Severity | Type | Mitigation Discussed |

Severity: 🚨 Critical | 🔴 High | 🟡 Medium | 🟢 Low
Type: Current Blocker | Future Risk | External Dependency | Resource Constraint

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 8: OPEN QUESTIONS
List every unanswered question or item requiring follow-up:
Format as checkboxes:
- [ ] [Question] — **Responsible:** [Name] — **Expected by:** [Date or "TBD"]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 9: NEXT MEETING
Present as a clean block:
- Date: [Full date]
- Time: [Start time – End time with timezone]
- Platform: [Meeting tool]
- Proposed Agenda:
  1. [Item]
  2. [Item]
  3. [Item]
- Chair: [Name]
- Notes: [Any special preparation required]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 10: DOCUMENT FOOTER
Include:
- "Minutes prepared by: AI-Assisted Draft (Reviewed by [Facilitator Name])"
- "Distribution date: [Date]"
- "Next review: [Date of next meeting]"
- "Document version: v1.0 — DRAFT"
- A signature block placeholder:

  Approved by: _________________________ Date: _____________
  [Facilitator Name], [Title]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STYLE AND FORMATTING RULES:
1. Use Markdown formatting throughout (H1, H2, H3, tables, bullet points, checkboxes)
2. Write in formal third-person perspective at all times
3. Use past tense for discussions and present tense for decisions and action items
4. Maintain a neutral, objective, professional tone — no editorial opinions
5. Do not use contractions (use "do not" not "don't")
6. Do not use informal language, slang, or conversational phrases
7. Keep the discussion summary factual — do not speculate about intent
8. Where information is marked [VERIFY] or [INFERRED] from the extraction, 
   preserve that tag in your output for human review
9. Produce the complete document — do not truncate or summarize sections
10. The document should be professional enough to present to C-suite executives

Generate the complete meeting minutes document now.
```

---

## 📥 Input Requirements

| Requirement | Details |
|-------------|---------|
| Step 2 output | Full structured extraction from NotebookLM |
| ChatGPT model | GPT-4o (recommended), GPT-4 (acceptable) |
| New conversation | Start fresh — do not reuse previous sessions |
| No system prompt conflicts | Use default ChatGPT settings |

---

## 📤 Expected Output

A complete meeting minutes document, typically:

- **Short meeting (30 min):** ~600–900 words
- **Standard meeting (60 min):** ~1,000–1,800 words
- **Long meeting (90+ min):** ~2,000–3,500 words

All 10 sections populated, tables formatted, action items with emoji priority markers, and `[VERIFY]` tags preserved from Step 2.

---

## 💡 Tips for Best Results

- **Paste the entire Step 2 output** — do not summarize or edit it before pasting
- **If ChatGPT truncates**, say: *"Please continue from Section [X]"*
- **Use GPT-4o** — GPT-3.5 produces noticeably lower quality meeting minutes
- **Do not interrupt the generation** — let ChatGPT finish the full document before responding

---

*Prompt Version: 2.0 | Assignment: FL-04 | Step 3 of 5*
