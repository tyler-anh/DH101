/* ==========================================================================
   DH 101 Portfolio Data Store — Tyler (Le Anh Tu)
   All content faithfully sourced from /makes, /reflections, /ai-log, /pages
   ========================================================================== */
window.DH101 = window.DH101 || {};

window.DH101.SITE = {
  brand: "SIGNAL // TRACE",
  author: "Tyler (Le Anh Tu)",
  institution: "Denison University",
  course: "DH 101 — Critical Making & Digital Humanities",
  email: "le_a7@denison.edu",
  repoUrl: "https://github.com/tyler-anh/DH101",
  liveUrl: "https://tyler-anh.github.io/DH101/",
  license: "MIT License (Original Portfolio Code & Student Writing)",
  hero: {
    eyebrow: "DH 101 CRITICAL MAKING PORTFOLIO • DENISON UNIVERSITY",
    title: "Being Human in the Age of AI",
    subtitle: "Accountable judgment and material witness across thirteen weeks of computational making, critique, and design.",
    introParagraphs: [
      "What does it mean to be human when machines can generate portraits, literary analyses, branching games, and convincing archives in seconds? Over thirteen weeks of critical making in DH 101, my answer shifted away from defending human originality as a contest of output speed. Instead, building twelve artifacts across image generation, remix, distant reading, spatial mapping, network analysis, conversational bots, interactive fiction, zines, ecology infographics, and speculative governance led me to a sharper thesis:",
      "Being human in the age of AI is defined by accountable judgment and material witness—the willingness to look past polished interfaces, verify claims against primary evidence, preserve meaningful imperfection, and assume responsibility for the human labor, ecological resources, and community consent that computational systems routinely conceal."
    ],
    stats: [
      { value: 12, suffix: "", label: "Interactive & Critical Makes" },
      { value: 13, suffix: "", label: "Evolving Weekly Reflections" },
      { value: 82, suffix: "%", label: "Image Payload Reduction" },
      { value: 0, suffix: " KB", label: "Audio Download Overhead" }
    ]
  }
};

