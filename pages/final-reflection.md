# What Does It Mean to Be Human in the Age of AI?

**Author:** Tyler (Le Anh Tu)  
**Course:** DH 101 — Critical Making & Digital Humanities, Denison University  

## Central Thesis

**Being human in the age of AI is not defined by our ability to outperform machines. It is defined by our capacity to give meaning to what we create, recognize the people and relationships behind technological systems, and take responsibility for the consequences of our decisions.**

When I entered DH 101 as a Computer Science and Applied Mathematics student, I tended to view artificial intelligence through the lens of capability: how models tokenize inputs, optimize parameters, and generate outputs faster than a person can. Thirteen weeks of building twelve artifacts—from reverse-engineering DALL·E and testing portraits to mapping mineral supply chains, auditing labor zines, and drafting a 2047 civic language permit—dismantled that narrow framing. Each experiment pushed me from asking what AI can produce toward a deeper progression of human questions: how AI reshapes identity, whether generation equals creativity, what physical and human realities disappear behind polished interfaces, and who holds responsibility for the futures these systems construct.

---

## CHAPTER 01 — IDENTITY: Am I still myself when AI improves me?

*Connected Makes: Week 1 (Reverse-Engineering DALL·E) & Week 3 (Selfie & Identity)*

I began the semester assuming that digital tools mostly mirror what users put into them. Reverse-engineering DALL·E in Week 1 challenged that assumption immediately: tracing OpenAI’s pipeline showed that a single prompt does not produce one inevitable picture. Instead, text and visual tokens pass through a transformer and discrete VAE to generate roughly 512 candidate images, which CLIP ranks down to 32 displayed results—while training-corpus provenance, copyright, consent, and filtering choices remain largely unseen. What looks like a neutral mirror is already a curated filtration pipeline.

That technical insight became personal in Week 3 when I submitted an unedited Photo Booth selfie from my Mac to DALL·E and then refined the output in Canva AI. Compared with my original photograph, DALL·E smoothed uneven skin tones, regularized facial symmetry, and flattened lighting toward a stylized, almost vintage-portrait norm. Even after I asked Canva AI to restore natural balance and recognizability, both AI versions looked cleaner than reality yet slightly estranged from me. I found the original Photo Booth capture more authentic precisely because its uneven lighting and natural asymmetry belonged to a real lived moment rather than a statistical average.

Catherine D’Ignazio and Lauren F. Klein’s *Data Feminism* (2020) helped me interpret why “improving” a face felt so politically loaded. They argue that classification systems and data products are never neutral reflections of the world; they embed power by defining which bodies, features, and patterns count as normal or desirable. Applied to portrait generation, an optimization standard for “better” skin or symmetry quietly rewards uniformity over individuality. An aesthetically pleasing image is not the same as a faithful representation of a person. Questioning how AI reshaped my own likeness forced me to ask the next question: if machines optimize representation according to hidden statistical norms, what actually makes human expression creative rather than merely generated?

---

## CHAPTER 02 — CREATIVITY: Who is the creator when AI creates?

*Connected Makes: Week 4 (The Last-Minute Essay), Week 5 (Flash Between Two Worlds GIF), Week 6 (Voyant vs. GPT), & Week 9 (Mira Vale & Unchosen Futures)*

Moving from self-representation to storytelling and analysis taught me that generating pixels, transitions, or fluent prose is not the same as creating meaning. In Week 4, I designed *The Last-Minute Essay*, a six-panel comic using Gemini for draft captions, DALL·E for illustrations, and Canva for editing. Even though AI rendered the scenes, the narrative argument—showing a procrastinating student who copies an AI essay only to realize task completion is not learning—depended on human intent and Panel 6’s deliberate reversal. Similarly, in Week 5’s looping GIF, VEED synthesized the four-second white flare between frames, yet meaning emerged from my decision to juxtapose an uncanny online figure against a candid outdoor photograph.

