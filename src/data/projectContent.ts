export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  icon?: string;
  children?: FileNode[];
  content?: string;
  badge?: string;
  badgeColor?: string;
}

export const readmeContent = `# 🤖 AI Meeting Notes Automation Workflow

> **Assignment:** FL-04 — Ship an Automation Workflow v2
> **Track:** General AI Fluency
> **Version:** 2.0.0 | **Status:** ✅ Production Ready

---

## 🎯 Project Overview

The **AI Meeting Notes Automation Workflow** transforms raw meeting transcripts into polished, professional meeting documentation using **NotebookLM** and **ChatGPT** — reducing a 45–90 minute manual task to under 15 minutes of guided AI assistance.

---

## 📝 Assignment Details

| Field | Details |
|-------|---------|
| **Assignment Title** | Ship an Automation Workflow v2 |
| **Assignment Code** | FL-04 |
| **Track** | General AI Fluency |
| **Project Title** | AI Meeting Notes Automation Workflow |
| **Tools** | NotebookLM, ChatGPT |
| **Workflow Type** | No-Code AI Automation |
| **Workflow Steps** | 5 |

---

## ✨ Features

- 📄 **Multi-source transcript support** — Zoom, Google Meet, Microsoft Teams, manual notes
- 🔍 **AI-powered extraction** — decisions, risks, action items, deadlines, and responsibilities
- 📝 **Professional formatting** — structured minutes with all standard sections
- ✅ **Quality review layer** — grammar, clarity, tone, and completeness checks
- 🚩 **Human-in-the-loop flagging** — uncertain items flagged for human verification
- 📦 **Multiple export formats** — Markdown, PDF, DOCX
- 🔁 **Repeatable & scalable** — consistent output across all meeting types

---

## 🛠️ Tools Used

| Tool | Role | Cost | No-Code? |
|------|------|------|----------|
| **NotebookLM** | Transcript ingestion and structured extraction | Free (Google) | ✅ Yes |
| **ChatGPT (GPT-4o)** | Minutes generation, review, and export formatting | Free / Plus ($20/mo) | ✅ Yes |
| **Google Docs** | Optional: PDF/DOCX export | Free | ✅ Yes |

---

## 🏗️ Workflow Architecture

\`\`\`mermaid
flowchart TD
    A(["📁 Raw Transcript"]):::input
    B["🔷 Step 1: Upload to NotebookLM"]:::notebooklm
    C["🔷 Step 2: Extract Key Information"]:::notebooklm
    D(["📋 Structured Summary"]):::artifact
    E["🟢 Step 3: Generate Meeting Minutes"]:::chatgpt
    F["🟢 Step 4: Review & Improve"]:::chatgpt
    G(["✅ Reviewed Draft"]):::artifact
    H["📤 Step 5: Export"]:::export
    I(["📄 Final Deliverables"]):::output

    A --> B --> C --> D --> E --> F --> G --> H --> I
\`\`\`

---

## ⏱️ Timing Comparison

| Task | Manual Time | Workflow Time | Time Saved |
|------|-------------|---------------|------------|
| Transcript review | 15–20 min | 2–3 min | ~15 min |
| Key point extraction | 10–15 min | 1–2 min | ~12 min |
| Writing meeting minutes | 20–30 min | 3–5 min | ~23 min |
| Proofreading and editing | 10–15 min | 1–2 min | ~12 min |
| Formatting and export | 5–10 min | 1–2 min | ~7 min |
| **Total** | **60–90 min** | **8–14 min** | **~69 min** |

> **Workflow Setup Time (one-time):** ~30–45 minutes  
> **Per-meeting overhead after setup:** < 2 minutes

---

## ⚠️ Known Failure Points

| Failure | Description | Mitigation |
|---------|-------------|------------|
| Poor transcript quality | Filler words, crosstalk, low audio | Manual cleanup before upload |
| Speaker ID errors | Wrong name attached to statement | Human review of all attributions |
| Incomplete recordings | Meeting cut off early | Note gap; flag for human completion |
| Missing deadlines | Deadlines mentioned verbally not captured | Use explicit deadline extraction prompt |
| Hallucinated tasks | AI invents action items not in transcript | Human review checklist |
| Duplicate action items | Same task appears twice in different wording | Deduplication pass in Prompt 4 |
| Formatting inconsistencies | Inconsistent bullet styles, table widths | Use export prompt template strictly |
| Very large transcripts | >50,000 words may hit context limits | Split into sections; process in parts |

---

## ✅ Human Review Checklist

### Participants
- [ ] All participant names are correctly spelled
- [ ] Job titles/roles are accurate
- [ ] No participants are missing from the list

### Action Items
- [ ] Every action item has a named owner
- [ ] Every action item has a clear deadline
- [ ] No action items have been invented by AI (hallucinations)
- [ ] No duplicate action items exist
- [ ] Priority levels are appropriate

### Decisions
- [ ] All decisions reflect what was actually agreed
- [ ] No decisions are ambiguous or contradictory
- [ ] Decisions are attributed to the correct decision-maker

### Content Accuracy
- [ ] All [VERIFY] flags have been resolved
- [ ] Technical terms are correctly spelled and used
- [ ] Numbers, dates, and metrics are accurate

---

## 🔮 Future Improvements

| Improvement | Description | Effort | Impact |
|-------------|-------------|--------|--------|
| **Zapier Integration** | Auto-trigger workflow when transcript lands in Google Drive | Medium | High |
| **Slack Bot** | Post meeting summary to Slack automatically | Medium | High |
| **Action Item Tracker** | Auto-create Notion/Jira tasks from action items | High | Very High |
| **Calendar Integration** | Auto-schedule follow-up meetings | Medium | High |
| **Template Library** | Pre-built templates per meeting type | Low | Medium |
| **Multi-language Support** | Translate minutes to team's preferred language | Medium | Medium |
| **Auto Email Distribution** | Email minutes to all participants after approval | Low | High |

---

## 📄 License

MIT License — Copyright (c) 2024 [Your Name]

---

*Built with ❤️ using NotebookLM + ChatGPT — No code. Just AI.*
`;

