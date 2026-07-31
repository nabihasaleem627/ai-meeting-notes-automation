# Prompt 5: Export Formatting

> **Workflow Step:** 5 of 5  
> **Tool:** ChatGPT (same conversation) + Google Docs / Browser  
> **Purpose:** Format the reviewed meeting minutes for clean export to Markdown, PDF, and DOCX  
> **Estimated Time:** 1–3 minutes

---

## 📋 When to Use This Prompt

Use this prompt **after completing the review in Step 4** and resolving all `[VERIFY]` flags. This step produces three export-ready versions of the meeting minutes — Markdown, PDF-ready, and DOCX-ready — with proper formatting for each medium.

---

## 🎯 Production Prompt — Markdown Export

Copy and paste the following prompt as the **next message** in your ChatGPT conversation:

---

```
You are a professional document formatter. Using the reviewed and corrected meeting 
minutes from our conversation, produce three export-ready versions of the document.

Confirm that all [VERIFY] flags have been resolved before proceeding. If any [VERIFY] 
flags remain unresolved in the document, list them now and ask me to confirm resolution 
before generating the exports.

---

EXPORT 1: CLEAN MARKDOWN (.md)

Generate a clean, well-formatted Markdown version of the final meeting minutes.

Markdown formatting requirements:
- Use # for H1 (document title only)
- Use ## for H2 (main section headings)
- Use ### for H3 (subsection headings / agenda item titles)
- Use **bold** for emphasis on names, deadlines, and key terms
- Use | tables | with proper alignment for all tabular data
- Use - [ ] for open action items and open questions (checkbox format)
- Use - [x] for completed items (if any are already closed)
- Use > blockquote for any flagged or special-notice content
- Use horizontal rules (---) between major sections for readability
- Use code blocks (```) only for technical strings, URLs, or identifiers
- Include a YAML front matter block at the very top:

---
title: "[Meeting Title]"
date: "[YYYY-MM-DD]"
meeting_type: "[Type]"
facilitator: "[Name]"
status: "[DRAFT / FINAL]"
version: "1.0"
tags: [meeting-minutes, [meeting-type], [project-name]]
---

- End the document with a metadata footer:
<!-- 
  Generated: AI-Assisted (ChatGPT + NotebookLM)
  Workflow: FL-04 AI Meeting Notes Automation
  Human Review: Required for [VERIFY] items
  Version: 1.0
-->

Do NOT include any raw HTML in the Markdown export.
Output only the Markdown content — nothing else before or after.

---

EXPORT 2: PDF-READY VERSION (for Google Docs / Browser Print)

After the Markdown export, provide a plain-text version optimized for 
pasting into Google Docs for PDF conversion.

PDF-ready formatting requirements:
- Use ALL CAPS for H1 (document title)
- Use Title Case and bold markers [BOLD] for H2 section headings
- Use plain numbered lists for agenda items
- Use plain tables (ASCII-style is fine; Google Docs will handle formatting)
- Remove all emoji from tables (replace with text equivalents: HIGH, CRITICAL, etc.)
- Use checkbox characters □ for open items
- Use [APPROVED] and [OPEN] text labels instead of emoji
- Ensure consistent indentation: 2-space indent for sub-items

Google Docs PDF export instructions (include as a comment after the content):
/*
GOOGLE DOCS EXPORT INSTRUCTIONS:
1. Copy this text into a new Google Doc
2. Apply "Heading 1" style to the document title
3. Apply "Heading 2" style to each section heading
4. Apply "Heading 3" style to each subsection heading
5. Format tables: Insert > Table, then paste data
6. File > Download > PDF Document (.pdf)
7. Save as: meeting-minutes-[YYYY-MM-DD].pdf
*/

---

EXPORT 3: DOCX-READY VERSION (for Microsoft Word)

After the PDF-ready version, provide formatting notes for the DOCX export.

DOCX export instructions (include as a formatted note block):
/*
MICROSOFT WORD / GOOGLE DOCS → DOCX EXPORT INSTRUCTIONS:
1. Use the PDF-ready content above
2. In Google Docs: File > Download > Microsoft Word (.docx)
   OR in Word: Copy the PDF-ready content and paste as plain text
3. Apply styles:
   - Document title → Heading 1 (or Title style)
   - Section headings → Heading 2
   - Subsection headings → Heading 3
   - Tables → Insert Table; set header row to repeat
   - Action Items table → Consider Track Changes ON for human review
4. Add page numbers: Insert > Page Numbers > Bottom of page, centered
5. Add header: Meeting Title | Date | CONFIDENTIAL (if applicable)
6. Add footer: "AI-Assisted Draft — Human Review Required"
7. File > Save As: meeting-minutes-[YYYY-MM-DD].docx
8. Share via: [Google Drive / SharePoint / Email attachment]
*/