In Week 6, comparing Voyant Tools with ChatGPT on Edgar Allan Poe’s “The Raven” exposed two complementary illusions of machine reading. Voyant’s word-frequency charts ranked “project” and “Gutenberg” at the top because I had not stripped Project Gutenberg’s legal front matter—proving mathematically accurate statistics can still misrepresent a poem when a human skips corpus inspection. Meanwhile, ChatGPT produced a confident thematic essay on grief and “Nevermore” that felt persuasive until I checked it against Poe’s stanzas and preserved an alternative reading of the raven as a Gothic omen. Pattern counting and probabilistic synthesis answer different questions, and neither replaces human interpretation.

Week 9’s Character.AI bot, Mira Vale, Curator of the Museum of Unchosen Futures, tested this boundary at scale. Running the same prompt across five sessions yielded sixteen fictional artifacts, from which I selected five using explicit criteria. Looking closely revealed clear generator limits: recurring mechanical imagery, scope drift equating “without AI” with “no computers,” an incomplete transcript, and a duplicated accession number (`#8821`). Most importantly, my follow-up interrogation of the **Perennial Weaver** transformed Mira’s initial praise of **collective craftsmanship** into a competing reading of **concealed unequal labor**. Creativity, I realized, lies not in endless output, but in critical direction, curation, and interpretive accountability—a realization that immediately raised a harder question: if human judgment shapes meaning, what invisible human and material systems sit behind every AI output?

---

## CHAPTER 03 — VISIBILITY: What remains hidden behind artificial intelligence?

*Connected Makes: Week 7 (AI Infrastructure Map), Week 8 (NVIDIA H100 Network), Week 11 (AI & Labor Zine), & Week 12 (AI & Ecology Infographic)*

In the second half of the semester, my focus shifted from software interfaces to the physical geography and human labor sustaining them. Building a 20-location Google My Maps inventory in Week 7 across corporate addresses, data centers, and mineral sites alongside an NVIDIA H100 supply-chain network in Kumu in Week 8 dismantled the metaphor of an immaterial “cloud.” Every query traverses ASML lithography tools, TSMC 4N wafer fabrication, CoWoS packaging, HBM3 memory suppliers, electrical grids, cooling water, and mineral extraction.

Kate Crawford’s *Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence* (2021) transformed how I designed and interpreted these projects. Crawford demonstrates that AI is an extractive planetary industry built from mined earth, massive energy consumption, and underpaid human labor—not pure disembodied math. Guided by that argument, my Week 11 eight-page zine investigated Kenyan content moderation connected to the OpenAI–Sama partnership, and my Week 12 infographic translated the U.S. GAO’s GPT-3 training estimate (1,287 megawatt-hours and 552.1 metric tons of CO₂e) into roughly 11.5 U.S. household-years or 560 New York–London round-trip flights.

Yet returning to D’Ignazio and Klein’s *Data Feminism* (2020) forced me to confront the blind spots inside my own visualizations. What a map or network excludes shapes public understanding as powerfully as what it highlights. In Week 7, regional approximations could not prove direct mine-to-model links; in Week 8, centering NVIDIA and TSMC visually foregrounded corporate hubs while leaving assembly workers and local aquifers off-screen, and company-level partnerships could not be mistaken for H100-specific supplier contracts. In Week 11, distinguishing the reported \$12.50 hourly vendor contract rate from worker take-home estimates kept me from equating the gap with pure profit without evidence; in Week 12, I explicitly flagged that CO₂e training estimates and CO₂ flight benchmarks use different accounting boundaries rather than audited developer disclosures. Seeing how much human work and ecological cost remains obscured forced me directly toward the final question of responsibility: who gets to decide how these systems operate?

---

## CHAPTER 04 — RESPONSIBILITY: Who should decide the future of AI?

*Connected Makes: Week 10 (The Interview That Learns You) & Week 13 (Civic Language System Permit 2047)*

Once we recognize that AI systems redistribute labor, resources, and power, technical accuracy stops being an adequate standard for ethical design. In Week 10, my Twine game *The Interview That Learns You* placed players inside an automated hiring interview conducted by a system called `EVAL`. By tracking three variables—candor about a missed deadline, willingness to surrender private workplace messages involving unconsenting coworkers, and readiness to challenge `EVAL`’s judgment—the game revealed how automated rules quietly pressure applicants to perform compliance rather than speak honestly. Playtesting also taught me design humility: a reviewer noted that the privacy prompt carried heavy ethical weight, yet my first two variables affected final feedback far less visibly than the third.

