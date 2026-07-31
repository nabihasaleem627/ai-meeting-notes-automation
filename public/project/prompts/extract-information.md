# Prompt 2: Extract Key Information

> **Workflow Step:** 2 of 5  
> **Tool:** NotebookLM  
> **Purpose:** Systematically extract all critical meeting information into a structured format ready for ChatGPT  
> **Estimated Time:** 1–3 minutes

---

## 📋 When to Use This Prompt

Use this prompt **after Step 1 is complete** and the source has been validated. This is the core extraction step — the output of this prompt becomes the **primary input for ChatGPT in Step 3**. The more thorough this extraction, the higher the quality of the final meeting minutes.

---

## 🎯 Production Prompt

Copy and paste the following prompt into the **NotebookLM chat**:

---

```
You are a senior meeting analyst and documentation specialist. Your task is to perform 
a comprehensive, structured extraction of all critical information from the meeting 
transcript uploaded to this notebook.

Extract information ONLY from the uploaded source document. Do not add, infer, or 
speculate beyond what is explicitly stated or strongly implied in the transcript. 
When information is implied rather than explicitly stated, add the marker [INFERRED] 
next to it.

---

EXTRACTION SECTION 1: MEETING METADATA
Extract the following header information:
- Meeting Title (formal title or derive from context if untitled)
- Meeting Date (full date: Day, Month DD, YYYY)
- Meeting Start Time (with timezone if mentioned)
- Meeting End Time (with timezone if mentioned)
- Total Duration
- Meeting Platform (Zoom / Google Meet / Microsoft Teams / In-Person / Other)
- Meeting Type (standup / sprint planning / retrospective / client call / all-hands / other)
- Meeting Facilitator / Chair
- Minute Taker (if mentioned; otherwise note "Not identified")
- Distribution List (if mentioned; otherwise note "Not specified")

---

EXTRACTION SECTION 2: PARTICIPANTS
List ALL participants who:
a) Were introduced or named at the start
b) Spoke at least once during the meeting
c) Were mentioned as present even if they did not speak

For each participant, extract:
- Full name (as stated in transcript)
- Role or title (as stated or [INFERRED] from context)
- Attendance status (Present / Joined Late / Left Early / Absent with apology)

Format as a table: | Name | Role | Attendance |

---

EXTRACTION SECTION 3: AGENDA ITEMS
List the agenda items in the order they were discussed:
- Number each item
- Provide a short title for each topic (5–10 words)
- Note the approximate timestamp when each topic began
- Note who introduced each topic

---

EXTRACTION SECTION 4: KEY DECISIONS
Extract every formal or informal decision made during the meeting.
A decision is any statement where a course of action was agreed upon, approved, 
selected, or confirmed by one or more participants.

For each decision:
- Decision number
- Full description of what was decided
- Who made or approved the decision
- Timestamp (if identifiable)
- Whether it was unanimous, by majority, or by single authority

Mark any decision that seemed tentative or conditional with [TENTATIVE].

---

EXTRACTION SECTION 5: ACTION ITEMS
Extract EVERY task, assignment, or commitment made during the meeting.
An action item is any instance where a person agreed to do something by a specific 
time or within a reasonable implied timeframe.

For each action item:
- Action item number
- Detailed description of the task
- Assigned owner (the person who accepted or was assigned the task)
- Deadline (specific date, or "Not specified" if none was given)
- Priority level: Critical / High / Medium / Low (based on discussion context)
- Dependencies (any prerequisites or blockers mentioned)

Format as a table: | # | Task | Owner | Deadline | Priority | Dependencies |

---

EXTRACTION SECTION 6: QUESTIONS RAISED
Extract every question asked during the meeting.

For each question:
- Question text (paraphrased for clarity, not verbatim)
- Who asked it
- Was it answered? (Yes / No / Partially)
- If answered: Summarize the answer in one sentence
- If unanswered: Note who is responsible for providing an answer

---

EXTRACTION SECTION 7: RISKS AND BLOCKERS
Identify every risk, concern, blocker, or potential issue raised.

For each risk:
- Risk description
- Who raised it
- Severity: Critical / High / Medium / Low (based on discussion context)
- Is it a current blocker or a future risk?
- Mitigation or resolution discussed (if any)

---

EXTRACTION SECTION 8: SUGGESTIONS AND IDEAS
Extract every suggestion, proposal, or idea raised — even if not formally accepted.
These may become future agenda items or inform the next meeting.

For each suggestion:
- Description of the suggestion
- Who proposed it
- Was it accepted, rejected, deferred, or left open?

---

EXTRACTION SECTION 9: ASSIGNED RESPONSIBILITIES
Beyond one-time action items, identify any ongoing roles or responsibilities that 
were assigned or confirmed during this meeting.

For each responsibility:
- Description of the ongoing responsibility
- Assigned person
- Scope and duration (if mentioned)

---

EXTRACTION SECTION 10: ALL DEADLINES MENTIONED
Create a chronological master list of every date, deadline, or timeframe mentioned 
in the meeting — regardless of whether it is linked to an action item.

For each deadline:
- The date or timeframe mentioned
- What it relates to
- Who is responsible

---

EXTRACTION SECTION 11: NEXT MEETING
Extract any information about the next scheduled meeting:
- Proposed or confirmed date
- Time and timezone
- Platform
- Proposed agenda items for next meeting
- Who will chair / facilitate

---

FORMATTING REQUIREMENTS:
- Use numbered sections matching the 11 sections above
- Use tables for Participants, Action Items, and Deadlines
- Use bullet points for all other lists
- Mark inferred information with [INFERRED]
- Mark uncertain information with [VERIFY]
- Do not summarize or paraphrase unnecessarily — accuracy is the priority
- If a section has no extractable content, write "None identified in transcript"

Begin the extraction now.
```

---

## 📥 Input Requirements

| Requirement | Status |
|-------------|--------|
| Step 1 complete (source validated) | Required |
| Transcript available in NotebookLM | Required |
| Meeting had identifiable speakers | Strongly recommended |
| Meeting included at least some action items or decisions | Expected |

---

## 📤 Expected Output Structure

The output should be a clearly structured document with all 11 sections populated. This becomes the **primary input for Step 3 (ChatGPT)**. Expect:

- **Short meeting (30 min):** ~400–600 word extraction
- **Standard meeting (60 min):** ~700–1,200 word extraction  
- **Long meeting (90+ min):** ~1,200–2,000 word extraction

---

## 💡 Tips for Best Results

- **Run this prompt in a single query** — do not split it into multiple prompts as context coherence is important
- **If NotebookLM truncates the output**, ask: *"Please continue the extraction from Section [X]"*
- **If a section returns "None identified"**, verify with the transcript manually — some information may be implicit
- **Copy the entire output** and paste it into a text file before proceeding to Step 3

---

## ⚠️ What to Watch For

| Signal | Meaning |
|--------|---------|
| Many `[INFERRED]` tags | Transcript quality is low; human review essential |
| Many `[VERIFY]` tags | AI was uncertain; review these specifically |
| Very short action items list | Transcript may not have had clear task assignments; cross-check |
| Participants missing from list | Transcript may have unnamed speakers; review audio/video if available |

---

*Prompt Version: 2.0 | Assignment: FL-04 | Step 2 of 5*
