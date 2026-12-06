# DH 101 Final Portfolio — Signal & Trace: Exploring Humanity Through the Machine

**Author:** Anh Tu Le (Lê Anh Tú) — Denison University  
**Course:** DH 101 (Digital Humanities & Critical Making)  
**Live Site:** [https://tyler-anh.github.io/DH101/](https://tyler-anh.github.io/DH101/)

## About This Portfolio

This portfolio documents thirteen weeks of critical making, analytical writing, and ethical reflection investigating artificial intelligence—not as effortless "cloud magic," but as a material, cultural, and human system. Across **12 completed Makes**, **13 weekly Reflections**, a **Final Synthesis Essay**, and complete **AI-Use Logs**, the site argues that being human in the age of AI is defined by **accountable judgment and material witness**: looking past polished interfaces to verify evidence, preserve meaningful imperfection, and account for hidden labor, ecological costs, and community consent.

## Repository Structure

```text
DH101/
├── index.html              # Semantic, accessible portfolio application shell
├── .nojekyll               # Enables clean static GitHub Pages serving
├── css/
│   └── styles.css          # Responsive, WCAG AA high-contrast cosmic-tech theme
├── js/
│   ├── data.js             # Structured portfolio data connecting all makes, reflections, & logs
│   ├── audio.js            # Zero-download Web Audio API ambient soundtrack synthesizer
│   ├── cosmos.js           # Interactive starfield & constellation canvas (reduced-motion aware)
│   └── app.js              # Hash-routed SPA, scroll choreography, interactive tools & lightbox
├── makes/
│   ├── week01.md – week13.md
│   └── assets/             # Original artifacts (images, GIF, Twine HTML, 8-page PDF zine) + optimized/
├── reflections/
│   └── week01.md – week13.md
├── ai-log/
│   └── week01.md – week13.md
└── pages/
    ├── about.md
    ├── final-reflection.md # Capstone synthesis engaging Crawford, D'Ignazio & Klein, Bender et al., Muldoon et al.
    ├── how-i-use-ai.md     # AI transparency statement, prompt logs, verification & ethical framework
    ├── accessibility.md    # Accessibility audit, semantic design, and multimodal alternatives
    └── sustainability.md   # AI carbon research + concrete low-carbon web engineering steps
```

## Key Site Features

- **12 Interactive Artifact Exhibits:** Embedded Twine game (*The Interview That Learns You*), 8-page investigative PDF zine (*AI & Labor*), interactive Week 3 Before/After Selfie Comparison Slider, Week 9 *Mira Vale* Curated Exhibition Archive, Google My Maps infrastructure explorer, Kumu NVIDIA H100 supply network, Voyant distant reading comparison, looping GIF remix, comic, carbon infographic, and 2047 design-fiction permit.
- **Procedural Ambient Soundtrack:** Synthesized client-side via Web Audio API (`0 KB` audio download) with persistent Play/Pause, track mood selector, and volume controls.
- **Accessibility & Low-Carbon Design:** Strict `H1 → H2 → H3` heading hierarchy, WCAG AA contrast, full keyboard navigation, `prefers-reduced-motion` support, on-demand heavy embeds, and **82.3% image payload compression** (`7.63 MB → 1.35 MB`).

## Local Preview

Because the site uses static HTML, CSS, and ES6 JavaScript, you can preview it locally with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## License

Portfolio code and original student writing/artifacts are licensed under the [MIT License](LICENSE). Third-party tools, datasets, and source materials retain their respective stated licenses in each artifact's Attribution box.