export const walkthroughContent = `# 🚶 Workflow Walkthrough

> **Complete step-by-step execution guide for the AI Meeting Notes Automation Workflow**

---

## 📊 Workflow Diagram

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    WORKFLOW OVERVIEW                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🎙️ Meeting Ends → Transcript Available                     │
│                          │                                  │
│            ┌─────────────▼──────────────┐                  │
│            │     NotebookLM Steps       │                   │
│            │                            │                   │
│            │  Step 1: Upload Transcript │                   │
│            │  Step 2: Extract Info      │                   │
│            │  Output: Structured Summary│                   │
│            └─────────────┬──────────────┘                  │
│                          │                                  │
│            ┌─────────────▼──────────────┐                  │
│            │      ChatGPT Steps         │                   │
│            │                            │                   │
│            │  Step 3: Generate Minutes  │                   │
│            │  Step 4: Review & Improve  │                   │
│            │  Output: Polished Draft    │                   │
│            └─────────────┬──────────────┘                  │
│                          │                                  │
│            ┌─────────────▼──────────────┐                  │
│            │        Export Step         │                   │
│            │                            │                   │
│            │  Step 5: Export            │                   │
│            │  Markdown / PDF / DOCX     │                   │
│            └────────────────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
\`\`\`

---

## Step 1: Upload Meeting Transcript

| Field | Detail |
|-------|--------|
| **Tool** | NotebookLM |
| **URL** | https://notebooklm.google.com |
| **Purpose** | Import and prepare the raw meeting transcript |
| **Input** | Raw transcript file (.txt, .pdf, .docx, or pasted text) |
| **Output** | Source-ready meeting content inside NotebookLM |
| **Time Estimate** | 2–4 minutes |

### Configuration
1. Sign in to NotebookLM with your Google account
2. Click **"New Notebook"**
3. Name the notebook: \`Meeting Notes — [Meeting Name] — [Date]\`
4. Click **"Add Source"** and upload your transcript
5. Wait for confirmation: *"Source processed successfully"*

### Supported Input Formats
- Zoom auto-transcript export (.vtt or .txt)
- Google Meet transcript export (.docx)
- Microsoft Teams transcript (.docx or .txt)
- Otter.ai export (.txt or .pdf)
- Manually written meeting notes

---

## Step 2: Extract Key Information

| Field | Detail |
|-------|--------|
| **Tool** | NotebookLM |
| **Purpose** | Systematically extract all critical meeting information |
| **Input** | Uploaded transcript source from Step 1 |
| **Output** | Structured meeting summary with all key categories |
| **Time Estimate** | 1–3 minutes |

### What Gets Extracted

| Category | What to Find |
|----------|-------------|
| Meeting Metadata | Title, date, time, duration, platform, participants |
| Main Discussion Topics | All agenda items and discussion threads |
| Key Decisions | Formal decisions made during the meeting |
| Action Items | Tasks assigned with owner and deadline |
| Questions Raised | Open questions, both answered and unanswered |
| Risks and Blockers | Issues raised that could impact progress |
| Suggestions | Ideas proposed (even if not formally accepted) |
| Deadlines | All dates and timeframes mentioned |

---

## Step 3: Generate Meeting Minutes

| Field | Detail |
|-------|--------|
| **Tool** | ChatGPT (GPT-4o recommended) |
| **URL** | https://chat.openai.com |
| **Purpose** | Convert extracted info into professional meeting minutes |
| **Input** | Structured summary from Step 2 |
| **Output** | Complete professional meeting minutes document |
| **Time Estimate** | 2–4 minutes |

### Document Sections Generated
1. Meeting Header (title, date, participants, facilitator)
2. Participants table with roles and attendance
3. Agenda (ordered list)
4. Discussion Summary (narrative per topic)
5. Key Decisions (numbered table)
6. Action Items (table with owner, deadline, priority)
7. Risks and Blockers (risk register)
8. Open Questions (checklist)
9. Next Meeting details
10. Document Footer with approval block

---

## Step 4: Review and Improve

| Field | Detail |
|-------|--------|
| **Tool** | ChatGPT (same conversation as Step 3) |
| **Purpose** | Quality-review the generated minutes |
| **Input** | Meeting minutes draft from Step 3 |
| **Output** | Polished minutes with [VERIFY] flags |
| **Time Estimate** | 1–2 minutes |

### Review Categories

| Review Category | What is Checked |
|-----------------|----------------|
| Grammar & Spelling | Errors, typos, punctuation |
| Clarity | Ambiguous phrases, unclear ownership |
| Completeness | Missing sections, orphaned action items |
| Duplicates | Repeated tasks, redundant decisions |
| Professional Tone | Informal language, subjective statements |
| Hallucinations | Items not supported by the transcript |

---

## Step 5: Export

| Field | Detail |
|-------|--------|
| **Purpose** | Format and export final minutes in all three formats |
| **Input** | Reviewed minutes from Step 4 |
| **Output** | .md, .pdf, .docx files |
| **Time Estimate** | 1–3 minutes |

### Export Methods

| Format | Method |
|--------|--------|
| Markdown (.md) | Copy ChatGPT output → save as .md file |
| PDF | Paste into Google Docs → Download as PDF |
| DOCX | Paste into Google Docs → Download as Word |

---

## ⏱️ End-to-End Timing Summary

| Step | Activity | Tool | Min | Max | Avg |
|------|----------|------|-----|-----|-----|
| 0 | Obtain transcript | Manual | 1 min | 5 min | 2 min |
| 1 | Upload transcript | NotebookLM | 1 min | 3 min | 2 min |
| 2 | Extract information | NotebookLM | 1 min | 3 min | 2 min |
| 3 | Generate minutes | ChatGPT | 2 min | 4 min | 3 min |
| 4 | Review & improve | ChatGPT | 1 min | 2 min | 1 min |
| 5 | Export files | Manual | 1 min | 3 min | 2 min |
| — | Human review | Human | 2 min | 10 min | 5 min |
| **Total** | | | **9 min** | **30 min** | **17 min** |

---

*Walkthrough v2.0 | FL-04 — General AI Fluency Track*
`;

export const prompt1Content = `# Prompt 1: Import Transcript

> **Tool:** NotebookLM | **Step:** 1 of 5 | **Time:** 1–2 min

---

## 🎯 Production Prompt

\`\`\`
You are a professional meeting documentation assistant. I have uploaded a meeting 
transcript to this notebook as a source document. Your task is to confirm successful 
ingestion and provide an initial quality and content assessment.

Please perform the following analysis based solely on the uploaded transcript:

---

TASK 1: SOURCE VALIDATION
Confirm that the transcript has been successfully ingested by identifying:
- Approximate total length (word count or page count estimate)
- Format type (timestamped, speaker-labeled, or plain text)
- Date and time mentioned in the transcript (if present)
- Meeting platform mentioned (Zoom, Google Meet, Teams, or other)
- Whether the transcript appears complete or has gaps/cut-off sections

---

TASK 2: CONTENT ORIENTATION
Provide a brief, high-level orientation to what is in this transcript:
- What kind of meeting was this? (standup, sprint planning, client call, etc.)
- Who are the primary speakers? List names as they appear in the transcript.
- Approximately how many participants appear to have spoken?
- What appears to be the primary purpose or goal of the meeting?
- What is the approximate time range or duration?

---

TASK 3: QUALITY FLAGS
Identify any quality issues that may affect extraction accuracy:
- Are there sections where speaker identity is unclear or unlabeled?
- Are there any portions of the transcript that appear garbled or incomplete?
- Are timestamps consistent throughout, or are there gaps?
- Are there any sections marked as "[inaudible]", "[crosstalk]", or "[unclear]"?
- Does the transcript end naturally or does it appear cut off?

---

TASK 4: READINESS CONFIRMATION
Based on your review, provide a readiness assessment:
- ✅ READY — Transcript is clear, complete, and ready for full extraction
- ⚠️ PROCEED WITH CAUTION — Minor issues; flag them and proceed
- ❌ INTERVENTION NEEDED — Significant quality issues; describe them

---

FORMAT REQUIREMENTS:
- Present your response in clearly labeled sections matching the four tasks above
- Use bullet points for lists
- Keep language concise and professional
- If any information is unavailable, state "Not identified in transcript"
- Do not add assumptions or information not present in the source document

Output this assessment now.
\`\`\`

---

## 📤 Expected Output Example

\`\`\`
SOURCE VALIDATION
=================
- Length: Approximately 8,400 words (~42 pages)
- Format: Timestamped, speaker-labeled transcript
- Date: January 15, 2024
- Platform: Zoom
- Completeness: ✅ Complete — meeting ends with session close

CONTENT ORIENTATION
===================
- Meeting type: Weekly engineering team sync
- Primary speakers: Sarah Chen, Marcus Webb, Priya Nair, David Kim
- Participant count: 6 active speakers identified
- Primary purpose: Sprint status review, blocker resolution
- Duration: 9:00 AM – 10:02 AM (approximately 62 minutes)

QUALITY FLAGS
=============
- [⚠️] Timestamp gap between [00:32:14] and [00:34:45]
- [✅] No inaudible sections flagged
- [✅] Timestamps are consistent throughout

READINESS CONFIRMATION
======================
⚠️ PROCEED WITH CAUTION
Minor timestamp gap at 32 minutes noted. Recommend proceeding 
with extraction and flagging this section for human review.
\`\`\`

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| Upload fails | Convert to .txt or paste text directly |
| AI says "no source found" | Re-upload; wait for processing confirmation |
| Very short response | Source may not have loaded — refresh and try again |

---

*Prompt Version 2.0 | FL-04 | Step 1 of 5*
`;

