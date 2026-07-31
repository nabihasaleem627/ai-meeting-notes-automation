# Run 05 — Product Brainstorming Session

> **Workflow:** AI Meeting Notes Automation  
> **Assignment:** FL-04 | General AI Fluency Track  
> **Run Status:** ✅ Complete (with caveats)  
> **Overall Quality:** 7.6 / 10

---

## 📋 Meeting Description

| Field | Details |
|-------|---------|
| **Meeting Name** | Q2 Product Feature Ideation — Consumer App |
| **Meeting Type** | Brainstorming / Ideation Session |
| **Date** | Friday, January 19, 2024 |
| **Time** | 1:00 PM – 2:15 PM EST |
| **Platform** | Google Meet |
| **Participants** | 11 (mixed: product, design, engineering, marketing, customer success) |
| **Duration** | 75 minutes |
| **Transcript Length** | ~11,400 words |
| **Transcript Source** | Google Meet auto-transcript (.docx) |
| **Sensitivity** | Internal — Product Strategy |

---

## 📄 Input Transcript Summary

A high-energy ideation session for Q2 consumer app features. The session used a timed round-robin format where each team member pitched 2–3 feature ideas in 3-minute slots. Ideas were then dot-voted on a Miro board (not captured in transcript). The session produced approximately 32 distinct feature ideas, 8 of which progressed to a shortlist based on dot voting. 

This was the **most challenging run** in the series because:
- Brainstorming sessions are inherently unstructured
- Many ideas were half-formed, abandoned, or revised mid-sentence
- Multiple participants talked over each other frequently
- The Miro dot-vote results were not verbally confirmed — they existed only on screen
- Many "decisions" were actually just enthusiasm, not formal commitments
- 11 participants made speaker attribution much harder
- Google Meet transcript had significant quality issues: 3 participants' names appearing as "Unknown"

**Transcript quality:** Poor-Medium — extensive crosstalk, 3 speakers labeled as "Unknown," informal language throughout, several ideas proposed without clear resolution.

**Sample transcript excerpt:**
```
[13:14:33] Tom Rivera: Okay so my second idea is like — what if we had AI-powered 
                        outfit recommendations? Like, you scan your wardrobe and it—
[13:14:41] Priya Nair: —oh like Clueless! [laughter]
[13:14:43] Tom Rivera: Sort of, yeah, but more—
[13:14:45] Unknown: I think that's been done, hasn't it?
[13:14:47] Tom Rivera: Maybe, but not with live inventory integration. Like, it 
                         recommends based on what's actually in stock right now.
[13:14:58] Rachel Moore: That's interesting. Does it know the user's purchase history?
[13:15:03] Tom Rivera: Yeah, personalization layer on top. So it's—
[13:15:05] Unknown: [crosstalk]
[13:15:09] Tom Rivera: —yeah, that. So it could cross-reference sale items too.
[13:15:15] Aditi Roy: I love this. We should scope it as a Phase 1 and Phase 2 thing.
[13:15:21] [Miro dot-vote visible on screen but not captured in transcript]
```

---

## ⚙️ Workflow Execution

### Step 1: Upload Transcript — NotebookLM
- **Time taken:** 3 minutes
- **Validation result:** ❌ INTERVENTION NEEDED — then ⚠️ PROCEED WITH CAUTION after assessment
  - 3 participants labeled "Unknown" throughout
  - Heavy crosstalk flagged in 12 sections
  - Miro board dot-vote results absent from transcript
  - Meeting appears complete but informal — no clear close statement
- **Decision:** Proceeded with caution. Added manual note: "This is a brainstorming session — treat 'decisions' as 'shortlisted ideas' unless explicitly confirmed as formal commitments."

### Step 2: Extract Key Information — NotebookLM
- **Time taken:** 4 minutes
- **Special instruction added:** "This is a brainstorming session, not a structured business meeting. Extract: (1) All ideas proposed, (2) Ideas that received positive group reaction, (3) Ideas explicitly shortlisted or carried forward, (4) Any actual action items assigned, (5) Any genuine decisions (not just enthusiasm). Do NOT conflate excitement about an idea with a formal decision to build it."
- **Extraction summary:**
  - Participants: 11 (8 named, 3 "Unknown")
  - Ideas proposed: 32 distinct ideas extracted
  - Ideas with positive group reaction: 14
  - Ideas explicitly shortlisted (verbal confirmation): 8
  - Action items: 4 (far fewer than typical meeting — intentional for brainstorming)
  - Actual decisions: 2 (only 2 genuine decisions vs. 8 ideas enthusiastically discussed)
  - Dot-vote results: ❌ NOT AVAILABLE — Miro screen not captured in transcript

