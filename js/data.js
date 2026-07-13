/* ============================================================
   CONTENT DATA — pulled from Harshini's actual practice files
   (headline samples, hooks, CTAs, landing pages, email, sales page)
   ============================================================ */

// Rotating hero role words
const ROTATOR_WORDS = ["Email Marketing", "Landing Pages", "Sales Copy", "Ad Copy", "Headlines & Hooks"];

// Before/after line edits for the hero signature widget (real, from HEADLINE_SAMPLES)
const EDIT_PAIRS = [
  { bad: "Our productivity app helps manage tasks.", good: "Stop managing tasks — let your system handle them." },
  { bad: "This sleep app improves your sleep quality.", good: "How about a peaceful sleep without the noise?" },
  { bad: "Email automation tool for sending emails automatically.", good: "Keep the reminders. System sends automatically." },
  { bad: "Comfortable sanitary pads available now.", good: "Free of discomfort — stop checking every time." },
  { bad: "Online course to learn copywriting skills.", good: "Turn skills into income — not just knowledge." },
  { bad: "Fitness app for tracking workouts.", good: "Track workouts automatically. Focus on progress." },
  { bad: "Resume builder tool for creating resumes.", good: "Build an ATS-friendly resume in a few changes." },
  { bad: "Noise cancelling headphones for better sound.", good: "Stop hearing the outside chaos, instantly." },
  { bad: "Skincare product for healthy skin.", good: "Clear the harsh chemicals off your face." }
];

// Headline collection (bad -> good, from HEADLINE_SAMPLES.pdf)
const HEADLINES = EDIT_PAIRS;

// Hook collection (from HOOKS_SAMPLES.pdf) — top-5 marked
const HOOKS = {
  "Email Automation Tool": [
    { text: "Still managing the emails manually? There is a smarter way.", best: true },
    { text: "Spending hours sending manual emails!", best: true },
    { text: "Need to send personalized emails, but not manually.", best: true },
    { text: "What if email stats analyzed themselves?", best: true },
    { text: "Overthinking email scheduling every day?", best: true },
    { text: "Tired of writing and fixing email automation?" },
    { text: "Have a reminder, no stress — emails send themselves." },
    { text: "User signs up, system sends automatically." },
    { text: "Tired of calculating statistics for emails?" }
  ],
  "Nua Pad": [
    { text: "Tired of checking stains every time?", best: true },
    { text: "Feeling discomfort — thick and noticeable during periods.", best: true },
    { text: "Need to not have the feeling of wearing a pad.", best: true },
    { text: "Tired of fragrance and harsh chemicals?", best: true },
    { text: "Worried about pad size?", best: true },
    { text: "Thinking about comfort — here it is." },
    { text: "No stress. No leakage. No rashes." },
    { text: "Checking on leaks at 2am?" },
    { text: "Customizable sizes of pads." }
  ]
};

// CTA collection (from CTA_WRITING.pdf)
const CTAS = {
  soft: [
    "Get the details",
    "See more to know!",
    "Risk free!",
    "Click here to land",
    "Trial and error free",
    "Try it — feel free to come back if it's not for you",
    "Take a closer look",
    "Explore the features",
    "See the benefits you can get",
    "Discover things"
  ],
  direct: [
    "Check it out before you miss it",
    "Spot it soon!",
    "If not today, then when? Click to know more.",
    "Trial ends today!",
    "Claim your offer",
    "Limited slots — book now to save your spot!",
    "Sign up today!",
    "Delay, and the order will be delayed too",
    "Download soon",
    "Shop now!"
  ]
};