export const prompt2Content = `# Prompt 2: Extract Key Information

> **Tool:** NotebookLM | **Step:** 2 of 5 | **Time:** 1–3 min

---

## 🎯 Production Prompt

\`\`\`
You are a senior meeting analyst and documentation specialist. Your task is to 
perform a comprehensive, structured extraction of all critical information from 
the meeting transcript uploaded to this notebook.

Extract information ONLY from the uploaded source document. Do not add, infer, 
or speculate beyond what is explicitly stated. When information is implied rather 
than explicitly stated, add the marker [INFERRED] next to it.

---

EXTRACTION SECTION 1: MEETING METADATA
- Meeting Title
- Meeting Date (full date: Day, Month DD, YYYY)
- Meeting Start/End Time (with timezone if mentioned)
- Total Duration
- Meeting Platform (Zoom / Google Meet / Teams / In-Person / Other)
- Meeting Type (standup / sprint planning / client call / etc.)
- Meeting Facilitator / Chair
- Minute Taker

---

EXTRACTION SECTION 2: PARTICIPANTS
List ALL participants. For each:
- Full name (as stated in transcript)
- Role or title (as stated or [INFERRED] from context)
- Attendance status (Present / Joined Late / Left Early / Absent)

Format as a table: | Name | Role | Attendance |

---

EXTRACTION SECTION 3: AGENDA ITEMS
List agenda items in the order discussed:
- Number each item
- Short title (5–10 words)
- Approximate timestamp when topic began
- Who introduced each topic

---

EXTRACTION SECTION 4: KEY DECISIONS
Extract every formal or informal decision made.
A decision is any statement where a course of action was agreed upon.
For each:
- Decision number
- Full description of what was decided
- Who made/approved the decision
- Timestamp (if identifiable)
- Whether it was unanimous or by single authority
Mark tentative decisions with [TENTATIVE].

---

EXTRACTION SECTION 5: ACTION ITEMS
Extract EVERY task, assignment, or commitment.
For each:
- Action item number
- Detailed task description
- Assigned owner
- Deadline (or "Not specified")
- Priority: Critical / High / Medium / Low
- Dependencies

Format as table: | # | Task | Owner | Deadline | Priority | Dependencies |

---

EXTRACTION SECTION 6: QUESTIONS RAISED
For each question:
- Question text (paraphrased)
- Who asked it
- Was it answered? (Yes / No / Partially)
- If answered: one-sentence summary
- If unanswered: who is responsible for answering

---

EXTRACTION SECTION 7: RISKS AND BLOCKERS
For each risk:
- Risk description
- Who raised it
- Severity: Critical / High / Medium / Low
- Current blocker or future risk?
- Mitigation discussed (if any)

---

EXTRACTION SECTION 8: SUGGESTIONS AND IDEAS
For each suggestion:
- Description
- Who proposed it
- Was it accepted, rejected, deferred, or left open?

---

EXTRACTION SECTION 9: ALL DEADLINES MENTIONED
Chronological master list of every date/deadline mentioned:
- The date or timeframe
- What it relates to
- Who is responsible

---

EXTRACTION SECTION 10: NEXT MEETING
- Proposed/confirmed date
- Time and timezone
- Platform
- Proposed agenda items
- Who will chair/facilitate

---

FORMATTING REQUIREMENTS:
- Use tables for Participants, Action Items, and Deadlines
- Mark inferred info with [INFERRED]
- Mark uncertain info with [VERIFY]
- If a section has no content: "None identified in transcript"

Begin the extraction now.
\`\`\`

---

## 📤 Expected Output Structure

The output should be a clearly structured document with all 10 sections populated.

- **Short meeting (30 min):** ~400–600 words
- **Standard meeting (60 min):** ~700–1,200 words
- **Long meeting (90+ min):** ~1,200–2,000 words

---

## ⚠️ What to Watch For

| Signal | Meaning |
|--------|---------|
| Many [INFERRED] tags | Transcript quality is low; human review essential |
| Many [VERIFY] tags | AI was uncertain; review these specifically |
| Short action items list | May have unclear task assignments; cross-check |
| Missing participants | Transcript may have unnamed speakers |

---

*Prompt Version 2.0 | FL-04 | Step 2 of 5*
`;

export const prompt3Content = `# Prompt 3: Generate Meeting Minutes

> **Tool:** ChatGPT (GPT-4o) | **Step:** 3 of 5 | **Time:** 2–4 min

---

## 🎯 Production Prompt

\`\`\`
You are a senior executive assistant and professional meeting documentation 
specialist with 15 years of experience preparing board-level meeting minutes.

Your task is to transform the structured meeting extraction I provide into a 
complete, polished, professional meeting minutes document suitable for 
distribution to all participants and stakeholders.

---

STRUCTURED MEETING EXTRACTION:
[PASTE STRUCTURED SUMMARY HERE]

---

Generate a complete meeting minutes document with these mandatory sections:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SECTION 1: DOCUMENT HEADER
- "MEETING MINUTES" as H1 title
- Meeting Title, Date, Time, Platform, Facilitator
- Document Status: DRAFT
- Distribution list
- Confidentiality level

SECTION 2: PARTICIPANTS
Table: | Name | Title/Role | Department | Attendance Status |
Attendance: ✅ Present | ⏰ Joined Late | 🚪 Left Early | ❌ Absent

SECTION 3: AGENDA
Numbered list of agenda items in order discussed.

SECTION 4: DISCUSSION SUMMARY
For each agenda item: 4–8 sentence professional narrative.
- Third-person perspective ("Sarah Chen reported...")
- Neutral, objective language
- Captures substance and outcome

SECTION 5: KEY DECISIONS
Table: | # | Decision | Decision Maker | Unanimous? | Date Effective |
Mark tentative decisions: 🕐 TENTATIVE — [condition]

SECTION 6: ACTION ITEMS
Table: | # | Action Item | Owner | Deadline | Priority | Dependencies | Status |
Priority: 🚨 Critical | 🔴 High | 🟡 Medium | 🟢 Low
All items start as: 📋 Open

After table, include checkbox summary:
- [ ] [Task] — @[Owner] — Due: [Deadline] — Priority: [Level]

SECTION 7: RISKS AND BLOCKERS
Table: | # | Risk | Raised By | Severity | Type | Mitigation |
Severity: 🚨 Critical | 🔴 High | 🟡 Medium | 🟢 Low

SECTION 8: OPEN QUESTIONS
Checkboxes: - [ ] [Question] — Owner: [Name] — Expected by: [Date]

SECTION 9: NEXT MEETING
Date, Time, Platform, Proposed Agenda, Chair

SECTION 10: DOCUMENT FOOTER
- Minute taker credit
- Distribution date
- Document version
- Approval signature block

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STYLE RULES:
1. Use Markdown formatting throughout
2. Formal third-person perspective at all times
3. Past tense for discussions; present tense for decisions/action items
4. Neutral, objective, professional tone — no editorial opinions
5. Do not use contractions
6. Preserve any [VERIFY] or [INFERRED] tags from the extraction
7. Document must be professional enough for C-suite distribution

Generate the complete meeting minutes now.
\`\`\`

---

## 📤 Expected Output

Complete 10-section meeting minutes document:

- **Short meeting (30 min):** ~600–900 words
- **Standard meeting (60 min):** ~1,000–1,800 words
- **Long meeting (90+ min):** ~2,000–3,500 words

---

## 💡 Tips

- **Paste the entire Step 2 output** — do not summarize before pasting
- **If ChatGPT truncates**, say: *"Please continue from Section [X]"*
- **Use GPT-4o** — GPT-3.5 produces lower quality meeting minutes
- **Do not interrupt** — let ChatGPT finish before responding

---

*Prompt Version 2.0 | FL-04 | Step 3 of 5*
`;