Mar Hicks’s “Hacking the Cis-tem: Transgender Citizens and the Early Digital State” (2019) sharpened my analysis of how administrative computing shapes human agency. Although Hicks studied mid-twentieth-century British government mainframe systems rather than modern AI hiring tools, extending their historical insight illuminates contemporary automated screening: technical architectures are never merely passive calculators. They encode institutional assumptions about who counts as standard, legible, or compliant, forcing people who fall outside rigid categories to adapt to or contest the machine’s bureaucracy.

In Week 13, my design-fiction artifact *Civic Language System Permit 2047* shifted from individual navigation to collective governance. Grounded in Stephanie Russo Carroll et al.’s “The CARE Principles for Indigenous Data Governance” (2020)—Collective Benefit, Authority to Control, Responsibility, and Ethics—the fictional Wren River Language Cooperative (explicitly an imagined community, not a representation of any real Indigenous nation) negotiates with Meridian Civic Systems. Rather than choosing total rejection or blind acceptance, the Cooperative separates public-service vocabulary for schools and clinics from restricted family and ceremonial archives: it renews public text translation conditionally, suspends synthetic speech, and mandates an independent audit of earlier training weights. Consent, the permit demonstrates, cannot end at initial data access when a trained model cannot easily unlearn patterns already absorbed.

---

## WHAT MAKES US HUMAN?

Across these four chapters, one connected argument emerges. Being human in the age of AI never meant winning a contest of speed against statistical models. In Chapter 1, authentic identity required resisting algorithmic smoothing that erased lived imperfection. In Chapter 2, genuine creativity depended on human intention, corpus verification, and critical questioning rather than endless generation. In Chapter 3, honest understanding demanded seeing past the “cloud” to the mines, silicon fabs, electrical grids, and outsourced annotators sustaining every interface. And in Chapter 4, responsible technological futures required institutional accountability, ongoing consent, and respect for communities affected by automated rules.

We do not need to prove that humans are better than AI at producing images, language, or patterns. We need to decide what kinds of relationships, institutions, and obligations our technologies should serve. AI may expand what we can produce, but it should not determine what we value—for the measure of our humanity resides in the care we extend to invisible labor, the integrity we defend in our communities, and the courage we show in answering for every system we choose to build or accept.

---

## Works Cited

- Carroll, Stephanie Russo, Ibrahim Garba, Oscar L. Figueroa-Rodríguez, Jarita Holbrook, Raymond Lovett, Simeon Materechera, Mark Parsons, Kay Raseroka, Desi Rodriguez-Lonebear, Robyn Rowe, Rodrigo Sara, Jennifer D. Walker, Jane Anderson, and Maui Hudson. “The CARE Principles for Indigenous Data Governance.” *Data Science Journal*, vol. 19, art. 43, 2020, pp. 1–12. DOI: [10.5334/dsj-2020-043](https://doi.org/10.5334/dsj-2020-043).
- Crawford, Kate. *Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence*. Yale University Press, 2021. ISBN 978-0-300-26463-0.
- D’Ignazio, Catherine, and Lauren F. Klein. *Data Feminism*. The MIT Press, 2020. DOI: [10.7551/mitpress/11805.001.0001](https://doi.org/10.7551/mitpress/11805.001.0001).
- Hicks, Mar. “Hacking the Cis-tem: Transgender Citizens and the Early Digital State.” *IEEE Annals of the History of Computing*, vol. 41, no. 1, Jan.–Mar. 2019, pp. 20–33. DOI: [10.1109/MAHC.2019.2897667](https://doi.org/10.1109/MAHC.2019.2897667).
- Muldoon, James, Callum Cant, Mark Graham, and Alessio Ubaldi. *Feeding the Machine: The Hidden Human Labor Powering AI*. Bloomsbury / Canongate, 2024.
- U.S. Government Accountability Office. *Generative AI’s Environmental and Human Effects*. GAO-25-107172, Apr. 2025, https://www.gao.gov/products/gao-25-107172.