// Featured project case studies (from Landing_Pages, Email, FB_IG_Ads, SALES_PAGE)
const PROJECTS = [
  {
    id: "email-automation-lp",
    tag: "Landing Page",
    category: "Landing Page Copy",
    title: "Email Automation Landing Page",
    desc: "A product landing page for an email automation tool, built to turn manual-email frustration into free trial signups.",
    goal: "Increase free trial signups",
    audience: "Small business owners",
    framework: "Problem → Solution → Benefits → CTA",
    challenge: "The raw draft explained the tool's features but never named the reader's actual frustration — missed emails, late replies, lost opportunities. It read like a spec sheet, not a pitch.",
    solution: "Rebuilt around the pain first: still sending emails manually, missing replies, losing opportunities. Only after that does the tool appear as the smarter way, followed by a tight How It Works and one strong CTA.",
    skills: ["Landing page structure", "Problem framing", "Benefit writing", "Form microcopy"],
    sample: "HERO\nStill sending emails manually every day?\nStop missing replies and losing opportunities.\n→ Set your emails once — they send automatically.\n→ Start Free Trial\n\nBENEFITS\n✔ Send emails automatically — no manual work\n✔ Deliver at the right time — never miss again\n✔ Personalize emails easily — no extra effort\n✔ Simple setup — no coding needed\n\nCTA\nStop doing repetitive work. Let your emails work for you.\n→ Start your free trial now"
  },
  {
    id: "welcome-email",
    tag: "Email",
    category: "Email Copywriting",
    title: "Welcome Email",
    desc: "A first-touch email for a copywriting brand, designed to make a new subscriber feel seen before asking anything of them.",
    goal: "Build trust",
    audience: "New subscribers, curious about copywriting",
    framework: "Welcome → Expectations → CTA",
    challenge: "The first draft was warm but rambling — the actual next step got buried under the backstory.",
    solution: "Kept the warmth, tightened the structure: acknowledge why they're here, introduce what they'll learn, then one clear CTA to start.",
    skills: ["Tone of voice", "Trust-building copy", "Email structure"],
    sample: "Subject: Welcome to Copytweet ✨\n\nHi [Name],\n\nWelcome to Copytweet! I'm really glad you're here.\n\nYou've come here for a reason — even if you don't fully realize it yet. If you're here, it means you're ready to explore copywriting.\n\nI'm Harshini — your Copytweet friend. I'll be here to help you grow, learn, and improve step by step.\n\nHere you'll learn how to write ads, sales pages, landing pages, and emails.\n\n→ Start Learning"
  },
  {
    id: "email-sequence",
    tag: "Email",
    category: "Email Copywriting",
    title: "3-Part Email Sequence",
    desc: "A lead-nurturing sequence for a copywriting course, moving a subscriber from cold interest to a first purchase decision.",
    goal: "Lead nurturing",
    audience: "Aspiring copywriters unsure where to start",
    framework: "Value → Story → Offer",
    challenge: "Each email needed a distinct job — teach, connect, then sell — without repeating the same pitch three times.",
    solution: "Email 1 reframes what copywriting actually is (psychology, not typing speed). Email 2 earns trust with a personal story about staying connected to a passion. Email 3 makes the offer, with tiered pricing for people who've already tried the free content.",
    skills: ["Sequence architecture", "Storytelling", "Offer structuring"],
    sample: "EMAIL 1 — VALUE\nMost beginners think copywriting is about writing more. It's not — it's about understanding people.\n→ Why not take the next step?\n\nEMAIL 2 — STORY\nI've always been interested in English — words, slogans, idioms. At one point I chose a different path, but I stayed connected to what I loved. That's how I found copywriting.\n\nEMAIL 3 — OFFER\nThat's why I created Copytweet — for people who hesitate, wait, and overthink.\n🎉 20% off for beginners, 50% off for returning students. Limited time."
  },
  {
    id: "social-scheduler-ads",
    tag: "Ads",
    category: "Instagram Ads",
    title: "Social Media Scheduler Ads",
    desc: "Instagram ad copy for a social media scheduling tool, aimed at creators tired of manual posting.",
    goal: "Increase free trial signups",
    audience: "Content creators and small social accounts",
    framework: "Hook → Body → CTA",
    challenge: "The first hook (\"here's an easy way to schedule\") stated a fact instead of naming a frustration.",
    solution: "Rewrote the hook to open with the actual daily annoyance, then let the two clearest benefits — time saved and never missing a post — carry the body.",
    skills: ["Short-form ad copy", "Hook writing", "Feed-native tone"],
    sample: "Hook: Tired of scheduling posts every day?\nHere's an easier way.\n\nBody: Our social media scheduler —\n– Less time spent on manual scheduling\n– Smart reminders so you never miss a post\n\nCTA: 5-day free trial. Grab yours now."
  },
  {
    id: "data-science-training-ad",
    tag: "Ads",
    category: "Facebook Ads",
    title: "Data Science Training Ad",
    desc: "Facebook ad copy for a data science training program, targeting learners stuck in theory-only courses.",
    goal: "Increase enrollments",
    audience: "Self-taught learners stuck at the theory stage",
    framework: "Hook → Body → CTA",
    challenge: "The original draft read as a list of features (\"best way to enhance yourself\") without a clear reader pain to open with.",
    solution: "Opened with the specific stuck point — video-only learning, no practical experience — before positioning the training as the fix, closing with urgency around limited slots.",
    skills: ["Pain-point research", "Feature-to-benefit translation", "Urgency CTAs"],
    sample: "Hook: Still learning through videos? Only theory — no practical experience?\n\nBody: Why not join a data science training that actually prepares you?\n– Real, practical data skills\n– Internship opportunities\n– Confidence in in-demand skills\n\nCTA: Limited slots — secure your seat and start your career."
  },
  {
    id: "hustlehub-sales-page",
    tag: "Sales Page",
    category: "Sales Page Copy",
    title: "HustleHub Sales Page",
    featured: true,
    desc: "A full sales page for HustleHub, a SaaS tool that helps student freelancers manage clients, deadlines, and payments in one place. The strongest piece in this portfolio — built on a complete Problem–Agitate–Solution–Benefits–Offer–CTA structure.",
    goal: "Drive student sign-ups for a free trial",
    audience: "College students juggling freelance work, clients, and coursework",
    framework: "Problem → Agitate → Solution → Benefits → Offer → CTA",
    challenge: "The raw notes had every idea in them — payments, auto-emails, a chat assistant — but no order, and no acknowledgment of how overwhelming juggling multiple apps actually feels.",
    solution: "Structured the whole page around one throughline: scattered tools create scattered results. Problem names the exact pain (missed deadlines, lost clients, burnout). Agitate shows what stays broken if nothing changes. Solution introduces HustleHub as one dashboard, not another app to manage. Benefits translate each feature into a felt outcome. A student-only free offer plus a no-pressure risk reversal (cancel anytime) closes the objection before it's asked.",
    skills: ["Full sales page architecture", "Agitation writing", "Risk reversal", "Offer design"],
    sample: "HERO\nStill managing your hustle across multiple apps?\nWhy struggle with many tools when one app can manage everything?\n→ Meet HustleHub — start free today.\n\nPROBLEM\nMissing deadlines. Losing clients. Burnout. Falling behind in college.\nYou're trying hard — but hard work alone doesn't fix a messy system.\n\nAGITATE\nThe more scattered your tools, the more tasks you forget, the more opportunities you lose. Not because you're incapable — because everything is spread everywhere.\n\nSOLUTION\nOne login. One dashboard. One system — tasks, clients, payments, automated emails, and a smart assistant, all in HustleHub.\n\nOFFER\nFree for students with a valid ID. Cancel anytime, no pressure.\n\nCTA\nWhen no one else is there to help you, HustleHub helps you stay on track.\n→ Start Free Now"
  },
  {
    id: "headline-collection",
    tag: "Collection",
    category: "Headline Writing",
    title: "Headline Collection",
    desc: "Ten headline rewrites, each built on the same formula: result + pain removal + transformation, instead of a plain feature statement.",
    goal: "Sharper first impressions across every product type",
    audience: "Varies by product — always the reader deciding whether to keep reading",
    framework: "Result + Pain Removal + Transformation",
    challenge: "Most first-draft headlines described the product (\"email automation tool for sending emails automatically\") instead of the outcome.",
    solution: "Rewrote each into a headline that leads with the transformation the reader actually wants. See the full before/after set below.",
    skills: ["Headline formulas", "Editing for outcome-first language"],
    sample: null,
    isGallery: "headlines"
  },
  {
    id: "hook-collection",
    tag: "Collection",
    category: "Hook Writing",
    title: "Hook Collection",
    desc: "Ten hook variations per product, narrowed down to the five that open the strongest curiosity gap — shown here for two real products.",
    goal: "Higher scroll-stopping rate on ad copy",
    audience: "Cold audiences seeing the ad for the first time",
    framework: "Ten hooks written → best five selected",
    challenge: "Generating volume is easy; picking the hooks that actually create tension without overexplaining is the harder skill.",
    solution: "Wrote ten hooks per product, then selected the five with the clearest, most specific pain point — flagged below.",
    skills: ["Hook writing at volume", "Self-editing", "Curiosity gap"],
    sample: null,
    isGallery: "hooks"
  },
  {
    id: "cta-collection",
    tag: "Collection",
    category: "CTA Writing",
    title: "CTA Collection",
    desc: "Two CTA styles for two different reader mindsets — soft CTAs for curiosity, direct CTAs for a reader who's ready to decide.",
    goal: "Match the CTA to reader intent",
    audience: "Varies — browsing vs. ready-to-buy",
    framework: "Soft CTA (curiosity) vs. Direct CTA (decision)",
    challenge: "A single default CTA (\"Sign up now\") doesn't work for a reader who's still just browsing.",
    solution: "Built two separate CTA sets, switchable below — soft for early-funnel curiosity, direct for late-funnel urgency.",
    skills: ["CTA psychology", "Funnel-stage matching"],
    sample: null,
    isGallery: "ctas"
  }
];
