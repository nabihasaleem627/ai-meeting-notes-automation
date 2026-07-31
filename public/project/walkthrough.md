# 🚶 Workflow Walkthrough — AI Meeting Notes Automation

> **Assignment:** FL-04 — Ship an Automation Workflow v2  
> **Track:** General AI Fluency  
> **Version:** 2.0.0

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Workflow Diagram](#workflow-diagram)
- [Step 1: Upload Meeting Transcript](#step-1-upload-meeting-transcript)
- [Step 2: Extract Key Information](#step-2-extract-key-information)
- [Step 3: Generate Meeting Minutes](#step-3-generate-meeting-minutes)
- [Step 4: Review and Improve](#step-4-review-and-improve)
- [Step 5: Export](#step-5-export)
- [End-to-End Timing Summary](#end-to-end-timing-summary)
- [Failure Points and Mitigations](#failure-points-and-mitigations)
- [Human Review Checklist](#human-review-checklist)

---

## 🎯 Project Overview

This walkthrough provides a complete, step-by-step execution guide for the **AI Meeting Notes Automation Workflow**. Each step includes:

- The **tool used** and why it was selected
- The **exact input** required
- The **expected output** produced
- The **configuration** needed to set up the tool
- The **production-quality prompt** used
- **Expected results** with realistic examples
- **Time estimates** per step

This workflow converts raw meeting transcripts from Zoom, Google Meet, Microsoft Teams, or manually written notes into polished, professional meeting documentation in under 15 minutes — compared to 60–90 minutes of manual effort.

---

## 📊 Workflow Diagram

```mermaid
flowchart TD
    START(["🎙️ Meeting Ends\nTranscript Available"]):::trigger

    subgraph NLM ["🔷 NotebookLM — Steps 1 & 2"]
        A["📁 Step 1: Upload Transcript\nCreate notebook · Add source · Verify ingestion"]:::notebooklm
        B["🔍 Step 2: Extract Key Information\nTopics · Decisions · Actions · Risks · Owners · Deadlines"]:::notebooklm
        C(["📋 Structured Summary Output\nFormatted JSON-style extraction"]):::artifact
    end

    subgraph GPT ["🟢 ChatGPT — Steps 3 & 4"]
        D["📝 Step 3: Generate Meeting Minutes\nPaste summary · Run minutes prompt · Get formatted doc"]:::chatgpt
        E["✏️ Step 4: Review & Improve\nGrammar · Clarity · Duplicates · Flag [VERIFY] items"]:::chatgpt
        F(["✅ Polished Draft\nWith all [VERIFY] flags for human review"]):::artifact
    end

    subgraph EXP ["📤 Step 5: Export"]
        G["📄 Markdown Export\n.md format"]:::export
        H["📕 PDF Export\nVia Google Docs or browser print"]:::export
        I["📘 DOCX Export\nVia Google Docs download"]:::export
    end

    DONE(["🎉 Final Deliverables\nDistributed to all participants"]):::output

    START --> A
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    F --> H
    F --> I
    G --> DONE
    H --> DONE
    I --> DONE

    classDef trigger fill:#e8eaf6,stroke:#3949ab,color:#1a237e,font-weight:bold
    classDef notebooklm fill:#e8f5e9,stroke:#2e7d32,color:#1b5e20,font-weight:bold
    classDef chatgpt fill:#f3e5f5,stroke:#6a1b9a,color:#4a148c,font-weight:bold
    classDef artifact fill:#fff8e1,stroke:#f57f17,color:#e65100,font-weight:bold
    classDef export fill:#e3f2fd,stroke:#1565c0,color:#0d47a1,font-weight:bold
    classDef output fill:#e0f2f1,stroke:#004d40,color:#004d40,font-weight:bold
```

---

## Step 1: Upload Meeting Transcript

### 📌 Overview

| Field | Detail |
|-------|--------|
| **Tool** | NotebookLM (Google) |
| **URL** | https://notebooklm.google.com |
| **Purpose** | Import and prepare the raw meeting transcript as an AI-queryable source |
| **Input** | Raw transcript file (`.txt`, `.pdf`, `.docx`, or pasted text) |
| **Output** | Source-ready meeting content inside a NotebookLM notebook |
| **Time Estimate** | 2–4 minutes |

### 🔧 Configuration

1. Sign in to [NotebookLM](https://notebooklm.google.com) with your Google account
2. Click **"New Notebook"**
3. Name the notebook: `Meeting Notes — [Meeting Name] — [Date]`
   - Example: `Meeting Notes — Sprint Planning — 2024-01-15`
4. Click **"Add Source"**
5. Choose your upload method:
   - **Google Drive** — Select file from Drive
   - **Upload** — Upload `.txt`, `.pdf`, or `.docx` directly
   - **Paste Text** — Copy/paste transcript text directly
   - **Google Doc** — Link a shared Google Doc
6. Wait for NotebookLM to confirm: *"Source processed successfully"*
7. Verify that the transcript appears in the **Sources** panel on the left

### 📥 Input Format

**Preferred:** Plain text (`.txt`) with speaker labels and timestamps

```
[00:00:05] Sarah Chen: Good morning everyone. Let's get started with the sprint planning.
[00:00:14] Marcus Webb: Before we begin, I want to flag that the auth service deployment 
                         is still blocked on the security review from last week.
[00:00:32] Sarah Chen: Thanks Marcus. Let's put that as item one on today's agenda.
[00:00:45] Priya Nair: I also want to raise a performance issue I found yesterday in 
                         the checkout flow. Response times have degraded by about 340ms.
[00:01:10] David Kim: That sounds critical — is that affecting production?
[00:01:18] Priya Nair: Yes, it went live with Tuesday's deployment.
[00:01:25] Sarah Chen: Okay, David, can you own the hotfix? We need it resolved before 
                         the weekend release window.
[00:01:38] David Kim: Yes, I'll prioritize it. Should be done by Thursday EOD.
```

**Acceptable formats:**
- Zoom auto-transcript export (`.vtt` or `.txt`)
- Google Meet transcript export (`.docx`)
- Microsoft Teams transcript (`.docx` or `.txt`)
- Otter.ai export (`.txt` or `.pdf`)
- Manually written meeting notes

### 📤 Output

After upload, NotebookLM confirms the source is ready. You'll see:
- Source thumbnail in the Sources panel
- Word count and page count indicators
- NotebookLM's initial auto-summary (optional reference)

### 🎯 Expected Results

> NotebookLM will display the transcript as an indexed, queryable source. The AI has now read and understood the full meeting content and can answer questions about it or extract specific information on request.

### ⚠️ Common Issues at This Step

| Issue | Cause | Fix |
|-------|-------|-----|
| Upload fails | File too large (>500MB) | Split transcript into parts |
| Poor extraction | Scanned PDF (image-based) | Convert to text first using OCR |
| Missing text | Encoding issues in `.txt` file | Save file as UTF-8 encoding |
| Source not processing | Internet connection issue | Refresh and re-upload |

---

## Step 2: Extract Key Information

### 📌 Overview

| Field | Detail |
|-------|--------|
| **Tool** | NotebookLM (Google) |
| **URL** | https://notebooklm.google.com |
| **Purpose** | Systematically extract all critical meeting information from the transcript |
| **Input** | The uploaded transcript source from Step 1 |
| **Output** | Structured meeting summary with all key categories populated |
| **Time Estimate** | 1–3 minutes |

### 🔧 Configuration

1. Ensure the notebook from Step 1 is open
2. Click on the **Chat** panel (right side of NotebookLM)
3. The chat is pre-grounded in your transcript — all responses will cite your source
4. Copy the extraction prompt from `/prompts/extract-information.md`
5. Paste it into the NotebookLM chat and press **Enter**

### 🎯 Prompt Used

See the full prompt in [`/prompts/extract-information.md`](./prompts/extract-information.md).

**Summary of what the prompt instructs NotebookLM to extract:**

| Category | What to Find |
|----------|-------------|
| Meeting Metadata | Title, date, time, duration, platform, participants |
| Main Discussion Topics | All agenda items and discussion threads |
| Key Decisions | Formal decisions made during the meeting |
| Action Items | Tasks assigned with owner and deadline |
| Questions Raised | Open questions, both answered and unanswered |
| Risks and Blockers | Issues raised that could impact progress |
| Suggestions | Ideas proposed (even if not formally accepted) |
| Assigned Responsibilities | Who owns what ongoing responsibility |
| Deadlines | All dates and timeframes mentioned |

### 📤 Output (Example)

```
STRUCTURED MEETING EXTRACTION
==============================

MEETING METADATA
- Title: Weekly Development Team Sync
- Date: January 15, 2024
- Time: 9:00 AM — 10:02 AM
- Duration: 62 minutes
- Platform: Zoom
- Participants: Sarah Chen (Engineering Lead), Marcus Webb (Backend),
  Priya Nair (Frontend), David Kim (DevOps), Aisha Patel (QA),
  Tom Rivera (Product)

MAIN DISCUSSION TOPICS
1. Auth service deployment blocker (security review pending)
2. Checkout flow performance regression (340ms degradation)
3. Q1 roadmap reprioritization discussion
4. Upcoming holiday staffing coverage
5. New CI/CD pipeline rollout timeline

KEY DECISIONS
1. Weekend release window will proceed but gated on hotfix completion
2. Q1 roadmap: Push feature X to Q2, accelerate feature Y to Q1
3. Holiday on-call rotation: David Kim covers Dec 24-26

ACTION ITEMS
1. [Marcus Webb] Resolve auth service security review — Deadline: Friday, Jan 19
2. [David Kim] Deploy checkout performance hotfix — Deadline: Thursday, Jan 18 EOD
3. [Priya Nair] Benchmark checkout response times after hotfix — Deadline: Friday, Jan 19
4. [Tom Rivera] Update Q1 roadmap document in Notion — Deadline: Wednesday, Jan 17
5. [Aisha Patel] Run full regression suite on staging before weekend — Deadline: Friday, Jan 19

QUESTIONS RAISED
- [ANSWERED] Is the checkout regression affecting production? Yes (Priya confirmed)
- [OPEN] Will the security review require a full audit or just sign-off?
- [OPEN] Has the holiday coverage plan been communicated to clients?

RISKS AND BLOCKERS
1. [HIGH] Auth service security review may extend past Friday — could delay auth deployment
2. [CRITICAL] Checkout performance regression live in production since Tuesday
3. [MEDIUM] Holiday staffing may delay response to any production incidents

SUGGESTIONS
- Tom suggested adding automated performance regression tests to CI/CD pipeline
- Marcus proposed scheduling a dedicated security review session for next sprint

DEADLINES MENTIONED
- Thursday, Jan 18: David Kim's hotfix deadline
- Friday, Jan 19: Multiple action items due
- Wednesday, Jan 17: Roadmap update
- Next sprint start: January 22
```

### 🎯 Expected Results

> NotebookLM will produce a structured, categorized extraction grounded in the actual transcript. Each item is sourced from your document — NotebookLM will cite where each piece of information appears. This structured output becomes the input for Step 3.

---

## Step 3: Generate Meeting Minutes

### 📌 Overview

| Field | Detail |
|-------|--------|
| **Tool** | ChatGPT (GPT-4o recommended) |
| **URL** | https://chat.openai.com |
| **Purpose** | Convert the structured extraction into polished, professional meeting minutes |
| **Input** | Structured summary from Step 2 (copy/paste into ChatGPT) |
| **Output** | Complete professional meeting minutes document |
| **Time Estimate** | 2–4 minutes |

### 🔧 Configuration

1. Open a **new ChatGPT conversation** (do not reuse old conversations)
2. Use **GPT-4o** model (recommended for best formatting quality)
3. Copy the structured output from NotebookLM (Step 2)
4. Open the prompt from `/prompts/generate-minutes.md`
5. Replace the `[PASTE STRUCTURED SUMMARY HERE]` placeholder with your NotebookLM output
6. Send the combined prompt to ChatGPT

### 🎯 Prompt Used

See the full prompt in [`/prompts/generate-minutes.md`](./prompts/generate-minutes.md).

**The prompt instructs ChatGPT to produce minutes with these sections:**

| Section | Content |
|---------|---------|
| Meeting Header | Title, date, time, location/platform, facilitator, minute-taker |
| Participants | Full list with roles |
| Agenda | Ordered agenda items |
| Discussion Summary | Narrative summary per topic |
| Key Decisions | Numbered, formal decision log |
| Action Items | Table: #, Task, Owner, Deadline, Priority, Status |
| Risks and Blockers | Risk register with severity |
| Open Questions | Unresolved items requiring follow-up |
| Next Meeting | Date, time, platform, proposed agenda |
| Appendix | Raw action item list for task tools |

### 📤 Output (Example)

```markdown
---
# MEETING MINUTES
**Meeting Title:** Weekly Development Team Sync
**Date:** Monday, January 15, 2024
**Time:** 9:00 AM – 10:02 AM EST
**Platform:** Zoom
**Facilitator:** Sarah Chen
**Minute Taker:** AI-assisted (Reviewed by Sarah Chen)
**Distribution:** All attendees + engineering-team@company.com

---

## Participants

| Name | Role | Attendance |
|------|------|------------|
| Sarah Chen | Engineering Lead | ✅ Present |
| Marcus Webb | Backend Engineer | ✅ Present |
| Priya Nair | Frontend Engineer | ✅ Present |
| David Kim | DevOps Engineer | ✅ Present |
| Aisha Patel | QA Engineer | ✅ Present |
| Tom Rivera | Product Manager | ✅ Present |

---

## Agenda

1. Auth service deployment status
2. Checkout flow performance regression
3. Q1 roadmap reprioritization
4. Holiday staffing coverage

---

## Discussion Summary

### 1. Auth Service Deployment Status
Marcus Webb reported that the auth service deployment remains blocked pending 
completion of the security review initiated in the previous sprint. The review 
has not yet been assigned to a reviewer within the security team. Sarah Chen 
assigned Marcus to own the resolution of this blocker by Friday, January 19. 
Marcus raised the suggestion of scheduling a dedicated security review session 
to prevent similar blockers in future sprints.

### 2. Checkout Flow Performance Regression
Priya Nair identified a performance regression in the checkout service, with 
response times degraded by approximately 340ms compared to baseline. The 
regression was introduced with Tuesday's deployment and is currently affecting 
the production environment. David Kim confirmed he will prioritize a hotfix, 
targeting Thursday, January 18, EOD as the resolution deadline. The weekend 
release window will proceed but is gated on successful hotfix deployment and 
verification by QA.

...

---

## Key Decisions

| # | Decision | Made By | Date |
|---|----------|---------|------|
| 1 | Weekend release window proceeds, gated on hotfix | Sarah Chen | Jan 15, 2024 |
| 2 | Feature X pushed to Q2; Feature Y accelerated to Q1 | Sarah Chen + Tom Rivera | Jan 15, 2024 |
| 3 | David Kim assigned Dec 24–26 on-call rotation | Sarah Chen | Jan 15, 2024 |

---

## Action Items

| # | Task | Owner | Deadline | Priority | Status |
|---|------|-------|----------|----------|--------|
| 1 | Resolve auth service security review blocker | Marcus Webb | Fri, Jan 19 | 🔴 High | Open |
| 2 | Deploy checkout performance hotfix | David Kim | Thu, Jan 18 EOD | 🚨 Critical | Open |
| 3 | Benchmark checkout response times post-hotfix | Priya Nair | Fri, Jan 19 | 🔴 High | Open |
| 4 | Update Q1 roadmap in Notion | Tom Rivera | Wed, Jan 17 | 🟡 Medium | Open |
| 5 | Run full regression suite on staging | Aisha Patel | Fri, Jan 19 | 🔴 High | Open |

---

## Risks and Blockers

| # | Risk | Severity | Owner | Mitigation |
|---|------|----------|-------|------------|
| 1 | Auth security review may exceed Friday deadline | 🔴 High | Marcus Webb | Escalate to security team lead if no response by Wednesday |
| 2 | Checkout regression active in production | 🚨 Critical | David Kim | Hotfix prioritized above all other work |
| 3 | Holiday staffing gaps | 🟡 Medium | Sarah Chen | On-call rotation confirmed; clients to be notified |

---

## Open Questions

- [ ] Will the security review require a full audit or just sign-off? (**Owner: Marcus Webb**)
- [ ] Has the holiday coverage plan been communicated to clients? (**Owner: Tom Rivera**)

---

## Next Meeting

**Date:** Monday, January 22, 2024  
**Time:** 9:00 AM EST  
**Platform:** Zoom  
**Proposed Agenda:**
1. Auth service deployment status update
2. Checkout hotfix verification results
3. Sprint 14 retrospective
4. Sprint 15 kickoff
```

### 🎯 Expected Results

> ChatGPT produces a complete, professionally formatted meeting minutes document with all standard sections. The output is typically 600–1,200 words for a 60-minute meeting. Minor human edits may be needed for speaker attributions and specific technical terms.

---

## Step 4: Review and Improve

### 📌 Overview

| Field | Detail |
|-------|--------|
| **Tool** | ChatGPT (same conversation as Step 3) |
| **URL** | https://chat.openai.com |
| **Purpose** | Quality-review the generated minutes for grammar, clarity, accuracy, and completeness |
| **Input** | Meeting minutes draft from Step 3 |
| **Output** | Polished minutes with [VERIFY] flags for human review items |
| **Time Estimate** | 1–2 minutes |

### 🔧 Configuration

1. Remain in the **same ChatGPT conversation** from Step 3
2. ChatGPT retains context of the generated minutes
3. Copy the review prompt from `/prompts/review.md`
4. Send it as the next message in the same conversation

### 🎯 Prompt Used

See the full prompt in [`/prompts/review.md`](./prompts/review.md).

**The review covers:**

| Review Category | What is Checked |
|-----------------|----------------|
| Grammar & Spelling | Errors, typos, punctuation |
| Clarity | Ambiguous phrases, unclear ownership |
| Completeness | Missing sections, orphaned action items |
| Duplicates | Repeated tasks, redundant decisions |
| Formatting | Consistent tables, headings, bullet styles |
| Professional Tone | Informal language, subjective statements |
| Hallucinations | Items not supported by the transcript |
| Flags | Items marked [VERIFY] for human review |

### 📤 Output (Example)

```
REVIEW REPORT
=============

✅ GRAMMAR & SPELLING: No errors found.

✅ CLARITY: All action items have clear owners and deadlines.

⚠️  POTENTIAL ISSUES FOUND:

[VERIFY #1] — Decision Table, Row 2
"Feature X pushed to Q2; Feature Y accelerated to Q1"
The transcript mentions a discussion about reprioritization but does not 
explicitly confirm this as a final decision. Tom Rivera said "I think we 
should consider..." — this may be a proposal, not a confirmed decision.
ACTION: Confirm with Sarah Chen whether this was formally decided.

[VERIFY #2] — Action Items, Row 4
"Update Q1 roadmap in Notion — Tom Rivera — Wed Jan 17"
The Wednesday deadline was not explicitly stated in the transcript. 
Tom said "I'll get that done this week." Wednesday has been inferred.
ACTION: Confirm exact deadline with Tom Rivera.

[VERIFY #3] — Participants Table
The transcript references "someone from legal" joining briefly around 
the 45-minute mark but this person was not identified. They are not 
included in the minutes.
ACTION: Identify the legal team representative and add to participants.

✅ DUPLICATES: No duplicate action items detected.

✅ FORMATTING: All tables, headings, and bullet styles are consistent.

✅ PROFESSIONAL TONE: Document language is appropriate and neutral.

REVISED MINUTES (with [VERIFY] flags inline):
[Full revised document follows...]
```

### 🎯 Expected Results

> The review step typically identifies 2–5 items requiring human verification per meeting. These are clearly marked with `[VERIFY]` tags so the human reviewer can address them directly without re-reading the entire transcript.

---

## Step 5: Export

### 📌 Overview

| Field | Detail |
|-------|--------|
| **Tool** | ChatGPT / Google Docs / Browser |
| **Purpose** | Format and export the final minutes in Markdown, PDF, and DOCX formats |
| **Input** | Reviewed and polished meeting minutes from Step 4 |
| **Output** | Three export files: `.md`, `.pdf`, `.docx` |
| **Time Estimate** | 1–3 minutes |

### 🔧 Configuration

#### Export to Markdown (`.md`)
1. In ChatGPT, run the export prompt from `/prompts/export.md`
2. ChatGPT will output clean, well-formatted Markdown
3. Copy the output
4. Paste into any Markdown editor (VS Code, Typora, Obsidian, GitHub)
5. Save as `meeting-minutes-YYYY-MM-DD.md`

#### Export to PDF
**Option A — Browser Print:**
1. Paste Markdown into [StackEdit.io](https://stackedit.io) or [Dillinger.io](https://dillinger.io)
2. Use **File → Print → Save as PDF**

**Option B — Google Docs:**
1. Paste content into a Google Doc
2. Apply heading styles (Heading 1, Heading 2, etc.)
3. **File → Download → PDF Document (.pdf)**

#### Export to DOCX
**Via Google Docs:**
1. Paste content into a Google Doc
2. Format with appropriate heading styles
3. **File → Download → Microsoft Word (.docx)**

### 📤 Output

Three files saved to the `/outputs/` folder:
- `meeting-minutes-YYYY-MM-DD.md`
- `meeting-minutes-YYYY-MM-DD.pdf`
- `meeting-minutes-YYYY-MM-DD.docx`

### 🎯 Expected Results

> All three formats are consistent in content and professionally formatted. The Markdown version is ideal for GitHub/Notion distribution. The PDF is appropriate for formal records. The DOCX is best for stakeholders who need to add comments or track changes.

---

## ⏱️ End-to-End Timing Summary

| Step | Activity | Tool | Min Time | Max Time | Avg Time |
|------|----------|------|----------|----------|----------|
| 0 | Obtain transcript from meeting platform | Manual | 1 min | 5 min | 2 min |
| 1 | Upload transcript to NotebookLM | NotebookLM | 1 min | 3 min | 2 min |
| 2 | Extract key information | NotebookLM | 1 min | 3 min | 2 min |
| 3 | Generate meeting minutes | ChatGPT | 2 min | 4 min | 3 min |
| 4 | Review and improve | ChatGPT | 1 min | 2 min | 1 min |
| 5 | Export to MD/PDF/DOCX | Manual/Tool | 1 min | 3 min | 2 min |
| — | Human review of [VERIFY] flags | Human | 2 min | 10 min | 5 min |
| **Total** | | | **9 min** | **30 min** | **17 min** |

> **vs. Manual:** 60–90 minutes → **Time saved: ~73 minutes per meeting** (avg)

---

## ⚠️ Failure Points and Mitigations

| # | Failure Point | Likelihood | Impact | Mitigation Strategy |
|---|--------------|------------|--------|---------------------|
| 1 | Poor transcript quality (heavy crosstalk, filler words) | Medium | High | Pre-process with Otter.ai or Whisper before uploading |
| 2 | Speaker identification errors | Medium | Medium | Use transcript formats with explicit speaker labels |
| 3 | Incomplete recording (meeting cut off) | Low | High | Note the gap explicitly; flag sections as incomplete |
| 4 | Missing deadlines (mentioned informally) | High | Medium | Use explicit deadline extraction prompt; human cross-check |
| 5 | Hallucinated action items | Low | High | Human review checklist; cross-reference every item with transcript |
| 6 | Duplicate action items in different wording | Medium | Low | Step 4 review prompt includes deduplication check |
| 7 | Formatting inconsistencies across exports | Medium | Low | Use export prompt template; apply Google Docs heading styles |
| 8 | Very large transcripts (>50,000 words / 3+ hours) | Low | High | Split transcript into 30-minute segments; process each separately |
| 9 | Non-English transcripts | Low | Medium | Specify target language in all prompts |
| 10 | Sensitive/confidential content in minutes | Low | Very High | Review before distribution; use `[REDACTED]` where needed |

---

## ✅ Human Review Checklist

Use this checklist before distributing meeting minutes to any stakeholders.

### 🔵 Participants Section
- [ ] All participant names are correctly spelled and complete
- [ ] Job titles and roles are accurate
- [ ] Absentees who sent apologies are noted
- [ ] External participants (clients, vendors) are correctly labeled

### 🟢 Action Items Section
- [ ] Every action item has a single named owner (not a team or "TBD")
- [ ] Every action item has a specific deadline (not "ASAP" or "soon")
- [ ] No action items were invented by AI (validate against transcript)
- [ ] No duplicate action items exist (different wording, same task)
- [ ] Priority levels reflect actual discussion urgency

### 🟡 Decisions Section
- [ ] All decisions reflect what was formally agreed upon (not just proposed)
- [ ] No contradictory decisions appear in the list
- [ ] Decision-makers are correctly attributed
- [ ] Tentative decisions are marked as "Proposed" or "Pending Confirmation"

### 🔴 Accuracy Review
- [ ] All `[VERIFY]` flags have been reviewed and resolved or noted
- [ ] Technical terms, product names, and project names are correct
- [ ] All numbers, percentages, and metrics match the transcript
- [ ] Dates and deadlines are accurate and fall on business days

### 🟣 Quality and Formatting
- [ ] Professional tone maintained throughout (no casual language)
- [ ] No speculative statements presented as facts
- [ ] Section headings are consistent and complete
- [ ] Tables are aligned and readable
- [ ] Next meeting details are confirmed (not AI-guessed)

### ⚫ Distribution
- [ ] Confidential information has been reviewed before distribution
- [ ] The correct distribution list is included in the header
- [ ] The document is saved in the appropriate folder/drive
- [ ] All participants have received or will receive a copy

---

*Walkthrough last updated: January 2024 | FL-04 — General AI Fluency Track*