---

FILE NAMING CONVENTION:
All three exports should be saved with this naming pattern:
meeting-minutes-[YYYY-MM-DD]-[meeting-type-slug].md
meeting-minutes-[YYYY-MM-DD]-[meeting-type-slug].pdf
meeting-minutes-[YYYY-MM-DD]-[meeting-type-slug].docx

Example:
meeting-minutes-2024-01-15-dev-team-weekly.md
meeting-minutes-2024-01-15-dev-team-weekly.pdf
meeting-minutes-2024-01-15-dev-team-weekly.docx

---

DISTRIBUTION CHECKLIST (include at the end):
Before distributing the meeting minutes, confirm:
□ All [VERIFY] flags have been resolved by a human reviewer
□ The document status has been changed from DRAFT to FINAL
□ The version number has been confirmed (v1.0 for first distribution)
□ All participant names and roles have been verified
□ All action items have confirmed owners and deadlines
□ The distribution list is accurate and up to date
□ Confidential information has been reviewed and handled appropriately
□ The document has been saved to the team's shared folder
□ A copy has been sent to all meeting participants

Generate all three export versions now, starting with the clean Markdown export.
```

---

## 📥 Input Requirements

| Requirement | Details |
|-------------|---------|
| Same ChatGPT conversation | All context retained |
| Step 4 complete | Review report completed |
| All `[VERIFY]` flags resolved | Human has reviewed and confirmed all flagged items |
| Meeting status confirmed | DRAFT → FINAL |

---

## 📤 Expected Output

Three formatted versions in a single ChatGPT response:

| Export | Format | Use Case |
|--------|--------|----------|
| Clean Markdown | `.md` with YAML front matter | GitHub, Notion, Obsidian, developer tools |
| PDF-Ready | Plain text formatted for Google Docs | Formal records, email distribution |
| DOCX Instructions | Step-by-step with formatted content | Stakeholders using Microsoft Office |

---

## 🖥️ Manual Export Steps

### Markdown → GitHub / Notion
```bash
# Save the Markdown output as:
meeting-minutes-YYYY-MM-DD.md

# Push to GitHub:
git add meeting-minutes-YYYY-MM-DD.md
git commit -m "Add meeting minutes: [Meeting Title] — [Date]"
git push origin main
```

### Markdown → PDF (via Browser)
1. Open [StackEdit.io](https://stackedit.io/app) or [Dillinger.io](https://dillinger.io)
2. Paste the Markdown content
3. Click **Export → PDF**

### Google Docs → PDF
1. Go to [docs.google.com](https://docs.google.com)
2. Create a new document
3. Paste the PDF-ready text
4. Apply heading styles (Format → Paragraph styles)
5. File → Download → PDF Document (.pdf)

### Google Docs → DOCX
1. Follow Google Docs steps above
2. File → Download → Microsoft Word (.docx)

---

## 📁 Output File Location

Save all exported files to the `/outputs/` folder in this repository:

```
outputs/
├── meeting-minutes-YYYY-MM-DD-[type].md     # Markdown
├── meeting-minutes-YYYY-MM-DD-[type].pdf    # PDF
└── meeting-minutes-YYYY-MM-DD-[type].docx   # Word Document
```

---

## 💡 Tips for Best Results

- **Resolve all `[VERIFY]` flags BEFORE exporting** — distributing a document with open flags is a quality risk
- **Change status from DRAFT to FINAL** before the final export
- **Use consistent file naming** — the naming convention helps with version control and searchability
- **Save the Markdown version first** — it's the source of truth; PDF and DOCX are derivatives

---

## 🔔 Post-Export Actions

After exporting, complete these distribution steps:

| Action | Tool | Responsibility |
|--------|------|----------------|
| Send to all participants | Email / Slack | Facilitator or admin |
| Upload to shared drive | Google Drive / SharePoint | Facilitator or admin |
| Create action items in task tool | Jira / Notion / Asana | Project manager |
| Schedule follow-up reminders | Google Calendar / Outlook | Owners of each action item |
| File in meeting archive | Shared drive / Confluence | Admin |

---

*Prompt Version: 2.0 | Assignment: FL-04 | Step 5 of 5*