### Step 3: Generate Meeting Minutes — ChatGPT
- **Time taken:** 4 minutes
- **Special instruction added:** "This output requires a different format than standard meeting minutes. Create an Ideation Session Summary instead. Key sections: (1) Session Overview, (2) Ideas Proposed (full list), (3) Shortlisted Ideas (with summary and enthusiasm level), (4) Dot-Vote Note (flag that results are from Miro — not in transcript), (5) Actual Decisions (only genuine, explicitly committed decisions), (6) Action Items (only real tasks, not ideas), (7) Next Steps."
- **Output:** 1,640-word ideation session document with modified format.
- **Model used:** GPT-4o

### Step 4: Review and Improve — ChatGPT
- **Time taken:** 3 minutes
- **Review report summary:**

| Category | Result |
|----------|--------|
| Grammar | ✅ No errors |
| Clarity | ⚠️ 5 issues (unclear idea descriptions from crosstalk) |
| Completeness | ⚠️ Miro results missing |
| Duplicates | ⚠️ 3 similar ideas may be variants of each other |
| Accuracy | ⚠️ 6 [VERIFY] flags (enthusiasm vs decision boundary) |
| Tone | ✅ Appropriately informal for ideation doc |
| Formatting | ✅ Clean |
| Hallucinations | ⚠️ 2 flags (AI completed half-sentences from crosstalk) |

**Overall score: 7.6 / 10**
**Recommendation: SIGNIFICANT REVISIONS REQUIRED — Miro data needed**

### Step 5: Export
- **Time taken:** 2 minutes
- **Note added to document header:** "⚠️ DRAFT ONLY — Dot-vote results from Miro board not yet incorporated. Do not treat shortlisted ideas as committed features."

---

## 📊 Generated Output Summary

**Document title:** Q2 Product Feature Ideation — Session Summary  
**Word count:** 1,640 words  
**Format:** Modified (Ideation Session Summary — not standard meeting minutes)

**Ideas Shortlisted (from verbal confirmation only — Miro votes pending):**

| # | Idea | Proposed By | Group Reaction | Miro Votes |
|---|------|-------------|----------------|------------|
| 1 | AI-powered outfit recommendations with live inventory | Tom Rivera | 🔥 Very High | [Pending] |
| 2 | One-tap size prediction using purchase history | Aditi Roy | 🔥 Very High | [Pending] |
| 3 | "Shop the Look" from social media screenshot | Rachel Moore | 🔥 High | [Pending] |
| 4 | In-app personal styling consultation (async video) | Unknown | 🟡 Medium | [Pending] |
| 5 | Gamified loyalty rewards with streak mechanics | Priya Nair | 🔥 Very High | [Pending] |
| 6 | AR try-on for accessories (watch, glasses, jewelry) | Aditi Roy | 🔥 High | [Pending] |
| 7 | Carbon footprint tracker for purchases | James Okafor | 🟡 Medium | [Pending] |
| 8 | Collaborative wishlist (share with friends/family) | Elena Vasquez | 🔥 High | [Pending] |

**Actual Decisions (formal):**
1. Next ideation session: February 2, 2024 — focus on technical feasibility scoring
2. Tom Rivera to schedule 1:1s with each team lead to refine top 3 ideas before next session

**Action Items:**

| # | Task | Owner | Deadline |
|---|------|-------|----------|
| 1 | Export Miro dot-vote results and attach to these minutes | Tom Rivera | Mon, Jan 22 |
| 2 | Schedule 1:1 idea refinement sessions with each team lead | Tom Rivera | Fri, Jan 26 |
| 3 | Research competitive landscape for top 3 ideas | Rachel Moore | Fri, Jan 26 |
| 4 | Create technical feasibility scoring template | Carla Diaz | Mon, Jan 22 |

