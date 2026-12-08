// Ported from legacy client/src/components/WhereNext.tsx: the contextual
// "Keep going" suggestions legacy's Layout rendered above the footer on every
// page (live still shows them). Real content, unchanged, except: links to
// legacy's /the-index go to /the-index again (rebuilt from live 2026-10-07), the
// old /attention-theft/* sub-pages point at their sections of the merged
// /attention-theft page, and entries for routes this site doesn't have
// (/shop, /fauxtony, /cheshire-grin, the attention-theft sub-pages, whose
// own chrome hides this block anyway) are dropped.

export type WhereNextSuggestion = { href: string; label: string; teaser: string };

export const WHERE_NEXT: Record<string, WhereNextSuggestion[]> = {
  "/the-letter": [
    { href: "/walk-through", label: "The Walk-Through", teaser: "90-second orientation" },
    { href: "/the-territory", label: "The Territory", teaser: "Where I operate" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/walk-through": [
    { href: "/the-territory", label: "The Territory", teaser: "Where I operate" },
    { href: "/engine-room", label: "The Engine Room", teaser: "How it works" },
    { href: "/about", label: "About", teaser: "The full story" },
  ],
  "/the-territory": [
    { href: "/engine-room", label: "The Engine Room", teaser: "How it works" },
    { href: "/under-nda", label: "Under NDA", teaser: "What I can't tell you" },
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
  ],
  "/engine-room": [
    { href: "/under-nda", label: "Under NDA", teaser: "What I can't tell you" },
    { href: "/the-body", label: "The Body", teaser: "Health & optimization" },
    { href: "/recent-creations", label: "Recent Creations", teaser: "Portfolio" },
  ],
  "/under-nda": [
    { href: "/the-body", label: "The Body", teaser: "Health & optimization" },
    { href: "/the-nightstand", label: "The Nightstand", teaser: "What I'm reading" },
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
  ],
  "/the-body": [
    { href: "/the-nightstand", label: "The Nightstand", teaser: "What I'm reading" },
    { href: "/the-web", label: "The Web", teaser: "Digital presence" },
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
  ],
  "/the-nightstand": [
    { href: "/the-web", label: "The Web", teaser: "Digital presence" },
    { href: "/pick-up-the-phone", label: "Pick Up the Phone", teaser: "Let's talk" },
    { href: "/published", label: "Published", teaser: "Media & appearances" },
  ],
  "/the-web": [
    { href: "/pick-up-the-phone", label: "Pick Up the Phone", teaser: "Let's talk" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
  ],
  "/pick-up-the-phone": [
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/the-letter", label: "The Letter", teaser: "Start from the beginning" },
  ],
  "/": [
    { href: "/the-letter", label: "The Letter", teaser: "Start here" },
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
    { href: "/the-index", label: "The Index", teaser: "Search everything" },
  ],
  "/blog": [
    { href: "/the-letter", label: "The Letter", teaser: "Start here" },
    { href: "/series", label: "Series", teaser: "Themed collections" },
    { href: "/the-index", label: "The Index", teaser: "Search everything" },
  ],
  "/about": [
    { href: "/the-letter", label: "The Letter", teaser: "Start here" },
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
  ],
  "/clients": [
    { href: "/recent-creations", label: "Recent Creations", teaser: "Portfolio" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/intel", label: "Intel", teaser: "Market intelligence" },
  ],
  "/recent-creations": [
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
    { href: "/intel", label: "Intel", teaser: "Market intelligence" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/intel": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/the-index", label: "The Index", teaser: "Search everything" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
  ],
  "/the-open-door": [
    { href: "/pick-up-the-phone", label: "Pick Up the Phone", teaser: "Let's talk" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/community", label: "Community", teaser: "Join the conversation" },
  ],
  "/ecosystem": [
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
    { href: "/community", label: "Community", teaser: "Join the conversation" },
    { href: "/invest", label: "Invest", teaser: "Impact investing" },
  ],
  "/start-here": [
    { href: "/walk-through", label: "The Walk-Through", teaser: "90-second orientation" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
  ],
  "/published": [
    { href: "/about", label: "About", teaser: "The full story" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
  ],
  "/series": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/the-index", label: "The Index", teaser: "Search everything" },
    { href: "/living-declaration", label: "A Living Declaration", teaser: "What I believe" },
  ],
  "/living-declaration": [
    { href: "/attention-theft", label: "Attention Theft", teaser: "The crusade against spam" },
    { href: "/community", label: "Community", teaser: "Join the conversation" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/community": [
    { href: "/living-declaration", label: "A Living Declaration", teaser: "What I believe" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
  ],
  "/engage": [
    { href: "/pick-up-the-phone", label: "Pick Up the Phone", teaser: "Let's talk" },
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
    { href: "/framework", label: "The Framework", teaser: "How I think" },
  ],
  "/spirits": [
    { href: "/find-your-spirit", label: "Find Your Spirit", teaser: "Spirit assessment" },
    { href: "/find-your-sake", label: "Find Your Sake", teaser: "Sake assessment" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/assessments": [
    { href: "/find-my", label: "Find Your...", teaser: "Full assessments hub" },
    { href: "/psychedelic-readiness-index", label: "Psychedelic Readiness", teaser: "PRI assessment" },
    { href: "/the-mirror", label: "Life Assessment", teaser: "The Mirror" },
  ],
  "/find-my": [
    { href: "/assessments", label: "Assessments", teaser: "More assessments" },
    { href: "/psychedelic-readiness-index", label: "Psychedelic Readiness", teaser: "PRI assessment" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/invest": [
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/living-declaration", label: "A Living Declaration", teaser: "What I believe" },
  ],
  "/framework": [
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/clients", label: "Clients", teaser: "Who I've worked with" },
    { href: "/recent-creations", label: "Recent Creations", teaser: "Portfolio" },
  ],
  "/diamond-cut": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
  ],
  "/amplifier": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
  ],
  "/essays": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/the-index", label: "The Index", teaser: "Search everything" },
    { href: "/series", label: "Series", teaser: "Themed collections" },
  ],
  "/journeys": [
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
    { href: "/find-your-journey", label: "Journey Finder", teaser: "Find your path" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/subscribe": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
    { href: "/the-letter", label: "The Letter", teaser: "Start here" },
  ],
  "/peptide-watch": [
    { href: "/find-your-peptide", label: "Find Your Peptide", teaser: "Peptide assessment" },
    { href: "/peptide-hall-of-shame", label: "Hall of Shame", teaser: "Vendor analysis" },
    { href: "/peptide-supply-chain", label: "Supply Chain", teaser: "How peptides move" },
  ],
  "/peptide-hall-of-shame": [
    { href: "/peptide-watch", label: "Peptide Watch", teaser: "Market overview" },
    { href: "/peptide-supply-chain", label: "Supply Chain", teaser: "How peptides move" },
    { href: "/peptide-matrix", label: "Peptide Matrix", teaser: "Compare peptides" },
  ],
  "/peptide-supply-chain": [
    { href: "/peptide-watch", label: "Peptide Watch", teaser: "Market overview" },
    { href: "/peptide-hall-of-shame", label: "Hall of Shame", teaser: "Vendor analysis" },
    { href: "/find-your-peptide", label: "Find Your Peptide", teaser: "Peptide assessment" },
  ],
  "/peptide-matrix": [
    { href: "/peptide-watch", label: "Peptide Watch", teaser: "Market overview" },
    { href: "/find-your-peptide", label: "Find Your Peptide", teaser: "Peptide assessment" },
    { href: "/peptide-supply-chain", label: "Supply Chain", teaser: "How peptides move" },
  ],
  "/psychedelic-readiness-index": [
    { href: "/facilitator-index", label: "Facilitator Index", teaser: "Know who you go with" },
    { href: "/iboga-ibogaine", label: "Iboga vs Ibogaine", teaser: "The Plant vs The Isolate" },
    { href: "/peyote-mescaline", label: "Mescaline Deep Dive", teaser: "Pharmacology & readiness" },
  ],
  "/peyote-mescaline": [
    { href: "/iboga-ibogaine", label: "Iboga vs Ibogaine", teaser: "The Plant vs The Isolate" },
    { href: "/psychedelic-readiness-index", label: "Back to PRI", teaser: "Full readiness index" },
    { href: "/the-body", label: "The Body", teaser: "Health & optimization" },
  ],
  "/iboga-ibogaine": [
    { href: "/peyote-mescaline", label: "Mescaline Deep Dive", teaser: "Pharmacology & readiness" },
    { href: "/psychedelic-readiness-index", label: "Back to PRI", teaser: "Full readiness index" },
    { href: "/find-my", label: "Find Your...", teaser: "More assessments" },
  ],
  "/charity-scorecard": [
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
    { href: "/invest", label: "Invest", teaser: "Impact investing" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/find-your-me": [
    { href: "/find-my", label: "All Assessments", teaser: "Explore more" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/ecosystem", label: "The Ecosystem", teaser: "Everything connected" },
  ],
  "/find-your-therapy": [
    { href: "/psychedelic-readiness-index", label: "Psychedelic Readiness", teaser: "PRI assessment" },
    { href: "/find-my", label: "All Assessments", teaser: "Explore more" },
    { href: "/the-body", label: "The Body", teaser: "Health & optimization" },
  ],
  "/find-your-peptide": [
    { href: "/peptide-watch", label: "Peptide Watch", teaser: "Market overview" },
    { href: "/peptide-matrix", label: "Peptide Matrix", teaser: "Compare peptides" },
    { href: "/find-my", label: "All Assessments", teaser: "Explore more" },
  ],
  "/kava": [
    { href: "/kava/origins", label: "Island Origins", teaser: "3,000 years of kava" },
    { href: "/kava/interactions", label: "Drug Interactions", teaser: "24 substances checked" },
    { href: "/kava/science", label: "Kavalactone Science", teaser: "6 compounds decoded" },
  ],
  "/kava/origins": [
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
    { href: "/kava/science", label: "Kavalactone Science", teaser: "The chemistry" },
    { href: "/kava/hawaii", label: "Hawaii & Awa", teaser: "ICE crisis recovery" },
  ],
  "/kava/interactions": [
    { href: "/kava/caffeine", label: "Kava & Caffeine", teaser: "CYP1A2 inhibition" },
    { href: "/kava/myths", label: "Myths Debunked", teaser: "7 myths examined" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/kava/science": [
    { href: "/kava/origins", label: "Island Origins", teaser: "Where it grows" },
    { href: "/kava/products", label: "Product Index", teaser: "Buy with confidence" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/kava/assessment": [
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
    { href: "/psychedelic-readiness-index", label: "PRI Assessment", teaser: "Full readiness index" },
    { href: "/find-my", label: "All Assessments", teaser: "Explore more" },
  ],
  "/kava/hawaii": [
    { href: "/kava/origins", label: "Island Origins", teaser: "Pacific kava culture" },
    { href: "/kava/myths", label: "Myths Debunked", teaser: "Separate fact from fiction" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/kava/myths": [
    { href: "/kava/interactions", label: "Drug Interactions", teaser: "Real safety data" },
    { href: "/kava/science", label: "Kavalactone Science", teaser: "The evidence" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/kava/caffeine": [
    { href: "/kava/interactions", label: "All Interactions", teaser: "24 substances" },
    { href: "/brewsoul", label: "BrewSoul", teaser: "Coffee intelligence" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/kava/products": [
    { href: "/kava/certification", label: "Get Certified", teaser: "Facilitator training" },
    { href: "/kava/science", label: "Kavalactone Science", teaser: "Know what you\u2019re buying" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/kava/certification": [
    { href: "/kava/products", label: "Product Index", teaser: "Ceremonial supplies" },
    { href: "/kava/origins", label: "Island Origins", teaser: "Cultural context" },
    { href: "/kava", label: "Kava Home", teaser: "Back to encyclopedia" },
  ],
  "/brewsoul": [
    { href: "/brewsoul/browse", label: "Browse Coffees", teaser: "Explore the collection" },
    { href: "/brewsoul/quiz", label: "Coffee Quiz", teaser: "Find your coffee" },
    { href: "/kava/caffeine", label: "Kava & Caffeine", teaser: "CYP1A2 interaction" },
  ],
  "/alex-azzi": [
    { href: "/", label: "The Essays", teaser: "Read the blog" },
    { href: "/the-letter", label: "The Letter", teaser: "Start here" },
    { href: "/engage", label: "Engage", teaser: "Work together" },
  ],
  "/life-assessment": [
    { href: "/find-my", label: "All Assessments", teaser: "Explore more" },
    { href: "/psychedelic-readiness-index", label: "Psychedelic Readiness", teaser: "PRI assessment" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
  "/the-mirror": [
    { href: "/find-my", label: "All Assessments", teaser: "Explore more" },
    { href: "/psychedelic-readiness-index", label: "Psychedelic Readiness", teaser: "PRI assessment" },
    { href: "/", label: "The Essays", teaser: "Read the blog" },
  ],
};

// Any page not in the map (blog posts included), same as legacy.
export const WHERE_NEXT_DEFAULT: WhereNextSuggestion[] = [
  { href: "/", label: "The Essays", teaser: "Read the blog" },
  { href: "/find-my", label: "Explore Assessments", teaser: "Browse the assessment library" },
  { href: "/the-letter", label: "The Letter", teaser: "Start here" },
];

// Legacy's standalone routes: their own full-screen layouts, no suggestions.
export const WHERE_NEXT_HIDDEN = ["/find-your-me", "/find-my", "/discover"];