window.DH101.MAKES = [
  {
    id: "week01",
    week: 1,
    slug: "reverse-engineering-dalle",
    title: "Reverse Engineering DALL·E",
    medium: "System Analysis",
    category: "Infrastructure & Power",
    date: "September 1, 2026",
    tagline: "Tracing what a text-to-image interface hides behind 512 candidates and CLIP ranking.",
    courseConcepts: ["Interface as Design Argument", "Opaque Training Data", "Bender et al. (Documentation Debt)", "Crawford (Hidden Labor)"],
    artifact: {
      type: "pipeline",
      summary: "This artifact is a system-level reverse-engineering report about DALL·E, a text-to-image system. Instead of focusing only on a finished image, the report follows the process from text-image training data and prompt input through model representations, candidate generation, and CLIP-based ranking. It examines the human decisions and labor behind the system, the limits of available dataset documentation, and how the interface hides much of the selection process from users.",
      externalUrl: "https://openai.com/dall-e",
      externalLabel: "Inspect OpenAI DALL·E Technical Overview",
      caption: "A three-page written analysis of DALL·E organized around output, training data, tools/algorithms, human labor, and the interface as a design argument.",
      pipelineStages: [
        {
          step: "01",
          name: "Text–Image Training Pairs",
          detail: "Millions of scraped image-caption pairs; dataset composition, copyright, consent, and cultural representation remain largely undisclosed."
        },
        {
          step: "02",
          name: "Transformer & dVAE Tokens",
          detail: "Prompt text and visual tokens are modeled jointly inside a discrete variational autoencoder + autoregressive transformer pipeline."
        },
        {
          step: "03",
          name: "512 Candidate Generations",
          detail: "The model synthesizes a large pool of 512 candidate visual variations rather than a single direct output."
        },
        {
          step: "04",
          name: "CLIP Ranking → 32 Shown",
          detail: "CLIP scores alignment and surfaces only the top 32 ranked candidates, concealing rejected outputs, filtering criteria, and labor."
        }
      ]
    },
    processNotes: [
      "Selected DALL·E as the system to investigate and treated the user-facing image-generation experience as the starting point for a deeper technical analysis.",
      "Used OpenAI's technical description to trace the main stages: text and image data, token representations, image generation, candidate selection, and results shown to users.",
      "Organized the report around output, data, algorithms, human labor, and interface design so the analysis explained more than the visible image.",
      "Separated information stated in the source from unanswered questions, including dataset composition, consent, copyright, filtering, and cultural representation.",
      "Used the ranking process (512 generated candidates narrowed to 32 displayed) as evidence that a simple interface conceals complex selection and human judgment."
    ],
    reflection: {
      promptQuestion: "What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?",
      keyInsight: "With AI tools like DALL-E, the idea of \"making\" art is completely changing. Traditionally, creating an image meant working directly with materials-drawing lines, mixing colors, or placing pixels by hand to get a specific result. Now, the human's role is simply to prompt the idea and choose the best outcome. You \"make\" art by writing a clear text prompt, picking the right words, and selecting your favorite image from what the AI offers. The machine handles the physical \"making\" by turning your words into tokens, running them through its algorithms, and generating a picture that matches your description. This shifts the creative process from predictable, step-by-step work to a back-and-forth collaboration. The human acts more like an art director, picking the best options from an endless supply of machine-generated ideas. This dramatically lowers the barrier to entry, allowing anyone who can type to create complex artwork. However, it also complicates how we think about ownership and effort. Because the AI learned how to draw by analyzing millions of human responses of images, using it means you are essentially pulling from a massive, collective database of human art. You have to collaborate with a tool that has its own built-in habits, cultural assumptions, and biases. Ultimately, the final image is a true co-production; one where your original idea might be changed, shaped, or even completely rewritten by the AI's internal logic.",
      exampleEvidence: "My reverse-engineering analysis of DALL·E explains that the system uses text-image training pairs, a transformer-based generation process, and CLIP to rank candidate images. The report notes that 512 candidates may be generated while the interface presents the top 32. This evidence challenged my initial impression that a written prompt simply turns directly into the finished image. The visible result is only one part of a larger process involving data collection, model design, filtering, and human decisions. The source also leaves important questions about data provenance, permissions, and representation unanswered. I now see that a simple interface can hide both technical choices and the labor behind an AI system.",
      nextSteps: "**1. What will you try next week?** For the next image-based make, I will compare an original image with AI-generated versions and record which changes come from my instructions and which come from the system. I will avoid treating the first polished result as automatically more accurate or authentic.\n**2. What do you still need to learn or clarify?** I still need to understand more about how training images and captions are selected, how ranking systems influence the results users see, and what information developers disclose about the data used to train image-generation models."
    },
    attribution: {
      tools: "OpenAI DALL·E technical documentation (primary system under analysis); no generative AI assistant documented to author the report.",
      prompts: "No generative AI prompt recorded. Analysis structured around five reverse-engineering questions: outputs, training data, algorithms, labor, and interface design.",
      aiGenerated: "None — DALL·E's generation and ranking pipeline was the object of critique, not an assistant used to write the report.",
      humanDecisions: "I chose the system and analytical categories, traced the 512-to-32 CLIP selection pipeline, separated documented facts from open hypotheses about consent and dataset gaps, and formulated the design argument.",
      sources: "OpenAI DALL·E technical blog & documentation (openai.com/dall-e); DH 101 Reverse-Engineering Framework.",
      licenses: "Student analysis under MIT License; OpenAI documentation subject to OpenAI Terms of Use.",
      aiLogDate: "September 1, 2026"
    }
  },
  {
    id: "week03",
    week: 3,
    slug: "selfie-and-identity",
    title: "Selfie & Identity",
    medium: "AI Portrait Comparison",
    category: "Visual & Remix",
    date: "September 20, 2026",
    tagline: "When “improving” skin tone and symmetry erases the personal signature of authenticity.",
    courseConcepts: ["Algorithmic Beauty Norms", "Authenticity vs. Polish", "Data Origins & Identity"],
    artifact: {
      type: "comparison",
      summary: "This artifact compares an original Photo Booth selfie with two AI-assisted versions. DALL·E produced a more polished portrait with smoother skin and more balanced facial features, while a second version refined through Canva AI aimed to improve skin tone, lighting, facial balance, and composition without losing recognizability. Explore the interactive slider below to compare both versions directly.",
      beforeImage: {
        src: "makes/assets/optimized/selfie-dalle.jpg",
        original: "makes/assets/images/image-2.png",
        label: "DALL·E Generation (ChatGPT)",
        alt: "A close-up selfie of a student wearing a black T-shirt with a pink Tokyo label in a dorm room. A loft bed with blue bedding, open clothing storage, shelves, and a small fan are visible in the background."
      },
      afterImage: {
        src: "makes/assets/optimized/selfie-canva-refined.jpg",
        original: "makes/assets/images/image-1.png",
        label: "Canva AI Refinement",
        alt: "A student takes a selfie in a dorm room, wearing a black T-shirt with a pink Tokyo label. Behind the student are a blue-bedded loft bed, clothing storage, shelves, and a small fan."
      },
      caption: "Slide between the initial DALL·E selfie (left) and the Canva AI refinement (right) to inspect how algorithmic enhancement alters skin texture, lighting, and facial symmetry."
    },
    processNotes: [
      "Began with an original selfie taken in Photo Booth on Mac as an unedited personal reference image.",
      "Submitted the selfie to DALL·E via ChatGPT; observed overly smoothed skin, rigid symmetry, and a slightly uncanny, vintage-photo cast.",
      "Prompted Canva AI with targeted feedback about uneven skin tone, unnatural symmetry, and composition while requesting recognizability.",
      "Compared both AI outputs against the original photograph to weigh visual polish against authentic personal imperfections."
    ],
    reflection: {
      promptQuestion: "What does “authenticity” mean when identity is co-constructed with AI?",
      keyInsight: "At its most fundamental level, data is the raw material and root of every AI model. Consequently, an AI's output is typically considered authentic only when its training data stems from reliable, verifiable sources. In traditional contexts, authenticity is relatively straightforward to establish; scientific laws or peer-reviewed research papers, for example, can be easily corroborated by existing evidence and cross-referenced by others. However, this definition becomes far more complicated when human identity is co-constructed with artificial intelligence. Because the vast datasets used to train these models are often opaque, it is difficult to trace exactly where the information originates, leaving us uncertain whether the AI-influenced aspects of identity are genuinely authentic or merely synthesized patterns. Ultimately, to define what \"authenticity\" truly means when our identities are deeply intertwined with AI, we must first demand transparency and achieve a clear understanding of the data origins shaping those systems.",
      exampleEvidence: "The original photograph, the DALL·E-generated selfie, and the Canva AI revision provide a useful comparison. The generated image made the skin smoother and the facial features more balanced, while the Canva version tried to keep the person recognizable and make the lighting and composition feel more natural. This challenged the idea that improving a photograph is an objective process. The original image felt most authentic because its uneven lighting, facial asymmetry, and other imperfections were part of the moment being recorded. The exercise showed me that AI does not simply reproduce identity; it interprets what a user means by words such as “better” or “more polished.”",
      nextSteps: "**1. What will you try next week?** For the next visual project, I will plan the message and emotional tone before generating or editing images. I will use AI to explore visual possibilities while deciding which details should remain imperfect because they contribute to the story or make an image feel genuine.\n**2. What do you still need to learn or clarify?** I still need to learn how different prompts affect facial features, lighting, and visual consistency, and how much control an editor has over the changes made by an image-generation system."
    },
    attribution: {
      tools: "Photo Booth (original Mac capture); DALL·E via ChatGPT (initial generated portrait); Canva AI (second refinement).",
      prompts: "Recorded prompt summary: “Here is my original image taken from Photobooth on my Mac, I put this image on DALL-E to generate a selfie picture. The resulting image is perfect, nevertheless, I feel an uneven skin tone on my face, unnatural, lacking symmetry, and with flawed composition—reminiscent of an old photograph. I want to enhance this image based on my feedback.”",
      aiGenerated: "DALL·E generated the first stylized portrait; Canva AI produced the second version with adjusted skin tone, lighting, facial balance, and framing.",
      humanDecisions: "I captured the original photograph, diagnosed what felt uncanny or overly smoothed in DALL·E's output, wrote revision feedback, and judged which version retained personal identity.",
      sources: "Original student Photo Booth photograph; OpenAI DALL·E & Canva AI image-editing pipelines.",
      licenses: "Original photograph and student commentary under MIT License; AI outputs subject to OpenAI and Canva terms.",
      aiLogDate: "September 20, 2026"
    }
  },
  {
    id: "week04",
    week: 4,
    slug: "the-last-minute-essay",
    title: "The Last-Minute Essay",
    medium: "Six-Panel Comic",
    category: "Visual & Remix",
    date: "September 23, 2026",
    tagline: "Completing an assignment with AI is not the same as doing the learning.",
    courseConcepts: ["AI as Collaborator vs. Plagiarist", "Authorship & Intent", "Academic Integrity"],
    artifact: {
      type: "image",
      src: "makes/assets/optimized/comic-last-minute-essay.jpg",
      original: "makes/assets/images/image.png",
      alt: "A six-panel comic in which a teacher assigns an essay, a student spends the week gaming and watching movies, panics when the deadline is tomorrow, uses AI to write the essay, and celebrates copying it. In the final panel, the teacher explains that AI can support learning but should not replace the student's own thinking and effort.",
      caption: "The Last-Minute Essay: a six-panel comic contrasting procrastination and shortcutting with responsible human-centered AI use.",
      summary: "The Last-Minute Essay follows a student who receives a one-week essay deadline, spends the week gaming and watching movies, panics the night before, copies an AI-generated essay, and celebrates—until the teacher reframes the moment in Panel 6: AI should support learning, not replace thinking."
    },
    processNotes: [
      "Planned a six-beat visual narrative: assignment, procrastination, deadline panic, shortcut to AI, false celebration, and ethical reframing.",
      "Used Gemini to brainstorm punchy captions/dialogue and DALL·E to illustrate each panel scene.",
      "Edited and assembled panel layout in Canva and drafted story notes in Google Docs.",
      "Exaggerated visual contrasts between relaxed gaming and last-minute panic so the final panel flips the meaning of the student's celebration."
    ],
    reflection: {
      promptQuestion: "Is AI a collaborator, tool, or plagiarist in storytelling?",
      keyInsight: "For my personal perspective, there are two sides in defining whether AI works as a collaborator, tool or a plagiarist in storytelling. \nOn the one hand, if users are the person defining the story concepts, idealizing backgrounds, dialogues, objects, characteristics, AI should work as a collaborator or a tool rather than a plagiarist. Indeed, AI can not do anything without users' intervention and users’ requests. We can utilize AI to generate images, new ideas, new perspectives or new ways to develop our thinking. However, AI can feel limited when its responses are too general, predictable, and do not reflect personal experience. Therefore, we are the one contributing as an author in storytelling because we decide what to include and interpret the AI’s output.\nOn the other hand, there is another type of AI, known as agentic AI, which can automatically define problems, idealize concepts, dialogues, characters, backgrounds and evenly interpret to users’ software systems. For this case, AI can be considered as a plagiarist in storytelling because the generative responses are not related to users’ requests, or users do not require anything in progress. AI just uses training data from the Internet to generate its own story, and that’s definitely plagiarism. However, most storytellings created by agentic AI have a tendency of bad meanings, low expectations, and are not appropriate to people.",
      exampleEvidence: "My six-panel comic follows a student who receives a one-week essay deadline, spends the week playing games and watching movies, panics when the deadline arrives, and copies an AI-generated essay. In the final panel, the teacher explains that AI should support learning rather than replace it. The sequence supports my view that completing an assignment is not the same as learning from it. The visual contrast between the student's relaxed behavior and sudden panic communicates procrastination quickly, while the final panel changes how the reader understands the earlier events. Making the comic also showed me that AI can help create images and captions, but the message and ethical position still depend on human choices.",
      nextSteps: "**1. What will you try next week?** For the next make, I will experiment with how juxtaposition, timing, and repetition can create a story without relying on a long explanation. I will decide what relationship I want viewers to notice between the source images before asking an AI tool to create a transition.\n**2. What do you still need to learn or clarify?** I still need to learn how to keep characters, details, and text consistent across generated comic panels, and how to distinguish AI-generated visual suggestions from the narrative decisions I make as the creator."
    },
    attribution: {
      tools: "Gemini (panel caption drafts); DALL·E (panel illustrations); Canva (image editing & layout); Google Docs (story outline).",
      prompts: "Recorded prompt: “Create a 5-6 panel comic strip with the following storyline: Panel 1: Class ends, and the teacher assigns a writing assignment with a one-week deadline. Panel 2: A student spends the entire week playing video games and watching movies instead of doing the homework. Panel 3: The student suddenly realizes that the deadline for the literature assignment is the very next day. Panel 4: Thinking he cannot finish it in time, he decides to use AI to complete the task. Panel 5: He diligently copies the AI-generated text into his assignment and is delighted when he finishes. Panel 6: Upon arriving at class, the teacher immediately recognizes that the essay was generated by AI and advises him to use AI for the right purposes...”",
      aiGenerated: "Gemini supplied draft panel dialogue/captions; DALL·E generated the six illustrated comic scenes.",
      humanDecisions: "I conceived the story arc and pedagogical message, authored the structured 6-panel prompt, edited the layout in Canva, and ensured Panel 6 articulated the core thesis.",
      sources: "Student-authored narrative scenario; DH 101 storytelling & authorship discussions.",
      licenses: "Comic layout and original writing under MIT License; generated imagery subject to Google/OpenAI terms.",
      aiLogDate: "September 23, 2026"
    }
  },
  {
    id: "week05",
    week: 5,
    slug: "gif-and-remix-culture",
    title: "Flash Bridge: GIF & Remix",
    medium: "Looping GIF",
    category: "Visual & Remix",
    date: "October 12, 2026",
    tagline: "Hyper-remixing contrasting worlds with a four-second flare transition.",
    courseConcepts: ["Remix Culture & Authorship", "Juxtaposition & Meaning", "Collective Cultural Archive"],
    artifact: {
      type: "gif",
      src: "makes/assets/gif/bright_flash_transition-ezgif.com-video-to-gif-converter.gif",
      alt: "A looping GIF that begins with a dark, blurry image of a horse-headed figure by a bright wall. A bright white flare expands and briefly fills the frame, then fades to reveal an outdoor photograph of two people beside a building. The transition repeats, emphasizing the contrast between the images.",
      caption: "A 4-second looping GIF bridging an uncanny, low-resolution figure with a crisp outdoor photograph through an explosive white light flare.",
      summary: "This looping GIF connects two visually unrelated images: a dark, low-resolution image of a horse-headed figure beside a bright wall, followed by an intense white flare that dissolves into a clear outdoor photograph of two people standing next to a building."
    },
    processNotes: [
      "Selected two starkly contrasting source images: an uncanny online image of a horse-headed figure and a realistic outdoor photograph of two people.",
      "Decided to let an abrupt bright flare act as the bridge instead of explaining the pairing with captions.",
      "Used the VEED Video Generate plugin via ChatGPT to synthesize a 4-second flare transition between the stills.",
      "Reviewed the motion output, accepted the cut that created maximum visual shock, and converted it to an endless loop in EZGIF."
    ],
    reflection: {
      promptQuestion: "How does AI alter authorship and remix culture? Who owns AI-made art?",
      keyInsight: "When I think about how AI changes art, I don't see it as the death of creativity. Instead, it fundamentally redefines what it means to be an \"author.\" For generations, being a creator meant picking up a brush, typing every line of text, or playing an instrument. Today, AI shifts our role from hands-on craftsman to something closer to a movie director or a curator. We set the vision, steer the ideas, and decide what is actually worth sharing, while a machine handles the execution.\n\nThis shift accelerates remix culture to a whole new level. Human culture has always built on what came before—think of hip-hop artists sampling old records or visual artists creating collages from magazines. But AI takes that concept and speeds it up exponentially. Every time a model generates an image or a paragraph, it is instantly synthesizing millions of tiny fragments of human expression from across the internet into a single output. It is essentially hyper-remixing our collective history in seconds.\n\nBecause of that, the question of who owns AI-made art becomes extremely messy. Personally, I don't think any single person can claim complete ownership. A short prompt on its own doesn't feel like enough to make someone the sole author, but the computer certainly doesn't \"own\" anything either. More importantly, none of this would exist without the work of millions of human artists whose creations were used to train these systems. To me, AI art lands in a weird middle ground: it feels less like private property and more like a shared, algorithmic echo of our collective culture.",
      exampleEvidence: "The four-second GIF places a dark, low-resolution image of a horse-headed figure beside an outdoor photograph of two people. A bright white flash connects the two images, and the sequence loops. The images do not share an obvious subject or setting, but the repeated transition encourages viewers to imagine a connection. This supports the idea that meaning can emerge from juxtaposition and repetition rather than from a literal narrative. The process also challenged a simple idea of authorship: I chose the images and described the effect, while VEED generated the movement and transition. My selection and decision to keep the output shaped the final meaning, but I did not create every frame myself.",
      nextSteps: "**1. What will you try next week?** For the next analysis project, I will pay attention to how digital tools shape what becomes visible and meaningful. I will compare patterns produced by a tool with the context of the original material instead of assuming that a visual or statistical pattern explains itself.\n\n**2. What do you still need to learn or clarify?** I still need to understand how much control AI video tools provide over individual frames and transitions, and how to document the sources and permissions for images used in a remix."
    },
    attribution: {
      tools: "VEED Video Generate plugin (via ChatGPT) for transition synthesis; EZGIF for looping GIF export.",
      prompts: "Saved prompt summary: “Generate a short video around 4 seconds combining these two images with a transition that flares up brightly, then subsides.”",
      aiGenerated: "VEED generated the intermediate video frames, motion interpolation, and bright white light flare transition.",
      humanDecisions: "I curated the contrasting source photographs, designed the juxtaposition concept, specified the flare transition, evaluated the generated video, and exported the final loop in EZGIF.",
      sources: "Personal outdoor photograph; online horse-headed figure image; VEED transition synthesis.",
      licenses: "Original curation & photograph under MIT License; third-party source image and VEED output subject to original platform terms.",
      aiLogDate: "October 12, 2026"
    }
  },
  {
    id: "week06",
    week: 6,
    slug: "voyant-vs-gpt",
    title: "Voyant vs. GPT: The Raven",
    medium: "Distant Reading & Critique",
    category: "Text & Code",
    date: "October 11, 2026",
    tagline: "Why word counts and fluent literary summaries both fail without corpus inspection.",
    courseConcepts: ["Distant vs. Close Reading", "Bender et al. (Stochastic Fluency)", "D'Ignazio & Klein (Data Cleaning & Context)"],
    artifact: {
      type: "voyant",
      summary: "This artifact pairs Voyant Tools' computational text analysis with ChatGPT's literary interpretation of Edgar Allan Poe's \"The Raven.\" Voyant revealed that the downloaded Project Gutenberg file was dominated by words like \"project\" and \"Gutenberg\" because legal front matter had not been stripped. Meanwhile, ChatGPT produced a fluent reading centered on grief and \"Nevermore\" that required verification against the poem itself.",
      embeds: [
        {
          title: "Voyant Tools — Trends Graph",
          url: "https://voyant-tools.org/tool/Trends/?query=project&query=gutenberg&query=work&query=works&query=electronic&mode=document&corpus=7de05488dbaee6b0fe697dcdd67ff739",
          description: "Shows how Project Gutenberg legal boilerplate ('project', 'gutenberg', 'electronic') dominates document segments before poem cleaning."
        },
        {
          title: "Voyant Tools — Term Links Network",
          url: "https://voyant-tools.org/tool/Links/?query=gutenberg&query=project&query=work&query=works&query=electronic&query=terms&query=agreement&query=foundation&query=literary&query=information&query=copyright&query=copy&query=means&query=archive&query=written&query=received&query=medium&query=person&query=return&query=section&query=explanation&query=refund&query=phrase&query=associated&query=viewed&context=30&corpus=7de05488dbaee6b0fe697dcdd67ff739",
          description: "Collocation links exposing metadata contamination ('copyright', 'agreement', 'foundation') skewing distant reading."
        }
      ],
      caption: "Interactive Voyant Tools visualizations (activated on demand to save bandwidth) alongside a critical comparison against ChatGPT's interpretation."
    },
    processNotes: [
      "Downloaded Edgar Allan Poe's The Raven from Project Gutenberg and uploaded the raw text into Voyant Tools.",
      "Inspected Cirrus word cloud, Trends, and Links—and caught a critical flaw: 'project' and 'Gutenberg' topped the frequencies because legal front/back matter skewed the corpus.",
      "Prompted ChatGPT for a thematic, symbolic, and structural literary analysis of The Raven.",
      "Cross-checked GPT's fluent reading against Poe's actual stanzas, keeping open an alternative reading of the raven as an external Gothic omen rather than purely projected grief."
    ],
    reflection: {
      promptQuestion: "What do we gain/lose when machines “read” literature for us?",
      keyInsight: "When machines read literature for us, we gain speed, convenience, and new ways to discover patterns that we might overlook. Tools like Voyant can count frequently used words, visualize repetition, and show how language changes throughout a text. ChatGPT can take these patterns further by suggesting interpretations of symbolism, imagery, and themes. For example, when analyzing Edgar Allan Poe’s The Raven, GPT helped me understand how the raven and the repeated word “Nevermore” represent the speaker’s grief and inability to escape painful memories.\nHowever, we also lose something when we rely too heavily on machines. Voyant can count words accurately without understanding their meaning or recognizing whether they are actually relevant to the poem. In my analysis, words related to Project Gutenberg’s copyright information appeared more frequently than meaningful literary words because the text included additional publication information. ChatGPT can offer deeper interpretations, but its confident writing may encourage readers to accept its conclusions without checking the evidence. This experience taught me that reading literature is more than collecting information or finding the “correct” interpretation. Human readers bring personal experiences, emotions, and questions that shape how they understand a poem. Machines can help us notice things we might otherwise miss, but they can also influence what we pay attention to.",
      exampleEvidence: "The Voyant analysis of my downloaded version of “The Raven” produced high counts for “project” and “Gutenberg” because the file included introductory and legal material as well as the poem. The counts were accurate for the complete file, but they did not describe Poe’s vocabulary. GPT offered a literary interpretation centered on grief, the raven, and the repeated word “Nevermore.” I found that interpretation useful as a starting point, but I checked it against the poem and considered the raven as a possible Gothic omen as well. This comparison supports the idea that computational tools can reveal patterns and language models can suggest interpretations, but neither can replace careful reading, source preparation, and human judgment.",
      nextSteps: "**1. What will you try next week?** For the next make, I will apply the same source-checking habit to spatial information. Before placing a location on a digital map, I will identify what the source actually confirms and mark approximate or uncertain information clearly.\n**2. What do you still need to learn or clarify?** I still need to learn more about how corpus cleaning and segmentation affect text analysis, and how to ask language models for interpretations that are supported by specific passages rather than confident generalizations."
    },
    attribution: {
      tools: "Voyant Tools (Cirrus, Trends, Links); ChatGPT (literary analysis); Project Gutenberg text corpus.",
      prompts: "Recorded ChatGPT prompt: “Establish a literary analysis of Edgar Allan Poe’s The Raven, focusing on themes, symbolism, imagery, sound, and narrative structure.”",
      aiGenerated: "ChatGPT generated an initial thematic interpretation linking the raven, 'Nevermore', and Gothic imagery to the speaker's grief.",
      humanDecisions: "I audited the Voyant corpus and caught the Project Gutenberg front-matter distortion, verified GPT's claims against Poe's verses, preserved an alternative Gothic-omen interpretation, and synthesized the methodological critique.",
      sources: "Edgar Allan Poe, 'The Raven' (Project Gutenberg edition, Public Domain); Voyant Tools corpus 7de05488dbaee6b0fe697dcdd67ff739.",
      licenses: "Poem text in Public Domain (Project Gutenberg); analysis under MIT License; Voyant Tools open-source academic platform.",
      aiLogDate: "October 11, 2026"
    }
  },
  {
    id: "week07",
    week: 7,
    slug: "mapping-ai-worlds",
    title: "Hidden Geographies of AI",
    medium: "Three-Layer Digital Map",
    category: "Infrastructure & Power",
    date: "October 16, 2026",
    tagline: "20 physical sites connecting corporate headquarters, data centers, and mineral mines.",
    courseConcepts: ["Crawford (Atlas of AI)", "D'Ignazio & Klein (Data Feminism)", "Materiality of the Cloud"],
    artifact: {
      type: "map",
      summary: "This digital map treats AI as a material system with a concrete geography, not software floating in the cloud. It documents 20 locations across three distinct layers: six corporate or legal addresses, seven data-center sites, and seven mineral extraction or processing sites—explicitly flagging approximate pins and missing supply-chain proof.",
      externalUrl: "https://www.google.com/maps/d/u/0/view?mid=1v4k-2_PIpNq3_-zrMgrvt-43CkSHezA&usp=sharing",
      embedUrl: "https://www.google.com/maps/d/embed?mid=1v4k-2_PIpNq3_-zrMgrvt-43CkSHezA&ehbc=2E312F",
      layers: [
        { name: "Corporate & Legal Centers", count: "6 sites", note: "Decision hubs & registered controller addresses (distinct from HQ assumptions)." },
        { name: "Hyperscale Data Centers", count: "7 sites", note: "Energy- and water-intensive physical compute facilities." },
        { name: "Mineral Extraction & Processing", count: "7 sites", note: "Lithium, cobalt, and rare-earth regions with regional precision markers." }
      ],
      caption: "Interactive 3-layer Google My Maps visualization (activated on demand) locating 20 documented sites across AI's physical geography."
    },
    processNotes: [
      "Framed the map around three spatial questions: where decisions are made, where compute runs, and where raw minerals are extracted.",
      "Compiled 20 verified records using company filings, public facility registries, geological surveys, and infrastructure scholarship.",
      "Separated records into three Google My Maps layers and labeled OpenAI's entry precisely as a registered controller address rather than assuming headquarters.",
      "Marked city- or region-level approximations honestly and refused to draw direct mine-to-model lines where public evidence did not establish provenance."
    ],
    reflection: {
      promptQuestion: "How does AI reshape global geographies of power, labor, and environment?",
      keyInsight: "AI reshapes global geographies of power, labor, and the environment by connecting places that experience its benefits and costs very differently. Technology companies make important decisions at their headquarters, but the infrastructure supporting AI depends on data centers, electricity, minerals, and workers spread across the world. This creates an imbalance: companies may gain profits and technological advantages, while mining communities, data-labeling workers, and people living near data centers face difficult working conditions or environmental pressures. Building this map helped me realize that AI is not as virtual as it appears. Every digital service depends on physical resources and human labor somewhere.\nI also learned that a map cannot tell the whole story. A pin can show where a mine or data center is located, but it cannot automatically explain who owns it, who benefits from it, or how local people are affected. Some supply-chain relationships are also difficult to verify. This connects to Data Feminism because mapping involves decisions about whose experiences are visible and whose are left out. For me, understanding AI means looking beyond technological progress and asking who has power, who bears the costs, and whose stories are still missing.",
      exampleEvidence: "My Google My Maps project organizes 20 location records into three layers: corporate or legal addresses, data centers, and mineral extraction or processing sites. The map makes AI visible as a material system that depends on locations, resources, and infrastructure rather than existing only as software. At the same time, the research showed that a map can create a misleadingly complete picture. Some locations are approximate, and public sources do not establish a direct relationship between every mapped mine and a particular AI model. The map also cannot show workers' lived experiences or fully represent local energy, water, and labor impacts. This supports my view that maps are arguments shaped by the choices and evidence behind their layers.",
      nextSteps: "**1. What will you try next week?** For the next make, I will turn some of the mapped actors and infrastructure into a network of nodes and relationships. I will distinguish documented links from broader company-level relationships instead of drawing direct supplier connections without evidence.\n**2. What do you still need to learn or clarify?** I still need to clarify how precisely public records locate facilities, how supplier relationships can be verified, and how a map might better represent workers and communities affected by AI infrastructure."
    },
    attribution: {
      tools: "Google My Maps (3-layer spatial mapping); ChatGPT (research organization, inventory structuring, and documentation editing); corporate filings & geological records.",
      prompts: "Summary (verbatim prompt not preserved): Asked ChatGPT to help organize a source-linked location inventory across corporate, compute, and mineral layers, verify claims against cited sources, and refine the artist statement.",
      aiGenerated: "ChatGPT assisted with structuring the inventory and polishing documentation; map pins and layer classifications were not accepted without source checks.",
      humanDecisions: "I selected all 20 records and three layers, audited every address against filings and public registries, labeled regional approximations transparently, and omitted speculative supplier lines.",
      sources: "Company SEC/corporate filings, government facility registries, USGS/geological records, Kate Crawford (Atlas of AI), Data Feminism (D'Ignazio & Klein).",
      licenses: "Original dataset curation and commentary under MIT License; map hosted via Google My Maps.",
      aiLogDate: "October 16, 2026"
    }
  },
  {
    id: "week08",
    week: 8,
    slug: "nvidia-h100-supply-network",
    title: "NVIDIA H100 Supply Network",
    medium: "Kumu Network Graph",
    category: "Infrastructure & Power",
    date: "October 25, 2026",
    tagline: "Mapping chip fabrication, ASML lithography, HBM3 memory—and who disappears from view.",
    courseConcepts: ["Network Centrality & Power", "D'Ignazio & Klein (Visible vs. Invisible)", "Hardware Materiality"],
    artifact: {
      type: "kumu",
      summary: "This interactive Kumu network visualization maps the interdependent hardware supply chain behind NVIDIA's H100 GPU, linking TSMC 4N fabrication, CoWoS advanced packaging, HBM3 memory suppliers (SK hynix, Samsung, Micron), ASML EUV lithography, contract manufacturers, and Microsoft Azure cloud deployment.",
      embedUrl: "https://embed.kumu.io/ceee48a84181be5bb8f7a2d872da8a91",
      keyNodes: ["NVIDIA H100 GPU", "TSMC 4N Fabrication & CoWoS", "SK hynix / Samsung / Micron (HBM3)", "ASML Lithography", "Microsoft Azure H100 Cloud"],
      caption: "Interactive Kumu supply-chain network centered on NVIDIA and TSMC (activated on demand), highlighting technical bottlenecks and unrepresented labor."
    },
    processNotes: [
      "Chose Option B (AI Supply Chain Network) focused specifically on the NVIDIA H100 GPU hardware ecosystem.",
      "Built node and edge tables in Excel; when direct Excel import failed in Kumu, debugged the schema and split the dataset into clean CSV elements and connections files.",
      "Color-coded categories and edge types (memory supply, foundry fabrication, lithography equipment, cloud deployment) and added a legend.",
      "Audited claims carefully to separate general company-level partnerships from transactions specifically confirmed for the H100 architecture."
    ],
    reflection: {
      promptQuestion: "Who is visible/invisible in AI networks? How does visualization reveal or obscure power?",
      keyInsight: "In my AI supply chain network, companies such as NVIDIA and TSMC are highly visible because they connect to many other companies, technologies, and stages of production. Mapping these relationships helped me understand that AI does not exist only as software. It depends on semiconductor manufacturing, memory suppliers, specialized equipment, raw materials, and cloud computing services. The network reveals power by showing which companies connect different stages and how many other parts of the supply chain depend on them.\nHowever, the visualization also shows how easily some people and issues can become invisible. My map focuses mainly on companies and technologies, while the workers who mine materials, manufacture chips, and assemble hardware are largely absent. The environmental costs of producing AI hardware, including water and energy consumption, are also not fully represented. These absences do not mean they are unimportant; they reflect what I chose to include in my network and what information was available.\nI also realized that the way a network is organized can influence how people understand power. If I centered workers, mining regions, or environmental resources instead of major corporations, the map would tell a different story. Therefore, a network visualization is not completely neutral. It makes certain relationships easier to see while potentially hiding others.",
      exampleEvidence: "My network visualization places NVIDIA near the center and connects it to TSMC, CoWoS packaging, HBM3 memory, contract manufacturers, the H100 GPU, and downstream Azure computing. Other clusters show memory suppliers, upstream materials and equipment, and semiconductor production. This example challenges the idea that an AI product has a simple, linear supply chain. It depends on many specialized organizations and technologies. The map also reminded me that visual centrality means having many displayed connections; it does not automatically prove that a company has the greatest power in every part of the industry. Some relationships are company-level rather than confirmed H100-specific transactions, and workers and environmental costs remain largely outside the visualization.",
      nextSteps: "**1. What will you try next week?** For the next make, I will use a clearly defined premise and test how an AI conversational tool responds to repeated prompts and follow-up questions. I will document the outputs and make my own selections rather than treating the first response as a finished result.\n**2. What do you still need to learn or clarify?** I still need to learn how network centrality measures differ, how to verify supplier relationships at the product level, and how to represent less-visible forms of labor and environmental cost."
    },
    attribution: {
      tools: "Kumu (interactive network visualization); Excel / Google Sheets (CSV nodes & edges); ChatGPT (entity brainstorming & layout ideas).",
      prompts: "Summary: Asked ChatGPT to identify key actors in AI hardware supply chains, suggest node-and-edge spreadsheet structures, and recommend visual layout improvements.",
      aiGenerated: "ChatGPT supplied an initial candidate list of supply-chain actors, spreadsheet schema suggestions, and design ideas.",
      humanDecisions: "I narrowed the scope to the NVIDIA H100, resolved Kumu's Excel import failure via split CSVs, verified supplier claims against technical filings, separated H100-specific from company-level links, and documented absent labor/ecological actors.",
      sources: "NVIDIA & TSMC technical documentation, semiconductor industry disclosures, Kate Crawford (Atlas of AI), Data Feminism.",
      licenses: "CSV dataset and Kumu layout under MIT License; hosted on Kumu.io.",
      aiLogDate: "October 25, 2026"
    }
  },
  {
    id: "week09",
    week: 9,
    slug: "museum-of-unchosen-futures",
    title: "Mira Vale & Unchosen Futures",
    medium: "AI Bot & Curated Exhibition",
    category: "Speculative & Ethics",
    date: "October 30, 2026",
    tagline: "Curating 5 artifacts from 16 Character.AI generations of a world without AI.",
    courseConcepts: ["Curation vs. Endless Generation", "Simulation vs. Personhood", "Bender et al. (Exhaustion of Novelty)"],
    artifact: {
      type: "exhibition",
      summary: "The Museum of Unchosen Futures preserves objects from a civilization where artificial intelligence was never invented. Across five Character.AI sessions with my designed archivist, Mira Vale, the bot generated 16 named entries; using six evaluative criteria, I excluded weak/incomplete outputs and curated five artifacts exploring knowledge, emotion, embodiment, labor, and civic consensus.",
      externalUrl: "https://character.ai/chat/UhLYQS9KwYFQblJ7DYXf1O5J887vciQpIJBsM-ZbzTc",
      externalLabel: "Visit Mira Vale on Character.AI",
      auditStats: "5 conversations • 16 generated entries • 5 curated artifacts • 1 incomplete transcript excluded • 1 duplicated accession #8821 caught",
      curatedArtifacts: [
        {
          title: "The Veracity Tapestry",
          theme: "Shared Knowledge",
          description: "A communal woven record encoding verified local histories in physical threads, requiring collective inspection to amend rather than invisible algorithmic edits."
        },
        {
          title: "The Empathy Locket",
          theme: "Emotional Relationships",
          description: "An intimate analog keepsake shaped around slow, interpersonal memory rather than automated sentiment scoring or simulated companionship."
        },
        {
          title: "The Somatic Anchor",
          theme: "Bodily Experience",
          description: "Emerged only after a follow-up prompt challenged Mira to look past books and memory toward sensory regulation and physical presence."
        },
        {
          title: "The Perennial Weaver",
          theme: "Labor & Critique",
          description: "Initially framed by Mira as celebratory craft until my adversarial prompt forced a competing reading examining labor inequality and exploitation."
        },
        {
          title: "The Consensus Hearth",
          theme: "Community & Conformity",
          description: "A gathering artifact representing civic deliberation—interpreted critically as both a site of solidarity and a potential instrument of social conformity."
        }
      ],
      caption: "Explore the five curated artifacts selected from 16 Character.AI outputs alongside curatorial critiques and evaluation notes."
    },
    processNotes: [
      "Designed Mira Vale on Character.AI as a fictional archivist in a world where AI was never invented.",
      "Used the identical opening prompt across five separate sessions requesting three non-book artifacts with six required curatorial fields.",
      "Deployed targeted follow-up prompts to push past cliché themes (leading to the Somatic Anchor), challenge celebratory bias (Perennial Weaver), and probe simulated identity.",
      "Scored all 16 named entries on surprisingness, coherence, impact, specificity, conceptual significance, and collection balance—excluding an incomplete entry (Shared Perception Filter) and documenting a duplicated accession number (#8821)."
    ],
    reflection: {
      promptQuestion: "What is creativity when AI can generate endlessly? Where is the human in generative work?",
      keyInsight: "I think creativity when AI can generate endlessly is not simply about producing as many ideas as possible. It is also about recognizing which ideas have meaning and deciding what deserves attention. Through this project, I realized that generating something imaginative does not automatically make it valuable.\nBuilding Mira Vale was an interesting experience because I had to define her personality, backstory, and rules while giving her enough freedom to surprise me. Although I established the concept of a museum preserving futures without artificial intelligence, her responses sometimes went in directions I had not anticipated. For example, the Somatic Anchor introduced bodily experience as an overlooked dimension of human life. I had not originally considered this perspective.\nI was not completely in control of the outputs. My instructions influenced the possibilities, but I could not determine exactly what Mira would generate. Sometimes her ideas were repetitive or relied on similar mechanical and physical themes. However, questioning her interpretations helped reveal meanings that were not obvious initially. My discussion of the Perennial Weaver, for instance, changed its meaning from a symbol of craftsmanship into a possible representation of labor exploitation.\nThis experience showed me that human creativity remains important throughout generative work. I designed the system, guided the conversations, challenged its assumptions, and decided which artifacts deserved preservation. Connecting to Chapter 7, I realized that endless generation can eventually lead to an exhaustion of novelty. Ultimately, AI expanded the possibilities, but human judgment gave my final collection its direction and meaning.",
      exampleEvidence: "I created Mira Vale, a fictional archivist for the Museum of Unchosen Futures, and used the same central premise across five Character.AI conversations: imagine artifacts from a civilization without artificial intelligence. The conversations produced 16 named entries, from which I selected five for the exhibition. Follow-up questions expanded the collection toward bodily experience and challenged the positive interpretations of objects such as the Perennial Weaver and Consensus Hearth. The experiment supports the idea that generative systems can produce unexpected material, but more output does not automatically create a stronger exhibition. Selection and interpretation mattered. The repeated mechanical aesthetic and duplicated accession number also showed the limits of consistency in a conversational generator.",
      nextSteps: "**1. What will you try next week?** For the next make, I will explore how a user's choices can shape an interactive experience. I will define the central question first, then design a manageable set of decisions and consequences that make the argument understandable through play.\n**2. What do you still need to learn or clarify?** I still need to learn how to maintain character and world consistency across separate AI conversations, how to write tighter constraints, and how to distinguish fictional generated material from factual historical information."
    },
    attribution: {
      tools: "Character.AI (Mira Vale conversational persona); ChatGPT (transcript analysis, planning, and structural editing).",
      prompts: "Verbatim opening prompt: “Mira, I would like to explore a particularly unusual part of your museum: artifacts from a world in which artificial intelligence was never invented... I want you to generate THREE different museum artifacts from this alternative history... Avoid producing three variations of books, letters, or handwritten documents.” Plus saved follow-up prompts testing missing themes, inequality readings, and simulated identity.",
      aiGenerated: "Mira Vale generated 16 named fictional artifact descriptions and initial curatorial readings across five transcripts (one cut off).",
      humanDecisions: "I authored the museum premise and constraints, ran controlled 5-session comparisons, wrote adversarial follow-ups, scored all 16 entries, excluded incomplete/redundant items, caught accession error #8821, and wrote the exhibition framing.",
      sources: "Five saved Character.AI transcripts with Mira Vale; DH 101 Chapter 7 (exhaustion of novelty).",
      licenses: "Curatorial essays & framework under MIT License; Character.AI outputs governed by Character.AI terms.",
      aiLogDate: "October 30, 2026"
    }
  },
  {
    id: "week10",
    week: 10,
    slug: "the-interview-that-learns-you",
    title: "The Interview That Learns You",
    medium: "Interactive Twine Game",
    category: "Text & Code",
    date: "November 9, 2026",
    tagline: "An automated hiring interview where candor, privacy, and dissent become scored variables.",
    courseConcepts: ["Procedural Rhetoric & Rules", "Automated Evaluation & Surveillance", "Playtesting & Revision"],
    artifact: {
      type: "twine",
      summary: "The Interview That Learns You is an interactive Twine/Harlowe game casting the player as an applicant for a Junior Human-AI Evaluation Analyst role at Meridian Technologies—evaluated paradoxically by an automated interviewer named EVAL. Three tracked variables (candor, privacy, and challenge) carry player choices into a shared assessment and two distinct endings.",
      embedUrl: "makes/assets/The_Interview_That_Learns_You.html",
      variables: [
        { name: "$candor", role: "Measures honesty about a missed deadline vs. strategic self-polishing." },
        { name: "$privacy", role: "Tracks whether the applicant surrenders private workplace messages involving unconsenting coworkers." },
        { name: "$challenge", role: "Determines whether the player contests EVAL's preliminary automated judgment." }
      ],
      caption: "Play the complete Twine 2 / Harlowe interactive fiction right inside this frame or open it in a dedicated tab."
    },
    processNotes: [
      "Invented the central irony: applying to evaluate AI fairness while being screened by an automated hiring system.",
      "Structured the narrative around three ethical dilemmas—candor, workplace-message privacy, and challenging automated judgment—encoded as Harlowe variables.",
      "Used ChatGPT to brainstorm dialogue variations, explain Harlowe conditional syntax, and debug passage links, then edited dialogue and built the story in Twine 2.",
      "Conducted a first-time playtest, uncovering two key insights: the privacy prompt resonated strongly because coworkers hadn't consented, and variables 1 & 2 needed more visible consequences before the ending."
    ],
    reflection: {
      promptQuestion: "How does AI change our relationship to play, rules, and narrative?",
      keyInsight: "AI changes our relationship to play, rules, and narrative by making the system itself an active part of the experience rather than simply a tool we use. In a traditional game, players usually understand that rules determine what they can and cannot do. However, when AI becomes part of the game, those rules can feel less predictable because the system also interprets our decisions and evaluates our behavior.\nThis became clear while creating The Interview That Learns You. The player is not simply answering interview questions; they are gradually adjusting their behavior because they know an AI is judging them. Their choices about honesty, privacy, and challenging the interviewer influence how the system interprets them and what outcome they receive. This made me realize that rules do more than restrict players. They can shape the decisions people make and even influence how they present themselves.\nAI also changes narrative because the story becomes something the player experiences through decisions and consequences rather than something they only read. Ultimately, AI makes play more interactive, but it also raises an important question: are we truly making our own choices, or are we learning to behave in ways that an intelligent system rewards?",
      exampleEvidence: "The Twine game places a player in an automated job interview and asks them to make decisions about candor, workplace-message privacy, and whether to challenge an AI assessment. These choices update variables that influence the assessment and ending. The playtest feedback identified the privacy decision as especially meaningful because workplace messages may involve people who have not consented to their review. The player also wanted clearer feedback about how earlier decisions affected the final assessment. This evidence supports my view that game rules can communicate an argument by making players experience its constraints. It also challenged me to recognize that a choice is not fully meaningful unless its consequences are understandable to the player.",
      nextSteps: "**1. What will you try next week?** For the next make, I will turn research into a visual narrative that helps readers notice the people and working conditions behind AI systems. I will make the evidence and relationships between stakeholders clear without reducing the issue to one statistic.\n**2. What do you still need to learn or clarify?** I still need to learn how to make earlier choices produce more visible effects in Twine, how to explain the scope of a privacy request, and how to use playtesting feedback to improve the interaction before finalizing a game."
    },
    attribution: {
      tools: "Twine 2 (Harlowe 3.3.9 story format, HTML export); ChatGPT (brainstorming, initial structure/dialogue drafts, Harlowe debugging); Harlowe Manual & Twine Cookbook.",
      prompts: "Summary (verbatim prompts not preserved): Asked ChatGPT to brainstorm an AI-mediated hiring scenario, suggest ethical dilemmas, draft dialogue variations, and troubleshoot Harlowe conditional logic.",
      aiGenerated: "ChatGPT contributed substantially to initial structure, dialogue variations, and Harlowe syntax troubleshooting; disclosed transparently as a collaborative process.",
      humanDecisions: "I defined the core ethical contradiction, designed the three variables ($candor, $privacy, $challenge), edited dialogue, built and tested the passages in Twine 2, and documented playtest limitations for future revision.",
      sources: "Twine 2 Harlowe 3.3.9 Documentation; Twine Cookbook; original playtest observation notes.",
      licenses: "Original Twine game & prose under MIT License; Twine/Harlowe engine open-source.",
      aiLogDate: "November 9, 2026"
    }
  },
  {
    id: "week11",
    week: 11,
    slug: "ai-and-labor-zine",
    title: "Hidden Hands: AI & Labor Zine",
    medium: "8-Page Digital Zine (PDF)",
    category: "Infrastructure & Power",
    date: "November 15, 2026",
    tagline: "Tracing outsourced data labeling, trauma moderation, and conflicting pay accounts in Kenya.",
    courseConcepts: ["Muldoon et al. (Feeding the Machine)", "Crawford (Hidden Labor)", "Evidence Verification"],
    artifact: {
      type: "pdf",
      summary: "This eight-page investigative zine examines the human labor behind AI data labeling and content moderation, focusing on the OpenAI–Sama partnership in Kenya and the global annotation industry. Moving from a familiar chatbot screen to outsourced supply chains, it pairs original stakeholder diagrams with verified source comparisons—explicitly distinguishing contract rates from take-home wages.",
      pdfUrl: "makes/assets/Make10_AI_Labor_Zine.pdf",
      highlights: [
        "8 investigative pages designed in Canva with warm paper tones, charcoal, and high-contrast orange accents.",
        "Original process & stakeholder diagrams tracing OpenAI → Sama → annotators.",
        "Rigorous source discipline: distinguishes $12.50/hr vendor contract rate from reported worker take-home pay without assuming the difference equals pure profit.",
        "Cover collage explicitly labeled as an AI-generated conceptual illustration—not documentary photography."
      ],
      caption: "Eight-page digital zine examining Kenyan data-labeling labor, outsourcing chains, conflicting source accounts, and fair-work accountability."
    },
    processNotes: [
      "Synthesized six primary and secondary sources: investigative journalism, Muldoon et al., Fairwork ratings, Partnership on AI guidelines, ILO reports, and course readings.",
      "Audited financial figures carefully, keeping the reported $12.50 hourly contract rate paid to Sama distinct from worker take-home estimates and noting conflicting claims.",
      "Structured an eight-page narrative arc from slick front-end chatbot UI down to human annotation work, outsourcing tiers, and corporate accountability.",
      "Designed original stakeholder and process diagrams in Canva while labeling ChatGPT's conceptual cover collage strictly as illustrative art."
    ],
    reflection: {
      promptQuestion: "Who does the invisible work of AI, and who profits from it?",
      keyInsight: "AI depends on many people whose work is rarely visible to the people using its products. These include data annotators, content moderators, and other outsourced workers who classify information, review harmful material, and help make AI systems more accurate and safe. In the case of OpenAI and Sama in Kenya, workers performed the difficult task of reviewing disturbing text so that AI could better recognize harmful content. Although this work contributed to the development of AI safety, the workers themselves received little public recognition and had limited control over the products they helped create.\nThe benefits are distributed unequally. AI developers gain technology and commercial value from this labor, outsourcing companies earn revenue through service contracts, and investors can benefit from the growth of AI businesses. Meanwhile, individual workers primarily receive wages without necessarily sharing proportionally in the value their work helps generate. As Muldoon and colleagues explain, competitive outsourcing can reinforce this unequal relationship between labor and economic returns.\nUltimately, the invisible work of AI is performed by people, but much of the economic power and recognition belongs to the organizations that control and commercialize the technology. Making this labor visible challenges the idea that AI operates independently of humans and raises an important question: Can AI truly be considered ethical if the people who help build it do not experience fair and accountable working conditions?",
      exampleEvidence: "My eight-page zine examines the labor behind AI data labeling, focusing on workers in Kenya whose work helped prepare and review content for AI systems. I used reporting, academic research, fair-work assessments, and guidance on data enrichment to compare accounts of the outsourcing relationship. One important example was the need to distinguish the reported $12.50 hourly contract rate paid to Sama from estimates of workers' take-home pay; the difference does not by itself establish the company's profit. The sources also contained conflicting accounts about working conditions and protections. This research supports my view that AI safety is not produced by technology alone. It depends on human judgment and working conditions that a polished AI interface can hide.",
      nextSteps: "**1. What will you try next week?** For the next make, I will investigate another hidden cost of AI by turning environmental data into a visual explanation. I will choose figures that can be traced to sources and label comparisons as estimates when their measurement boundaries differ.\n**2. What do you still need to learn or clarify?** I still need to learn how to evaluate conflicting worker and company accounts, distinguish contract payments from wages and profits, and assess what sources can and cannot establish about outsourced labor conditions."
    },
    attribution: {
      tools: "Canva (8-page editorial layout, process & stakeholder diagrams, PDF export); ChatGPT (research synthesis, outline support, conceptual cover collage).",
      prompts: "Summary (verbatim prompts not preserved): Asked ChatGPT to organize research on Kenyan data-labeling workers, outline an 8-page zine structure, and generate a conceptual cover collage of anonymous annotators and screens.",
      aiGenerated: "ChatGPT assisted with research synthesis/outlining and generated the conceptual cover illustration (explicitly not a photograph of real workers or offices).",
      humanDecisions: "I selected all six research sources, cross-checked factual figures, preserved conflicting worker/company claims, authored the data callouts, built every diagram and page layout in Canva, and wrote the final labor argument.",
      sources: "Muldoon et al. (Feeding the Machine, 2024); Fairwork; Partnership on AI; International Labour Organization (ILO); investigative reporting on OpenAI–Sama Kenya.",
      licenses: "Zine design, diagrams, and original writing under MIT License; cited reports remain under respective publishers' rights.",
      aiLogDate: "November 15, 2026"
    }
  },
  {
    id: "week12",
    week: 12,
    slug: "ai-and-ecology",
    title: "The Hidden Carbon Cost of a Model",
    medium: "Data Infographic",
    category: "Infrastructure & Power",
    date: "November 20, 2026",
    tagline: "Translating 552.1 metric tons CO₂e into household and flight scales—with honest boundaries.",
    courseConcepts: ["Crawford (Planetary Costs)", "GAO-25-107172 Assessment", "Measurement Boundaries"],
    artifact: {
      type: "image",
      src: "makes/assets/images/carbon_footprint_visualization.png",
      original: "makes/assets/images/carbon_footprint_visualization.png",
      alt: "The hidden carbon cost of a model: GPT-3 training estimate of 1,287 MWh and 552.1 metric tons CO2e compared with approximately 11.5 U.S. household-years and 560 round-trip New York to London flights, with measurement boundary caveats.",
      caption: "Infographic visualizing GAO's GPT-3 training footprint alongside approximate household and flight analogies and explicit boundary disclaimers.",
      summary: "This infographic visualizes the reported GPT-3 training footprint—1,287 megawatt-hours of electricity and 552.1 metric tons of CO₂e—compared with roughly 11.5 average U.S. household-years and 560 round-trip New York–London passenger flights, emphasizing differing accounting boundaries and refusing universal per-prompt myths."
    },
    processNotes: [
      "Selected carbon emissions from GAO's 2025 assessment (1,287 MWh and 552.1 metric tons CO₂e for GPT-3) as an anchorable metric.",
      "Gathered comparative benchmarks from the University of Michigan Center for Sustainable Systems (48 t CO₂e/household-year) and published aviation data (986 kg CO₂/flight).",
      "Verified calculations (~11.5 household-years, ~560 flights) and explicitly labeled them approximate scale analogies because CO₂e vs. CO₂ boundaries differ.",
      "Rejected presenting the assignment's 4.55 g figure as a universal ChatGPT prompt average, keeping Google's 2025 Gemini study (0.03 g median) separate."
    ],
    reflection: {
      promptQuestion: "Is AI sustainable? What ecological trade-offs are we willing to accept?",
      keyInsight: "I believe AI can become more sustainable, but it is not sustainable in its current form if its environmental costs continue to grow without sufficient transparency or accountability. AI depends on physical infrastructure, including data centers, electricity, water for cooling, and minerals used to manufacture hardware. The problem is that these costs are often hidden behind the idea of the “cloud,” while the benefits are concentrated among technology companies and users. The GPT-3 training estimate of 552.1 metric tons of CO₂e illustrates how resource-intensive developing large AI models can be.\nI am willing to accept some environmental costs when AI provides meaningful benefits, such as supporting education, scientific research, and solving important problems. However, convenience, unnecessary content generation, and competition to build increasingly powerful models are not automatically worth unlimited resource consumption. Companies should invest in renewable energy, more efficient systems, responsible water use, and longer-lasting hardware. They should also disclose their environmental impact so the public can evaluate the trade-offs. Ultimately, I do not think the responsibility should fall only on individual users. AI can become more sustainable, but technological progress should not come at the expense of the communities and ecosystems that make it possible.",
      exampleEvidence: "My infographic uses the reported estimate of 1,287 megawatt-hours of training electricity and 552.1 metric tons of CO₂e for GPT-3. I compared that figure with estimated household and round-trip flight emissions to make the scale easier to understand, while explaining that the comparisons do not use identical accounting boundaries. I also avoided presenting a single per-prompt estimate as a universal ChatGPT average because energy and emissions vary by model, hardware, workload, location, and electricity mix. This evidence supports my view that AI has a physical environmental footprint, but it also challenges the idea that one simple number can describe that footprint accurately. Transparency and clearly stated assumptions are part of responsible environmental communication.",
      nextSteps: "**1. What will you try next week?** For the next make, I will use these questions about resources, transparency, and accountability to imagine a future in which communities have a stronger role in governing AI systems. I will consider not only whether a service is useful, but also who controls its data and who carries its long-term costs.\n**2. What do you still need to learn or clarify?** I still need to learn more about lifecycle measurement, data-center water and energy reporting, and how to compare environmental estimates without implying that different models or services have identical impacts."
    },
    attribution: {
      tools: "Canva (infographic layout & PNG export); ChatGPT (research organization, arithmetic verification, wording revision).",
      prompts: "Summary (verbatim prompts not preserved): Asked ChatGPT to organize AI environmental research, verify household/flight division calculations, and polish infographic captions.",
      aiGenerated: "ChatGPT helped structure research notes, double-check arithmetic, and refine prose; all core environmental statistics came from cited primary studies.",
      humanDecisions: "I selected carbon as the visual anchor, chose every cited benchmark, insisted on CO₂ vs. CO₂e boundary caveats, rejected unverified per-prompt generalizations, and designed the infographic in Canva.",
      sources: "U.S. GAO (GAO-25-107172, 2025); Univ. of Michigan CSS (2025); Xiao et al. (Nature Sustainability, 2025); Elsworth et al. (Google, 2025); IEA (2025/2026); Kate Crawford (Atlas of AI, 2021).",
      licenses: "Infographic design & writing under MIT License; cited public reports retain their respective government/academic licenses.",
      aiLogDate: "November 20, 2026"
    }
  },
  {
    id: "week13",
    week: 13,
    slug: "civic-language-system-permit-2047",
    title: "Civic Language System Permit (2047)",
    medium: "Design Fiction Document",
    category: "Speculative & Ethics",
    date: "November 30, 2026",
    tagline: "A 2047 community permit confronting the gap between revoking data and unlearning a model.",
    courseConcepts: ["CARE Principles (Indigenous Data Governance)", "UNESCO Language Ethics", "Consent & Model Unlearning"],
    artifact: {
      type: "image",
      src: "makes/assets/optimized/civic-permit-2047.jpg",
      original: "makes/assets/images/Civic_Language_System_Permit_2047.png",
      alt: "A fictional 2047 civic language-system permit involving the Wren River Language Cooperative and Meridian Civic Systems. The document sets conditions for an AI translation service in schools, clinics, and public offices, renews text translation for public-service use, suspends synthetic speech, and requires an independent audit of possible use of restricted recordings in earlier model training.",
      caption: "Fictional 2047 Administrative Permit balancing public-service text translation with suspended synthetic speech and an independent training audit.",
      summary: "This design-fiction artifact imagines a 2047 permit between the fictional Wren River Language Cooperative and Meridian Civic Systems. Text translation for schools, clinics, and public offices is conditionally renewed, synthetic speech is suspended, and an independent audit is mandated—dramatizing a hard technical truth: communities can revoke future consent more easily than a trained model can forget."
    },
    processNotes: [
      "Started from a real governance dilemma: what happens when cultural recordings enter training sets without ongoing permission?",
      "Grounded the permit's structure in the CARE Principles (Collective Benefit, Authority to Control, Responsibility, Ethics) and UNESCO guidance.",
      "Constructed the fictional Wren River Language Cooperative & Meridian Civic Systems backstory (2038 copied-recordings discovery; 2041 community protocol).",
      "Used Python and python-docx to typeset an authentic administrative permit, then exported high-resolution PNG—explicitly marking every entity and law as fictional."
    ],
    reflection: {
      promptQuestion: "Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?",
      keyInsight: "I imagine the future of AI as something in between utopia and dystopia. I do not believe AI will automatically make the world better or destroy humanity. Instead, I think its impact will depend on who controls the technology, whose interests it serves, and who has the power to make decisions about how it is used. AI could improve education, healthcare, communication, and accessibility, but these benefits may come at the expense of privacy, cultural identity, and individual autonomy if its development is driven mainly by profit and convenience.\nMy speculative artifact, *The Civic Language System Permit*, explores this complicated future. In 2047, a community gains the authority to decide how its language resources are used by AI companies. Although this represents meaningful progress, the community discovers that withdrawing permission does not necessarily mean an AI model can forget what it has already learned. This future is neither entirely hopeful nor entirely hopeless. It demonstrates that gaining control over data does not always mean gaining control over the technology built from it.\nI think these visions reveal something important about us today: we often celebrate technological progress without asking who benefits, who bears the costs, and what might be lost along the way. We tend to treat information as a resource simply because it is accessible, overlooking the cultural significance and ownership behind it. Ultimately, the future of AI will reflect the values and inequalities we allow to shape it today. The question is not just what AI will become, but what kind of society we are willing to build around it.",
      exampleEvidence: "My design-fiction artifact is a 2047 permit involving the fictional Wren River Language Cooperative and Meridian Civic Systems. The Cooperative allows an AI translation service for public institutions while restricting some uses of community recordings and requesting an independent audit. The scenario highlights a difficult problem: a community may withdraw data from future training, but it may not be possible to remove all influence from a model that was trained earlier. This example supports a more complex view of AI governance. Rejecting every AI service is not necessarily the only way to protect a community, but access to a language or archive should not automatically be treated as permission for every use. The fictional permit imagines consent as an ongoing question of authority, benefit, and accountability.",
      nextSteps: "**1. What will you try next week?** As this is the final make in the submitted sequence, my next step would be to develop the scenario further or use it as a starting point for a new project. I would compare the fictional permit's conditions with real data-governance frameworks and consider what an enforceable community audit and licensing process might require.\n**2. What do you still need to learn or clarify?** I still need to clarify the difference between withdrawing data from future training and removing its influence from an existing model, as well as what technical audits can realistically verify. I also want to understand how communities can share in the benefits of language technologies while retaining authority over restricted cultural knowledge."
    },
    attribution: {
      tools: "Python & python-docx (automated administrative document formatting); ChatGPT (speculative brainstorming, initial wording, grammar review); PNG export.",
      prompts: "Recorded summary: “Brainstorm possible directions for a 2047 design-fiction artifact about community control of language data; explore how to make the scenario specific and believable; suggest ways to communicate the tension between data consent and model unlearning; review draft wording for grammar, clarity, and readability.”",
      aiGenerated: "ChatGPT contributed scenario brainstorming and initial phrasing suggestions; zero AI-generated images, templates, or third-party logos were used.",
      humanDecisions: "I authored the compromise permit terms (renew text, suspend speech, mandate audit), wrote the python-docx build script, checked alignment with CARE Principles, and explicitly labeled the cooperative and scenario as fictional rather than representing any real Indigenous nation.",
      sources: "Global Indigenous Data Alliance (CARE Principles for Indigenous Data Governance); UNESCO language & AI ethics frameworks.",
      licenses: "Original design fiction & Python formatting script under MIT License; CARE Principles cited under open scholarly attribution.",
      aiLogDate: "November 30, 2026"
    }
  }
];

