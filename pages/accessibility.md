# Accessibility

This site was built by **Le Anh Tu** for DH 101.

I treat accessibility as part of the design process, not as a final checklist. My goal is to make the ideas in each project understandable through more than one route: visual material should have text alternatives, complex graphics should have explanations, links should describe their destinations, and interactive work should be introduced clearly.

## What I have done

I have worked to make the site and its completed makes more accessible by:

- writing concise, meaningful alternative text for informative images and visual artifacts, including AI-generated portraits, comic panels, GIFs, maps, network visualizations, zine graphics, the carbon-footprint infographic, and the design-fiction document;
- providing longer written descriptions or summaries when a visual artifact is too complex for a short alt-text description to communicate its purpose and main ideas;
- describing the main findings and relationships in maps and network diagrams in surrounding text, rather than expecting visitors to interpret visual position, lines, or color on their own;
- using descriptive link text so visitors can understand the purpose of a link without relying on nearby wording or a bare URL;
- checking foreground and background color combinations with the WebAIM Contrast Checker and adjusting combinations that did not meet the intended contrast requirements;
- reviewing pages with the WAVE Accessibility Evaluator and correcting the issues I could identify;
- checking that the site can be navigated using a keyboard and that keyboard focus remains visible;
- organizing content with clear headings, short sections, and readable paragraphs so visitors can scan and navigate the material;
- enforcing strict semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), a skip-to-main-content link, and sequential heading levels (`H1 → H2 → H3` with a single `H1` per view, including fixing an out-of-order heading in the Sustainability page);
- supporting `prefers-reduced-motion` and providing a manual **Reduce Motion** toggle so starfield parallax and scroll animations pause cleanly for visitors sensitive to motion;
- ensuring the ambient background soundtrack never auto-plays without user consent or interaction and includes an always-accessible keyboard-focusable **Mute / Pause & Volume** controller (WCAG 1.4.2 Audio Control);
- making interactive visual tools—including the Week 3 before/after selfie comparison slider and the artifact lightbox modal—fully operable with keyboard controls and `Escape` dismissal.

## Accessibility across different kinds of work

The projects use different media, so accessibility requires more than one approach:

- **Images and comics:** Alt text identifies the important visual content. For a sequence such as *The Last-Minute Essay*, panel descriptions help communicate the story's progression and its conclusion about using AI to support rather than replace learning.
- **GIFs and motion:** A written description explains the transition and the relationship between the two images, so the idea is not available only to someone who can see the animation.
- **Maps and network visualizations:** Text summaries explain the layers, major nodes, and relationships. They also communicate limitations—for example, a mapped location or a company-level connection should not be mistaken for proof of a complete supply chain.
- **Zines and infographics:** Headings, explanatory text, source notes, and descriptions of diagrams help make the argument available beyond the visual arrangement. Important information should not depend on color alone.
- **Interactive projects:** The bot and Twine game are introduced with descriptions of their purpose and structure. Because they use third-party platforms, some interface and accessibility behavior is controlled by those platforms rather than by my site.

## Ongoing work and limitations

Accessibility is an ongoing process. Alternative text cannot explain every detail of a complex graphic, automated checkers cannot identify every barrier, and a page that works with a keyboard may still be difficult for someone using a screen reader or another assistive technology. External platforms may also change their interfaces or accessibility features without my control.

I will continue reviewing the completed project pages as I revise them. In particular, I want to keep checking that informative images have useful text alternatives, complex visualizations have clear explanations, links are descriptive, color contrast is readable, and interactive elements can be reached and understood without relying only on a mouse or visual cues.

If you encounter a problem using this site, please contact me at **le_a7@denison.edu** and include the page URL and a brief description of the barrier. Feedback helps me identify problems that automated tools or my own testing may miss, and I will use it to improve the site.