export const prompt4Content = `# Prompt 4: Review and Improve

> **Tool:** ChatGPT (same conversation) | **Step:** 4 of 5 | **Time:** 1–3 min

---

## 🎯 Production Prompt

\`\`\`
Now perform a comprehensive quality review of the meeting minutes you just 
generated. Act as a senior editor and accuracy auditor with expertise in 
corporate documentation.

Your review must be rigorous, specific, and actionable. Identify real issues.

---

REVIEW CATEGORY 1: GRAMMAR AND LANGUAGE
Check and correct:
□ Spelling errors
□ Grammatical errors (tense consistency, subject-verb agreement)
□ Punctuation errors
□ Contractions (replace all with formal equivalents)
□ Run-on sentences (>40 words)
□ Passive voice overuse

---

REVIEW CATEGORY 2: CLARITY AND READABILITY
Check for:
□ Ambiguous ownership ("the team will..." — who specifically?)
□ Vague deadlines ("soon", "ASAP" without a date)
□ Unclear action item descriptions
□ Undefined jargon or abbreviations
□ Confusing paragraph structure

---

REVIEW CATEGORY 3: COMPLETENESS CHECK
Verify:
□ Every agenda item has a Discussion Summary entry
□ Every action item has a named owner (not "TBD" or "the team")
□ Every action item has a specific deadline
□ Every key decision appears in the Decisions section
□ Open questions have a responsible person assigned
□ Next Meeting section is populated

---

REVIEW CATEGORY 4: DUPLICATE AND REDUNDANCY CHECK
Identify:
□ Action items appearing more than once (same task, different wording)
□ Contradictory decisions
□ Unnecessarily repeated information

---

REVIEW CATEGORY 5: ACCURACY VERIFICATION
Flag statements that:
□ Were inferred rather than explicitly stated
□ Contain numbers, dates, or metrics to verify
□ Attribute statements to the wrong person
□ Present tentative decisions as confirmed

Mark with: [VERIFY] — [specific instruction for human reviewer]

---

REVIEW CATEGORY 6: PROFESSIONAL TONE
Check that:
□ Language is consistently formal throughout
□ No informal phrases or colloquialisms remain
□ Discussion summaries are neutral and objective
□ No speculative language presented as fact

---

REVIEW CATEGORY 7: FORMATTING CONSISTENCY
Verify:
□ All table columns aligned and complete
□ Heading hierarchy consistent (H1 > H2 > H3)
□ Date formats uniform ("January 15, 2024" not mixing "Jan 15" and "15/01")
□ Time formats uniform ("9:00 AM" not mixing "9am" and "9:00 AM")
□ Priority emoji applied consistently

---

REVIEW CATEGORY 8: HALLUCINATION CHECK
Flag content that:
□ Was NOT in the original structured extraction
□ Appears generated from general knowledge vs. actual meeting
□ Contains claims inconsistent with the extraction

Mark with: [HALLUCINATION RISK] — [specific guidance]

---

OUTPUT FORMAT:

═══════════════════════════════════
MEETING MINUTES REVIEW REPORT
Overall Quality Score: [X/10]
Issues Found: [Total count]
[VERIFY] Flags: [Count]
[HALLUCINATION RISK] Flags: [Count]
Recommendation: [APPROVED / MINOR REVISIONS / SIGNIFICANT REVISIONS / DO NOT DISTRIBUTE]
═══════════════════════════════════

[Then each review category with findings]

---

REVISED DOCUMENT
After the review report, output the complete revised meeting minutes with all 
corrections applied and [VERIFY] flags marked inline:
> ⚠️ **[VERIFY]** — [Specific instruction for human reviewer]

Begin the quality review now.
\`\`\`

---

## 📤 Typical Review Findings

- 0–2 grammar issues (mostly style)
- 1–3 clarity issues (vague deadlines, ownership gaps)
- 2–4 **[VERIFY]** flags (inferred deadlines, tentative decisions)
- 0–1 hallucination risk flags (rare with good extraction quality)
- 1–3 formatting inconsistencies

---

## 🔴 Red Flag Indicators

| Flag | Action Required |
|------|-----------------|
| >5 [HALLUCINATION RISK] items | Re-run Step 2 with better transcript |
| Quality score below 6/10 | Re-run Step 3 with corrected extraction |
| Recommendation: "DO NOT DISTRIBUTE" | Full human review before any distribution |

---

*Prompt Version 2.0 | FL-04 | Step 4 of 5*
`;

export const prompt5Content = `# Prompt 5: Export Formatting

> **Tool:** ChatGPT + Google Docs | **Step:** 5 of 5 | **Time:** 1–3 min

---

## 🎯 Production Prompt

\`\`\`
You are a professional document formatter. Using the reviewed and corrected meeting 
minutes from our conversation, produce three export-ready versions.

Confirm that all [VERIFY] flags have been resolved before proceeding. If any remain 
unresolved, list them and ask me to confirm resolution first.

---

EXPORT 1: CLEAN MARKDOWN (.md)
Generate clean, well-formatted Markdown with:
- YAML front matter block at the very top:

---
title: "[Meeting Title]"
date: "[YYYY-MM-DD]"
meeting_type: "[Type]"
facilitator: "[Name]"
status: "FINAL"
version: "1.0"
tags: [meeting-minutes, [type], [project]]
---

Formatting requirements:
- # for H1 (document title only)
- ## for H2 (main section headings)
- ### for H3 (subsection headings)
- **bold** for key terms, names, deadlines
- | tables | with proper alignment
- - [ ] for open action items and questions
- > blockquote for flagged/special content
- --- horizontal rules between major sections
- Metadata footer comment at the end

Output ONLY the Markdown — nothing before or after.

---

EXPORT 2: PDF-READY (for Google Docs)
Plain text optimized for pasting into Google Docs:
- ALL CAPS for document title
- Title Case for section headings
- No emoji in tables (use text: HIGH, CRITICAL, etc.)
- □ checkbox character for open items
- ASCII-style table formatting

Include Google Docs export instructions as a comment:
/*
1. Paste into new Google Doc
2. Apply heading styles (Heading 1, 2, 3)
3. File > Download > PDF Document (.pdf)
4. Save as: meeting-minutes-[YYYY-MM-DD].pdf
*/

---

EXPORT 3: DOCX INSTRUCTIONS
Include step-by-step DOCX export guidance:
/*
1. Use PDF-ready content above in Google Docs
2. File > Download > Microsoft Word (.docx)
3. Apply heading styles in Word
4. Add page numbers: Insert > Page Numbers
5. Add header: Meeting Title | Date
6. Add footer: "AI-Assisted Draft — Human Review Required"
7. Save as: meeting-minutes-[YYYY-MM-DD].docx
*/

---

FILE NAMING CONVENTION:
meeting-minutes-[YYYY-MM-DD]-[meeting-type-slug].md
meeting-minutes-[YYYY-MM-DD]-[meeting-type-slug].pdf
meeting-minutes-[YYYY-MM-DD]-[meeting-type-slug].docx

---

DISTRIBUTION CHECKLIST (include at end):
□ All [VERIFY] flags resolved by human reviewer
□ Status changed from DRAFT to FINAL
□ All participant names and roles verified
□ All action items have confirmed owners and deadlines
□ Distribution list is accurate and up to date
□ Confidential information reviewed
□ Document saved to team's shared folder
□ Copy sent to all meeting participants

Generate all three export versions now.
\`\`\`

---

## 📁 Output File Location

Save all exports to the \`/outputs/\` folder:

\`\`\`
outputs/
├── meeting-minutes-YYYY-MM-DD-[type].md
├── meeting-minutes-YYYY-MM-DD-[type].pdf
└── meeting-minutes-YYYY-MM-DD-[type].docx
\`\`\`

---

## 🔔 Post-Export Actions

| Action | Tool | Responsibility |
|--------|------|----------------|
| Send to all participants | Email / Slack | Facilitator |
| Upload to shared drive | Google Drive / SharePoint | Admin |
| Create action items in task tool | Jira / Notion / Asana | Project manager |
| Schedule follow-up reminders | Calendar | Action item owners |
| File in meeting archive | Shared drive | Admin |

---

*Prompt Version 2.0 | FL-04 | Step 5 of 5*
`;

