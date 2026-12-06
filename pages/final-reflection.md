# Final Synthesis: Accountable Judgment and Material Witness in the Age of AI

**Author:** Tyler (Le Anh Tu)  
**Course:** DH 101 — Critical Making & Digital Humanities, Denison University  

## Central Thesis

What does it mean to be human in the age of artificial intelligence? Over thirteen weeks of critical making, my answer has shifted away from the familiar debate over whether machines can out-think or out-create people. Being human in the age of AI is not defined by defending a romantic monopoly on originality, nor by rejecting computational tools altogether. Rather, it is defined by **accountable judgment and material witness**: the willingness to look past polished interfaces, verify claims against primary evidence, preserve meaningful imperfection, and assume responsibility for the human labor, ecological resources, and community consent that computational systems routinely render invisible.

At the beginning of the semester, I approached AI largely through a software-engineering lens: prompts go in, outputs come out, and quality depends on technical capability. Building twelve artifacts across image generation, remix, distant reading, spatial mapping, network analysis, conversational bots, interactive fiction, print-style zines, environmental visualization, and design fiction forced me to revise that assumption. Across every medium, the hardest human work was never typing a prompt—it was deciding what a system concealed, what counted as evidence, and who carried the hidden costs.

---

## 1. Beyond Polished Interfaces: Verification, Imperfection, and Literary Judgment

Interfaces are persuasive precisely because they look effortless. In **Week 1 (Reverse Engineering DALL·E)**, tracing OpenAI’s technical pipeline revealed that generating a single prompt produces roughly 512 candidate images ranked by CLIP down to 32 displayed results, while leaving dataset provenance, consent, and filtering choices largely undisclosed. What appears to a user as direct visual creation is actually a multi-layered filtration system. That realization carried directly into **Week 3 (Selfie & Identity)**, where comparing my original Photo Booth selfie with DALL·E and Canva AI edits exposed how “improvement” enforces an implicit aesthetic norm. Smoothing skin tone and enforcing facial symmetry made the portrait look cleaner, yet eroded the subtle asymmetries that made the photograph recognizably mine. Humanity, I learned, often resides in the unoptimized trace—the irregularity that an objective function treats as noise.

This tension between statistical fluency and grounded meaning deepened in **Week 6 (Text & Distant Reading)**. When I uploaded Edgar Allan Poe’s *The Raven* to Voyant Tools alongside asking ChatGPT for a literary analysis, two distinct illusions emerged. Voyant’s word-frequency charts were dominated by *“project”* and *“Gutenberg”* because I had not stripped Project Gutenberg’s front matter from the corpus: the numbers were mathematically accurate for the file, yet misleading as a claim about Poe’s poetry. Meanwhile, ChatGPT delivered a fluent, confident reading of grief and the repeated *“Nevermore,”* tempting the reader to accept synthesis as interpretation without checking the stanza-level text.

This pattern mirrors what **Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell** diagnose in *“On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?”* (2021). Language models stitch together probable linguistic sequences learned from vast, unevenly curated corpora without possessing communicative intent or grounded understanding; coherence in output is supplied by the human reader who projects meaning onto fluent prose. Similarly, in **Week 9 (Mira Vale and the Museum of Unchosen Futures)**, prompting a Character.AI archivist across five sessions generated sixteen plausible-sounding artifacts, yet exposed mechanical repetition, a duplicated accession number (`8821`), and an incomplete transcript. A coherent exhibition did not emerge from endless generation; it required human curation, rejection criteria, and adversarial follow-up questions that challenged the bot’s first, overly optimistic readings. In **Week 4 (*The Last-Minute Essay*)**, I dramatized this exact boundary for students: when AI replaces struggle, the artifact exists, but learning disappears.

---

## 2. Making the Material Cloud Visible: Infrastructure, Supply Chains, and Missing Stories

If the first half of the semester challenged the myth of autonomous creativity, the middle weeks dismantled the myth of an immaterial “cloud.” In **Week 7 (Mapping AI Worlds)** and **Week 8 (Networks of Knowledge & Power)**, building a 20-location Google My Maps inventory and an NVIDIA H100 hardware supply-chain network in Kumu transformed AI from an abstract service into a physical, geopolitical apparatus spanning headquarters, hyperscale data centers, ASML lithography, TSMC 4N fabrication, HBM3 memory suppliers, and mineral extraction sites.

