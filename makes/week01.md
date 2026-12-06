# Week 1 – Reverse Engineering

## The Artifact
This artifact is a system-level reverse-engineering report about DALL·E, a text-to-image system. Instead of focusing only on a finished image, the report follows the process from text-image training data and prompt input through model representations, candidate generation, and CLIP-based ranking. It also examines the human decisions and labor behind the system, the limits of the available dataset documentation, and how the interface hides much of the selection process from users. Although the heading mentions DALL·E and Midjourney, the technical discussion in the report focuses on DALL·E.

[Open Dall-E Project](https://openai.com/dall-e)
<small> A three-page written analysis of DALL·E organized around what the system makes, its training data, its tools and algorithms, human labor and decisions, and the interface as a design argument. The report explains that the system generates 512 candidate images and displays 32 ranked results, while identifying unanswered questions about data collection, consent, representation, and filtering. </small>

## Process Notes
- I selected DALL·E as the system to investigate and treated the user-facing image-generation experience as the starting point for a deeper technical analysis.
- I used OpenAI's technical description to trace the main stages: text and image data, token representations, image generation, candidate selection, and the results shown to users.
- I organized the report around the system's output, data, algorithms, human labor, and interface design so that the analysis would explain more than the visible image.
- I separated information stated in the source from questions the source did not answer, including dataset composition, consent, copyright, filtering, and cultural representation.
- I used the ranking process as evidence for a design argument: users see a small selected set of outputs rather than the full set of generated candidates or the decisions behind that selection.

## Attribution & AI Use
- Tools used: OpenAI's DALL·E technical description was the primary source. The artifact analyzes DALL·E; the PDF does not document using a generative-AI tool to write or generate the report itself.
- AI prompts (summary): No prompt for generating this artifact is recorded. The report is structured by reverse-engineering questions about the system's output, data, technical pipeline, labor, and interface.
- What AI generated: No AI-generated image or written passage is attributed as part of the submitted artifact. DALL·E's generation and ranking process is the subject of the analysis, not a tool used to produce the report.
- What I changed or decided: I chose the system and the analytical categories, distinguished documented details from hypotheses, identified missing information, and developed the argument that a simple interface can conceal complex selection and labor.
- AI use log: [AI Use Log — Week 01](/ai-log/week01.md)
---
Want to explore deeper questions? Jump into [this week reflection](/reflections/week01.md).