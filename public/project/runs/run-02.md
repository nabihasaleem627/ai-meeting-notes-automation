# Run 02 — Sprint Planning Meeting

> **Workflow:** AI Meeting Notes Automation  
> **Assignment:** FL-04 | General AI Fluency Track  
> **Run Status:** ✅ Complete  
> **Overall Quality:** 8.7 / 10

---

## 📋 Meeting Description

| Field | Details |
|-------|---------|
| **Meeting Name** | Sprint 15 Planning — Q1 Feature Delivery |
| **Meeting Type** | Agile Sprint Planning |
| **Date** | Wednesday, January 17, 2024 |
| **Time** | 10:00 AM – 12:30 PM EST |
| **Platform** | Microsoft Teams |
| **Participants** | 9 (Tom Rivera, Sarah Chen, Marcus Webb, Priya Nair, David Kim, Aisha Patel, Elena Vasquez, James Okafor, Li Wei) |
| **Duration** | 150 minutes (2.5 hours) |
| **Transcript Length** | ~22,600 words |
| **Transcript Source** | Microsoft Teams auto-transcript (.docx export) |

---

## 📄 Input Transcript Summary

This was a full sprint planning session covering story point estimation, sprint backlog building, capacity planning, and dependency identification. The team reviewed the Q1 product roadmap, accepted or rejected 14 user stories into the sprint, assigned story points via Planning Poker, and identified technical dependencies and risks. The session included a heated discussion about whether to include a high-complexity feature (real-time notifications) in Sprint 15 or defer to Sprint 16.