---

## ⚠️ Problems Found

| # | Problem | Category | Severity | Resolution |
|---|---------|----------|----------|------------|
| 1 | Miro dot-vote results completely absent from transcript | Completeness | 🔴 High | Added [VERIFY] flag — Tom Rivera to attach manually |
| 2 | 3 participants labeled "Unknown" — 4 ideas and 2 reactions unattributed | Speaker ID | 🔴 High | Flagged all "Unknown" contributions; participants to self-identify |
| 3 | ChatGPT completed "AI-powered outfit recommendations" idea with details not stated (completed Tom's cut-off sentence about cross-referencing sale items) | Hallucination | 🔴 High | Removed AI-completed content; replaced with [VERIFY: Tom to clarify full scope] |
| 4 | ChatGPT completed a second half-sentence from Unknown speaker at 13:15:05 | Hallucination | 🔴 High | Removed entirely; replaced with [crosstalk — content not captured] |
| 5 | 3 shortlisted ideas may be variants: ideas #1, #2, and #3 all involve personalized clothing recommendations | Duplicate Risk | 🟡 Medium | Flagged for team to disambiguate in next session |
| 6 | "Carbon footprint tracker" (idea #7) — James Okafor's proposal was met with silence in transcript; AI categorized it as "Medium enthusiasm" — more accurate: "No clear group reaction" | Accuracy | 🟡 Medium | Corrected to "Unclear group reaction — silent response in transcript" |
| 7 | Enthusiasm for idea ≠ commitment to build — initial draft had 6 items in "Decisions" that were actually just positive reactions | Accuracy | 🔴 High | Reduced to 2 genuine decisions; moved others to "shortlisted" |

---

## 👤 Human Review Required

| Item | Section | Action Needed | Priority |
|------|---------|---------------|----------|
| Miro dot-vote results | Shortlisted Ideas table | Tom Rivera to add Miro export data to complete the table | 🔴 Urgent |
| 3 "Unknown" speaker contributions | All sections | Participants to self-identify contributions from recording | 🔴 High |
| Tom's outfit recommendation idea scope | Idea #1 | Tom to write a complete 2-sentence description | 🟡 Medium |
| Ideas #1, #2, #3 disambiguation | Shortlisted Ideas | Team to confirm if these are 3 separate ideas or 1 idea with phases | 🟡 Medium |
| Carbon footprint idea (#7) group reaction | Shortlisted Ideas | Confirm whether James wants this carried forward or dropped | 🟢 Low |

---

## 📝 Workflow Adaptation Note

> **Brainstorming sessions are the hardest meeting type for this workflow.** The standard 5-step process required significant adaptation:
>
> - Step 2 needed a custom extraction instruction to separate genuine decisions from enthusiasm
> - Step 3 used a modified output format (Ideation Session Summary vs. Meeting Minutes)
> - The missing Miro data created a structural gap that AI cannot fill
> - Hallucination rate was highest in this run (2 instances) — AI completed ambiguous/cut-off sentences
>
> **Recommendation:** For future brainstorming sessions, either (a) export Miro/whiteboard data and include it with the transcript before running the workflow, or (b) design the session to include verbal summary moments ("let's say out loud what we're voting for") to capture decisions in the transcript.

---

## ⏱️ Time Spent

| Step | Activity | Time |
|------|----------|------|
| 0 | Exported transcript from Google Meet | 2 min |
| 1 | Upload to NotebookLM + validation | 3 min |
| 2 | Extract key information (with custom instruction) | 4 min |
| 3 | Generate ideation summary (modified format) | 4 min |
| 4 | Review and improve | 3 min |
| 5 | Export to all formats | 2 min |
| — | Human review of flags (extensive) | 15 min |
| **Total** | | **33 min** |

**vs. Manual estimate:** 60–75 minutes  
**Time saved: ~37 minutes (54% reduction)**

> **Lowest time savings in the series** — poor transcript quality and missing Miro data required significant human intervention. Still a net positive, but the workflow is most effective with well-structured meetings and high-quality transcripts.

---

*Run 05 complete | FL-04 — AI Meeting Notes Automation*