window.DH101.WEEK02_REFLECTION = {
  id: "week02",
  week: 2,
  title: "Week 2 — Patterns vs. the Unquantifiable Spark",
  promptQuestion: "Can AI help us define what it means to be human, or does it reduce us to patterns?",
  keyInsight: "Artificial intelligence acts as a profound mirror, forcing us to confront the boundary between computation and consciousness. While algorithms excel at reducing our behaviors, languages, and preferences into predictable data patterns, this very reductionism inadvertently highlights what machines cannot replicate. By mastering the mechanical and logical aspects of human thought, AI strips away the predictable, leaving behind the truly unquantifiable essence of humanity: our capacity for irrational empathy, moral ambiguity, and the deeply subjective nature of lived experience. Ultimately, AI doesn't diminish our humanity by mapping our patterns; it maps those patterns so we can finally recognize the untranslatable spark that lies beyond them.",
  aiLogNote: "Reflection-only week (September 13, 2026) — no generative AI tools or Make artifacts were used; written and edited independently."
};

window.DH101.FINAL_ESSAY = {
  title: "What Does It Mean to Be Human in the Age of AI?",
  subtitle: "Capstone Synthesis Essay — Identity, Creativity, Visibility, and Responsibility Across Thirteen Weeks of DH 101",
  author: "Tyler (Le Anh Tu) • DH 101, Denison University",
  thesis: "Being human in the age of AI is not defined by our ability to outperform machines. It is defined by our capacity to give meaning to what we create, recognize the people and relationships behind technological systems, and take responsibility for the consequences of our decisions.",
  intro: "When I entered DH 101 as a Computer Science and Applied Mathematics student, I tended to view artificial intelligence through the lens of capability: how models tokenize inputs, optimize parameters, and generate outputs faster than a person can. Thirteen weeks of building twelve artifacts—from reverse-engineering DALL·E and testing portraits to mapping mineral supply chains, auditing labor zines, and drafting a 2047 civic language permit—dismantled that narrow framing. Each experiment pushed me from asking what AI can produce toward a deeper progression of human questions: how AI reshapes identity, whether generation equals creativity, what physical and human realities disappear behind polished interfaces, and who holds responsibility for the futures these systems construct.",
  chapters: [
    {
      id: "chapter-01",
      number: "CHAPTER 01",
      title: "IDENTITY",
      question: "Am I still myself when AI improves me?",
      projects: [
        { id: "week01", label: "Week 01: Reverse-Engineering DALL·E" },
        { id: "week03", label: "Week 03: Selfie & Identity" }
      ],
      paragraphs: [
        "I began the semester assuming that digital tools mostly mirror what users put into them. Reverse-engineering DALL·E in Week 1 challenged that assumption immediately: tracing OpenAI’s pipeline showed that a single prompt does not produce one inevitable picture. Instead, text and visual tokens pass through a transformer and discrete VAE to generate roughly 512 candidate images, which CLIP ranks down to 32 displayed results—while training-corpus provenance, copyright, consent, and filtering choices remain largely unseen. What looks like a neutral mirror is already a curated filtration pipeline.",
        "That technical insight became personal in Week 3 when I submitted an unedited Photo Booth selfie from my Mac to DALL·E and then refined the output in Canva AI. Compared with my original photograph, DALL·E smoothed uneven skin tones, regularized facial symmetry, and flattened lighting toward a stylized, almost vintage-portrait norm. Even after I asked Canva AI to restore natural balance and recognizability, both AI versions looked cleaner than reality yet slightly estranged from me. I found the original Photo Booth capture more authentic precisely because its uneven lighting and natural asymmetry belonged to a real lived moment rather than a statistical average.",
        "Catherine D’Ignazio and Lauren F. Klein’s Data Feminism (2020) helped me interpret why “improving” a face felt so politically loaded. They argue that classification systems and data products are never neutral reflections of the world; they embed power by defining which bodies, features, and patterns count as normal or desirable. Applied to portrait generation, an optimization standard for “better” skin or symmetry quietly rewards uniformity over individuality. An aesthetically pleasing image is not the same as a faithful representation of a person. Questioning how AI reshaped my own likeness forced me to ask the next question: if machines optimize representation according to hidden statistical norms, what actually makes human expression creative rather than merely generated?"
      ],
      interactive: {
        type: "identity-compare",
        beforeSrc: "makes/assets/optimized/selfie-dalle.jpg",
        beforeAlt: "DALL·E-generated portrait of Tyler wearing a black T-shirt with a pink Tokyo label in a dorm room, showing smoothed skin texture and regularized facial symmetry.",
        beforeLabel: "DALL·E Generation",
        afterSrc: "makes/assets/optimized/selfie-canva-refined.jpg",
        afterAlt: "Canva AI refinement of Tyler's dorm-room selfie aimed at restoring natural skin tone, lighting, and facial recognizability.",
        afterLabel: "Canva AI Refinement",
        explanation: "Written comparison (visible without interaction): My original Mac Photo Booth selfie preserved uneven dorm-room lighting and subtle facial asymmetry. DALL·E smoothed skin texture and imposed symmetrical polish, while Canva AI pulled tone and framing closer to natural recognizability—yet neither AI version preserved the unedited authenticity of the original photograph."
      }
    },
    {
      id: "chapter-02",
      number: "CHAPTER 02",
      title: "CREATIVITY",
      question: "Who is the creator when AI creates?",
      projects: [
        { id: "week04", label: "Week 04: The Last-Minute Essay" },
        { id: "week05", label: "Week 05: Flash Between Two Worlds GIF" },
        { id: "week06", label: "Week 06: Voyant vs. GPT (The Raven)" },
        { id: "week09", label: "Week 09: Mira Vale & Unchosen Futures" }
      ],
      paragraphs: [
        "Moving from self-representation to storytelling and analysis taught me that generating pixels, transitions, or fluent prose is not the same as creating meaning. In Week 4, I designed The Last-Minute Essay, a six-panel comic using Gemini for draft captions, DALL·E for illustrations, and Canva for editing. Even though AI rendered the scenes, the narrative argument—showing a procrastinating student who copies an AI essay only to realize task completion is not learning—depended on human intent and Panel 6’s deliberate reversal. Similarly, in Week 5’s looping GIF, VEED synthesized the four-second white flare between frames, yet meaning emerged from my decision to juxtapose an uncanny online figure against a candid outdoor photograph.",
        "In Week 6, comparing Voyant Tools with ChatGPT on Edgar Allan Poe’s “The Raven” exposed two complementary illusions of machine reading. Voyant’s word-frequency charts ranked “project” and “Gutenberg” at the top because I had not stripped Project Gutenberg’s legal front matter—proving mathematically accurate statistics can still misrepresent a poem when a human skips corpus inspection. Meanwhile, ChatGPT produced a confident thematic essay on grief and “Nevermore” that felt persuasive until I checked it against Poe’s stanzas and preserved an alternative reading of the raven as a Gothic omen. Pattern counting and probabilistic synthesis answer different questions, and neither replaces human interpretation.",
        "Week 9’s Character.AI bot, Mira Vale, Curator of the Museum of Unchosen Futures, tested this boundary at scale. Running the same prompt across five sessions yielded sixteen fictional artifacts, from which I selected five using explicit criteria. Looking closely revealed clear generator limits: recurring mechanical imagery, scope drift equating “without AI” with “no computers,” an incomplete transcript, and a duplicated accession number (#8821). Most importantly, my follow-up interrogation of the Perennial Weaver transformed Mira’s initial praise of collective craftsmanship into a competing reading of concealed labor exploitation. Creativity, I realized, lies not in endless output, but in critical direction, curation, and interpretive accountability—a realization that immediately raised a harder question: if human judgment shapes meaning, what invisible human and material systems sit behind every AI output?"
      ],
      visuals: [
        {
          src: "makes/assets/optimized/comic-last-minute-essay.jpg",
          alt: "Six-panel comic titled The Last-Minute Essay depicting a student who procrastinates, copies an AI-generated essay, and learns from the teacher that AI should support rather than replace learning.",
          caption: "Week 4: The Last-Minute Essay — separating output generation from genuine human learning."
        },
        {
          src: "makes/assets/gif/bright_flash_transition-ezgif.com-video-to-gif-converter.gif",
          alt: "Looping four-second GIF transitioning via a bright white flare from a blurry horse-headed figure to an outdoor photograph of two people beside a building.",
          caption: "Week 5: Flash Between Two Worlds — juxtaposition and looping cadence authored by human curation."
        }
      ],
      interactive: {
        type: "weaver-toggle",
        artifactName: "The Perennial Weaver (Week 9 — Mira Vale Exhibition)",
        intro: "Both interpretations below emerged from questioning the exact same Character.AI artifact across iterative follow-up prompts:",
        readings: [
          {
            id: "craft",
            label: "Interpretation A: Collective Craftsmanship",
            summary: "Mira Vale’s initial framing presented the Perennial Weaver as a tactile civic loom preserving generational skill and collaborative memory in a civilization without AI—celebrating slow, shared human mastery."
          },
          {
            id: "labor",
            label: "Interpretation B: Concealed Unequal Labor",
            summary: "When I challenged Mira with a follow-up prompt asking whether the artifact could instead signify social inequality, the reading inverted: the same woven system could extract repetitive, undervalued labor while concentrating prestige among overseers."
          }
        ]
      }
    },
    {
      id: "chapter-03",
      number: "CHAPTER 03",
      title: "VISIBILITY",
      question: "What remains hidden behind artificial intelligence?",
      projects: [
        { id: "week07", label: "Week 07: AI Infrastructure Map" },
        { id: "week08", label: "Week 08: NVIDIA H100 Network" },
        { id: "week11", label: "Week 11: AI & Labor Zine" },
        { id: "week12", label: "Week 12: AI & Ecology Infographic" }
      ],
      paragraphs: [
        "In the second half of the semester, my focus shifted from software interfaces to the physical geography and human labor sustaining them. Building a 20-location Google My Maps inventory in Week 7 across corporate addresses, data centers, and mineral sites alongside an NVIDIA H100 supply-chain network in Kumu in Week 8 dismantled the metaphor of an immaterial “cloud.” Every query traverses ASML lithography tools, TSMC 4N wafer fabrication, CoWoS packaging, HBM3 memory suppliers, electrical grids, cooling water, and mineral extraction.",
        "Kate Crawford’s Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence (2021) transformed how I designed and interpreted these projects. Crawford demonstrates that AI is an extractive planetary industry built from mined earth, massive energy consumption, and underpaid human labor—not pure disembodied math. Guided by that argument, my Week 11 eight-page zine investigated Kenyan content moderation connected to the OpenAI–Sama partnership, and my Week 12 infographic translated the U.S. GAO’s GPT-3 training estimate (1,287 megawatt-hours and 552.1 metric tons of CO₂e) into roughly 11.5 U.S. household-years or 560 New York–London round-trip flights.",
        "Yet returning to D’Ignazio and Klein’s Data Feminism (2020) forced me to confront the blind spots inside my own visualizations. What a map or network excludes shapes public understanding as powerfully as what it highlights. In Week 7, regional approximations could not prove direct mine-to-model links; in Week 8, centering NVIDIA and TSMC visually foregrounded corporate hubs while leaving assembly workers and local aquifers off-screen, and company-level partnerships could not be mistaken for H100-specific supplier contracts. In Week 11, distinguishing the reported $12.50 hourly vendor contract rate from worker take-home estimates kept me from equating the gap with pure profit without evidence; in Week 12, I explicitly flagged that CO₂e training estimates and CO₂ flight benchmarks use different accounting boundaries rather than audited developer disclosures. Seeing how much human work and ecological cost remains obscured forced me directly toward the final question of responsibility: who gets to decide how these systems operate?"
      ],
      visuals: [
        {
          src: "makes/assets/images/carbon_footprint_visualization.png",
          alt: "Infographic titled The Hidden Carbon Cost of a Model comparing GPT-3's reported 1,287 MWh and 552.1 metric tons CO2e training footprint with 11.5 U.S. household-years and 560 New York to London round-trip flights.",
          caption: "Week 12: Visualizing AI’s physical energy and emissions alongside explicit accounting caveats."
        }
      ],
      interactive: {
        type: "visibility-layers",
        intro: "Explore the five physical and human layers uncovered across Weeks 7, 8, 11, and 12 (all layer summaries remain accessible below):",
        layers: [
          {
            step: "01",
            title: "Raw Materials & Mineral Extraction",
            source: "Week 07 Infrastructure Map • Crawford (2021)",
            summary: "Seven documented lithium, cobalt, and processing regions anchor computation in physical mines—while uneven public records require marking regional pins as approximations rather than proven mine-to-model lines."
          },
          {
            step: "02",
            title: "Semiconductor Manufacturing & Hardware Suppliers",
            source: "Week 08 NVIDIA H100 Network",
            summary: "TSMC 4N fabrication, CoWoS advanced packaging, ASML EUV lithography, and SK hynix/Samsung/Micron HBM3 memory form tightly coupled bottlenecks—though company-level ties must stay distinct from verified H100-specific contracts."
          },
          {
            step: "03",
            title: "Data Centers, Electricity & Water Infrastructure",
            source: "Week 07 Map + Week 12 Ecology Infographic",
            summary: "Seven mapped data-center hubs and GAO’s 1,287 MWh / 552.1 t CO₂e GPT-3 training estimate (approx. 11.5 U.S. household-years or 560 NY–London flights) reveal ongoing electricity and cooling-water demands behind every prompt."
          },
          {
            step: "04",
            title: "Human Annotation & Content Moderation Labor",
            source: "Week 11 AI & Labor Zine",
            summary: "Kenyan data annotators and trauma moderators performed essential safety work behind polished chatbot UIs. Six verified sources highlighted conflicting conditions and the need to separate $12.50/hr vendor contracts from worker take-home pay."
          },
          {
            step: "05",
            title: "Corporate Ownership & Economic Power",
            source: "Weeks 07–08 • D’Ignazio & Klein (2020)",
            summary: "Six corporate/legal addresses and NVIDIA/Azure network centrality concentrate capital and decision authority—demonstrating how standard visualizations amplify corporate hubs unless missing worker and community voices are explicitly named."
          }
        ]
      }
    },
    {
      id: "chapter-04",
      number: "CHAPTER 04",
      title: "RESPONSIBILITY",
      question: "Who should decide the future of AI?",
      projects: [
        { id: "week10", label: "Week 10: The Interview That Learns You" },
        { id: "week13", label: "Week 13: Civic Language Permit (2047)" }
      ],
      paragraphs: [
        "Once we recognize that AI systems redistribute labor, resources, and power, technical accuracy stops being an adequate standard for ethical design. In Week 10, my Twine game The Interview That Learns You placed players inside an automated hiring interview conducted by a system called EVAL. By tracking three variables—candor about a missed deadline, willingness to surrender private workplace messages involving unconsenting coworkers, and readiness to challenge EVAL’s judgment—the game revealed how automated rules quietly pressure applicants to perform compliance rather than speak honestly. Playtesting also taught me design humility: a reviewer noted that the privacy prompt carried heavy ethical weight, yet my first two variables affected final feedback far less visibly than the third.",
        "Mar Hicks’s “Hacking the Cis-tem: Transgender Citizens and the Early Digital State” (2019) sharpened my analysis of how administrative computing shapes human agency. Although Hicks studied mid-twentieth-century British government mainframe systems rather than modern AI hiring tools, extending their historical insight illuminates contemporary automated screening: technical architectures are never merely passive calculators. They encode institutional assumptions about who counts as standard, legible, or compliant, forcing people who fall outside rigid categories to adapt to or contest the machine’s bureaucracy.",
        "In Week 13, my design-fiction artifact Civic Language System Permit 2047 shifted from individual navigation to collective governance. Grounded in Stephanie Russo Carroll et al.’s “The CARE Principles for Indigenous Data Governance” (2020)—Collective Benefit, Authority to Control, Responsibility, and Ethics—the fictional Wren River Language Cooperative (explicitly an imagined community, not a representation of any real Indigenous nation) negotiates with Meridian Civic Systems. Rather than choosing total rejection or blind acceptance, the Cooperative separates public-service vocabulary for schools and clinics from restricted family and ceremonial archives: it renews public text translation conditionally, suspends synthetic speech, and mandates an independent audit of earlier training weights. Consent, the permit demonstrates, cannot end at initial data access when a trained model cannot easily unlearn patterns already absorbed."
      ],
      visuals: [
        {
          src: "makes/assets/optimized/civic-permit-2047.jpg",
          alt: "Fictional 2047 Civic Language System Permit between the Wren River Language Cooperative and Meridian Civic Systems renewing conditional text translation while suspending synthetic speech and requiring an independent audit.",
          caption: "Week 13: Civic Language System Permit (2047) — balancing public-service access with community authority and independent oversight."
        }
      ],
      interactive: {
        type: "permit-scenario",
        prompt: "Step into the 2047 Wren River Language Cooperative’s governance dilemma: public schools and clinics rely on automated translation, yet oral-history recordings appeared in earlier training corpora without ongoing permission, and full model unlearning cannot be certified.",
        options: [
          {
            id: "ban",
            title: "Option 1: Blanket Termination",
            tradeoff: "Maximizes immediate boundary enforcement against corporate extraction, yet abruptly cuts off public-service translation relied upon by local clinics, classrooms, and elders."
          },
          {
            id: "renew",
            title: "Option 2: Unconditional Renewal",
            tradeoff: "Preserves uninterrupted public translation convenience, yet surrenders community authority over ceremonial archives, voice synthesis, and past unauthorized training."
          },
          {
            id: "conditional",
            title: "Option 3: Conditional Permit (Actual 2047 Artifact Choice)",
            tradeoff: "Renews text translation strictly for public institutions, suspends synthetic speech indefinitely, distinguishes public vocabulary from ceremonial archives, and mandates an independent audit—acknowledging that governance requires ongoing negotiation rather than a single perfect fix.",
            isActual: true
          }
        ]
      }
    }
  ],
  synthesis: {
    heading: "WHAT MAKES US HUMAN?",
    paragraphs: [
      "Across these four chapters, one connected argument emerges. Being human in the age of AI never meant winning a contest of speed against statistical models. In Chapter 1, authentic identity required resisting algorithmic smoothing that erased lived imperfection. In Chapter 2, genuine creativity depended on human intention, corpus verification, and critical questioning rather than endless generation. In Chapter 3, honest understanding demanded seeing past the “cloud” to the mines, silicon fabs, electrical grids, and outsourced annotators sustaining every interface. And in Chapter 4, responsible technological futures required institutional accountability, ongoing consent, and respect for communities affected by automated rules.",
      "Every interaction in this portfolio points back to the same civic obligation. We do not need to prove that humans are better than AI at producing images, language, or patterns. We need to decide what kinds of relationships, institutions, and obligations our technologies should serve. AI may expand what we can produce, but it should not determine what we value—for the measure of our humanity resides in the care we extend to invisible labor, the integrity we defend in our communities, and the courage we show in answering for every system we choose to build or accept."
    ],
    responsibilities: [
      {
        id: "consent",
        label: "Consent",
        connection: "Week 10 (The Interview That Learns You) & Week 13 (2047 Civic Permit) • Carroll et al. (2020)",
        detail: "Meaningful consent is ongoing authority—never treating public availability of workplace chats or community archives as blanket permission for model training or voice cloning."
      },
      {
        id: "judgment",
        label: "Human Judgment",
        connection: "Week 03 (Selfie), Week 06 (Voyant vs. GPT) & Week 09 (Mira Vale)",
        detail: "Fluency and symmetry are not truth. Human judgment audits contaminated corpora, preserves unoptimized personal identity, and challenges flattering bot outputs."
      },
      {
        id: "accountability",
        label: "Accountability",
        connection: "Week 01 (DALL·E), Week 11 (AI & Labor Zine) & Week 12 (Ecology) • Crawford (2021)",
        detail: "Accountability refuses to hide behind opaque interfaces—tracing who moderates traumatic text, who pays ecological and water costs, and where visual claims lack proof."
      },
      {
        id: "authority",
        label: "Community Authority",
        connection: "Week 07 (Map), Week 08 (Network) & Week 13 (Permit) • D’Ignazio & Klein (2020) & Hicks (2019)",
        detail: "Communities affected by digital classification and resource extraction deserve structural power to inspect, restrict, and govern how systems represent and serve them."
      }
    ]
  },
  worksCited: [
    "Carroll, Stephanie Russo, Ibrahim Garba, Oscar L. Figueroa-Rodríguez, Jarita Holbrook, Raymond Lovett, Simeon Materechera, Mark Parsons, Kay Raseroka, Desi Rodriguez-Lonebear, Robyn Rowe, Rodrigo Sara, Jennifer D. Walker, Jane Anderson, and Maui Hudson. “The CARE Principles for Indigenous Data Governance.” Data Science Journal, vol. 19, art. 43, 2020, pp. 1–12. DOI: 10.5334/dsj-2020-043.",
    "Crawford, Kate. Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence. Yale University Press, 2021. ISBN 978-0-300-26463-0.",
    "D’Ignazio, Catherine, and Lauren F. Klein. Data Feminism. The MIT Press, 2020. DOI: 10.7551/mitpress/11805.001.0001.",
    "Hicks, Mar. “Hacking the Cis-tem: Transgender Citizens and the Early Digital State.” IEEE Annals of the History of Computing, vol. 41, no. 1, Jan.–Mar. 2019, pp. 20–33. DOI: 10.1109/MAHC.2019.2897667.",
    "Muldoon, James, Callum Cant, Mark Graham, and Alessio Ubaldi. Feeding the Machine: The Hidden Human Labor Powering AI. Bloomsbury / Canongate, 2024.",
    "U.S. Government Accountability Office. Generative AI’s Environmental and Human Effects. GAO-25-107172, Apr. 2025, https://www.gao.gov/products/gao-25-107172."
  ]
};