**Transcript quality:** Medium — Teams auto-transcript had several speaker misidentification errors (Elena Vasquez's lines sometimes attributed to "Unknown Speaker"). Two participants (Li Wei and James Okafor) had lower audio quality.

**Sample transcript excerpt:**
```
[10:14:32] Tom Rivera: Okay, story US-241: as a user, I want to receive real-time 
                        push notifications for order status updates. Complexity?
[10:14:45] Priya Nair: I'd say 8. The WebSocket implementation is not trivial.
[10:14:51] Marcus Webb: I agree with 8. We'd also need to consider the backend 
                         notification queue — that's additional scope.
[10:14:59] Li Wei: [audio quality low] ...think it should be 13 actually if we're 
                    including...
[10:15:10] Tom Rivera: Li, can you repeat? We lost you for a second.
[10:15:14] Li Wei: I said 13 points. If we include the queue service, it's a 13.
[10:15:20] Sarah Chen: Let's take a vote. Show of hands — 8 or 13?
[10:15:28] James Okafor: 13, definitely. I've built similar systems. Underestimating 
                           this would hurt us.
[10:15:35] Sarah Chen: We'll go with 13. And I want to flag this as a sprint risk — 
                         if the WebSocket layer isn't complete by day 6, we defer 
                         the story to Sprint 16.
```

---

## ⚙️ Workflow Execution

### Step 1: Upload Transcript — NotebookLM
- **Time taken:** 3 minutes
- **Action:** Created notebook "Sprint 15 Planning — Jan 17 2024". Uploaded Teams `.docx` export.
- **Validation result:** ⚠️ PROCEED WITH CAUTION
  - ~22,600 words — large transcript (near upper processing comfort zone)
  - Speaker misidentification noted: "Unknown Speaker" appears 7 times
  - Audio quality flags for Li Wei (5 instances) and James Okafor (2 instances)
  - Transcript is complete — meeting concluded normally

### Step 2: Extract Key Information — NotebookLM
- **Time taken:** 5 minutes (longer due to transcript size)
- **Action:** Ran extraction prompt. Required a follow-up prompt "Continue from Section 5" as NotebookLM truncated output mid-way.
- **Extraction summary:**
  - Participants: 9 identified (7 fully labeled, 2 with audio quality notes)
  - Agenda items: 6
  - Decisions: 8 (including 14 story acceptance/rejection decisions)
  - Action items: 11
  - Risks: 5 (2 critical, 2 high, 1 medium)
  - Suggestions: 4
  - Story point assignments: 14 stories estimated

### Step 3: Generate Meeting Minutes — ChatGPT
- **Time taken:** 5 minutes
- **Action:** Pasted full extraction (~2,100 words of structured data) + generation prompt.
- **Output:** 2,340-word document covering sprint backlog summary, velocity targets, capacity planning, dependency map, and risk register.
- **Model used:** GPT-4o

### Step 4: Review and Improve — ChatGPT
- **Time taken:** 3 minutes
- **Action:** Ran review prompt. Larger document produced a more detailed review report.
- **Review report summary:**

| Category | Result |
|----------|--------|
| Grammar | ✅ No errors |
| Clarity | ⚠️ 3 issues found |
| Completeness | ⚠️ 1 missing item |
| Duplicates | ⚠️ 1 duplicate found |
| Accuracy | ⚠️ 4 [VERIFY] flags |
| Tone | ✅ Professional |
| Formatting | ⚠️ 2 issues |
| Hallucinations | ⚠️ 1 flag |

**Overall score: 8.7 / 10**
**Recommendation: MINOR REVISIONS REQUIRED**

### Step 5: Export
- **Time taken:** 3 minutes
- **Action:** Ran export prompt after resolving VERIFY flags.
- **Files created:** 3 export files

---

## 📊 Generated Output Summary

**Document title:** Sprint 15 Planning — Meeting Minutes  
**Word count:** 2,340 words (final version)  
**Sprint deliverable:** Committed Sprint 15 Backlog

**Sprint Backlog Summary (Generated):**

| Story ID | Title | Points | Status |
|----------|-------|--------|--------|
| US-238 | User authentication SSO integration | 8 | ✅ Accepted |
| US-239 | Checkout address validation | 3 | ✅ Accepted |
| US-240 | Admin dashboard analytics tab | 5 | ✅ Accepted |
| US-241 | Real-time push notifications | 13 | ⚠️ Accepted (conditional) |
| US-242 | Mobile app dark mode | 3 | ✅ Accepted |
| US-244 | Order history export to CSV | 2 | ✅ Accepted |
| US-247 | Payment failure retry logic | 8 | ✅ Accepted |
| US-249 | Performance monitoring dashboard | 5 | ✅ Accepted |
| **Total** | | **47 pts** | **8 stories** |

**Key Decisions:** 8  
**Action Items:** 11  
**Sprint Velocity Target:** 47 story points  
**Sprint Duration:** Jan 22 – Feb 2, 2024

---

## ⚠️ Problems Found

| # | Problem | Category | Resolution |
|---|---------|----------|------------|
| 1 | "Unknown Speaker" attributed to a decision about story US-243 | Speaker ID | Flagged [VERIFY] — confirmed as James Okafor via context clues |
| 2 | Duplicate action item: "Create sprint board in Jira" appeared as both item #3 and item #9 | Duplicate | Merged into single item #3, removed #9 |
| 3 | Li Wei's audio quality caused 5 story point estimates to be unclear | Accuracy | 3 resolved from context; 2 flagged [VERIFY] |
| 4 | ChatGPT stated "team capacity is 47 points based on 8 developers" — team has 9 members (one part-time) | Hallucination | Corrected to "8 full-time equivalent capacity based on Elena Vasquez's half-sprint availability" |
| 5 | Formatting: Story point column inconsistently aligned in mobile view | Formatting | Corrected table alignment |
| 6 | Real-time notification story condition ("defer if WebSocket not done by day 6") needed clarification | Clarity | Expanded to: "If WebSocket layer is not code-complete by Sprint Day 6 (January 29), story US-241 moves to Sprint 16 backlog" |

---

## 👤 Human Review Required

| Item | Section | Action Needed |
|------|---------|---------------|
| Li Wei's story points for US-243 and US-246 | Sprint Backlog | Confirm exact story point values with Li Wei |
| James Okafor's attribution (Unknown Speaker) | Decisions | Confirm James made the capacity call in the recording |
| Elena Vasquez's availability (half-sprint or quarter-sprint?) | Capacity | Confirm with Elena and Tom |
| Real-time notifications conditional acceptance | Decisions | Confirm Sarah's exact condition with all stakeholders |

---

## ⏱️ Time Spent

| Step | Activity | Time |
|------|----------|------|
| 0 | Exported transcript from Teams | 2 min |
| 1 | Upload to NotebookLM + validation | 3 min |
| 2 | Extract key information (+ continuation prompt) | 5 min |
| 3 | Generate meeting minutes | 5 min |
| 4 | Review and improve | 3 min |
| 5 | Export to all formats | 3 min |
| — | Human review of flags | 8 min |
| **Total** | | **29 min** |

**vs. Manual estimate:** 90–120 minutes  
**Time saved: ~76 minutes (72% reduction)**

> **Note:** Larger and more complex meetings take longer to process. The 150-minute sprint planning generated significantly more output than a standard 60-minute sync.

---

*Run 02 complete | FL-04 — AI Meeting Notes Automation*
