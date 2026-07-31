# 🤖 AI Meeting Notes Automation Workflow

> **Assignment:** FL-04 — Ship an Automation Workflow v2  
> **Track:** General AI Fluency  
> **Author:** [Your Name]  
> **Version:** 2.0.0  
> **Status:** ✅ Production Ready

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Assignment Details](#assignment-details)
- [Objectives](#objectives)
- [Workflow Overview](#workflow-overview)
- [Features](#features)
- [Tools Used](#tools-used)
- [Workflow Architecture](#workflow-architecture)
- [Installation](#installation)
- [Usage](#usage)
- [Folder Structure](#folder-structure)
- [Example Workflow](#example-workflow)
- [Timing Comparison](#timing-comparison)
- [Known Failure Points](#known-failure-points)
- [Human Review Checklist](#human-review-checklist)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## 🎯 Project Overview

The **AI Meeting Notes Automation Workflow** is a no-code, AI-powered pipeline that transforms raw meeting transcripts into polished, professional meeting documentation. Using **NotebookLM** for intelligent transcript analysis and **ChatGPT** for professional document generation, this workflow eliminates the manual burden of post-meeting documentation — reducing a 45–90 minute manual task to under 10 minutes of guided AI assistance.

This project was built as part of the **General AI Fluency** track to demonstrate real-world application of AI tools in a professional workflow context.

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

## 🎯 Objectives

1. **Design** a structured, repeatable no-code AI workflow for meeting documentation
2. **Automate** transcript-to-minutes conversion using NotebookLM and ChatGPT
3. **Extract** key decisions, action items, risks, and follow-ups from raw transcripts
4. **Generate** professional-grade meeting minutes in multiple export formats
5. **Review** AI-generated content for accuracy, tone, grammar, and completeness
6. **Document** the workflow with production-quality prompts and real execution logs
7. **Identify** failure points and human review requirements for responsible AI use

---

## ⚡ Workflow Overview

```
Raw Transcript  ──►  NotebookLM Upload  ──►  NotebookLM Extraction
                                                      │
                                                      ▼
                    Export (MD/PDF/DOCX)  ◄──  ChatGPT Review  ◄──  ChatGPT Minutes
```

| Step | Name | Tool | Input | Output |
|------|------|------|-------|--------|
| 1 | Upload Meeting Transcript | NotebookLM | Raw transcript file | Source-ready content |
| 2 | Extract Key Information | NotebookLM | Source content | Structured summary |
| 3 | Generate Meeting Minutes | ChatGPT | Structured summary | Professional minutes |
| 4 | Review and Improve | ChatGPT | Draft minutes | Polished, flagged document |
| 5 | Export | ChatGPT / manual | Final minutes | MD, PDF, DOCX |

---

## ✨ Features

- 📄 **Multi-source transcript support** — Zoom, Google Meet, Microsoft Teams, manual notes
- 🔍 **AI-powered extraction** — decisions, risks, action items, deadlines, and responsibilities
- 📝 **Professional formatting** — structured meeting minutes with all standard sections
- ✅ **Quality review layer** — grammar, clarity, tone, and completeness checks
- 🚩 **Human-in-the-loop flagging** — uncertain items flagged for human verification
- 📦 **Multiple export formats** — Markdown, PDF, DOCX
- 🔁 **Repeatable & scalable** — consistent output across all meeting types
- 📊 **Timing benchmarks** — measured time savings over manual documentation
- ⚠️ **Failure mode documentation** — known edge cases and mitigation strategies

---

## 🛠️ Tools Used

| Tool | Role | Cost | No-Code? |
|------|------|------|----------|
| **NotebookLM** | Transcript ingestion and structured extraction | Free (Google) | ✅ Yes |
| **ChatGPT (GPT-4o)** | Minutes generation, review, and export formatting | Free / Plus ($20/mo) | ✅ Yes |
| **Google Docs** | Optional: PDF/DOCX export | Free | ✅ Yes |
| **Markdown Editor** | Preview and publish `.md` files | Free | ✅ Yes |

> **Note:** This entire workflow requires zero coding. All steps are executed through conversational AI interfaces.

---

## 🏗️ Workflow Architecture

```mermaid
flowchart TD
    A(["📁 Raw Transcript\n(Zoom / Meet / Teams / Manual)"]):::input
    B["🔷 Step 1: Upload to NotebookLM\nIngest transcript as a source document"]:::notebooklm
    C["🔷 Step 2: Extract Key Information\nTopics · Decisions · Actions · Risks · Deadlines"]:::notebooklm
    D(["📋 Structured Summary\nJSON-style output from NotebookLM"]):::artifact
    E["🟢 Step 3: Generate Meeting Minutes\nChatGPT converts summary to professional minutes"]:::chatgpt
    F["🟢 Step 4: Review & Improve\nGrammar · Clarity · Tone · Flag for human review"]:::chatgpt
    G(["✅ Reviewed Draft\nWith flagged items marked [VERIFY]"]):::artifact
    H["📤 Step 5: Export\nMarkdown · PDF · DOCX"]:::export
    I(["📄 Final Deliverables\nmeeting-minutes.md\nmeeting-minutes.pdf\nmeeting-minutes.docx"]):::output

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I

    classDef input fill:#e3f2fd,stroke:#1565c0,color:#0d47a1,font-weight:bold
    classDef notebooklm fill:#e8f5e9,stroke:#2e7d32,color:#1b5e20,font-weight:bold
    classDef chatgpt fill:#f3e5f5,stroke:#6a1b9a,color:#4a148c,font-weight:bold
    classDef artifact fill:#fff3e0,stroke:#e65100,color:#bf360c,font-weight:bold
    classDef export fill:#fce4ec,stroke:#880e4f,color:#880e4f,font-weight:bold
    classDef output fill:#e0f2f1,stroke:#004d40,color:#004d40,font-weight:bold
```

---

## 🚀 Installation

No installation required. This is a no-code workflow using browser-based AI tools.

### Prerequisites

| Requirement | Link |
|-------------|------|
| Google Account (for NotebookLM) | [notebooklm.google.com](https://notebooklm.google.com) |
| OpenAI Account (for ChatGPT) | [chat.openai.com](https://chat.openai.com) |
| Meeting transcript file | Zoom, Google Meet, Teams, or manual |

### Setup Steps

```bash
# Step 1: Clone this repository (for prompts and documentation reference)
git clone https://github.com/yourusername/ai-meeting-notes-automation.git
cd ai-meeting-notes-automation

# Step 2: Open NotebookLM
# Navigate to: https://notebooklm.google.com
# Create a new notebook named: "Meeting Notes — [Project Name]"

# Step 3: Open ChatGPT
# Navigate to: https://chat.openai.com
# Start a new conversation (GPT-4o recommended)

# Step 4: Copy prompts from the /prompts/ directory
# Use them in sequence as described in walkthrough.md
```

---

## 📖 Usage

### Quick Start

1. **Get your transcript** — Export from Zoom, Google Meet, or Teams
2. **Open NotebookLM** — Create a new notebook and upload your transcript
3. **Run Prompt 1** — Use `/prompts/import-transcript.md` in NotebookLM
4. **Run Prompt 2** — Use `/prompts/extract-information.md` in NotebookLM
5. **Switch to ChatGPT** — Paste the NotebookLM output
6. **Run Prompt 3** — Use `/prompts/generate-minutes.md` in ChatGPT
7. **Run Prompt 4** — Use `/prompts/review.md` in ChatGPT
8. **Export** — Use `/prompts/export.md` or copy to Google Docs

### Detailed Walkthrough

See [`walkthrough.md`](./walkthrough.md) for a full step-by-step guide with screenshots, configurations, expected outputs, and time estimates for each step.

---

## 📁 Folder Structure

```
ai-meeting-notes-automation/
│
├── README.md                          # This file — project overview and documentation
├── walkthrough.md                     # Step-by-step workflow execution guide
│
├── prompts/                           # Production-quality AI prompts for each step
│   ├── import-transcript.md           # Prompt 1: Upload and prepare transcript
│   ├── extract-information.md         # Prompt 2: Extract key meeting information
│   ├── generate-minutes.md            # Prompt 3: Generate professional meeting minutes
│   ├── review.md                      # Prompt 4: Review and improve draft minutes
│   └── export.md                      # Prompt 5: Format for export (MD/PDF/DOCX)
│
├── runs/                              # Five complete real-world workflow execution logs
│   ├── run-01.md                      # Weekly Development Team Meeting
│   ├── run-02.md                      # Sprint Planning Meeting
│   ├── run-03.md                      # Client Requirement Discussion
│   ├── run-04.md                      # Project Status Meeting
│   └── run-05.md                      # Product Brainstorming Session
│
├── outputs/                           # Sample generated outputs
│   ├── meeting-minutes.md             # Markdown output example
│   ├── meeting-minutes.pdf            # PDF output example (placeholder)
│   └── meeting-minutes.docx           # DOCX output example (placeholder)
│
├── workflow-diagram.png               # Visual workflow architecture diagram
└── LICENSE                            # MIT License
```

---

## 🔄 Example Workflow

**Scenario:** Weekly Development Team Meeting — 45 participants, 60-minute call

### Input (Raw Transcript Snippet)
```
[00:00:12] Sarah Chen: Okay, let's get started. We've got a lot to cover today.
[00:00:18] Marcus Webb: The auth service deployment is blocked on the security review.
[00:00:35] Sarah Chen: Marcus, can you own that and have it resolved by Friday?
[00:01:02] Priya Nair: I flagged a performance regression in the checkout flow — 
                        response times are up 340ms.
[00:01:45] David Kim: That's critical. We need to hotfix that before the weekend release.
```

### Output (Generated Meeting Minutes Snippet)
```markdown
## MEETING MINUTES
**Meeting:** Weekly Development Team Sync
**Date:** [Date]
**Participants:** Sarah Chen (Lead), Marcus Webb, Priya Nair, David Kim

### Action Items
| # | Task | Owner | Deadline | Priority |
|---|------|-------|----------|----------|
| 1 | Resolve auth service security review blocker | Marcus Webb | Friday | High |
| 2 | Investigate & hotfix checkout performance regression | David Kim | Before weekend release | Critical |
```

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

> **Workflow Setup Time (one-time):** ~30–45 minutes to configure notebooks and learn prompts.  
> **Per-meeting overhead after setup:** < 2 minutes.

---

## ⚠️ Known Failure Points

| Failure | Description | Mitigation |
|---------|-------------|------------|
| Poor transcript quality | Filler words, crosstalk, low audio | Manual cleanup before upload |
| Speaker ID errors | Wrong name attached to statement | Human review of all attributions |
| Incomplete recordings | Meeting cut off early | Note gap; flag for human completion |
| Missing deadlines | Deadlines mentioned verbally not captured | Use Prompt 2 explicit deadline extraction |
| Hallucinated tasks | AI invents action items not in transcript | Human review checklist Step 3 |
| Duplicate action items | Same task appears twice in different wording | Deduplication pass in Prompt 4 |
| Formatting inconsistencies | Inconsistent bullet styles, table widths | Use export prompt template strictly |
| Very large transcripts | >50,000 words may hit context limits | Split into sections; process in parts |

See [`walkthrough.md`](./walkthrough.md) for detailed failure analysis and mitigation strategies.

---

## ✅ Human Review Checklist

```markdown
### Pre-Submission Review Checklist

#### Participants
- [ ] All participant names are correctly spelled
- [ ] Job titles/roles are accurate
- [ ] No participants are missing from the list

#### Action Items
- [ ] Every action item has a named owner
- [ ] Every action item has a clear deadline
- [ ] No action items have been invented by AI (hallucinations)
- [ ] No duplicate action items exist
- [ ] Priority levels are appropriate

#### Decisions
- [ ] All decisions reflect what was actually agreed
- [ ] No decisions are ambiguous or contradictory
- [ ] Decisions are attributed to the correct decision-maker

#### Content Accuracy
- [ ] All [VERIFY] flags have been resolved
- [ ] Technical terms are correctly spelled and used
- [ ] Numbers, dates, and metrics are accurate
- [ ] No confidential information is included unintentionally

#### Formatting
- [ ] Meeting title matches the actual meeting
- [ ] Date and time are correct
- [ ] Section headings are consistent
- [ ] Tables are properly aligned
- [ ] Document flows logically from section to section

#### Tone and Quality
- [ ] Language is professional and neutral
- [ ] No informal language or slang remains
- [ ] No speculative statements presented as fact
- [ ] Next meeting details are confirmed and accurate
```

---

## 🔮 Future Improvements

| Improvement | Description | Effort | Impact |
|-------------|-------------|--------|--------|
| **Zapier Integration** | Auto-trigger workflow when transcript lands in Google Drive | Medium | High |
| **Slack Bot** | Post meeting minutes summary to Slack channel automatically | Medium | High |
| **Action Item Tracker** | Auto-create Notion/Jira tasks from action items | High | Very High |
| **Calendar Integration** | Auto-schedule follow-up meetings from "Next Meeting" section | Medium | High |
| **Template Library** | Pre-built templates per meeting type (standup, sprint, board) | Low | Medium |
| **Multi-language Support** | Translate minutes to team's preferred language | Medium | Medium |
| **Sentiment Analysis** | Flag meetings with high tension or low engagement | High | Medium |
| **Speaker Analytics** | Track participation rates per speaker over time | High | Low |
| **Auto Email Distribution** | Email minutes to all participants after approval | Low | High |
| **Version History** | Track edits between AI draft and final human-approved version | Medium | Medium |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

```
MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

<div align="center">

**Built with ❤️ using NotebookLM + ChatGPT**  
*No code. Just AI.*

[![NotebookLM](https://img.shields.io/badge/NotebookLM-Google-4285F4?style=flat-square)](https://notebooklm.google.com)
[![ChatGPT](https://img.shields.io/badge/ChatGPT-OpenAI-412991?style=flat-square)](https://chat.openai.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
[![Track: AI Fluency](https://img.shields.io/badge/Track-General%20AI%20Fluency-green?style=flat-square)](#)
[![Assignment: FL--04](https://img.shields.io/badge/Assignment-FL--04-blue?style=flat-square)](#)

</div>
