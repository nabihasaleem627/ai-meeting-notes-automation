# Prompt 1: Import Transcript

> **Workflow Step:** 1 of 5  
> **Tool:** NotebookLM  
> **Purpose:** Prepare and validate the uploaded meeting transcript as a structured, analysis-ready source  
> **Estimated Time:** 1–2 minutes

---

## 📋 When to Use This Prompt

Use this prompt **immediately after uploading your transcript** to NotebookLM. It instructs the AI to confirm the source was correctly ingested, identify any quality issues, and provide an initial orientation to the meeting content before deeper extraction begins in Step 2.

---

## 🎯 Production Prompt

Copy and paste the following prompt into the **NotebookLM chat** after uploading your transcript:

---

```
You are a professional meeting documentation assistant. I have uploaded a meeting transcript 
to this notebook as a source document. Your task is to confirm successful ingestion and 
provide an initial quality and content assessment.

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
- Are there any portions of the transcript that appear garbled, incomplete, or 
  contain heavy technical jargon that may need human clarification?
- Are timestamps consistent throughout, or are there gaps?
- Are there any sections marked as "[inaudible]", "[crosstalk]", or "[unclear]"?
- Does the transcript end naturally (meeting concludes) or does it appear cut off?

---

TASK 4: READINESS CONFIRMATION
Based on your review, provide a readiness assessment:
- ✅ READY — Transcript is clear, complete, and ready for full extraction
- ⚠️  PROCEED WITH CAUTION — Transcript has minor issues; flag them and proceed
- ❌ INTERVENTION NEEDED — Transcript has significant quality issues; describe them

---

FORMAT REQUIREMENTS:
- Present your response in clearly labeled sections matching the four tasks above
- Use bullet points for lists
- Keep language concise and professional
- If any information is unavailable from the transcript, state "Not identified in transcript"
- Do not add assumptions or information not present in the source document

Output this assessment now.
```

---

## 📥 Input Requirements

Before running this prompt, ensure:

| Requirement | Details |
|-------------|---------|
| ✅ Transcript uploaded | File visible in NotebookLM Sources panel |
| ✅ Format supported | `.txt`, `.pdf`, `.docx`, Google Doc, or pasted text |
| ✅ Speaker labels present | Helps AI identify participants accurately |
| ✅ Timestamps preferred | Makes extraction more precise |
| ✅ UTF-8 encoding | For plain text files |

---

## 📤 Expected Output

After running this prompt, NotebookLM should return something similar to:

```
SOURCE VALIDATION
=================
- Length: Approximately 8,400 words (~42 pages)
- Format: Timestamped, speaker-labeled transcript
- Date: January 15, 2024 (confirmed in header)
- Platform: Zoom (confirmed by transcript header)
- Completeness: ✅ Transcript appears complete — meeting ends with session close

CONTENT ORIENTATION
===================
- Meeting type: Weekly engineering team sync
- Primary speakers: Sarah Chen, Marcus Webb, Priya Nair, David Kim, Aisha Patel, Tom Rivera
- Participant count: 6 active speakers identified
- Primary purpose: Sprint status review, blocker resolution, roadmap discussion
- Duration: 9:00 AM – 10:02 AM (approximately 62 minutes)

QUALITY FLAGS
=============
- [⚠️] Timestamp gap between [00:32:14] and [00:34:45] — possible connection drop
- [⚠️] Speaker "Unknown Participant" appears twice at 00:18:33 and 00:47:12
- [✅] No inaudible or crosstalk sections flagged
- [✅] Timestamps are consistent throughout

READINESS CONFIRMATION
======================
⚠️  PROCEED WITH CAUTION
The transcript is largely complete and suitable for extraction. Two minor issues noted:
1. A ~2.5-minute timestamp gap may indicate a brief connection drop — check if any 
   decisions were made in that window
2. Two unidentified speaker contributions — review manually to assign authorship

Recommend proceeding with Step 2 extraction and flagging these two items for 
human review.
```

---

## 💡 Tips for Best Results

- **Use the richest transcript format available** — speaker labels + timestamps > plain text
- **If Zoom or Teams auto-transcript quality is poor**, first process through Otter.ai for better speaker attribution
- **If the meeting was very long (3+ hours)**, split into logical segments (e.g., by agenda item) and create separate notebooks for each
- **Save the validation output** — it gives you a roadmap of what to watch for in Steps 2–4

---

## ⚠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| NotebookLM can't read the file | Convert to `.txt` or paste text directly |
| AI says "no source found" | Re-upload the file; wait for processing confirmation |
| Very short response | Source may not have loaded fully — refresh and try again |
| AI mentions content not in transcript | Verify the correct file was uploaded |

---

*Prompt Version: 2.0 | Assignment: FL-04 | Step 1 of 5*
