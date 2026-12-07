/* ==========================================================================
   DH 101 Digital Exhibition Application — Router, Motion & Interactive Views
   Preserves 100% of existing academic content from window.DH101
   ========================================================================== */
(() => {
  const { SITE, MAKES, WEEK02_REFLECTION, FINAL_ESSAY, PAGES } = window.DH101;
  const AudioEngine = window.DH101.AudioEngine;
  const CosmosCanvas = window.DH101.CosmosCanvas;

  const mainEl = document.getElementById("main-content");
  const announcerEl = document.getElementById("route-announcer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navEl = document.getElementById("primary-nav");
  const navToggleBtn = document.getElementById("nav-toggle");
  const progressBar = document.getElementById("scroll-progress-bar");
  const backToTopBtn = document.getElementById("back-to-top-btn");

  let activeFilter = "All";
  let searchQuery = "";
  let aiLogSearchQuery = "";
  let revealObserver = null;
  let revealFailsafeTimer = null;
  let lastFocusedEl = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderRichParagraphs(str) {
    return String(str ?? "")
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const safe = esc(line).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        return `<p>${safe}</p>`;
      })
      .join("");
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    if (!raw || raw === "home") return { view: "home" };
    const parts = raw.split("/");
    if (parts[0] === "makes" && parts[1]) return { view: "make-detail", id: parts[1] };
    if (parts[0] === "makes") return { view: "makes" };
    if (parts[0] === "reflections") return { view: "reflections", focusWeek: parts[1] || null };
    if (parts[0] === "final-reflection") return { view: "final-reflection" };
    if (parts[0] === "how-i-use-ai") return { view: "how-i-use-ai" };
    if (parts[0] === "sustainability") return { view: "sustainability" };
    if (parts[0] === "accessibility") return { view: "accessibility" };
    if (parts[0] === "about") return { view: "about" };
    return { view: "home" };
  }

  function getCategoryClass(category) {
    switch (category) {
      case "Visual & Remix": return "badge-violet";
      case "Text & Code": return "badge-cyan";
      case "Infrastructure & Power": return "badge-amber";
      case "Speculative & Ethics": return "badge-emerald";
      default: return "badge-cyan";
    }
  }

  function renderMakeCard(make, index) {
    const previewHtml = make.artifact.src || make.artifact.afterImage
      ? `<div class="card-media reveal-mask">
           <img
             src="${esc(make.artifact.src || make.artifact.afterImage.src)}"
             alt="${esc(make.artifact.alt || make.artifact.afterImage.alt)}"
             loading="lazy"
           />
           <span class="card-week-chip">NO. ${String(make.week).padStart(2, "0")}</span>
         </div>`
      : `<div class="card-media card-media-schematic reveal-mask">
           <div class="schematic-grid" aria-hidden="true"></div>
           <span class="schematic-label">${esc(make.medium)}</span>
           <span class="card-week-chip">NO. ${String(make.week).padStart(2, "0")}</span>
         </div>`;

    return `
      <article class="make-card reveal" style="--stagger:${(index % 4) * 65}ms">
        ${previewHtml}
        <div class="card-body">
          <div class="card-meta-row">
            <span class="badge ${getCategoryClass(make.category)}">${esc(make.category)}</span>
            <span class="card-date">${esc(make.date)}</span>
          </div>
          <h3 class="card-title">
            <a href="#/makes/${esc(make.id)}" class="card-link-overlay">${esc(make.title)}</a>
          </h3>
          <p class="card-tagline">${esc(make.tagline)}</p>
          <div class="card-footer">
            <span class="card-medium">${esc(make.medium)}</span>
            <span class="card-cta" aria-hidden="true">Inspect Exhibit →</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const featuredIds = ["week10", "week03", "week11", "week13"];
    const featuredMakes = featuredIds.map((id) => MAKES.find((m) => m.id === id)).filter(Boolean);

    const acts = [
      {
        act: "Act I • Weeks 01–05",
        title: "Interfaces, Identity & Remix",
        desc: "Reverse-engineering DALL·E's hidden 512-to-32 ranking pipeline, auditing algorithmic facial symmetry, staging academic integrity in comics, and remixing contrast in looping motion.",
        weeks: MAKES.filter((m) => m.week <= 5)
      },
      {
        act: "Act II • Weeks 06–08",
        title: "Texts, Maps & Hardware Networks",
        desc: "Catching Project Gutenberg front-matter distortion in Voyant, mapping 20 corporate, compute, and mineral sites, and charting NVIDIA H100 bottlenecks in Kumu.",
        weeks: MAKES.filter((m) => m.week >= 6 && m.week <= 8)
      },
      {
        act: "Act III • Weeks 09–11",
        title: "Curation, Play & Invisible Labor",
        desc: "Curating 5 artifacts from 16 Mira Vale bot generations, testing automated hiring coercion in Twine, and investigating outsourced Kenyan moderation in an 8-page zine.",
        weeks: MAKES.filter((m) => m.week >= 9 && m.week <= 11)
      },
      {
        act: "Act IV • Weeks 12–13",
        title: "Planetary Costs & Speculative Consent",
        desc: "Visualizing GPT-3's 552.1 t CO₂e training footprint alongside boundary caveats, and drafting a 2047 civic language permit confronting model unlearning.",
        weeks: MAKES.filter((m) => m.week >= 12)
      }
    ];

    return `
      <section class="hero-section">
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">${esc(SITE.hero.eyebrow)}</p>
            <h1 class="hero-title">${esc(SITE.hero.title)}</h1>
            <p class="hero-subtitle">${esc(SITE.hero.subtitle)}</p>
            <div class="hero-intro-box">
              ${SITE.hero.introParagraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
            <div class="hero-actions">
              <a href="#/makes" class="btn btn-primary">Enter the Exhibition (12 Makes) →</a>
              <a href="#/final-reflection" class="btn btn-secondary">Read Final Synthesis</a>
              <button type="button" id="hero-sound-btn" class="btn btn-ghost" data-audio-ignore-autostart="true">
                ♪ Enable Ambient Sound
              </button>
            </div>
          </div>

          <aside class="hero-telemetry reveal" aria-label="Exhibition topology and summary metrics">
            <div class="telemetry-header">
              <span class="telemetry-status">
                <span class="pulse-dot" aria-hidden="true"></span>
                <span>EXHIBITION MAP // DH 101</span>
              </span>
              <span>FALL 2026</span>
            </div>

            <svg class="exhibit-topology-svg" viewBox="0 0 360 190" role="img" aria-label="Diagram connecting four exhibition spheres: Identity, Creativity, Visibility, and Responsibility around the central question of being human.">
              <circle class="topo-orbit" cx="180" cy="95" r="70" fill="none" />
              <line class="topo-link" x1="72" y1="45" x2="180" y2="95" />
              <line class="topo-link" x1="288" y1="45" x2="180" y2="95" />
              <line class="topo-link" x1="72" y1="145" x2="180" y2="95" />
              <line class="topo-link" x1="288" y1="145" x2="180" y2="95" />

              <circle class="topo-node-circle" cx="72" cy="45" r="24" />
              <text class="topo-label" x="72" y="43">01</text>
              <text class="topo-sub" x="72" y="54">IDENTITY</text>

              <circle class="topo-node-circle" cx="288" cy="45" r="24" />
              <text class="topo-label" x="288" y="43">02</text>
              <text class="topo-sub" x="288" y="54">CREATIVITY</text>

              <circle class="topo-node-circle" cx="72" cy="145" r="24" />
              <text class="topo-label" x="72" y="143">03</text>
              <text class="topo-sub" x="72" y="154">VISIBILITY</text>

              <circle class="topo-node-circle" cx="288" cy="145" r="24" />
              <text class="topo-label" x="288" y="143">04</text>
              <text class="topo-sub" x="288" y="154">DUTY</text>

              <circle class="topo-node-core" cx="180" cy="95" r="30" />
              <text class="topo-label" x="180" y="93">HUMAN</text>
              <text class="topo-sub" x="180" y="104">AGENCY</text>
            </svg>

            <div class="stats-grid">
              ${SITE.hero.stats.map((s) => `
                <div class="stat-card">
                  <div class="stat-value" data-count-target="${esc(s.value)}" data-count-suffix="${esc(s.suffix)}">
                    ${esc(s.value)}${esc(s.suffix)}
                  </div>
                  <div class="stat-label">${esc(s.label)}</div>
                </div>
              `).join("")}
            </div>

            <div class="telemetry-thesis-card">
              <h2>Core Scholarly Anchors</h2>
              <ul class="anchor-list">
                <li><strong>Crawford (2021)</strong> — Extractive cloud &amp; mineral geographies</li>
                <li><strong>D'Ignazio &amp; Klein (2020)</strong> — What maps &amp; data leave out</li>
                <li><strong>Bender et al. (2021)</strong> — Stochastic fluency vs. grounding</li>
                <li><strong>Muldoon et al. (2024)</strong> — Outsourced annotation labor</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section class="home-section reveal" aria-labelledby="featured-heading">
        <div class="section-heading-row">
          <div>
            <p class="section-kicker">CURATED EXHIBITION SPOTLIGHT</p>
            <h2 id="featured-heading">Featured Critical Makes</h2>
          </div>
          <a href="#/makes" class="text-link">Explore All 12 Makes →</a>
        </div>
        <div class="section-rule" aria-hidden="true"></div>
        <div class="exhibit-spotlight-grid">
          ${featuredMakes.map((m, i) => renderMakeCard(m, i)).join("")}
        </div>
      </section>

      <section class="home-section reveal" aria-labelledby="timeline-heading">
        <div class="section-heading-row">
          <div>
            <p class="section-kicker">SEMESTER TRAJECTORY</p>
            <h2 id="timeline-heading">Thirteen Weeks in Four Acts</h2>
          </div>
          <a href="#/reflections" class="text-link">Read All 13 Reflections →</a>
        </div>
        <div class="section-rule" aria-hidden="true"></div>

        <div class="constellation-timeline">
          ${acts.map((act) => `
            <article class="timeline-act reveal">
              <div class="timeline-node" aria-hidden="true"></div>
              <div class="timeline-content">
                <p class="timeline-act-label">${esc(act.act)}</p>
                <h3>${esc(act.title)}</h3>
                <p class="timeline-act-desc">${esc(act.desc)}</p>
                <div class="timeline-chips">
                  ${act.weeks.map((w) => `
                    <a href="#/makes/${esc(w.id)}" class="week-chip">
                      <span>W${String(w.week).padStart(2, "0")}</span> ${esc(w.title)}
                    </a>
                  `).join("")}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="home-section reveal" aria-labelledby="pillars-heading">
        <div class="section-heading-row">
          <div>
            <p class="section-kicker">DOCUMENTATION &amp; ETHICS</p>
            <h2 id="pillars-heading">Transparency, Ecology &amp; Access</h2>
          </div>
        </div>
        <div class="section-rule" aria-hidden="true"></div>
        <div class="pillars-grid">
          <article class="pillar-card">
            <h3>How I Use AI</h3>
            <p>Full 12-make tool matrix, verbatim prompts vs. summaries, four concrete inclusion/modification audits, and ethical engagement with Bender et al., D'Ignazio &amp; Klein, and Crawford.</p>
            <a href="#/how-i-use-ai" class="text-link">Inspect AI Logs &amp; Policy →</a>
          </article>
          <article class="pillar-card">
            <h3>Sustainability &amp; Ethics</h3>
            <p>GPT-3's 552.1 t CO₂e estimate, 7-day personal query audit, plus concrete portfolio optimizations cutting image weight by 82.3% (7.63 MB → 1.35 MB) and 0 KB Web Audio.</p>
            <a href="#/sustainability" class="text-link">View Ecological Audit →</a>
          </article>
          <article class="pillar-card">
            <h3>Accessibility Engineering</h3>
            <p>Strict H1 → H2 → H3 hierarchy, WCAG AA contrast in both themes, keyboard-accessible comparison slider &amp; lightbox, reduced-motion support, and multimodal artifact descriptions.</p>
            <a href="#/accessibility" class="text-link">Read Accessibility Statement →</a>
          </article>
        </div>

        <aside class="glass-panel home-closing-banner reveal" aria-label="Continue to Final Synthesis">
          <div>
            <p class="eyebrow">NEXT STOP IN THE EXHIBITION</p>
            <h3>What Does It Mean to Be Human in the Age of AI?</h3>
            <p>Follow the four-chapter synthesis uniting Identity, Creativity, Visibility, and Responsibility.</p>
          </div>
          <a href="#/final-reflection" class="btn btn-primary">Read Final Essay →</a>
        </aside>
      </section>
    `;
  }

  function renderMakesGallery() {
    const categories = ["All", "Visual & Remix", "Text & Code", "Infrastructure & Power", "Speculative & Ethics"];
    const filtered = MAKES.filter((m) => {
      const catOk = activeFilter === "All" || m.category === activeFilter;
      const q = searchQuery.toLowerCase();
      const textOk = !q || [m.title, m.medium, m.tagline, m.category, m.attribution.tools, ...m.courseConcepts]
        .join(" ").toLowerCase().includes(q);
      return catOk && textOk;
    });

    return `
      <section class="page-header">
        <p class="eyebrow">ARTIFACT ARCHIVE • WEEKS 01–13</p>
        <h1>Critical Making Gallery</h1>
        <p class="page-lead">Twelve complete artifacts pairing live embeds, interactive inspections, process experimentation, 150–300+ word reflections, and full AI/source attributions.</p>
      </section>

      <section class="gallery-controls" aria-label="Filter makes by theme or keyword">
        <div class="filter-pills" role="group" aria-label="Category filters">
          ${categories.map((cat) => `
            <button
              type="button"
              class="filter-pill ${activeFilter === cat ? "is-active" : ""}"
              data-filter-cat="${esc(cat)}"
              aria-pressed="${activeFilter === cat ? "true" : "false"}"
            >${esc(cat)}</button>
          `).join("")}
        </div>
        <div class="search-wrap">
          <label for="makes-search" class="sr-only">Search makes</label>
          <input
            id="makes-search"
            type="search"
            class="search-input"
            placeholder="Search tools, readings, or topics..."
            value="${esc(searchQuery)}"
          />
        </div>
      </section>

      <section aria-labelledby="gallery-results-heading">
        <h2 id="gallery-results-heading" class="gallery-results-heading">Exhibition Artifacts (${filtered.length} shown)</h2>
        ${filtered.length
          ? `<div class="makes-grid">
               ${filtered.map((m, i) => renderMakeCard(m, i)).join("")}
             </div>`
          : `<div class="empty-state">
               <p>No makes match "${esc(searchQuery)}" in ${esc(activeFilter)}.</p>
               <button type="button" id="reset-filters-btn" class="btn btn-secondary">Reset Filters</button>
             </div>`
        }
      </section>
    `;
  }

  function renderArtifactStage(make) {
    const a = make.artifact;

    if (a.type === "pipeline") {
      const firstStage = a.pipelineStages[0];
      return `
        <div class="artifact-stage-card exhibit-pipeline">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="pipeline-grid" role="group" aria-label="Inspect DALL·E pipeline stages">
            ${a.pipelineStages.map((st, idx) => `
              <button
                type="button"
                class="pipeline-node ${idx === 0 ? "is-active" : ""}"
                data-pipeline-step="${esc(st.step)}"
                aria-pressed="${idx === 0 ? "true" : "false"}"
              >
                <span class="pipeline-step">STAGE ${esc(st.step)}</span>
                <h3>${esc(st.name)}</h3>
                <p>${esc(st.detail)}</p>
              </button>
            `).join("")}
          </div>
          <div id="pipeline-inspector-panel" class="essay-callout-panel" aria-live="polite">
            <span class="badge badge-cyan">Active Stage ${esc(firstStage.step)}</span>
            <p class="essay-detail-title"><strong>${esc(firstStage.name)}:</strong> ${esc(firstStage.detail)}</p>
          </div>
          <div class="pipeline-contrast-strip">
            <div class="mini-stat-card">
              <h3>What the Interface Displays</h3>
              <p>A prompt bar and 32 curated final candidates—appearing fast, clean, and effortless.</p>
            </div>
            <div class="mini-stat-card">
              <h3>What the Interface Conceals</h3>
              <p>512 generated candidates, CLIP ranking logic, training dataset consent, filtering rules, and human labor.</p>
            </div>
          </div>
          <div class="artifact-actions">
            <a href="${esc(a.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${esc(a.externalLabel)} ↗</a>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "comparison") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="comparison-widget" id="comparison-widget">
            <div class="comparison-viewport">
              <img src="${esc(a.afterImage.src)}" alt="${esc(a.afterImage.alt)}" class="comparison-img-base" />
              <div class="comparison-overlay" id="comparison-overlay">
                <img src="${esc(a.beforeImage.src)}" alt="${esc(a.beforeImage.alt)}" class="comparison-img-top" />
              </div>
              <div class="comparison-divider" id="comparison-divider" style="left: 50%;" aria-hidden="true">
                <span class="comparison-handle">◀ ▶</span>
              </div>
              <span class="comp-tag comp-tag-left">${esc(a.beforeImage.label)}</span>
              <span class="comp-tag comp-tag-right">${esc(a.afterImage.label)}</span>
            </div>
            <div class="comparison-controls">
              <label for="comparison-slider" class="comp-slider-label">
                Compare DALL·E vs. Canva AI (<span id="comparison-pct">50</span>%)
              </label>
              <input id="comparison-slider" type="range" min="0" max="100" value="50" class="comp-range" />
              <div class="artifact-actions">
                <button type="button" class="btn btn-secondary" data-lightbox-src="${esc(a.beforeImage.src)}" data-lightbox-alt="${esc(a.beforeImage.alt)}" data-lightbox-title="${esc(a.beforeImage.label)}">Inspect DALL·E Portrait</button>
                <button type="button" class="btn btn-secondary" data-lightbox-src="${esc(a.afterImage.src)}" data-lightbox-alt="${esc(a.afterImage.alt)}" data-lightbox-title="${esc(a.afterImage.label)}">Inspect Canva AI Portrait</button>
              </div>
            </div>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "image" && make.id === "week04") {
      const beats = [
        { n: "PANEL 01", label: "Assignment Given" },
        { n: "PANEL 02", label: "Week Spent Gaming" },
        { n: "PANEL 03", label: "Deadline Panic" },
        { n: "PANEL 04", label: "Turning to AI" },
        { n: "PANEL 05", label: "Copying & Relief" },
        { n: "PANEL 06", label: "Teacher Reframing" }
      ];
      return `
        <div class="artifact-stage-card exhibit-comic-plate">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <figure class="artifact-figure reveal-mask">
            <img src="${esc(a.src)}" alt="${esc(a.alt)}" class="artifact-img" loading="lazy" />
            <figcaption class="artifact-caption">${esc(a.caption)}</figcaption>
          </figure>
          <div class="comic-beat-strip" aria-label="Six-panel narrative sequence">
            ${beats.map((b) => `<div class="comic-beat"><strong>${esc(b.n)}</strong><span>${esc(b.label)}</span></div>`).join("")}
          </div>
          <div class="artifact-actions">
            <button type="button" class="btn btn-primary" data-lightbox-src="${esc(a.src)}" data-lightbox-alt="${esc(a.alt)}" data-lightbox-title="${esc(make.title)}">Expand Full Comic</button>
            ${a.original && a.original !== a.src ? `<a href="${esc(a.original)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open Archival PNG ↗</a>` : ""}
          </div>
        </div>
      `;
    }

    if (a.type === "image" && make.id === "week12") {
      return `
        <div class="artifact-stage-card exhibit-ecology-story">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="eco-hero-grid">
            <figure class="artifact-figure reveal-mask">
              <img src="${esc(a.src)}" alt="${esc(a.alt)}" class="artifact-img" loading="lazy" />
              <figcaption class="artifact-caption">${esc(a.caption)}</figcaption>
            </figure>
            <div>
              <div class="mini-stat-card">
                <span class="badge badge-amber">GPT-3 Training Estimate</span>
                <p class="eco-big-number">552.1 t CO₂e</p>
                <p class="eco-energy-line">1,287 MWh electricity</p>
              </div>
              <div class="eco-comp-list">
                <div class="eco-comp-item">
                  <div class="eco-comp-top">
                    <span>Avg U.S. Household</span>
                    <span class="eco-comp-val">11.5 household-years</span>
                  </div>
                  <div class="scale-bar-track"><div class="scale-bar-fill" style="--bar-pct: 42%;"></div></div>
                </div>
                <div class="eco-comp-item">
                  <div class="eco-comp-top">
                    <span>NY–London Round Trips</span>
                    <span class="eco-comp-val">560 flight-equivalents</span>
                  </div>
                  <div class="scale-bar-track"><div class="scale-bar-fill" style="--bar-pct: 82%;"></div></div>
                </div>
              </div>
              <div class="artifact-actions">
                <button type="button" class="btn btn-primary" data-lightbox-src="${esc(a.src)}" data-lightbox-alt="${esc(a.alt)}" data-lightbox-title="${esc(make.title)}">Inspect Full Infographic</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (a.type === "image" && make.id === "week13") {
      return `
        <div class="artifact-stage-card exhibit-dossier">
          <div class="dossier-seals">
            <span class="badge badge-cyan">CASE FILE: WREN RIVER // 2047</span>
            <span class="badge badge-emerald">Text Translation: Conditionally Renewed</span>
            <span class="badge badge-amber">Synthetic Speech: Suspended</span>
            <span class="badge badge-violet">Audit: Mandated</span>
          </div>
          <p class="artifact-summary">${esc(a.summary)}</p>
          <figure class="artifact-figure reveal-mask">
            <img src="${esc(a.src)}" alt="${esc(a.alt)}" class="artifact-img" loading="lazy" />
            <figcaption class="artifact-caption">${esc(a.caption)}</figcaption>
          </figure>
          <div class="artifact-actions">
            <button type="button" class="btn btn-primary" data-lightbox-src="${esc(a.src)}" data-lightbox-alt="${esc(a.alt)}" data-lightbox-title="${esc(make.title)}">Inspect Permit Document</button>
            ${a.original && a.original !== a.src ? `<a href="${esc(a.original)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open Archival PNG ↗</a>` : ""}
          </div>
        </div>
      `;
    }

    if (a.type === "image") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <figure class="artifact-figure reveal-mask">
            <img src="${esc(a.src)}" alt="${esc(a.alt)}" class="artifact-img" loading="lazy" />
            <figcaption class="artifact-caption">${esc(a.caption)}</figcaption>
          </figure>
          <div class="artifact-actions">
            <button type="button" class="btn btn-primary" data-lightbox-src="${esc(a.src)}" data-lightbox-alt="${esc(a.alt)}" data-lightbox-title="${esc(make.title)}">Expand Full View</button>
            ${a.original && a.original !== a.src ? `<a href="${esc(a.original)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open Archival PNG ↗</a>` : ""}
          </div>
        </div>
      `;
    }

    if (a.type === "gif") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="exhibit-cinema-frame">
            <figure class="artifact-figure">
              <img src="${esc(a.src)}" alt="${esc(a.alt)}" class="artifact-img" loading="lazy" />
              <figcaption class="artifact-caption">${esc(a.caption)}</figcaption>
            </figure>
            <div class="cinema-cadence-bar" aria-label="Looping transition cadence">
              <span>01 // Horse-Headed Figure</span>
              <span class="cinema-flare-badge">~4s Bright Flare Bridge</span>
              <span>02 // Outdoor Pair Photograph</span>
            </div>
          </div>
          <div class="artifact-actions">
            <button type="button" class="btn btn-primary" data-lightbox-src="${esc(a.src)}" data-lightbox-alt="${esc(a.alt)}" data-lightbox-title="${esc(make.title)}">Expand Full Motion Frame</button>
          </div>
        </div>
      `;
    }

    if (a.type === "voyant") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="exhibit-split-analysis">
            <div class="split-lens-card is-voyant">
              <span class="badge badge-amber">Quantitative Distant Reading</span>
              <h3>Voyant Tools Lens</h3>
              <p>Measures word frequencies, Trends, and Links across the file—revealing that Project Gutenberg legal boilerplate dominated raw counts.</p>
            </div>
            <div class="split-lens-card is-gpt">
              <span class="badge badge-violet">Probabilistic Synthesis</span>
              <h3>ChatGPT Literary Reading</h3>
              <p>Offered fluent commentary on grief and “Nevermore,” requiring line-by-line checking to keep alternative Gothic-omen readings alive.</p>
            </div>
          </div>
          <div class="embed-stack">
            ${a.embeds.map((em, idx) => `
              <div class="lazy-embed-box">
                <div class="lazy-embed-header">
                  <div>
                    <h3>${esc(em.title)}</h3>
                    <p>${esc(em.description)}</p>
                  </div>
                  <div class="lazy-embed-actions">
                    <button type="button" class="btn btn-primary" data-mount-iframe="${esc(em.url)}" data-iframe-title="${esc(em.title)}" data-target-id="voyant-slot-${idx}">
                      Load Live Voyant View
                    </button>
                    <a href="${esc(em.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open Externally ↗</a>
                  </div>
                </div>
                <div id="voyant-slot-${idx}" class="iframe-slot"></div>
              </div>
            `).join("")}
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "map") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="three-col-grid">
            ${a.layers.map((l) => `
              <div class="mini-stat-card">
                <span class="badge badge-amber">${esc(l.count)}</span>
                <h3>${esc(l.name)}</h3>
                <p>${esc(l.note)}</p>
              </div>
            `).join("")}
          </div>
          <div class="lazy-embed-box">
            <div class="lazy-embed-header">
              <div>
                <h3>Interactive 3-Layer Google My Maps Explorer</h3>
                <p>Activated on demand to reduce unnecessary external network transfer.</p>
              </div>
              <div class="lazy-embed-actions">
                <button type="button" class="btn btn-primary" data-mount-iframe="${esc(a.embedUrl)}" data-iframe-title="AI Infrastructure Digital Map" data-target-id="map-slot">
                  Launch Interactive Map
                </button>
                <a href="${esc(a.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open Full Map ↗</a>
              </div>
            </div>
            <div id="map-slot" class="iframe-slot"></div>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "kumu") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="chip-row">
            ${a.keyNodes.map((n) => `<span class="concept-chip">${esc(n)}</span>`).join("")}
          </div>
          <div class="lazy-embed-box">
            <div class="lazy-embed-header">
              <div>
                <h3>Interactive Kumu Supply Network Graph</h3>
                <p>Inspect nodes, edges, and fabrication dependencies on demand.</p>
              </div>
              <div class="lazy-embed-actions">
                <button type="button" class="btn btn-primary" data-mount-iframe="${esc(a.embedUrl)}" data-iframe-title="NVIDIA H100 Supply Network" data-target-id="kumu-slot">
                  Launch Kumu Network
                </button>
              </div>
            </div>
            <div id="kumu-slot" class="iframe-slot"></div>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "exhibition") {
      return `
        <div class="artifact-stage-card">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <p class="audit-banner">${esc(a.auditStats)}</p>
          <div class="exhibition-grid">
            ${a.curatedArtifacts.map((item, idx) => `
              <article class="exhibition-card">
                <span class="pipeline-step">ACCESSION 0${idx + 1} • ${esc(item.theme)}</span>
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.description)}</p>
              </article>
            `).join("")}
          </div>
          <div class="artifact-actions">
            <a href="${esc(a.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${esc(a.externalLabel)} ↗</a>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "twine") {
      return `
        <div class="artifact-stage-card exhibit-terminal">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <div class="three-col-grid">
            ${a.variables.map((v) => `
              <div class="mini-stat-card">
                <code class="var-pill">${esc(v.name)}</code>
                <p>${esc(v.role)}</p>
              </div>
            `).join("")}
          </div>
          <div class="lazy-embed-box">
            <div class="lazy-embed-header">
              <div>
                <h3>Playable Twine 2 / Harlowe Simulation</h3>
                <p>Click below to boot EVAL's automated interview right inside this frame.</p>
              </div>
              <div class="lazy-embed-actions">
                <button type="button" class="btn btn-primary" data-mount-iframe="${esc(a.embedUrl)}" data-iframe-title="The Interview That Learns You" data-target-id="twine-slot" data-height="680">
                  Start Interview Simulation
                </button>
                <a href="${esc(a.embedUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open Fullscreen Tab ↗</a>
              </div>
            </div>
            <div id="twine-slot" class="iframe-slot"></div>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    if (a.type === "pdf") {
      return `
        <div class="artifact-stage-card exhibit-magazine">
          <p class="artifact-summary">${esc(a.summary)}</p>
          <ul class="bullet-list">
            ${a.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>
          <div class="lazy-embed-box">
            <div class="lazy-embed-header">
              <div>
                <h3>8-Page Investigative Zine PDF</h3>
                <p>Embedded PDF viewer loads on demand or opens directly in a full browser tab.</p>
              </div>
              <div class="lazy-embed-actions">
                <button type="button" class="btn btn-primary" data-mount-pdf="${esc(a.pdfUrl)}" data-target-id="pdf-slot">
                  Load Zine Reader In-Page
                </button>
                <a href="${esc(a.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Open / Download PDF ↗</a>
              </div>
            </div>
            <div id="pdf-slot" class="iframe-slot"></div>
          </div>
          <p class="artifact-caption">${esc(a.caption)}</p>
        </div>
      `;
    }

    return "";
  }

  function renderMakeDetail(id) {
    const idx = MAKES.findIndex((m) => m.id === id);
    const make = MAKES[idx >= 0 ? idx : 0];
    const prev = idx > 0 ? MAKES[idx - 1] : null;
    const next = idx < MAKES.length - 1 ? MAKES[idx + 1] : null;

    return `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/home">Home</a> <span aria-hidden="true">/</span>
        <a href="#/makes">Makes</a> <span aria-hidden="true">/</span>
        <span aria-current="page">Week ${String(make.week).padStart(2, "0")}</span>
      </nav>

      <header class="make-detail-header">
        <div class="card-meta-row">
          <span class="badge ${getCategoryClass(make.category)}">${esc(make.category)}</span>
          <span class="badge badge-outline">Week ${String(make.week).padStart(2, "0")} • ${esc(make.medium)}</span>
          <span class="card-date">${esc(make.date)}</span>
        </div>
        <h1>${esc(make.title)}</h1>
        <p class="page-lead">${esc(make.tagline)}</p>
        <div class="chip-row">
          ${make.courseConcepts.map((c) => `<span class="concept-chip">${esc(c)}</span>`).join("")}
        </div>
      </header>

      <section class="detail-section" aria-labelledby="artifact-heading">
        <h2 id="artifact-heading">The Artifact</h2>
        ${renderArtifactStage(make)}
      </section>

      <section class="detail-section reveal" aria-labelledby="process-heading">
        <h2 id="process-heading">Process, Experimentation &amp; Iteration</h2>
        <details class="process-accordion" open>
          <summary>
            <span>Development &amp; Experimentation Notes (${make.processNotes.length} steps)</span>
            <span class="card-date">Toggle</span>
          </summary>
          <div class="process-accordion-body">
            <ul class="bullet-list">
              ${make.processNotes.map((n) => `<li>${esc(n)}</li>`).join("")}
            </ul>
          </div>
        </details>
      </section>

      <section class="detail-section reveal" aria-labelledby="reflection-heading">
        <h2 id="reflection-heading">Artifact Reflection &amp; Course Connections</h2>
        <article class="glass-panel reflection-panel">
          <p class="prompt-question"><strong>Guiding Question:</strong> ${esc(make.reflection.promptQuestion)}</p>
          <h3>Key Insight</h3>
          ${renderRichParagraphs(make.reflection.keyInsight)}
          <h3>Example &amp; Evidence</h3>
          ${renderRichParagraphs(make.reflection.exampleEvidence)}
          <h3>Next Steps</h3>
          ${renderRichParagraphs(make.reflection.nextSteps)}
          <p class="panel-link-row">
            <a href="#/reflections/${esc(make.id)}" class="text-link">View in Semester Reflection Timeline →</a>
          </p>
        </article>
      </section>

      <section class="detail-section reveal" aria-labelledby="attribution-heading">
        <h2 id="attribution-heading">Attribution, Sources &amp; AI-Use Log</h2>
        <div class="attribution-box">
          <div class="attr-row">
            <h3>Tools Used</h3>
            <p>${esc(make.attribution.tools)}</p>
          </div>
          <div class="attr-row">
            <h3>Prompts &amp; Tasks</h3>
            <p>${esc(make.attribution.prompts)}</p>
          </div>
          <div class="attr-row">
            <h3>AI Contributions</h3>
            <p>${esc(make.attribution.aiGenerated)}</p>
          </div>
          <div class="attr-row">
            <h3>Human Decisions &amp; Verification</h3>
            <p>${esc(make.attribution.humanDecisions)}</p>
          </div>
          <div class="attr-row">
            <h3>Sources</h3>
            <p>${esc(make.attribution.sources)}</p>
          </div>
          <div class="attr-row">
            <h3>Licenses</h3>
            <p>${esc(make.attribution.licenses)}</p>
          </div>
        </div>
        <p class="panel-link-row">
          <span class="card-date">Logged: ${esc(make.attribution.aiLogDate)}</span>
          <a href="#/how-i-use-ai" class="text-link">Open Full AI Transparency Statement →</a>
        </p>
      </section>

      <nav class="pager-nav" aria-label="Adjacent makes navigation">
        ${prev ? `<a href="#/makes/${esc(prev.id)}" class="pager-btn">← Week ${String(prev.week).padStart(2, "0")}: ${esc(prev.title)}</a>` : `<span></span>`}
        ${next ? `<a href="#/makes/${esc(next.id)}" class="pager-btn pager-next">Week ${String(next.week).padStart(2, "0")}: ${esc(next.title)} →</a>` : `<span></span>`}
      </nav>
    `;
  }

  function renderReflections(focusWeek) {
    const timeline = [];
    MAKES.forEach((m) => {
      timeline.push({
        id: m.id,
        week: m.week,
        title: `Week ${String(m.week).padStart(2, "0")} — ${m.title}`,
        promptQuestion: m.reflection.promptQuestion,
        keyInsight: m.reflection.keyInsight,
        exampleEvidence: m.reflection.exampleEvidence,
        nextSteps: m.reflection.nextSteps,
        hasMake: true
      });
      if (m.week === 1) {
        timeline.push({
          id: WEEK02_REFLECTION.id,
          week: 2,
          title: WEEK02_REFLECTION.title,
          promptQuestion: WEEK02_REFLECTION.promptQuestion,
          keyInsight: WEEK02_REFLECTION.keyInsight,
          exampleEvidence: WEEK02_REFLECTION.aiLogNote,
          nextSteps: null,
          hasMake: false
        });
      }
    });

    return `
      <section class="page-header">
        <p class="eyebrow">SEMESTER INTELLECTUAL EVOLUTION</p>
        <h1>Weekly Reflections (Weeks 01–13)</h1>
        <p class="page-lead">Tracing how weekly making reshaped my thesis—from early questions about artistic prompting to structural investigations of labor, energy, and community data sovereignty.</p>
        <div class="hero-actions">
          <a href="#/final-reflection" class="btn btn-primary">Read Capstone Final Synthesis →</a>
        </div>
      </section>

      <nav class="sticky-subnav" aria-label="Jump to reflection week">
        <span class="essay-nav-label">Jump to Week:</span>
        <div class="essay-nav-pills">
          ${timeline.map((r) => `
            <button type="button" class="week-chip" data-scroll-target="reflect-${esc(r.id)}">
              <span>W${String(r.week).padStart(2, "0")}</span>
            </button>
          `).join("")}
        </div>
      </nav>

      <div class="reflections-stack">
        ${timeline.map((r) => `
          <article id="reflect-${esc(r.id)}" class="glass-panel reflection-card reveal ${focusWeek === r.id ? "is-highlighted" : ""}">
            <div class="card-meta-row">
              <span class="badge badge-cyan">Week ${String(r.week).padStart(2, "0")}</span>
              ${r.hasMake ? `<a href="#/makes/${esc(r.id)}" class="text-link">Open Paired Make →</a>` : `<span class="badge badge-outline">Reflection-Only Week</span>`}
            </div>
            <h2>${esc(r.title)}</h2>
            <p class="prompt-question"><strong>Prompt:</strong> ${esc(r.promptQuestion)}</p>
            <h3>Key Insight</h3>
            ${renderRichParagraphs(r.keyInsight)}
            <h3>Evidence &amp; Context</h3>
            ${renderRichParagraphs(r.exampleEvidence)}
            ${r.nextSteps ? `<h3>Next Steps</h3>${renderRichParagraphs(r.nextSteps)}` : ""}
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderEssayInteractive(ch) {
    const inter = ch.interactive;
    if (!inter) return "";

    if (inter.type === "identity-compare") {
      return `
        <div class="essay-interactive-box">
          <h3>Interactive Portrait Comparison</h3>
          <div class="comparison-widget">
            <div class="comparison-viewport">
              <img src="${esc(inter.afterSrc)}" alt="${esc(inter.afterAlt)}" class="comparison-img-base" />
              <div class="comparison-overlay" id="essay-comp-overlay">
                <img src="${esc(inter.beforeSrc)}" alt="${esc(inter.beforeAlt)}" class="comparison-img-top" />
              </div>
              <div class="comparison-divider" id="essay-comp-divider" style="left: 50%;" aria-hidden="true">
                <span class="comparison-handle">◀ ▶</span>
              </div>
              <span class="comp-tag comp-tag-left">${esc(inter.beforeLabel)}</span>
              <span class="comp-tag comp-tag-right">${esc(inter.afterLabel)}</span>
            </div>
            <div class="comparison-controls">
              <label for="essay-comp-slider" class="comp-slider-label">
                Adjust DALL·E vs. Canva AI split (<span id="essay-comp-pct">50</span>%)
              </label>
              <input id="essay-comp-slider" type="range" min="0" max="100" value="50" class="comp-range" />
              <div class="essay-preset-row" role="group" aria-label="Comparison view presets">
                <button type="button" class="filter-pill" data-essay-split="100">DALL·E (100%)</button>
                <button type="button" class="filter-pill is-active" data-essay-split="50">Split (50/50)</button>
                <button type="button" class="filter-pill" data-essay-split="0">Canva AI (100%)</button>
              </div>
            </div>
          </div>
          <p class="essay-static-caption">${esc(inter.explanation)}</p>
        </div>
      `;
    }

    if (inter.type === "weaver-toggle") {
      const first = inter.readings[0];
      return `
        <div class="essay-interactive-box">
          <h3>Interactive Artifact Re-Reading: ${esc(inter.artifactName)}</h3>
          <p class="essay-inter-intro">${esc(inter.intro)}</p>
          <div class="essay-toggle-bar" role="group" aria-label="Switch Perennial Weaver interpretation">
            ${inter.readings.map((r, idx) => `
              <button
                type="button"
                class="filter-pill ${idx === 0 ? "is-active" : ""}"
                data-weaver-id="${esc(r.id)}"
                aria-pressed="${idx === 0 ? "true" : "false"}"
              >${esc(r.label)}</button>
            `).join("")}
          </div>
          <div id="weaver-reading-panel" class="essay-callout-panel" aria-live="polite">
            <p><strong>${esc(first.label)}:</strong> ${esc(first.summary)}</p>
          </div>
          <div class="essay-both-summary">
            ${inter.readings.map((r) => `
              <div class="essay-mini-note">
                <strong>${esc(r.label)}:</strong> ${esc(r.summary)}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (inter.type === "visibility-layers") {
      const firstLayer = inter.layers[0];
      return `
        <div class="essay-interactive-box">
          <h3>Interactive Five-Layer System Anatomy</h3>
          <p class="essay-inter-intro">${esc(inter.intro)}</p>
          <div class="essay-layers-grid">
            <div class="essay-layer-list" role="group" aria-label="Select AI infrastructure layer">
              ${inter.layers.map((layer, idx) => `
                <button
                  type="button"
                  class="essay-layer-btn ${idx === 0 ? "is-active" : ""}"
                  data-layer-step="${esc(layer.step)}"
                  aria-pressed="${idx === 0 ? "true" : "false"}"
                >
                  <span class="essay-layer-num">LAYER ${esc(layer.step)}</span>
                  <span class="essay-layer-title">${esc(layer.title)}</span>
                  <span class="essay-layer-preview">${esc(layer.source)}</span>
                </button>
              `).join("")}
            </div>
            <div id="essay-layer-detail" class="essay-callout-panel" aria-live="polite">
              <span class="badge badge-amber">Layer ${esc(firstLayer.step)} • ${esc(firstLayer.source)}</span>
              <p class="essay-detail-title"><strong>${esc(firstLayer.title)}</strong></p>
              <p>${esc(firstLayer.summary)}</p>
            </div>
          </div>
        </div>
      `;
    }

    if (inter.type === "permit-scenario") {
      const actualOpt = inter.options.find((o) => o.isActual) || inter.options[2];
      return `
        <div class="essay-interactive-box">
          <h3>Interactive Scenario: 2047 Civic Language Governance</h3>
          <p class="essay-inter-intro">${esc(inter.prompt)}</p>
          <div class="essay-decision-grid" role="group" aria-label="Compare 2047 permit governance options">
            ${inter.options.map((opt) => `
              <button
                type="button"
                class="essay-decision-card ${opt.isActual ? "is-actual is-active" : ""}"
                data-permit-opt="${esc(opt.id)}"
                aria-pressed="${opt.isActual ? "true" : "false"}"
              >
                <span class="essay-decision-title">${esc(opt.title)}</span>
                <span class="essay-decision-text">${esc(opt.tradeoff)}</span>
              </button>
            `).join("")}
          </div>
          <div id="essay-permit-feedback" class="essay-callout-panel" aria-live="polite">
            <span class="badge badge-emerald">Design-Fiction Trade-Off Analysis</span>
            <p><strong>${esc(actualOpt.title)}:</strong> ${esc(actualOpt.tradeoff)}</p>
          </div>
        </div>
      `;
    }

    return "";
  }

  function renderFinalEssay() {
    const syn = FINAL_ESSAY.synthesis;
    const firstResp = syn.responsibilities[0];

    return `
      <section class="page-header">
        <p class="eyebrow">CAPSTONE SYNTHESIS ESSAY • DH 101</p>
        <h1>${esc(FINAL_ESSAY.title)}</h1>
        <p class="page-lead">${esc(FINAL_ESSAY.subtitle)}</p>
        <p class="card-date">${esc(FINAL_ESSAY.author)}</p>
      </section>

      <nav class="essay-chapter-nav sticky-subnav" aria-label="Jump to essay chapter">
        <span class="essay-nav-label">Essay Progression:</span>
        <div class="essay-nav-pills">
          ${FINAL_ESSAY.chapters.map((ch) => `
            <button type="button" class="week-chip" data-scroll-target="${esc(ch.id)}">
              <span>${esc(ch.number.replace("CHAPTER ", ""))}</span> ${esc(ch.title)}
            </button>
          `).join("")}
          <button type="button" class="week-chip" data-scroll-target="what-makes-us-human">
            <span>★</span> What Makes Us Human?
          </button>
          <button type="button" class="week-chip" data-scroll-target="works-cited">
            <span>§</span> Works Cited
          </button>
        </div>
      </nav>

      <article class="essay-container">
        <section class="glass-panel essay-thesis-banner reveal" aria-labelledby="thesis-heading">
          <h2 id="thesis-heading">Central Thesis</h2>
          <blockquote class="essay-thesis-quote">${esc(FINAL_ESSAY.thesis)}</blockquote>
          <p>${esc(FINAL_ESSAY.intro)}</p>
        </section>

        ${FINAL_ESSAY.chapters.map((ch) => `
          <section id="${esc(ch.id)}" class="glass-panel essay-chapter reveal" aria-labelledby="${esc(ch.id)}-title">
            <div class="essay-chapter-head">
              <span class="badge badge-cyan">${esc(ch.number)}</span>
              <div class="essay-project-links">
                ${ch.projects.map((pr) => `<a href="#/makes/${esc(pr.id)}" class="week-chip">${esc(pr.label)}</a>`).join("")}
              </div>
            </div>
            <h2 id="${esc(ch.id)}-title">${esc(ch.title)}: ${esc(ch.question)}</h2>

            <div class="essay-prose">
              ${ch.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>

            ${ch.visuals ? `
              <div class="essay-visuals-grid ${ch.visuals.length === 1 ? "is-single" : ""}">
                ${ch.visuals.map((v) => `
                  <figure class="essay-visual-card reveal-mask">
                    <img src="${esc(v.src)}" alt="${esc(v.alt)}" class="artifact-img" loading="lazy" />
                    <figcaption class="artifact-caption">${esc(v.caption)}</figcaption>
                  </figure>
                `).join("")}
              </div>
            ` : ""}

            ${renderEssayInteractive(ch)}
          </section>
        `).join("")}

        <section id="what-makes-us-human" class="glass-panel essay-synthesis-box reveal" aria-labelledby="human-question-heading">
          <p class="eyebrow">FINAL SYNTHESIS</p>
          <h2 id="human-question-heading">${esc(syn.heading)}</h2>
          <div class="essay-prose">
            ${syn.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>

          <div class="essay-interactive-box essay-resp-box">
            <h3>Reflect on Four Human Responsibilities</h3>
            <p class="essay-inter-intro">Select a civic obligation below to see how it connects across my semester projects and course readings (the concluding argument above stands independently):</p>
            <div class="essay-toggle-bar" role="group" aria-label="Select a human responsibility">
              ${syn.responsibilities.map((r, idx) => `
                <button
                  type="button"
                  class="filter-pill ${idx === 0 ? "is-active" : ""}"
                  data-resp-id="${esc(r.id)}"
                  aria-pressed="${idx === 0 ? "true" : "false"}"
                >${esc(r.label)}</button>
              `).join("")}
            </div>
            <div id="essay-resp-panel" class="essay-callout-panel" aria-live="polite">
              <span class="badge badge-violet">${esc(firstResp.connection)}</span>
              <p class="essay-detail-title"><strong>${esc(firstResp.label)}:</strong> ${esc(firstResp.detail)}</p>
            </div>
          </div>
        </section>

        <section id="works-cited" class="glass-panel essay-chapter reveal" aria-labelledby="works-cited-heading">
          <h2 id="works-cited-heading">Works Cited</h2>
          <ol class="works-cited-list">
            ${FINAL_ESSAY.worksCited.map((w) => `<li>${esc(w)}</li>`).join("")}
          </ol>
        </section>
      </article>
    `;
  }

  function renderHowIUseAI() {
    const p = PAGES.howIUseAI;
    const q = aiLogSearchQuery.toLowerCase();
    const filteredLogs = MAKES.filter((m) => {
      if (!q) return true;
      return [m.title, m.attribution.tools, m.attribution.prompts, m.attribution.aiGenerated, m.attribution.humanDecisions]
        .join(" ").toLowerCase().includes(q);
    });

    return `
      <section class="page-header">
        <p class="eyebrow">TRANSPARENCY &amp; ETHICS</p>
        <h1>${esc(p.title)}</h1>
        <p class="page-lead">${esc(p.subtitle)}</p>
      </section>

      <nav class="sticky-subnav" aria-label="How I Use AI sections">
        <span class="essay-nav-label">Documentation:</span>
        <div class="essay-nav-pills">
          <button type="button" class="week-chip" data-scroll-target="ai-approach">Approach</button>
          <button type="button" class="week-chip" data-scroll-target="ai-examples">Concrete Audits</button>
          <button type="button" class="week-chip" data-scroll-target="ai-readings">Readings</button>
          <button type="button" class="week-chip" data-scroll-target="ai-policy">Policy</button>
          <button type="button" class="week-chip" data-scroll-target="ai-semester-log">13-Week Log</button>
        </div>
      </nav>

      <section id="ai-approach" class="detail-section">
        <h2>My Guiding Approach</h2>
        <div class="glass-panel">
          ${p.approach.map((para) => `<p>${esc(para)}</p>`).join("")}
        </div>
      </section>

      <section id="ai-examples" class="detail-section reveal">
        <h2>Concrete Examples: Included, Modified &amp; Verified AI Output</h2>
        <div class="two-col-grid">
          ${p.concreteExamples.map((ex) => `
            <article class="glass-panel">
              <h3>${esc(ex.title)}</h3>
              <p><strong>Context:</strong> ${esc(ex.context)}</p>
              <div class="ai-log-compare">
                <div class="ai-log-col">
                  <h4>AI Output</h4>
                  <p>${esc(ex.aiOutput)}</p>
                </div>
                <div class="ai-log-col">
                  <h4>Human Verification</h4>
                  <p>${esc(ex.humanAction)}</p>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="ai-readings" class="detail-section reveal">
        <h2>Ethical Framework: Limits, Bias &amp; Course Readings</h2>
        <div class="three-col-grid">
          ${p.ethicalReadings.map((er) => `
            <article class="glass-panel">
              <h3>${esc(er.reading)}</h3>
              <p>${esc(er.connection)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="ai-policy" class="detail-section reveal">
        <h2>Seven-Point AI Use Policy</h2>
        <div class="policy-grid">
          ${p.policy.map((item) => `
            <article class="mini-stat-card">
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.body)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="ai-semester-log" class="detail-section reveal">
        <div class="section-heading-row">
          <h2>Complete Semester AI-Use Log (Weeks 01–13)</h2>
          <div class="search-wrap">
            <label for="ai-log-search" class="sr-only">Filter AI-use logs</label>
            <input
              id="ai-log-search"
              type="search"
              class="search-input"
              placeholder="Filter logs by tool or week..."
              value="${esc(aiLogSearchQuery)}"
            />
          </div>
        </div>
        <div class="ai-log-cards">
          ${filteredLogs.map((m) => `
            <article class="ai-log-entry">
              <div class="card-meta-row">
                <span class="badge badge-cyan">Week ${String(m.week).padStart(2, "0")}</span>
                <span class="card-date">${esc(m.attribution.aiLogDate)}</span>
                <a href="#/makes/${esc(m.id)}" class="text-link">Open Artifact →</a>
              </div>
              <h3>${esc(m.title)}</h3>
              <p><strong>Tools Used:</strong> ${esc(m.attribution.tools)}</p>
              <div class="ai-log-compare">
                <div class="ai-log-col">
                  <h4>AI Contribution</h4>
                  <p>${esc(m.attribution.aiGenerated)}</p>
                </div>
                <div class="ai-log-col">
                  <h4>Human Decisions &amp; Verification</h4>
                  <p>${esc(m.attribution.humanDecisions)}</p>
                </div>
              </div>
            </article>
          `).join("")}
          ${(!q || "reflection-only week 02".includes(q)) ? `
            <article class="ai-log-entry">
              <div class="card-meta-row">
                <span class="badge badge-outline">Week 02</span>
                <span class="card-date">September 13, 2026</span>
              </div>
              <h3>Reflection-Only Week</h3>
              <p>${esc(WEEK02_REFLECTION.aiLogNote)}</p>
            </article>
          ` : ""}
        </div>
      </section>
    `;
  }

  function renderSustainability() {
    const s = PAGES.sustainability;
    const barWidths = ["42%", "82%"];

    return `
      <section class="page-header">
        <p class="eyebrow">ECOLOGY &amp; MATERIAL INFRASTRUCTURE</p>
        <h1>${esc(s.title)}</h1>
        <p class="page-lead">${esc(s.subtitle)}</p>
      </section>

      <nav class="sticky-subnav" aria-label="Sustainability sections">
        <span class="essay-nav-label">Report Sections:</span>
        <div class="essay-nav-pills">
          <button type="button" class="week-chip" data-scroll-target="eco-carbon">Carbon Cost</button>
          <button type="button" class="week-chip" data-scroll-target="eco-site">Site Engineering</button>
          <button type="button" class="week-chip" data-scroll-target="eco-audit">Personal Audit</button>
          <button type="button" class="week-chip" data-scroll-target="eco-sources">Data Sources</button>
        </div>
      </nav>

      <section id="eco-carbon" class="detail-section">
        <h2>The Hidden Carbon Cost of a Model</h2>
        <div class="eco-hero-grid">
          <div class="glass-panel eco-stat-highlight">
            <span class="badge badge-amber">GAO-25-107172 Benchmark</span>
            <p class="eco-big-number">${esc(s.headlineStat.co2)}</p>
            <p class="eco-energy-line">${esc(s.headlineStat.energy)}</p>
            <p class="card-date">${esc(s.headlineStat.meta)}</p>
            <h3>Scale Comparisons</h3>
            <div class="eco-comp-list">
              ${s.comparisons.map((c, idx) => `
                <div class="eco-comp-item">
                  <div class="eco-comp-top">
                    <strong>${esc(c.label)}</strong>
                    <span class="eco-comp-val">${esc(c.equivalent)}</span>
                  </div>
                  <div class="scale-bar-track"><div class="scale-bar-fill" style="--bar-pct: ${barWidths[idx] || "60%"};"></div></div>
                  <div class="eco-comp-formula">${esc(c.formula)}</div>
                </div>
              `).join("")}
            </div>
            <details class="process-accordion">
              <summary><span>Methodology &amp; Accounting Boundary Caveats</span><span class="card-date">Read Note</span></summary>
              <div class="process-accordion-body">
                <p class="caveat-note">${esc(s.caveats)}</p>
              </div>
            </details>
          </div>
          <figure class="glass-panel eco-figure reveal-mask">
            <img src="makes/assets/images/carbon_footprint_visualization.png" alt="The hidden carbon cost of a model: GPT-3 training estimate and household and flight comparisons" class="artifact-img" loading="lazy" />
            <figcaption class="artifact-caption">Week 12 Infographic • Click <a href="#/makes/week12">here</a> for full attribution.</figcaption>
          </figure>
        </div>
      </section>

      <section id="eco-site" class="detail-section reveal">
        <h2>Website Sustainability Steps (Concrete Reductions)</h2>
        <div class="two-col-grid">
          ${s.websiteSteps.map((st) => `
            <article class="glass-panel">
              <h3>${esc(st.step)}</h3>
              <p>${esc(st.detail)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="eco-audit" class="detail-section reveal">
        <h2>Personal Audit &amp; Systemic Responsibility</h2>
        <div class="glass-panel">
          <h3>Seven-Day Query Record (${esc(s.personalAudit.window)})</h3>
          <p>${esc(s.personalAudit.observedRequests)}. Illustrative total: <strong>${esc(s.personalAudit.illustrativeTotal)}</strong></p>
          <h3>Individual vs. Systemic Action</h3>
          <p><strong>What I changed:</strong> ${esc(s.personalAudit.willingToChange)}</p>
          <p><strong>Systemic lens:</strong> ${esc(s.personalAudit.systemicView)}</p>
        </div>
      </section>

      <section id="eco-sources" class="detail-section reveal">
        <h2>Data Sources</h2>
        <div class="glass-panel">
          <ol class="works-cited-list">
            ${s.sources.map((src) => `<li><a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title)} ↗</a></li>`).join("")}
          </ol>
        </div>
      </section>
    `;
  }

  function renderAccessibility() {
    const a = PAGES.accessibility;
    const activeTheme = document.documentElement.dataset.theme === "light" ? "Light (Archival Parchment)" : "Dark (Nocturnal Exhibition)";
    const motionState = CosmosCanvas.isReducedMotion() ? "Reduced Motion Active" : "Standard Motion Active";

    return `
      <section class="page-header">
        <p class="eyebrow">INCLUSIVE &amp; SEMANTIC DESIGN REPORT</p>
        <h1>${esc(a.title)}</h1>
        <p class="page-lead">${esc(a.subtitle)}</p>
      </section>

      <nav class="sticky-subnav" aria-label="Accessibility report sections">
        <span class="essay-nav-label">Report Sections:</span>
        <div class="essay-nav-pills">
          <button type="button" class="week-chip" data-scroll-target="a11y-philosophy">Philosophy</button>
          <button type="button" class="week-chip" data-scroll-target="a11y-implemented">Implemented Changes</button>
          <button type="button" class="week-chip" data-scroll-target="a11y-media">Media Strategies</button>
          <button type="button" class="week-chip" data-scroll-target="a11y-limits">Limitations &amp; Contact</button>
        </div>
      </nav>

      <section id="a11y-philosophy" class="detail-section">
        <h2>Design Philosophy &amp; Live Environment Status</h2>
        <div class="glass-panel">
          <div class="dossier-seals">
            <span class="badge badge-cyan">Active Theme: ${esc(activeTheme)}</span>
            <span class="badge badge-emerald">${esc(motionState)}</span>
            <span class="badge badge-violet">WCAG 2.2 AA Target</span>
          </div>
          <p>${esc(a.intro)}</p>
        </div>
      </section>

      <section id="a11y-implemented" class="detail-section reveal">
        <h2>Specific Accessibility Changes Implemented</h2>
        <div class="glass-panel">
          <ul class="bullet-list">
            ${a.concreteChanges.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section id="a11y-media" class="detail-section reveal">
        <h2>Multimodal Strategies Across Media Types</h2>
        <div class="two-col-grid">
          ${a.mediaApproaches.map((m) => `
            <article class="glass-panel">
              <h3>${esc(m.media)}</h3>
              <p>${esc(m.strategy)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="a11y-limits" class="detail-section reveal">
        <h2>Known Limitations &amp; Feedback</h2>
        <div class="glass-panel">
          <p>${esc(a.feedbackNote)}</p>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    const ab = PAGES.about;
    return `
      <section class="page-header">
        <p class="eyebrow">AUTHOR PROFILE</p>
        <h1>${esc(ab.title)}</h1>
        <p class="page-lead">${esc(ab.subtitle)}</p>
      </section>

      <section class="detail-section">
        <h2>Who I Am</h2>
        <div class="glass-panel">
          ${ab.bio.map((p) => `<p>${esc(p)}</p>`).join("")}
          <p>${esc(ab.projectNote)}</p>
        </div>
      </section>

      <section class="detail-section reveal">
        <h2>Areas of Focus</h2>
        <div class="three-col-grid">
          ${ab.interests.map((item) => `
            <article class="glass-panel">
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.detail)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function setupScrollReveals() {
    if (revealObserver) revealObserver.disconnect();
    window.clearTimeout(revealFailsafeTimer);

    const els = Array.from(document.querySelectorAll(".reveal, .reveal-mask"));
    if (CosmosCanvas.isReducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    els.forEach((el) => revealObserver.observe(el));

    // Failsafe: never leave any content permanently invisible
    revealFailsafeTimer = window.setTimeout(() => {
      els.forEach((el) => el.classList.add("is-visible"));
    }, 1200);
  }

  function animateCounters() {
    const counters = Array.from(document.querySelectorAll("[data-count-target]"));
    if (!counters.length || CosmosCanvas.isReducedMotion()) return;
    counters.forEach((el) => {
      const target = Number(el.dataset.countTarget);
      const suffix = el.dataset.countSuffix || "";
      if (target === 0) {
        el.textContent = `0${suffix}`;
        return;
      }
      const start = performance.now();
      const duration = 850;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function openLightbox(src, alt, title, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    const modal = document.getElementById("lightbox-modal");
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-img").alt = alt;
    document.getElementById("lightbox-title").textContent = title || "Expanded Artifact";
    document.getElementById("lightbox-caption").textContent = alt || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close-btn").focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.getElementById("lightbox-img").removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function bindViewEvents() {
    // Hero sound trigger
    const heroSoundBtn = document.getElementById("hero-sound-btn");
    if (heroSoundBtn) {
      heroSoundBtn.addEventListener("click", () => AudioEngine.toggle());
    }

    // Gallery filters
    document.querySelectorAll("[data-filter-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filterCat;
        renderCurrentRoute(false);
      });
    });

    const searchInput = document.getElementById("makes-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        const caret = searchInput.selectionStart;
        renderCurrentRoute(false);
        const fresh = document.getElementById("makes-search");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(caret, caret);
        }
      });
    }

    const aiLogSearch = document.getElementById("ai-log-search");
    if (aiLogSearch) {
      aiLogSearch.addEventListener("input", (e) => {
        aiLogSearchQuery = e.target.value;
        const caret = aiLogSearch.selectionStart;
        renderCurrentRoute(false);
        const fresh = document.getElementById("ai-log-search");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(caret, caret);
        }
      });
    }

    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeFilter = "All";
        searchQuery = "";
        renderCurrentRoute(false);
      });
    }

    // Week 1 pipeline stage inspector
    const pipeBtns = Array.from(document.querySelectorAll("[data-pipeline-step]"));
    const pipePanel = document.getElementById("pipeline-inspector-panel");
    if (pipeBtns.length && pipePanel) {
      const wk1 = MAKES.find((m) => m.id === "week01");
      pipeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const st = wk1?.artifact?.pipelineStages?.find((s) => s.step === btn.dataset.pipelineStep);
          if (!st) return;
          pipeBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          pipePanel.innerHTML = `
            <span class="badge badge-cyan">Active Stage ${esc(st.step)}</span>
            <p class="essay-detail-title"><strong>${esc(st.name)}:</strong> ${esc(st.detail)}</p>
          `;
        });
      });
    }

    // Week 3 comparison slider
    const slider = document.getElementById("comparison-slider");
    const overlay = document.getElementById("comparison-overlay");
    const divider = document.getElementById("comparison-divider");
    const pct = document.getElementById("comparison-pct");
    if (slider && overlay && divider && pct) {
      const updateSplit = (val) => {
        overlay.style.clipPath = `inset(0 ${100 - Number(val)}% 0 0)`;
        divider.style.left = `${val}%`;
        pct.textContent = val;
      };
      slider.addEventListener("input", (e) => updateSplit(e.target.value));
    }

    // Lightbox triggers
    document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxAlt, btn.dataset.lightboxTitle, btn);
      });
    });

    // On-demand iframe loaders
    document.querySelectorAll("[data-mount-iframe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slot = document.getElementById(btn.dataset.targetId);
        if (!slot) return;
        const height = btn.dataset.height || "540";
        slot.innerHTML = `<iframe src="${esc(btn.dataset.mountIframe)}" title="${esc(btn.dataset.iframeTitle)}" class="mounted-iframe" style="height:${esc(height)}px" loading="lazy"></iframe>`;
        btn.disabled = true;
        btn.textContent = "Loaded ✓";
      });
    });

    // On-demand PDF loader
    document.querySelectorAll("[data-mount-pdf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slot = document.getElementById(btn.dataset.targetId);
        if (!slot) return;
        const url = esc(btn.dataset.mountPdf);
        slot.innerHTML = `<object data="${url}" type="application/pdf" class="mounted-pdf"><p>Embedded PDF preview unavailable in this browser. <a href="${url}" target="_blank" rel="noopener noreferrer">Open PDF directly ↗</a>.</p></object>`;
        btn.disabled = true;
        btn.textContent = "PDF Loaded ✓";
      });
    });

    // Smooth section jump navigation (used on Essay, Reflections, How I Use AI, Sustainability, Accessibility)
    document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.scrollTarget);
        if (target) {
          target.scrollIntoView({ behavior: CosmosCanvas.isReducedMotion() ? "auto" : "smooth", block: "start" });
        }
      });
    });

    // Final Essay Chapter 01 comparison slider & presets
    const essaySlider = document.getElementById("essay-comp-slider");
    const essayOverlay = document.getElementById("essay-comp-overlay");
    const essayDivider = document.getElementById("essay-comp-divider");
    const essayPct = document.getElementById("essay-comp-pct");
    const essayPresetBtns = Array.from(document.querySelectorAll("[data-essay-split]"));
    if (essaySlider && essayOverlay && essayDivider && essayPct) {
      const setEssaySplit = (val) => {
        const num = Math.max(0, Math.min(100, Number(val)));
        essaySlider.value = String(num);
        essayOverlay.style.clipPath = `inset(0 ${100 - num}% 0 0)`;
        essayDivider.style.left = `${num}%`;
        essayPct.textContent = String(num);
        essayPresetBtns.forEach((b) => {
          b.classList.toggle("is-active", Number(b.dataset.essaySplit) === num);
        });
      };
      essaySlider.addEventListener("input", (e) => setEssaySplit(e.target.value));
      essayPresetBtns.forEach((b) => {
        b.addEventListener("click", () => setEssaySplit(b.dataset.essaySplit));
      });
    }

    // Final Essay Chapter 02 Perennial Weaver toggle
    const weaverBtns = Array.from(document.querySelectorAll("[data-weaver-id]"));
    const weaverPanel = document.getElementById("weaver-reading-panel");
    if (weaverBtns.length && weaverPanel) {
      const ch2 = FINAL_ESSAY.chapters.find((c) => c.id === "chapter-02");
      weaverBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const reading = ch2?.interactive?.readings?.find((r) => r.id === btn.dataset.weaverId);
          if (!reading) return;
          weaverBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          weaverPanel.innerHTML = `<p><strong>${esc(reading.label)}:</strong> ${esc(reading.summary)}</p>`;
        });
      });
    }

    // Final Essay Chapter 03 Five-Layer system explorer
    const layerBtns = Array.from(document.querySelectorAll("[data-layer-step]"));
    const layerPanel = document.getElementById("essay-layer-detail");
    if (layerBtns.length && layerPanel) {
      const ch3 = FINAL_ESSAY.chapters.find((c) => c.id === "chapter-03");
      layerBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const layer = ch3?.interactive?.layers?.find((l) => l.step === btn.dataset.layerStep);
          if (!layer) return;
          layerBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          layerPanel.innerHTML = `
            <span class="badge badge-amber">Layer ${esc(layer.step)} • ${esc(layer.source)}</span>
            <p class="essay-detail-title"><strong>${esc(layer.title)}</strong></p>
            <p>${esc(layer.summary)}</p>
          `;
        });
      });
    }

    // Final Essay Chapter 04 2047 Permit decision scenario
    const permitBtns = Array.from(document.querySelectorAll("[data-permit-opt]"));
    const permitPanel = document.getElementById("essay-permit-feedback");
    if (permitBtns.length && permitPanel) {
      const ch4 = FINAL_ESSAY.chapters.find((c) => c.id === "chapter-04");
      permitBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const opt = ch4?.interactive?.options?.find((o) => o.id === btn.dataset.permitOpt);
          if (!opt) return;
          permitBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          permitPanel.innerHTML = `
            <span class="badge ${opt.isActual ? "badge-emerald" : "badge-amber"}">${opt.isActual ? "Design-Fiction Artifact Compromise" : "Alternative Trade-Off"}</span>
            <p><strong>${esc(opt.title)}:</strong> ${esc(opt.tradeoff)}</p>
          `;
        });
      });
    }

    // Final Synthesis Responsibility selector
    const respBtns = Array.from(document.querySelectorAll("[data-resp-id]"));
    const respPanel = document.getElementById("essay-resp-panel");
    if (respBtns.length && respPanel) {
      respBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = FINAL_ESSAY.synthesis?.responsibilities?.find((r) => r.id === btn.dataset.respId);
          if (!item) return;
          respBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          respPanel.innerHTML = `
            <span class="badge badge-violet">${esc(item.connection)}</span>
            <p class="essay-detail-title"><strong>${esc(item.label)}:</strong> ${esc(item.detail)}</p>
          `;
        });
      });
    }
  }

  function updateActiveNav(routeView) {
    const activeKey = routeView === "make-detail" ? "makes" : routeView;
    navLinks.forEach((link) => {
      const isCurrent = link.dataset.route === activeKey;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function performRouteUpdate(scrollTop = true, useTransition = false) {
    const route = parseRoute();
    let html = "";
    let pageTitle = "SIGNAL // TRACE — DH 101 Portfolio";

    switch (route.view) {
      case "makes":
        html = renderMakesGallery();
        pageTitle = "Makes Archive — SIGNAL // TRACE";
        break;
      case "make-detail": {
        const found = MAKES.find((m) => m.id === route.id) || MAKES[0];
        html = renderMakeDetail(route.id);
        pageTitle = `Week ${String(found.week).padStart(2, "0")}: ${found.title} — SIGNAL // TRACE`;
        break;
      }
      case "reflections":
        html = renderReflections(route.focusWeek);
        pageTitle = "Weekly Reflections — SIGNAL // TRACE";
        break;
      case "final-reflection":
        html = renderFinalEssay();
        pageTitle = "Final Synthesis Essay — SIGNAL // TRACE";
        break;
      case "how-i-use-ai":
        html = renderHowIUseAI();
        pageTitle = "How I Use AI — SIGNAL // TRACE";
        break;
      case "sustainability":
        html = renderSustainability();
        pageTitle = "Sustainability & Ethics — SIGNAL // TRACE";
        break;
      case "accessibility":
        html = renderAccessibility();
        pageTitle = "Accessibility — SIGNAL // TRACE";
        break;
      case "about":
        html = renderAbout();
        pageTitle = "About Tyler (Le Anh Tu) — SIGNAL // TRACE";
        break;
      default:
        html = renderHome();
        pageTitle = "SIGNAL // TRACE — Tyler (Le Anh Tu) | DH 101 Portfolio";
    }

    const applyDom = () => {
      mainEl.innerHTML = html;
      document.title = pageTitle;
      announcerEl.textContent = `Navigated to ${pageTitle}`;
      updateActiveNav(route.view);
      bindViewEvents();
      setupScrollReveals();
      animateCounters();

      if (useTransition && !CosmosCanvas.isReducedMotion() && !document.startViewTransition) {
        mainEl.classList.remove("view-enter");
        void mainEl.offsetWidth;
        mainEl.classList.add("view-enter");
      }

      if (route.view === "reflections" && route.focusWeek) {
        const target = document.getElementById(`reflect-${route.focusWeek}`);
        if (target) {
          window.setTimeout(() => target.scrollIntoView({ behavior: CosmosCanvas.isReducedMotion() ? "auto" : "smooth", block: "center" }), 60);
        }
      } else if (scrollTop) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }

      if (navEl.classList.contains("is-open")) {
        navEl.classList.remove("is-open");
        navToggleBtn.setAttribute("aria-expanded", "false");
      }
    };

    if (useTransition && typeof document.startViewTransition === "function" && !CosmosCanvas.isReducedMotion()) {
      document.startViewTransition(applyDom);
    } else {
      applyDom();
    }
  }

  function renderCurrentRoute(scrollTop = true) {
    performRouteUpdate(scrollTop, false);
  }

  function initTheme() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const themeIcon = document.getElementById("theme-icon");
    const themeLabel = document.getElementById("theme-label");
    if (!themeBtn) return;

    const syncThemeUi = (theme) => {
      const isLight = theme === "light";
      document.documentElement.dataset.theme = theme;
      themeIcon.textContent = isLight ? "☾" : "☀";
      themeLabel.textContent = isLight ? "Dark" : "Light";
      themeBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
      themeBtn.setAttribute("aria-label", isLight ? "Switch to Dark theme" : "Switch to Light theme");
      CosmosCanvas.refreshTheme();
    };

    syncThemeUi(document.documentElement.dataset.theme === "light" ? "light" : "dark");

    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      try { localStorage.setItem("dh101_theme", next); } catch (_) {}
      syncThemeUi(next);
      if (parseRoute().view === "accessibility") {
        performRouteUpdate(false, false);
      }
    });

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", (e) => {
          try {
            if (!localStorage.getItem("dh101_theme")) {
              syncThemeUi(e.matches ? "light" : "dark");
            }
          } catch (_) {}
        });
      }
    }
  }

  function initHud() {
    const audioBtn = document.getElementById("audio-toggle-btn");
    const statusLabel = document.getElementById("audio-status-label");
    const expandBtn = document.getElementById("hud-expand-btn");
    const drawer = document.getElementById("hud-drawer");
    const trackSelect = document.getElementById("track-select");
    const volumeSlider = document.getElementById("volume-slider");
    const motionBtn = document.getElementById("motion-toggle-btn");
    const audioHud = document.querySelector(".audio-hud");

    AudioEngine.subscribe((state) => {
      audioBtn.setAttribute("aria-pressed", state.isPlaying ? "true" : "false");
      audioBtn.classList.toggle("is-playing", state.isPlaying);
      statusLabel.textContent = state.isPlaying ? `${state.trackName}` : (state.userMuted ? "Sound Muted" : "Play Music");
      audioBtn.setAttribute("aria-label", state.isPlaying ? `Pause ambient soundtrack (${state.trackName})` : "Play ambient soundtrack");
      trackSelect.value = state.trackKey;
      volumeSlider.value = String(state.volume);

      const heroBtn = document.getElementById("hero-sound-btn");
      if (heroBtn) {
        heroBtn.textContent = state.isPlaying ? `♫ Playing: ${state.trackName}` : "♪ Enable Ambient Sound";
      }
    });

    let hudDrag = null;
    let suppressAudioClick = false;

    audioBtn.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      const rect = audioHud.getBoundingClientRect();
      hudDrag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startLeft: rect.left,
        startTop: rect.top,
        moved: false
      };
    });

    window.addEventListener("pointermove", (event) => {
      if (!hudDrag || hudDrag.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - hudDrag.startX;
      const deltaY = event.clientY - hudDrag.startY;
      if (!hudDrag.moved && Math.hypot(deltaX, deltaY) < 5) return;

      hudDrag.moved = true;
      const maxLeft = Math.max(0, window.innerWidth - audioHud.offsetWidth);
      const maxTop = Math.max(0, window.innerHeight - audioHud.offsetHeight);
      const left = Math.min(Math.max(hudDrag.startLeft + deltaX, 0), maxLeft);
      const top = Math.min(Math.max(hudDrag.startTop + deltaY, 0), maxTop);
      audioHud.style.left = `${left}px`;
      audioHud.style.top = `${top}px`;
      audioHud.style.right = "auto";
      audioHud.style.bottom = "auto";
    });

    const finishHudDrag = (event) => {
      if (!hudDrag || hudDrag.pointerId !== event.pointerId) return;
      suppressAudioClick = hudDrag.moved;
      hudDrag = null;
      window.setTimeout(() => { suppressAudioClick = false; }, 0);
    };

    window.addEventListener("pointerup", finishHudDrag);
    window.addEventListener("pointercancel", finishHudDrag);
    audioBtn.addEventListener("click", () => {
      if (suppressAudioClick) return;
      AudioEngine.toggle();
    });
    trackSelect.addEventListener("change", (e) => AudioEngine.setTrack(e.target.value));
    volumeSlider.addEventListener("input", (e) => AudioEngine.setVolume(e.target.value));

    expandBtn.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      expandBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    const syncMotionLabel = () => {
      const rm = CosmosCanvas.isReducedMotion();
      motionBtn.setAttribute("aria-pressed", rm ? "true" : "false");
      motionBtn.textContent = rm ? "Motion Reduced ✓" : "Reduce Motion";
    };
    syncMotionLabel();

    motionBtn.addEventListener("click", () => {
      const next = !CosmosCanvas.isReducedMotion();
      CosmosCanvas.setReducedMotion(next);
      try { localStorage.setItem("dh101_reduce_motion", next ? "1" : "0"); } catch (_) {}
      syncMotionLabel();
      setupScrollReveals();
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: CosmosCanvas.isReducedMotion() ? "auto" : "smooth" });
      });
    }
  }

  function initGlobalChrome() {
    navToggleBtn.addEventListener("click", () => {
      const willOpen = !navEl.classList.contains("is-open");
      navEl.classList.toggle("is-open", willOpen);
      navToggleBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    window.addEventListener("scroll", () => {
      const scrollMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(Math.max(window.scrollY / scrollMax, 0), 1);
      progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
      if (backToTopBtn) {
        backToTopBtn.hidden = window.scrollY < 420;
      }
    }, { passive: true });

    document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
    document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    CosmosCanvas.init(document.getElementById("cosmos-canvas"));
    initTheme();
    AudioEngine.armAutoStart();
    initHud();
    initGlobalChrome();
    performRouteUpdate(false, false);
    window.addEventListener("hashchange", () => performRouteUpdate(true, true));
  });
})();