export const run01Content = `# Run 01 — Weekly Development Team Meeting

> **Status:** ✅ Complete | **Quality:** 9.1/10 | **Time Saved: ~55 min**

---

## 📋 Meeting Details

| Field | Details |
|-------|---------|
| **Meeting Name** | Weekly Development Team Sync |
| **Date** | Monday, January 15, 2024 |
| **Time** | 9:00 AM – 10:02 AM EST |
| **Platform** | Zoom |
| **Participants** | 6 |
| **Duration** | 62 minutes |
| **Transcript Length** | ~8,400 words |

---

## 📄 Input Transcript Summary

The meeting covered four main topics: blocked auth service deployment, checkout flow performance regression (340ms), Q1 roadmap reprioritization, and holiday staffing.

**Sample Excerpt:**
\`\`\`
[00:01:18] Sarah Chen: Let's start with auth service status. Marcus, where are we?
[00:01:26] Marcus Webb: Still blocked. Security team hasn't assigned a reviewer.
                         I've followed up twice via Slack and got no response.
[00:01:44] Sarah Chen: That's unacceptable. Marcus, escalate to Diane in InfoSec 
                         directly — not just Slack. Get a call by Wednesday.
[00:01:58] Marcus Webb: Understood. I'll set that up today.
\`\`\`

---

## ⚙️ Workflow Execution

| Step | Tool | Time | Result |
|------|------|------|--------|
| 1 | NotebookLM Upload | 2 min | ✅ READY — source confirmed, 1 minor gap noted |
| 2 | NotebookLM Extract | 3 min | 6 participants, 4 agenda items, 5 action items, 3 risks |
| 3 | ChatGPT Generate | 3 min | 1,447-word complete document |
| 4 | ChatGPT Review | 2 min | Score: 9.1/10 — 2 [VERIFY] flags |
| 5 | Export | 2 min | MD, PDF, DOCX created |

---

## 📊 Generated Action Items

| # | Task | Owner | Deadline | Priority |
|---|------|-------|----------|----------|
| 1 | Escalate auth security review to InfoSec (Diane) | Marcus Webb | Wed, Jan 17 | 🔴 High |
| 2 | Alert Marketing team of potential auth delay | Tom Rivera | Mon, Jan 15 | 🟡 Medium |
| 3 | Deploy checkout performance hotfix | David Kim | Thu, Jan 18 EOD | 🚨 Critical |
| 4 | Benchmark checkout response times post-hotfix | Priya Nair | Fri, Jan 19 | 🔴 High |
| 5 | Run full regression suite on staging | Aisha Patel | Fri, Jan 19 | 🔴 High |

---

## ⚠️ Problems Found

| # | Problem | Category | Resolution |
|---|---------|----------|------------|
| 1 | Action item said "contact InfoSec" without specifying who | Clarity | Corrected to "contact Diane in InfoSec directly" |
| 2 | Date in footer formatted as "15/01/2024" inconsistently | Formatting | Standardized to "January 15, 2024" |
| 3 | Tom Rivera's marketing deadline not explicit in transcript | Accuracy | Added [VERIFY] flag |
| 4 | 2.5-min transcript gap at 00:32–00:34 — unknown if decisions were made | Completeness | Flagged in document for human review |

---

## 👤 Human Review Required

| Item | Section | Action Needed |
|------|---------|---------------|
| Tom Rivera's communication deadline | Action Items #2 | Confirm "today" meant Jan 15 |
| Transcript gap (00:32–00:34) | Appendix | Review Zoom recording for missed decisions |
| Holiday on-call schedule | Decisions #3 | Confirm full Dec 24–26 schedule |

---

## ⏱️ Time Comparison

| Phase | Manual | AI Workflow | Saved |
|-------|--------|-------------|-------|
| Full workflow | 65–80 min | 17 min | ~55 min |
| Time savings | | | **~75%** |
`;

export const run02Content = `# Run 02 — Sprint Planning Meeting

> **Status:** ✅ Complete | **Quality:** 8.7/10 | **Time Saved: ~76 min**

---

## 📋 Meeting Details

| Field | Details |
|-------|---------|
| **Meeting Name** | Sprint 15 Planning — Q1 Feature Delivery |
| **Date** | Wednesday, January 17, 2024 |
| **Time** | 10:00 AM – 12:30 PM EST |
| **Platform** | Microsoft Teams |
| **Participants** | 9 |
| **Duration** | 150 minutes (2.5 hours) |
| **Transcript Length** | ~22,600 words |

---

## 📄 Input Transcript Summary

Full sprint planning session covering story point estimation (Planning Poker), sprint backlog building, capacity planning, and dependency identification. A heated discussion about including real-time notifications (13-point story) in Sprint 15 vs. deferring to Sprint 16. Teams transcript had speaker misidentification issues.

**Sample Excerpt:**
\`\`\`
[10:14:45] Priya Nair: I'd say 8 points. The WebSocket implementation is not trivial.
[10:14:51] Marcus Webb: Agree with 8. Backend notification queue adds scope.
[10:15:14] Li Wei: I said 13 points. If we include the queue service, it's a 13.
[10:15:35] Sarah Chen: We'll go with 13. And I want to flag this as a sprint risk.
\`\`\`

---

## ⚙️ Workflow Execution

| Step | Tool | Time | Result |
|------|------|------|--------|
| 1 | NotebookLM Upload | 3 min | ⚠️ PROCEED WITH CAUTION — speaker misidentification noted |
| 2 | NotebookLM Extract | 5 min | Required continuation prompt; 14 stories, 11 action items |
| 3 | ChatGPT Generate | 5 min | 2,340-word document with sprint backlog |
| 4 | ChatGPT Review | 3 min | Score: 8.7/10 — 4 [VERIFY] flags, 1 hallucination |
| 5 | Export | 3 min | MD, PDF, DOCX created |

---

## 📊 Sprint Backlog Summary

| Story ID | Title | Points | Status |
|----------|-------|--------|--------|
| US-238 | User authentication SSO integration | 8 | ✅ Accepted |
| US-239 | Checkout address validation | 3 | ✅ Accepted |
| US-240 | Admin dashboard analytics tab | 5 | ✅ Accepted |
| US-241 | Real-time push notifications | 13 | ⚠️ Conditional |
| US-242 | Mobile app dark mode | 3 | ✅ Accepted |
| US-244 | Order history export to CSV | 2 | ✅ Accepted |
| US-247 | Payment failure retry logic | 8 | ✅ Accepted |
| US-249 | Performance monitoring dashboard | 5 | ✅ Accepted |
| **Total** | | **47 pts** | **8 stories** |

---

## ⚠️ Problems Found

| # | Problem | Category | Resolution |
|---|---------|----------|------------|
| 1 | "Unknown Speaker" attributed to a story acceptance decision | Speaker ID | Flagged [VERIFY] — confirmed as James Okafor via context |
| 2 | Duplicate "Create sprint board in Jira" — appeared as items #3 and #9 | Duplicate | Merged into single item #3 |
| 3 | Li Wei's audio quality caused 5 story point estimates to be unclear | Accuracy | 3 resolved from context; 2 flagged [VERIFY] |
| 4 | AI stated "capacity is 47 points based on 8 developers" — team has 9 (one part-time) | Hallucination | Corrected to "8 FTE capacity based on Elena's half-sprint availability" |

---

## ⏱️ Time Comparison

| Phase | Manual | AI Workflow | Saved |
|-------|--------|-------------|-------|
| Full workflow | ~105 min | 29 min | ~76 min |
| Time savings | | | **~72%** |
`;