Here, **Kate Crawford’s *Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence*** (2021) proved indispensable. Crawford argues that artificial intelligence is neither artificial nor purely intelligent; it is an extractive system built from earth minerals, electrical grids, water, human labor, and classified datasets. Yet building those visualizations also taught me a sobering methodological lesson drawn from **Catherine D’Ignazio and Lauren F. Klein’s *Data Feminism*** (2020): what a visualization omits is as political as what it displays. Every data point reflects choices about whose perspective is documented and whose experiences are rendered invisible. In my Week 7 map, regional approximations could not be treated as proof of direct mine-to-model links; in my Week 8 Kumu graph, centering NVIDIA and TSMC visually foregrounded corporate hubs while leaving factory assemblers, lithium miners, and local water basins largely off-screen. Naming those absences explicitly—rather than pretending a clean diagram equals complete truth—became a core requirement of ethical making.

---

## 3. Invisible Labor, Ecological Limits, and Community Consent

The final three weeks confronted the human and planetary stakes of those hidden infrastructures. In **Week 11 (AI & Labor)**, my eight-page investigative zine examined outsourced data-labeling and content moderation connected to the OpenAI–Sama partnership in Kenya. Drawing on **James Muldoon, Callum Cant, Mark Graham, and Alessio Ubaldi’s** research on competitive AI outsourcing (*Feeding the Machine*, 2024), Fairwork evaluations, and investigative reporting, I saw how polished “safe” AI interfaces depend on precarious workers reviewing traumatic text. Crucially, comparing sources taught me not to collapse complex financial structures into slogans—for example, distinguishing the reported \$12.50 hourly vendor contract rate from worker take-home estimates rather than assuming the difference equaled pure profit.

In **Week 12 (AI & Ecology)**, I translated GAO’s 2025 assessment of GPT-3 training—1,287 megawatt-hours of electricity and 552.1 metric tons of CO₂e—into an infographic comparing that footprint with approximately 11.5 U.S. household-years and 560 round-trip New York–London flights, while explicitly flagging differing accounting boundaries and refusing to present a single unverified figure as a universal per-prompt emission rate. Echoing Crawford’s critique of extractive scale and Bender et al.’s warning about escalating computational costs, my personal audit showed that individual restraint (combining prompts, avoiding unnecessary image generation, compressing web assets) matters, yet cannot substitute for corporate transparency and grid-level regulation.

Finally, **Week 10 (*The Interview That Learns You*)** and **Week 13 (*Civic Language System Permit 2047*)** brought these questions of power directly into human interaction and future governance. In the Twine interview game, players discover how quickly an automated evaluator (`EVAL`) reshapes human candor and pressures applicants to surrender private workplace messages. In the 2047 design-fiction permit—informed by the **CARE Principles for Indigenous Data Governance** (Collective Benefit, Authority to Control, Responsibility, Ethics) and UNESCO guidance—the fictional Wren River Language Cooperative negotiates public-service text translation while suspending synthetic speech and demanding an audit, confronting a distinctly modern dilemma: a community can revoke consent for future data collection far more easily than a trained model can unlearn patterns already absorbed.

---

## Conclusion: What Remains Uniquely Ours

Taken together, these thirteen weeks reveal that human agency in an AI-saturated world is not an innate essence waiting to be protected from tools; it is a disciplined practice. Machines can synthesize tokens, polish pixels, cluster word frequencies, and simulate archival voices at extraordinary speed. They cannot, however, bear moral responsibility for what is erased when a dataset is scraped, when a worker is underpaid, when an aquifer cools a server rack, or when a community’s language is absorbed without ongoing consent. To remain human alongside AI is to refuse the seduction of effortless output—to inspect the pipeline, preserve the flawed and personal signature of lived experience, verify every claim, and insist that technological futures remain answerable to the people and planet that sustain them.

---

## Works Cited

- **Bender, Emily M., Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell.** “On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?” *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency (FAccT ’21)*, 2021, pp. 610–623.
- **Crawford, Kate.** *Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence*. Yale University Press, 2021.
- **D’Ignazio, Catherine, and Lauren F. Klein.** *Data Feminism*. MIT Press, 2020.
- **Global Indigenous Data Alliance (GIDA).** *CARE Principles for Indigenous Data Governance*. 2019.
- **Muldoon, James, Callum Cant, Mark Graham, and Alessio Ubaldi.** *Feeding the Machine: The Hidden Human Labor Powering AI*. Bloomsbury / Canongate, 2024.
- **U.S. Government Accountability Office.** *Generative AI’s Environmental and Human Effects* (GAO-25-107172). April 2025.
