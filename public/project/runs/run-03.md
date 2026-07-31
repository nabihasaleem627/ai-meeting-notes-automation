# Run 03 — Client Requirement Discussion

> **Workflow:** AI Meeting Notes Automation  
> **Assignment:** FL-04 | General AI Fluency Track  
> **Run Status:** ✅ Complete  
> **Overall Quality:** 8.2 / 10

---

## 📋 Meeting Description

| Field | Details |
|-------|---------|
| **Meeting Name** | Northgate Retail — Platform Requirements Discovery |
| **Meeting Type** | Client Requirements Gathering |
| **Date** | Thursday, January 18, 2024 |
| **Time** | 2:00 PM – 3:45 PM EST |
| **Platform** | Google Meet |
| **Participants** | 8 (4 internal: Rachel Moore, Daniel Park, Zoe Hartmann, Raj Mehta; 4 client: Claire Ashton, Bryan Foster, Sonia Delgado, Kevin Lam) |
| **Duration** | 105 minutes |
| **Transcript Length** | ~15,800 words |
| **Transcript Source** | Google Meet auto-transcript (downloaded as .docx) |
| **Sensitivity** | ⚠️ CONFIDENTIAL — Client meeting |

---

## 📄 Input Transcript Summary

This was a discovery session with external client Northgate Retail (a mid-size e-commerce company) to gather requirements for a custom inventory management platform. The client team presented their current pain points with their existing system, wish-listed new features, discussed budget constraints and timeline expectations, and raised compliance questions about data storage. The internal team led by Rachel Moore asked clarifying questions and took informal notes.

The meeting was notably complex because:
- Mixed internal/external participants required careful attribution
- Client representatives used internal jargon and acronyms (IMS, SKU-mapping, 3PL integration) that needed context
- Several requirements were stated ambiguously ("faster reporting" without specifics)
- Client expressed strong opinions about a competitor product that required neutral handling in minutes

**Transcript quality:** Medium-Low — Google Meet transcript had no role labels, only names. Cross-talk between Bryan Foster and Daniel Park at 02:34 was flagged as unclear. Two timestamps missing.

**Sample transcript excerpt:**
```
[02:18:44] Claire Ashton: Our biggest pain point is honestly the reporting. It takes 
                           our warehouse manager literally four hours every Monday 
                           morning to compile the weekly inventory report. Four hours. 
                           That's unacceptable in 2024.
[02:19:01] Rachel Moore: Understood. Can you tell us more about what that report 
                          contains? What data sources does it pull from?
[02:19:12] Claire Ashton: It pulls from our ERP, our 3PL warehouse system, and then 
                           someone manually reconciles with the Shopify order data. 
                           It's a mess.
[02:19:28] Bryan Foster: And it's error-prone. We had a $47,000 write-off last quarter 
                          because of a manual reconciliation error.
[02:19:39] Rachel Moore: That's a significant business impact. We'll definitely prioritize 
                          automated reconciliation in the requirements scope.
[02:19:50] Zoe Hartmann: Just to clarify — are all three of those data sources available 
                           via API, or is any of it manual export?
[02:20:02] Bryan Foster: The ERP has an API. The 3PL... I'd have to check with Kevin. Kevin?
[02:20:10] Kevin Lam: The 3PL vendor — that's Fulfillco — they have an API but it's 
                       documented terribly. We've had integrations fail before with 
                       other vendors.
```

---

## ⚙️ Workflow Execution

### Step 1: Upload Transcript — NotebookLM
- **Time taken:** 2 minutes
- **Action:** Created notebook "Client — Northgate Retail — Requirements — Jan 18 2024". Uploaded Google Meet `.docx`.
- **Validation result:** ⚠️ PROCEED WITH CAUTION
  - ~15,800 words, speaker-labeled (names only, no roles)
  - 2 missing timestamps identified
  - No role labels — internal vs. client attribution requires contextual inference
  - Cross-talk flag at 02:34 range
  - ✅ Transcript is complete (meeting ended normally)
- **Special note added:** Marked notebook as CONFIDENTIAL. Added note: "Client-facing meeting — review all action items for correct internal/external attribution before distributing."

### Step 2: Extract Key Information — NotebookLM
- **Time taken:** 4 minutes
- **Action:** Ran extraction prompt with a supplementary instruction: "For participants, note whether each person is from the internal team or the client organization (Northgate Retail). For action items, note whether the responsible party is internal or external."
- **Extraction summary:**
  - Participants: 8 (4 internal, 4 Northgate)
  - Requirements identified: 12 functional, 3 non-functional
  - Action items: 9 (6 internal, 3 client)
  - Decisions: 4
  - Open questions: 7 (5 require client follow-up)
  - Risks: 4
  - Client pain points documented: 6 specific pain points with business impact

### Step 3: Generate Meeting Minutes — ChatGPT
- **Time taken:** 4 minutes
- **Action:** Pasted extraction + generation prompt. Added instruction: "This is a client meeting. Minutes will be distributed to both internal team AND the client. Ensure language is appropriate for external stakeholders — formal, neutral, and non-committal on scope/cost unless explicitly confirmed."
- **Output:** 1,890-word document with special sections for Requirements Summary and Client Pain Points.
- **Model used:** GPT-4o

### Step 4: Review and Improve — ChatGPT
- **Time taken:** 3 minutes
- **Review report summary:**