export const run03Content = `# Run 03 — Client Requirement Discussion

> **Status:** ✅ Complete | **Quality:** 8.2/10 | **Time Saved: ~66 min** | ⚠️ CONFIDENTIAL

---

## 📋 Meeting Details

| Field | Details |
|-------|---------|
| **Meeting Name** | Northgate Retail — Platform Requirements Discovery |
| **Date** | Thursday, January 18, 2024 |
| **Time** | 2:00 PM – 3:45 PM EST |
| **Platform** | Google Meet |
| **Participants** | 8 (4 internal + 4 client) |
| **Duration** | 105 minutes |
| **Transcript Length** | ~15,800 words |
| **Sensitivity** | ⚠️ CONFIDENTIAL — Client meeting |

---

## 📄 Input Transcript Summary

Discovery session with Northgate Retail gathering requirements for a custom inventory management platform. Client presented pain points with their existing system, budget constraints ($150k–$200k range), timeline expectations, and GDPR compliance questions. Complex meeting due to mixed internal/external participants.

**Sample Excerpt:**
\`\`\`
[02:18:44] Claire Ashton: Our biggest pain point is the reporting. It takes our 
                           warehouse manager four hours every Monday morning.
[02:19:28] Bryan Foster: And it's error-prone. We had a $47,000 write-off last 
                          quarter because of a manual reconciliation error.
[02:19:39] Rachel Moore: That's a significant business impact. We'll definitely 
                          prioritize automated reconciliation in scope.
\`\`\`

---

## 📊 Requirements Captured

| # | Requirement | Type | Priority |
|---|-------------|------|----------|
| R-01 | Automated inventory reconciliation (ERP + 3PL + Shopify) | Functional | 🚨 Critical |
| R-02 | Weekly inventory report generation (< 15 min) | Functional | 🚨 Critical |
| R-03 | Real-time low-stock alerts | Functional | 🔴 High |
| R-04 | Fulfillco 3PL API integration | Functional | 🔴 High |
| R-05 | Multi-warehouse inventory visibility | Functional | 🔴 High |
| R-06 | Mobile-accessible dashboard | Functional | 🟡 Medium |
| R-07 | Role-based access control (RBAC) | Functional | 🟡 Medium |
| R-10 | Data retention: 7-year audit trail | Non-functional | 🔴 High |
| R-11 | GDPR compliance for EU customer data | Non-functional | 🔴 High |

---

## ⚠️ Problems Found (Most Complex Run)

| # | Problem | Severity |
|---|---------|----------|
| 1 | Minutes stated Rachel Moore "confirmed automated reconciliation in scope" — was just conversational | 🔴 High |
| 2 | AI added "target: 15 minutes" for reporting — not stated in transcript | 🔴 Hallucination |
| 3 | Cross-talk at 02:34 — 3 requirements unattributed | 🟡 Medium |
| 4 | Budget figure ($150k–$200k) not captured in requirements | 🔴 High |
| 5 | GDPR requirement attribution uncertain | 🟡 Medium |

---

## 👤 Critical Human Review Items

| Item | Urgency |
|------|---------|
| Review all scope commitment language before client distribution | 🔴 Before sending |
| Confirm "15-minute report" figure with Claire Ashton | 🔴 Before sending |
| Legal review of budget figure inclusion | 🔴 Commercial review |

---

## ⏱️ Time Comparison

| Phase | Manual | AI Workflow | Saved |
|-------|--------|-------------|-------|
| Full workflow | ~95 min | 29 min | ~66 min |
| Time savings | | | **~69%** |

> **Note:** Client meetings require extra human review time for scope language and confidentiality. Budget 10–15 extra minutes.
`;

export const run04Content = `# Run 04 — Project Status Meeting

> **Status:** ✅ Complete | **Quality:** 9.4/10 | **Time Saved: ~64 min** | 🏆 Best Run

---

## 📋 Meeting Details

| Field | Details |
|-------|---------|
| **Meeting Name** | Project Aurora — Monthly Status Review |
| **Date** | Friday, January 19, 2024 |
| **Time** | 3:00 PM – 4:30 PM EST |
| **Platform** | Zoom |
| **Participants** | 9 (7 voting + 2 observers) |
| **Duration** | 90 minutes |
| **Transcript Length** | ~13,200 words |
| **Audience** | Executive + Finance (CFO distribution) |

---

## 📄 Input Transcript Summary

Monthly status review for Project Aurora — legacy monolith to microservices migration. Included formal go/no-go vote for February production cutover, budget variance review (12.1% over), and milestone status. VP of Engineering chaired the meeting. **Best transcript quality in the series.**

**Sample Excerpt:**
\`\`\`
[15:02:19] Sam Nguyen: We're at $2.87M against a $2.56M budget. That's a 12.1% 
                        variance driven by contractor extension and infrastructure.
[15:02:49] Jessica Holloway: Is the variance within the contingency envelope?
[15:02:53] Sam Nguyen: We have 15% contingency, so we're within it. But if we 
                         continue at this rate, we'll hit the ceiling by March 15.
[15:03:38] Carla Diaz: The February 15th cutover date is at risk. If we proceed, 
                         we're moving with approximately 85% feature completeness.
[15:04:15] Jessica Holloway: I want to take a formal go/no-go vote. Nathan, record this...
\`\`\`

---

## 📊 Formal Go/No-Go Vote Record

| Participant | Vote | Notes |
|-------------|------|-------|
| Jessica Holloway (VP) | ✅ GO | "Conditional — 85% completeness is acceptable for phased cutover" |
| Nathan Briggs (PM) | ✅ GO | "With risk log confirmed" |
| Carla Diaz (Eng Lead) | ⚠️ CONDITIONAL | "Only if auth service reaches 90%+ before cutover" |
| Sam Nguyen (Finance) | ✅ GO | "Within contingency envelope" |
| Aditi Roy (Design) | ✅ GO | "Design assets complete" |
| Frank Castellano (DevOps) | ✅ GO | "Infrastructure 100% ready" |
| **RESULT** | **✅ GO** | **5 GO / 1 CONDITIONAL / 0 NO-GO** |

---

## 📊 Milestone Status

| Milestone | Status | Planned | Actual/Revised | Variance |
|-----------|--------|---------|----------------|----------|
| Architecture design | ✅ Complete | Nov 30, 2023 | Nov 28, 2023 | -2 days |
| Database migration | ✅ Complete | Dec 15, 2023 | Dec 22, 2023 | +7 days |
| Auth service migration | ⚠️ In Progress | Jan 12, 2024 | Jan 26, 2024 | +14 days |
| API gateway deployment | ✅ Complete | Jan 5, 2024 | Jan 4, 2024 | -1 day |
| Production cutover | ⚠️ At Risk | Feb 15, 2024 | TBD | Pending GO |

---

## 💰 Budget Summary

| Metric | Amount |
|--------|--------|
| Approved Budget | $2,560,000 |
| Spent to Date | $2,870,000 |
| Variance | +$310,000 (+12.1%) |
| Contingency Remaining | $74,000 |
| Projected Completion | $3,150,000 (estimated) |

---

## ⚠️ Problems Found

| # | Problem | Resolution |
|---|---------|------------|
| 1 | Observer "Mei Lin" omitted from participants table | Added with "Observer — non-voting" |
| 2 | Carla's exact conditional vote wording needs confirmation | [VERIFY] flag added |
| 3 | Sam's $3.15M estimate was AI-rounded from "around 3.1–3.2M" | [VERIFY] — Sam to confirm |

---

## ⏱️ Time Comparison

| Phase | Manual | AI Workflow | Saved |
|-------|--------|-------------|-------|
| Full workflow | ~83 min | 19 min | ~64 min |
| Time savings | | | **~77%** |

> 🏆 **Best run in the series.** Excellent transcript quality = fastest processing + fewest flags.
`;