window.DH101.PAGES = {
  howIUseAI: {
    title: "How I Use AI",
    subtitle: "DH 101 AI-Use Statement, Verification Standards, and Ethical Framework",
    approach: [
      "I use AI as a creative and analytical collaborator, not as a replacement for my own learning, judgment, or responsibility. It can help me generate possibilities, make a first draft, identify patterns, explain unfamiliar code, organize research, or troubleshoot a technical problem. It cannot decide what my project should mean, establish that a claim is true, or take responsibility for the final work.",
      "Across my completed makes, I have used generative AI to create and revise images, generate a video transition, suggest literary interpretations, organize research, generate fictional museum artifacts, brainstorm an interactive game, and support research-based visual projects—while also using non-AI tools like Voyant Tools, Google My Maps, Kumu, Twine 2, Canva, Photo Booth, and Python. Where AI was the subject studied rather than a generative tool (Week 1), I explicitly preserve that distinction.",
      "My guiding principle comes from my Week 4 comic, The Last-Minute Essay: AI should support learning, not replace it."
    ],
    concreteExamples: [
      {
        title: "Example 1 — Week 3 Selfie Refinement (Included, Audited & Questioned)",
        context: "Prompted DALL·E and Canva AI using an original Mac Photo Booth selfie.",
        aiOutput: "DALL·E smoothed skin texture and imposed polished symmetry; Canva AI adjusted lighting, tone, and framing after targeted critique.",
        humanAction: "I retained recognizable features while explicitly documenting that algorithmic 'improvement' strips personal imperfections that make an identity feel authentic."
      },
      {
        title: "Example 2 — Week 6 Literary & Corpus Audit (Modified & Fact-Checked)",
        context: "Paired Voyant Tools with ChatGPT analysis of Edgar Allan Poe's 'The Raven.'",
        aiOutput: "ChatGPT produced a fluent reading of grief and 'Nevermore'; Voyant ranked 'project' and 'Gutenberg' as top words.",
        humanAction: "I verified GPT's claims line-by-line against Poe's poem, added an alternative Gothic-omen reading, and flagged Project Gutenberg's uncleaned legal front matter as corpus distortion."
      },
      {
        title: "Example 3 — Week 9 Curatorial Selection (Filtered & Corrected)",
        context: "Ran five identical opening prompts in Character.AI with archivist Mira Vale.",
        aiOutput: "Mira generated 16 fictional artifacts, including repetitive mechanical tropes, a cut-off transcript, and a duplicated accession number (#8821).",
        humanAction: "I applied six evaluative criteria to curate 5 artifacts, excluded the incomplete entry, pushed back with inequality follow-ups on the Perennial Weaver, and labeled the duplicated ID."
      },
      {
        title: "Example 4 — Week 10 Twine Game Collaboration (Disclosed & Playtested)",
        context: "Used ChatGPT for Harlowe 3.3.9 syntax debugging and dialogue variations in The Interview That Learns You.",
        aiOutput: "AI supplied initial dialogue drafts and passage-variable troubleshooting.",
        humanAction: "I transparently disclosed substantial AI drafting assistance, defined the $candor, $privacy, and $challenge ethics mechanics, and documented playtest gaps honestly."
      }
    ],
    ethicalReadings: [
      {
        reading: "Bender et al. (2021) — “On the Dangers of Stochastic Parrots”",
        connection: "Language models stitch probable tokens without grounded understanding or communicative intent. In Week 6 (The Raven) and Week 9 (Mira Vale), fluent tone masked hallucinated consistency (#8821) and discouraged deep verification until I checked primary sources."
      },
      {
        reading: "D’Ignazio & Klein (2020) — Data Feminism",
        connection: "Visualizations and datasets embody power by deciding what becomes legible and what disappears. In Week 6 (Gutenberg headers), Week 7 (mineral vs. water data gaps), and Week 8 (NVIDIA corporate centrality), ethical making meant naming absences instead of feigning completeness."
      },
      {
        reading: "Crawford (2021) & Muldoon et al. (2024) — Atlas of AI & Feeding the Machine",
        connection: "AI is an extractive planetary apparatus powered by minerals, electricity, water, and outsourced moderators. Across Weeks 11–13, I verified Kenyan data-labeling contract rates ($12.50/hr) against take-home estimates, documented GAO carbon figures with caveats, and framed language consent via the CARE Principles."
      }
    ],
    policy: [
      { title: "1. Support, Never Substitute", body: "AI generates possibilities and troubleshoots code, but never counts as proof of understanding." },
      { title: "2. Full Tool & Prompt Disclosure", body: "I name every tool, distinguish verbatim saved prompts from summaries, and never fabricate edit logs." },
      { title: "3. Primary Verification", body: "I verify claims against original texts, filings, and datasets, and refuse to draw unproven map or network edges." },
      { title: "4. Human Decision Authority", body: "I own the thesis, structure, calculations, code, and final visual arguments." },
      { title: "5. Identity, Privacy & Community Consent", body: "Public availability of cultural or personal material never equals blanket authorization for training or manipulation." },
      { title: "6. Material Labor & Ecology Awareness", body: "AI runs on human labor, mined hardware, water, and electricity—never an immaterial cloud." },
      { title: "7. Honest Limits & Responsibility", body: "A convincing simulation is not a person or historical authority; I remain fully accountable for the final work." }
    ]
  },
  sustainability: {
    title: "Sustainability & Ethics",
    subtitle: "AI's Hidden Carbon Cost & Concrete Low-Impact Engineering on This Portfolio",
    headlineStat: {
      co2: "552.1 metric tons CO₂e",
      energy: "1,287 MWh electricity",
      meta: "GPT-3 (175B parameters) training estimate • U.S. GAO-25-107172 (April 2025)"
    },
    comparisons: [
      { label: "Average U.S. Household Footprint", equivalent: "11.5 household-years", formula: "552.1 t CO₂e ÷ 48 t CO₂e / household-year (Univ. of Michigan CSS, 2025)" },
      { label: "Round-Trip NY–London Passenger Flights", equivalent: "560 flight-equivalents", formula: "552,100 kg ÷ 986 kg CO₂ per passenger round trip" }
    ],
    caveats: "These are scale analogies rather than identical accounting boundaries: the GPT-3 estimate measures CO₂e while the aviation benchmark reports CO₂, and household footprints aggregate broad consumption categories. Similarly, prompt footprints cannot be reduced to a single universal figure: Google's 2025 study measured 0.03 g CO₂e for a median Gemini text prompt under Google's full-stack boundary, which cannot be transferred directly to ChatGPT's 4.55 g illustrative assignment estimate.",
    personalAudit: {
      window: "November 14–20, 2026 (7-day partial ChatGPT record)",
      observedRequests: "5 visible task requests (2 on Nov 14, 1 on Nov 15, 2 on Nov 20; Nov 16–19 unrecorded and marked unknown rather than zero)",
      illustrativeTotal: "22.75 g CO₂e illustrative scenario (5 × 4.55 g), explicitly noting that multi-call tasks vary and 4.55 g is not a verified universal factor.",
      willingToChange: "Batch related questions, eliminate redundant regenerations, use standard search for factual lookups, and reserve image/video generation strictly for high-value tasks.",
      systemicView: "Drawing on Kate Crawford's Atlas of AI (2021), individual restraint cannot substitute for corporate disclosure, water-aware data-center siting, grid decarbonization, and institutional procurement standards."
    },
    websiteSteps: [
      {
        step: "1. Image Payload Compression (-82.3%)",
        detail: "Compressed four multi-megabyte PNGs (image.png, image-1.png, image-2.png, Civic_Language_System_Permit_2047.png) from 7.63 MB down to 1.35 MB of web-optimized JPEGs in makes/assets/optimized/, saving 6.28 MB per full visit while retaining archival originals."
      },
      {
        step: "2. Zero-Download Procedural Audio (0 KB)",
        detail: "Instead of streaming multi-megabyte MP3/WAV background tracks, the site's ambient soundscape is synthesized live in-browser via ~4 KB of native Web Audio API code."
      },
      {
        step: "3. On-Demand Heavy Embeds",
        detail: "External iframes (Voyant Tools, Google My Maps, Kumu Network) and heavy embedded documents (Twine HTML, 8-page PDF) load only when the user visits that specific Make and clicks to activate them."
      },
      {
        step: "4. Zero Trackers & Zero Framework Bloat",
        detail: "Built with lightweight vanilla HTML, CSS, and ES6 JS with zero analytics beacons, advertising scripts, or heavy runtime dependencies."
      }
    ],
    sources: [
      { title: "U.S. Government Accountability Office — Generative AI's Environmental and Human Effects (GAO-25-107172, 2025)", url: "https://www.gao.gov/products/gao-25-107172" },
      { title: "University of Michigan Center for Sustainable Systems — Carbon Footprint Factsheet (2025)", url: "https://css.umich.edu/sites/default/files/2025-09/CSS09-05_0.pdf" },
      { title: "Published Aviation Carbon Benchmark (PMC9213979)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9213979/" },
      { title: "Xiao et al. — Environmental impact and net-zero pathways for AI servers in the USA (Nature Sustainability, 2025)", url: "https://doi.org/10.1038/s41893-025-01681-y" },
      { title: "Elsworth et al. — Measuring the Environmental Impact of Delivering AI at Google Scale (2025)", url: "https://arxiv.org/abs/2508.15734" },
      { title: "International Energy Agency — Energy and AI (2025) & 2026 Electricity Surge Update", url: "https://www.iea.org/reports/energy-and-ai" },
      { title: "Kate Crawford — Atlas of AI (Yale University Press, 2021)", url: "https://yalebooks.yale.edu/book/9780300264630/atlas-of-ai/" }
    ]
  },
  accessibility: {
    title: "Accessibility Statement",
    subtitle: "Designing Multi-Route Understanding Across Visual, Spatial, Audio, and Interactive Media",
    intro: "This portfolio was built by Tyler (Le Anh Tu) for DH 101. I treat accessibility as a core engineering and editorial practice, not an afterthought: every argument should be reachable through multiple routes—concise alt text, long visual descriptions, semantic structure, keyboard controls, and user-controlled audio and motion.",
    concreteChanges: [
      "Semantic HTML5 & Ordered Headings: Enforced a strict single-H1-per-view and sequential H1 → H2 → H3 heading hierarchy across every page (including correcting an out-of-order H1 inside an H3 block on the Sustainability page), wrapped in <header>, <nav>, <main>, <article>, and <footer> landmarks.",
      "Skip Link & Keyboard Navigation: Added a focus-visible 'Skip to main content' link, clear 2px high-contrast focus outlines on every button, tab, slider, and card, and Escape-key dismissal with focus restoration on the image lightbox.",
      "WCAG AA Color Contrast Verification: Tested all dark-mode foreground/background pairs (#EFF4FB primary text and #B8C7DC secondary text on #060913 / #0D1424 surfaces, plus dark ink #060913 on #5ae0e5 cyan action controls) using WebAIM Contrast Checker and WAVE principles.",
      "WCAG 1.4.2 Audio Control: Ambient background music never forces unmuted sound without interaction and features a persistent, keyboard-accessible Play/Pause, Mute, Track Mood, and Volume controller.",
      "Reduced Motion Support: Respects the OS prefers-reduced-motion media query and adds an explicit 'Reduce Motion' button in the HUD that halts canvas starfield drift and scroll-reveal transitions.",
      "Multimodal Visual & Interactive Alternatives: Every image carries descriptive alt text plus expanded captions; complex maps (Week 7) and networks (Week 8) include layer/node text summaries and explicit limitation notes; the Week 3 before/after selfie slider uses a native keyboard-operable <input type='range'>."
    ],
    mediaApproaches: [
      { media: "Images & Comics (Weeks 3, 4, 12, 13)", strategy: "Descriptive alt text identifies visual subjects while longer captions narrate panel progression and infographic figures without relying on color alone." },
      { media: "Looping Motion (Week 5 GIF)", strategy: "Full written sequence describes the 4-second flash transition and juxtaposition for visitors who cannot perceive animation or have motion reduced." },
      { media: "Maps & Networks (Weeks 7, 8)", strategy: "Written layer breakdowns, key nodes, and missing-evidence disclaimers ensure spatial insights never depend purely on pin placement or edge colors." },
      { media: "Zine PDF & Interactive Apps (Weeks 6, 9, 10, 11)", strategy: "Curated text summaries accompany Voyant, Character.AI, Twine, and the 8-page PDF zine, transparently noting where third-party embeds govern their own inner controls." }
    ],
    feedbackNote: "Accessibility is an ongoing commitment. If you encounter any barrier on this site, please contact le_a7@denison.edu with the page route and a short description so I can resolve it."
  },
  about: {
    title: "About Me & This Project",
    subtitle: "Tyler (Le Anh Tu) — Computer Science & Applied Mathematics at Denison University",
    bio: [
      "Hello! I'm Tyler, a Computer Science and Applied Mathematics student at Denison University with a passion for artificial intelligence, software development, and exploring how technology can solve meaningful real-world problems.",
      "I enjoy working at the intersection of engineering and creativity—building intelligent systems, experimenting with new technologies, and turning complex ideas into practical solutions. For me, technology is not simply about writing code or developing models; it is about understanding problems, challenging existing approaches, and creating something that makes a difference."
    ],
    interests: [
      { title: "Artificial Intelligence & Machine Learning", detail: "Exploring intelligent systems, deep learning, computer vision, and natural language processing to solve challenging problems." },
      { title: "Software Engineering", detail: "Designing and developing applications, platforms, and technical solutions that turn ideas into functional products." },
      { title: "Computational Problem-Solving", detail: "Applying algorithms, mathematics, and logical reasoning to understand complex problems and develop efficient solutions." },
      { title: "Human-Centered Technology", detail: "Exploring how technology can improve accessibility, education, communication, and everyday experiences." },
      { title: "Technology & Society", detail: "Examining the ethical, social, and environmental implications of emerging technologies, especially artificial intelligence." },
      { title: "Research & Innovation", detail: "Experimenting with new ideas, conducting technical research, and continuously learning beyond the boundaries of the classroom." }
    ],
    projectNote: "DH101 challenged me to look beyond syntax and benchmarks—examining the hidden human labor, material infrastructure, authorship questions, and governance dilemmas that shape how AI transforms human life."
  }
};