| Category | Result |
|----------|--------|
| Grammar | ✅ No errors |
| Clarity | ⚠️ 4 issues (ambiguous requirements) |
| Completeness | ⚠️ 1 missing cost/budget section |
| Duplicates | ✅ None |
| Accuracy | ⚠️ 5 [VERIFY] flags |
| Tone | ⚠️ 2 issues (too committal on scope) |
| Formatting | ✅ Clean |
| Hallucinations | ⚠️ 1 flag |

**Overall score: 8.2 / 10**
**Recommendation: SIGNIFICANT REVISIONS ON TONE — Review before client distribution**

### Step 5: Export
- **Time taken:** 2 minutes
- **Special note:** Added CONFIDENTIAL header to all export versions. Internal review required before sending to client.

---

## 📊 Generated Output Summary

**Document title:** Northgate Retail — Platform Requirements Discovery — Meeting Minutes  
**Word count:** 1,890 words  
**Sensitivity:** CONFIDENTIAL — Internal Review Required Before Client Distribution

**Requirements Captured:**

| # | Requirement | Type | Priority | Source |
|---|-------------|------|----------|--------|
| R-01 | Automated inventory reconciliation (ERP + 3PL + Shopify) | Functional | 🚨 Critical | Claire Ashton |
| R-02 | Weekly inventory report generation (< 15 min) | Functional | 🚨 Critical | Claire Ashton |
| R-03 | Real-time low-stock alerts | Functional | 🔴 High | Bryan Foster |
| R-04 | Fulfillco 3PL API integration | Functional | 🔴 High | Kevin Lam |
| R-05 | Multi-warehouse inventory visibility | Functional | 🔴 High | Claire Ashton |
| R-06 | Mobile-accessible dashboard | Functional | 🟡 Medium | Sonia Delgado |
| R-07 | Role-based access control (RBAC) | Functional | 🟡 Medium | Sonia Delgado |
| R-08 | Historical inventory trend analysis | Functional | 🟡 Medium | Bryan Foster |
| R-09 | SKU-level profitability reporting | Functional | 🟡 Medium | Bryan Foster |
| R-10 | Data retention: 7-year audit trail | Non-functional | 🔴 High | Sonia Delgado |
| R-11 | GDPR compliance for EU customer data | Non-functional | 🔴 High | Kevin Lam |
| R-12 | 99.9% uptime SLA | Non-functional | 🟡 Medium | Claire Ashton |

**Client Pain Points Documented:** 6  
**Action Items:** 9 (6 internal, 3 client)  
**Open Questions:** 7

---

## ⚠️ Problems Found

| # | Problem | Category | Severity |
|---|---------|----------|----------|
| 1 | Minutes stated "Rachel Moore confirmed automated reconciliation would be included in scope" — this was a conversational acknowledgment, not a formal scope commitment | Tone | 🔴 High — edited |
| 2 | "Faster reporting" requirement captured without quantification (Claire said "much faster") — AI added "target: 15 minutes" which was not in the transcript | Hallucination | 🔴 High — removed and flagged [VERIFY] |
| 3 | Cross-talk at 02:34 — 3 ambiguous requirements in that section could not be attributed | Accuracy | 🟡 Medium — flagged [VERIFY] |
| 4 | Budget figure mentioned by Bryan Foster ("we're thinking around $150k–$200k") not captured in requirements | Completeness | 🔴 High — added manually |
| 5 | GDPR compliance requirement attributed to Kevin Lam but cross-talk makes this uncertain | Accuracy | 🟡 Medium — flagged [VERIFY] |
| 6 | Minutes used phrase "the client agreed" — too informal for professional documentation | Tone | 🟢 Low — changed to "Northgate Retail representatives confirmed" |

---

## 👤 Human Review Required

| Item | Section | Action Needed | Urgency |
|------|---------|---------------|---------|
| Scope commitment language | Decisions | Confirm no unintended commitments made | 🔴 Before client distribution |
| "15-minute report" target | Requirements | Confirm with Claire Ashton — was this stated or AI-inferred? | 🔴 Before client distribution |
| Budget range $150k–$200k | Requirements | Confirm inclusion is appropriate for minutes; may belong in separate document | 🔴 Legal/commercial review |
| 3 ambiguous requirements from cross-talk | Requirements | Review recording at 02:34 | 🟡 Internal review |
| GDPR compliance ownership | Requirements | Confirm Kevin Lam or Sonia Delgado | 🟢 Internal only |

---

## ⏱️ Time Spent

| Step | Activity | Time |
|------|----------|------|
| 0 | Exported transcript from Google Meet | 2 min |
| 1 | Upload to NotebookLM + validation | 2 min |
| 2 | Extract key information | 4 min |
| 3 | Generate meeting minutes | 4 min |
| 4 | Review and improve | 3 min |
| 5 | Export to all formats | 2 min |
| — | Human review (flags + legal check) | 12 min |
| **Total** | | **29 min** |

**vs. Manual estimate:** 80–100 minutes  
**Time saved: ~66 minutes (69% reduction)**

> **Important:** Client meetings require additional human review time due to the sensitivity of scope language, budget figures, and external distribution. Budget 10–15 extra minutes for client meeting runs.

---

*Run 03 complete | FL-04 — AI Meeting Notes Automation*