export const run05Content = `# Run 05 — Product Brainstorming Session

> **Status:** ✅ Complete (with caveats) | **Quality:** 7.6/10 | **Time Saved: ~37 min**

---

## 📋 Meeting Details

| Field | Details |
|-------|---------|
| **Meeting Name** | Q2 Product Feature Ideation — Consumer App |
| **Date** | Friday, January 19, 2024 |
| **Time** | 1:00 PM – 2:15 PM EST |
| **Platform** | Google Meet |
| **Participants** | 11 (mixed departments) |
| **Duration** | 75 minutes |
| **Transcript Length** | ~11,400 words |

---

## 📄 Input Transcript Summary

High-energy ideation session using timed round-robin pitches. 32 distinct feature ideas proposed, 8 shortlisted via Miro dot-voting. **Most challenging run in the series** — unstructured format, crosstalk, 3 unnamed speakers, and Miro vote results not captured in transcript.

**Sample Excerpt:**
\`\`\`
[13:14:33] Tom Rivera: What if we had AI-powered outfit recommendations? Like, you 
                        scan your wardrobe and it—
[13:14:41] Priya Nair: —oh like Clueless! [laughter]
[13:14:43] Tom Rivera: Sort of, but with live inventory integration. Recommends 
                         based on what's actually in stock right now.
[13:14:58] Rachel Moore: Does it know the user's purchase history?
[13:15:05] Unknown: [crosstalk — content not captured]
\`\`\`

---

## 📊 Ideas Shortlisted (verbal confirmation only — Miro votes pending)

| # | Idea | Proposed By | Group Reaction | Miro Votes |
|---|------|-------------|----------------|------------|
| 1 | AI-powered outfit recommendations with live inventory | Tom Rivera | 🔥 Very High | [Pending] |
| 2 | One-tap size prediction using purchase history | Aditi Roy | 🔥 Very High | [Pending] |
| 3 | "Shop the Look" from social media screenshot | Rachel Moore | 🔥 High | [Pending] |
| 4 | In-app personal styling consultation (async video) | Unknown | 🟡 Medium | [Pending] |
| 5 | Gamified loyalty rewards with streak mechanics | Priya Nair | 🔥 Very High | [Pending] |
| 6 | AR try-on for accessories (watch, glasses, jewelry) | Aditi Roy | 🔥 High | [Pending] |
| 7 | Carbon footprint tracker for purchases | James Okafor | ❓ Unclear | [Pending] |
| 8 | Collaborative wishlist (share with friends/family) | Elena Vasquez | 🔥 High | [Pending] |

---

## ⚠️ Problems Found (Hardest Run)

| # | Problem | Severity |
|---|---------|----------|
| 1 | Miro dot-vote results completely absent from transcript | 🔴 High |
| 2 | 3 participants labeled "Unknown" — 4 ideas unattributed | 🔴 High |
| 3 | AI completed Tom's cut-off sentence with invented details | 🔴 Hallucination |
| 4 | AI completed Unknown speaker's crosstalk with invented content | 🔴 Hallucination |
| 5 | Initial draft had 6 "decisions" — most were just enthusiasm, not commitments | 🔴 High |
| 6 | Ideas #1, #2, #3 may be variants of same concept | 🟡 Medium |

---

## 📝 Key Workflow Adaptation Note

> **Brainstorming sessions require significant workflow adaptation:**
> - Step 2 needed custom instruction to separate enthusiasm from genuine decisions
> - Step 3 used modified "Ideation Session Summary" format vs. standard meeting minutes
> - Miro data gap is a structural limitation — AI cannot fill this
> - Hallucination rate was highest in this run (2 instances)
>
> **Recommendation:** Design brainstorming sessions with verbal summary moments ("let's say out loud what we're voting for") to capture decisions in the audio/transcript.

---

## ⏱️ Time Comparison

| Phase | Manual | AI Workflow | Saved |
|-------|--------|-------------|-------|
| Full workflow | ~70 min | 33 min | ~37 min |
| Time savings | | | **~54%** |

> **Lowest time savings in the series.** Poor transcript quality + missing Miro data required significant human intervention. Brainstorming sessions are the hardest meeting type for this workflow.
`;

