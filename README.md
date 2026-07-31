# AI Meeting Notes Automation Workflow

## Overview

AI Meeting Notes Automation Workflow is a no-code AI solution that converts meeting transcripts into professional meeting minutes, action items, and summaries. By combining NotebookLM for source-grounded analysis with ChatGPT for drafting and review, the workflow streamlines documentation while reducing manual effort and improving consistency.

This project was created for the **FL-04 – Ship an Automation Workflow v2** assignment in the **General AI Fluency** track.

---

## Objectives

* Automate meeting documentation using AI.
* Extract key discussion points and decisions.
* Generate structured meeting minutes.
* Create action items and follow-up tasks.
* Reduce the time spent documenting meetings.

---

## Features

* Five-step AI automation workflow
* Source-grounded transcript analysis
* Automatic meeting summary generation
* Professional meeting minutes
* Action items and responsibilities
* AI-assisted review and refinement
* Export-ready Markdown, PDF, and DOCX outputs
* Five documented workflow test runs
* Time-saving analysis
* Human review checklist and known limitations

---

## Workflow

1. Upload meeting transcript into NotebookLM.
2. Extract key topics, decisions, and action items.
3. Generate structured meeting minutes using ChatGPT.
4. Review and improve the document for clarity and accuracy.
5. Export the final meeting notes.

---

## Technologies Used

* NotebookLM
* ChatGPT
* Markdown
* Mermaid (workflow diagram)
* Git & GitHub

---

## Project Structure

```text
ai-meeting-notes-automation/
├── README.md
├── walkthrough.md
├── prompts/
│   ├── import-transcript.md
│   ├── extract-information.md
│   ├── generate-minutes.md
│   ├── review.md
│   └── export.md
├── runs/
│   ├── run-01.md
│   ├── run-02.md
│   ├── run-03.md
│   ├── run-04.md
│   └── run-05.md
├── outputs/
│   ├── meeting-minutes.md
│   ├── meeting-minutes.pdf
│   └── meeting-minutes.docx
├── workflow-diagram.png
└── LICENSE
```

---

## Workflow Diagram

```mermaid
flowchart TD
A[Upload Meeting Transcript] --> B[NotebookLM Analysis]
B --> C[Extract Key Information]
C --> D[Generate Meeting Minutes]
D --> E[Review & Improve]
E --> F[Export Final Output]
```

---

## Example Use Cases

* Sprint planning meetings
* Client discussions
* Team stand-ups
* Product brainstorming sessions
* Project status meetings

---

## Results

Compared with manual note-taking, the workflow significantly reduces documentation time while maintaining structured, consistent, and easy-to-review meeting records. Human verification remains important for confirming speaker attribution, deadlines, and critical decisions.

---

## Future Improvements

* Automated transcript import from meeting platforms
* Calendar integration
* Email distribution of meeting minutes
* Task management integration
* Support for multilingual transcripts

---

## License

This project is provided for educational and portfolio purposes.