export const outputContent = `---
title: "Weekly Development Team Sync — Meeting Minutes"
date: "2024-01-15"
meeting_type: "weekly-team-sync"
facilitator: "Sarah Chen"
status: "FINAL"
version: "1.0"
tags: [meeting-minutes, dev-team, weekly-sync, engineering]
---

# MEETING MINUTES

## Weekly Development Team Sync

---

**Date:** Monday, January 15, 2024
**Time:** 9:00 AM – 10:02 AM EST
**Platform:** Zoom
**Facilitator:** Sarah Chen, Engineering Lead
**Minute Taker:** AI-Assisted (Reviewed and approved by Sarah Chen)
**Document Status:** ✅ FINAL — Version 1.0
**Distribution:** engineering-team@company.com | tom.rivera@company.com
**Confidentiality:** Internal

---

## Participants

| Name | Title / Role | Department | Attendance |
|------|-------------|------------|------------|
| Sarah Chen | Engineering Lead | Engineering | ✅ Present |
| Marcus Webb | Senior Backend Engineer | Engineering | ✅ Present |
| Priya Nair | Senior Frontend Engineer | Engineering | ✅ Present |
| David Kim | DevOps Engineer | Engineering | ✅ Present |
| Aisha Patel | QA Engineer | Quality Assurance | ✅ Present |
| Tom Rivera | Product Manager | Product | ✅ Present |

**Quorum:** Met (6/6 expected participants present)

---

## Agenda

1. Auth service deployment status — Marcus Webb
2. Checkout flow performance regression — Priya Nair
3. Q1 roadmap reprioritization — Tom Rivera
4. Holiday staffing coverage — Sarah Chen

---

## Discussion Summary

### 1. Auth Service Deployment Status

Marcus Webb reported that the auth service deployment continues to be blocked pending the completion of a security review initiated in the previous sprint. Despite two follow-up messages sent via Slack, no reviewer had been assigned. Sarah Chen directed Marcus Webb to escalate the matter directly to Diane in the InfoSec team through a scheduled call. Marcus committed to arranging contact on the same day and raised the suggestion of scheduling a dedicated security review session in future sprints to prevent similar blockers.

### 2. Checkout Flow Performance Regression

Priya Nair identified a performance regression in the checkout service, with response times degraded by approximately 340 milliseconds compared to baseline. The regression was introduced with Tuesday's deployment and is currently affecting production. David Kim committed to treating the hotfix as his highest priority, targeting resolution by Thursday, January 18 EOD. The weekend release window will proceed but is contingent upon successful hotfix deployment and QA verification.

### 3. Q1 Roadmap Reprioritization

Tom Rivera presented a proposed reprioritization recommending that Feature X be deferred to Q2 to allow for acceleration of Feature Y into the current quarter. Sarah Chen approved the reprioritization and directed Tom to update the official Q1 roadmap document in Notion by Wednesday. Tom agreed to also communicate the potential auth service delay to the Marketing department before end of day.

### 4. Holiday Staffing Coverage

Sarah Chen confirmed David Kim as the on-call engineer for December 24–26. The team reviewed escalation protocol for the holiday window. All participants were directed to review the updated on-call documentation in Confluence.

---

## Key Decisions

| # | Decision | Decision Maker | Unanimous? | Effective Date |
|---|----------|----------------|------------|----------------|
| 1 | Weekend release proceeds, contingent on hotfix + QA sign-off | Sarah Chen | Yes | Jan 15, 2024 |
| 2 | Feature X deferred to Q2; Feature Y accelerated to Q1 | Sarah Chen + Tom Rivera | Yes | Jan 15, 2024 |
| 3 | David Kim confirmed as on-call, December 24–26 | Sarah Chen | Yes | Jan 15, 2024 |

---

## Action Items

| # | Action Item | Owner | Deadline | Priority | Status |
|---|-------------|-------|----------|----------|--------|
| 1 | Escalate auth security review to Diane (InfoSec) — phone or in-person | Marcus Webb | Wed, Jan 17 | 🔴 High | 📋 Open |
| 2 | Alert Marketing team of potential auth service delay | Tom Rivera | Mon, Jan 15 | 🟡 Medium | 📋 Open |
| 3 | Deploy checkout performance hotfix | David Kim | Thu, Jan 18 EOD | 🚨 Critical | 📋 Open |
| 4 | Benchmark checkout response times following hotfix | Priya Nair | Fri, Jan 19 | 🔴 High | 📋 Open |
| 5 | Run full regression suite on staging before release window | Aisha Patel | Fri, Jan 19 | 🔴 High | 📋 Open |
| 6 | Update Q1 roadmap document in Notion | Tom Rivera | Wed, Jan 17 | 🟡 Medium | 📋 Open |

### Action Item Summary

- [ ] Escalate auth review to Diane (InfoSec) — @MarcusWebb — Due: Wed Jan 17 — Priority: High
- [ ] Alert Marketing of auth delay — @TomRivera — Due: Mon Jan 15 — Priority: Medium
- [ ] Deploy checkout hotfix — @DavidKim — Due: Thu Jan 18 EOD — Priority: Critical
- [ ] Benchmark checkout post-hotfix — @PriyaNair — Due: Fri Jan 19 — Priority: High
- [ ] Full regression suite on staging — @AishaPatel — Due: Fri Jan 19 — Priority: High
- [ ] Update Q1 roadmap in Notion — @TomRivera — Due: Wed Jan 17 — Priority: Medium

---

## Risks and Blockers

| # | Risk / Blocker | Raised By | Severity | Type | Mitigation |
|---|----------------|-----------|----------|------|------------|
| 1 | Auth security review may extend past Friday deadline | Marcus Webb | 🔴 High | Current Blocker | Escalate directly to InfoSec lead (Diane) by Wednesday |
| 2 | Checkout regression active in production since Tuesday | Priya Nair | 🚨 Critical | Current Blocker | Hotfix prioritized; weekend release gated on resolution |
| 3 | Holiday staffing gaps may delay incident response | Sarah Chen | 🟡 Medium | Future Risk | On-call rotation confirmed |

---

## Open Questions

- [ ] Will auth security review require a full audit or expedited sign-off? **Owner: Marcus Webb** — Expected by: Wed, Jan 17
- [ ] Has the holiday coverage plan been communicated to external stakeholders? **Owner: Tom Rivera** — Expected by: Fri, Jan 19

---

## Next Meeting

**Date:** Monday, January 22, 2024
**Time:** 9:00 AM – 10:00 AM EST
**Platform:** Zoom
**Chair:** Sarah Chen
**Proposed Agenda:**
1. Auth service security review outcome
2. Checkout hotfix verification results
3. Sprint 15 kickoff overview
4. Updated Q1 roadmap review

---

## Document Footer

**Minutes prepared by:** AI-Assisted Draft (ChatGPT + NotebookLM) — Reviewed by Sarah Chen
**Distribution date:** January 15, 2024
**Document version:** v1.0 — FINAL

Approved by: _________________________ Date: _____________
Sarah Chen, Engineering Lead

---

*Generated: AI-Assisted (ChatGPT GPT-4o + NotebookLM) | Workflow: FL-04 AI Meeting Notes Automation*
`;

export const fileTree: FileNode[] = [
  {
    id: 'readme',
    name: 'README.md',
    type: 'file',
    icon: '📄',
    content: readmeContent,
    badge: 'Main',
    badgeColor: 'blue',
  },
  {
    id: 'walkthrough',
    name: 'walkthrough.md',
    type: 'file',
    icon: '🚶',
    content: walkthroughContent,
  },
  {
    id: 'prompts',
    name: 'prompts/',
    type: 'folder',
    icon: '📁',
    children: [
      {
        id: 'prompt1',
        name: 'import-transcript.md',
        type: 'file',
        icon: '📤',
        content: prompt1Content,
        badge: 'Step 1',
        badgeColor: 'green',
      },
      {
        id: 'prompt2',
        name: 'extract-information.md',
        type: 'file',
        icon: '🔍',
        content: prompt2Content,
        badge: 'Step 2',
        badgeColor: 'green',
      },
      {
        id: 'prompt3',
        name: 'generate-minutes.md',
        type: 'file',
        icon: '📝',
        content: prompt3Content,
        badge: 'Step 3',
        badgeColor: 'purple',
      },
      {
        id: 'prompt4',
        name: 'review.md',
        type: 'file',
        icon: '✅',
        content: prompt4Content,
        badge: 'Step 4',
        badgeColor: 'purple',
      },
      {
        id: 'prompt5',
        name: 'export.md',
        type: 'file',
        icon: '📦',
        content: prompt5Content,
        badge: 'Step 5',
        badgeColor: 'orange',
      },
    ],
  },
  {
    id: 'runs',
    name: 'runs/',
    type: 'folder',
    icon: '📁',
    children: [
      {
        id: 'run01',
        name: 'run-01.md',
        type: 'file',
        icon: '🏃',
        content: run01Content,
        badge: '9.1/10',
        badgeColor: 'green',
      },
      {
        id: 'run02',
        name: 'run-02.md',
        type: 'file',
        icon: '🏃',
        content: run02Content,
        badge: '8.7/10',
        badgeColor: 'green',
      },
      {
        id: 'run03',
        name: 'run-03.md',
        type: 'file',
        icon: '🏃',
        content: run03Content,
        badge: '8.2/10',
        badgeColor: 'yellow',
      },
      {
        id: 'run04',
        name: 'run-04.md',
        type: 'file',
        icon: '🏃',
        content: run04Content,
        badge: '9.4/10',
        badgeColor: 'green',
      },
      {
        id: 'run05',
        name: 'run-05.md',
        type: 'file',
        icon: '🏃',
        content: run05Content,
        badge: '7.6/10',
        badgeColor: 'yellow',
      },
    ],
  },
  {
    id: 'outputs',
    name: 'outputs/',
    type: 'folder',
    icon: '📁',
    children: [
      {
        id: 'output1',
        name: 'meeting-minutes.md',
        type: 'file',
        icon: '📄',
        content: outputContent,
        badge: 'Sample',
        badgeColor: 'blue',
      },
      {
        id: 'output2',
        name: 'meeting-minutes.pdf',
        type: 'file',
        icon: '📕',
        badge: 'PDF',
        badgeColor: 'red',
      },
      {
        id: 'output3',
        name: 'meeting-minutes.docx',
        type: 'file',
        icon: '📘',
        badge: 'DOCX',
        badgeColor: 'blue',
      },
    ],
  },
  {
    id: 'diagram',
    name: 'workflow-diagram.png',
    type: 'file',
    icon: '🖼️',
    badge: 'Image',
    badgeColor: 'purple',
  },
  {
    id: 'license',
    name: 'LICENSE',
    type: 'file',
    icon: '⚖️',
  },
];
