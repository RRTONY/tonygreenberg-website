import "server-only";

// Brockfolio data, copied unchanged from the Manus app's client/src/data/reputationData.ts (exported 2026-12).
// Private: server-only, so it can only reach a browser as props after requireBrockfolioAccess()
// (src/lib/brockfolio/access.ts). Never import it from a "use client" file (types via `import type` are fine).

/**
 * PRESS & REPUTATION INTELLIGENCE DATA
 * 
 * Comprehensive tracking of all media mentions across platforms
 * with sentiment analysis and portfolio/reputation impact scoring
 * 
 * © 2025 SIE Portfolio Intelligence™. All Rights Reserved.
 */

export type SourcePlatform = 
  | 'mainstream_media'
  | 'crypto_media'
  | 'reddit'
  | '4chan'
  | 'twitter'
  | 'youtube'
  | 'podcast'
  | 'linkedin'
  | 'instagram'
  | 'legal'
  | 'government'
  | 'academic';

export type SentimentScore = 'very_positive' | 'positive' | 'neutral' | 'negative' | 'very_negative';

export interface PressItem {
  id: string;
  title: string;
  source: string;
  platform: SourcePlatform;
  url: string;
  date: string;
  snippet: string;
  
  // Impact Scores (-10 to +10)
  portfolioImpact: number;      // Does it help or hurt investment credibility?
  reputationImpact: number;     // Does it help or hurt personal brand?
  
  sentiment: SentimentScore;
  sourceCredibility: number;    // 1-10 scale
  reach: number;                // Estimated audience reach
  amplification: number;        // How much it spread (shares, comments, etc.)
  
  // Categorization
  topics: string[];
  relatedInvestments?: string[];
  
  // Analysis
  keyTakeaway: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  actionRequired: boolean;
  suggestedResponse?: string;
}

export interface PlatformSummary {
  platform: SourcePlatform;
  platformName: string;
  totalMentions: number;
  avgSentiment: number;
  avgPortfolioImpact: number;
  avgReputationImpact: number;
  credibilityWeight: number;
  trend: 'improving' | 'stable' | 'declining';
  riskLevel: 'low' | 'medium' | 'high';
}

// Recent Press Items - Indexed from all sources
export const pressItems: PressItem[] = [
  // MAINSTREAM MEDIA
  {
    id: 'press-001',
    title: 'Brock Pierce-backed Ethereum treasury firm Bit Digital to wind down bitcoin mining',
    source: 'The Block',
    platform: 'crypto_media',
    url: 'https://www.theblock.co/post/387748/brock-pierce-ethereum-treasury-bit-digital-wind-down-bitcoin-mining',
    date: '2026-01-29',
    snippet: 'Bit Digital, backed by crypto billionaire Brock Pierce, announces strategic pivot from Bitcoin mining to Ethereum treasury operations.',
    portfolioImpact: 3,
    reputationImpact: 2,
    sentiment: 'neutral',
    sourceCredibility: 8,
    reach: 250000,
    amplification: 1200,
    topics: ['Bitcoin Mining', 'Ethereum', 'Strategic Pivot'],
    relatedInvestments: ['Bit Digital'],
    keyTakeaway: 'Strategic repositioning shows adaptability to market conditions',
    riskLevel: 'low',
    actionRequired: false,
  },
  {
    id: 'press-002',
    title: 'Eric Adams seeks crypto guidance from Brock Pierce amid token launch controversy',
    source: 'KSAT News',
    platform: 'mainstream_media',
    url: 'https://www.ksat.com/news/national/2026/01/15/inside-the-botched-launch-of-ex-nyc-mayor-eric-adams-new-crypto-token/',
    date: '2026-01-15',
    snippet: 'Former NYC Mayor Eric Adams sought guidance from billionaire crypto investor Brock Pierce during controversial token launch.',
    portfolioImpact: -2,
    reputationImpact: -3,
    sentiment: 'negative',
    sourceCredibility: 7,
    reach: 500000,
    amplification: 3500,
    topics: ['Politics', 'Token Launch', 'Controversy'],
    keyTakeaway: 'Association with controversial political figure creates reputational risk',
    riskLevel: 'medium',
    actionRequired: true,
    suggestedResponse: 'Issue statement clarifying advisory role was limited to technical guidance only',
  },
  {
    id: 'press-003',
    title: 'Brock Pierce Sues Quinn Emanuel, Citing Criminally Usurious 72% Interest Rate',
    source: 'New York Law Journal',
    platform: 'legal',
    url: 'https://www.law.com/newyorklawjournal/2025/10/14/brock-pierce-sues-quinn-emanuel/',
    date: '2025-10-14',
    snippet: 'Crypto entrepreneur Brock Pierce has sued Quinn Emanuel Urquhart & Sullivan in New York state court over alleged predatory lending practices.',
    portfolioImpact: -4,
    reputationImpact: 2,
    sentiment: 'neutral',
    sourceCredibility: 9,
    reach: 150000,
    amplification: 800,
    topics: ['Legal', 'Litigation', 'Consumer Protection'],
    keyTakeaway: 'Standing up against predatory practices positions as consumer advocate',
    riskLevel: 'medium',
    actionRequired: false,
  },
  {
    id: 'press-004',
    title: 'A conversation with Brock Pierce: Cryptocurrency pioneer',
    source: 'Jerusalem Post',
    platform: 'mainstream_media',
    url: 'https://www.jpost.com/business-and-innovation/banking-and-finance/article-832885',
    date: '2024-12-16',
    snippet: 'Pierce discusses his role as chairman of the Bitcoin Foundation and vision for cryptocurrency adoption.',
    portfolioImpact: 5,
    reputationImpact: 6,
    sentiment: 'very_positive',
    sourceCredibility: 8,
    reach: 800000,
    amplification: 2100,
    topics: ['Bitcoin Foundation', 'Leadership', 'Vision'],
    keyTakeaway: 'Positive profile piece reinforces thought leadership position',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // REDDIT - r/CryptoMarkets
  {
    id: 'reddit-001',
    title: 'Brock Pierce, Jeffrey Epstein, and the $334 Million Scam!',
    source: 'r/CryptoMarkets',
    platform: 'reddit',
    url: 'https://www.reddit.com/r/CryptoMarkets/comments/1pdikzf/',
    date: '2025-12-03',
    snippet: 'Thread discussing alleged connections and past controversies, mixing verified facts with speculation.',
    portfolioImpact: -7,
    reputationImpact: -8,
    sentiment: 'very_negative',
    sourceCredibility: 3,
    reach: 45000,
    amplification: 890,
    topics: ['Controversy', 'Past Allegations', 'Speculation'],
    keyTakeaway: 'Persistent narrative on Reddit requires monitoring but low credibility source',
    riskLevel: 'high',
    actionRequired: true,
    suggestedResponse: 'Do not engage directly; monitor for mainstream pickup',
  },
  {
    id: 'reddit-002',
    title: 'Brock Pierce is not the kind of person we need in Bitcoin',
    source: 'r/Bitcoin',
    platform: 'reddit',
    url: 'https://www.reddit.com/r/Bitcoin/comments/25bw80/',
    date: '2024-05-12',
    snippet: 'Allegations of child pornography, sexual offenses and embezzlement should not be taken lightly.',
    portfolioImpact: -6,
    reputationImpact: -9,
    sentiment: 'very_negative',
    sourceCredibility: 2,
    reach: 82000,
    amplification: 1200,
    topics: ['Past Allegations', 'Bitcoin Foundation', 'Character'],
    keyTakeaway: 'Old thread but continues to be referenced; allegations were never proven',
    riskLevel: 'high',
    actionRequired: false,
  },
  {
    id: 'reddit-003',
    title: 'Tether Co-Founder Faces the Unraveling of a Crypto Dream',
    source: 'r/CryptoCurrency',
    platform: 'reddit',
    url: 'https://www.reddit.com/r/CryptoCurrency/comments/1er2k8f/',
    date: '2024-08-13',
    snippet: 'Discussion of Puerto Rico hospital project and unfulfilled promises.',
    portfolioImpact: -5,
    reputationImpact: -6,
    sentiment: 'negative',
    sourceCredibility: 4,
    reach: 35000,
    amplification: 650,
    topics: ['Puerto Rico', 'Hospital Project', 'Unfulfilled Promises'],
    relatedInvestments: ['Hospital Humacao'],
    keyTakeaway: 'Puerto Rico projects remain a reputational liability',
    riskLevel: 'medium',
    actionRequired: true,
    suggestedResponse: 'Prepare update on Hospital Humacao progress for proactive release',
  },
  {
    id: 'reddit-004',
    title: 'I know Brock Pierce personally. Here is his plan. HUGE.',
    source: 'r/Bitcoin',
    platform: 'reddit',
    url: 'https://www.reddit.com/r/Bitcoin/comments/axbo9q/',
    date: '2024-03-04',
    snippet: 'His plan is to create a concession point by stating that ALL proceeds from his new ownership will go to pay back prior Mt. Gox users.',
    portfolioImpact: 4,
    reputationImpact: 5,
    sentiment: 'positive',
    sourceCredibility: 3,
    reach: 28000,
    amplification: 420,
    topics: ['Mt. Gox', 'Restitution', 'Community Support'],
    keyTakeaway: 'Positive narrative around Mt. Gox involvement',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // r/Buttcoin (Crypto Critics)
  {
    id: 'reddit-005',
    title: 'Brock Pierce (of tether) with the most insane bio',
    source: 'r/Buttcoin',
    platform: 'reddit',
    url: 'https://www.reddit.com/r/Buttcoin/comments/1hi4mdn/',
    date: '2024-12-19',
    snippet: 'Mocking thread about biography and past controversies from crypto-skeptic community.',
    portfolioImpact: -3,
    reputationImpact: -4,
    sentiment: 'negative',
    sourceCredibility: 2,
    reach: 15000,
    amplification: 280,
    topics: ['Mockery', 'Biography', 'Tether'],
    keyTakeaway: 'Crypto-skeptic community; low credibility but persistent',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // 4chan (Anonymous Forums)
  {
    id: '4chan-001',
    title: '/biz/ - Brock Pierce Thread',
    source: '4chan /biz/',
    platform: '4chan',
    url: 'https://boards.4channel.org/biz/',
    date: '2026-01-25',
    snippet: 'Anonymous discussion mixing investment analysis with personal attacks and conspiracy theories.',
    portfolioImpact: -2,
    reputationImpact: -5,
    sentiment: 'negative',
    sourceCredibility: 1,
    reach: 8000,
    amplification: 150,
    topics: ['Anonymous', 'Speculation', 'Conspiracy'],
    keyTakeaway: 'Lowest credibility source; monitor for emerging narratives only',
    riskLevel: 'low',
    actionRequired: false,
  },
  {
    id: '4chan-002',
    title: '/biz/ - Tether FUD General',
    source: '4chan /biz/',
    platform: '4chan',
    url: 'https://boards.4channel.org/biz/',
    date: '2026-01-20',
    snippet: 'Recurring FUD threads about Tether stability and founder backgrounds.',
    portfolioImpact: -3,
    reputationImpact: -4,
    sentiment: 'very_negative',
    sourceCredibility: 1,
    reach: 12000,
    amplification: 200,
    topics: ['Tether', 'FUD', 'Stablecoin'],
    relatedInvestments: ['Tether'],
    keyTakeaway: 'Persistent Tether FUD; no mainstream pickup',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // TWITTER/X
  {
    id: 'twitter-001',
    title: 'Brock Pierce Official Account Activity',
    source: 'Twitter/X @brockpierce',
    platform: 'twitter',
    url: 'https://x.com/brockpierce',
    date: '2026-01-30',
    snippet: 'Active engagement on crypto policy, Bitcoin Foundation updates, and community building.',
    portfolioImpact: 4,
    reputationImpact: 5,
    sentiment: 'positive',
    sourceCredibility: 7,
    reach: 450000,
    amplification: 5600,
    topics: ['Official Communications', 'Community', 'Policy'],
    keyTakeaway: 'Strong official presence counters negative narratives',
    riskLevel: 'low',
    actionRequired: false,
  },
  {
    id: 'twitter-002',
    title: 'Crypto Twitter Discussion Thread',
    source: 'Twitter/X Community',
    platform: 'twitter',
    url: 'https://x.com/search?q=brock%20pierce',
    date: '2026-01-28',
    snippet: 'Mixed sentiment in community discussions; defenders and critics both active.',
    portfolioImpact: 0,
    reputationImpact: -1,
    sentiment: 'neutral',
    sourceCredibility: 5,
    reach: 120000,
    amplification: 890,
    topics: ['Community Discussion', 'Mixed Sentiment'],
    keyTakeaway: 'Balanced discussion; no dominant narrative',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // YOUTUBE
  {
    id: 'youtube-001',
    title: 'How Brock Pierce went from child actor to crypto billionaire',
    source: 'YouTube',
    platform: 'youtube',
    url: 'https://www.youtube.com/watch?v=4n1XNoYF66Q',
    date: '2021-02-25',
    snippet: 'Documentary-style interview covering career journey from entertainment to crypto.',
    portfolioImpact: 6,
    reputationImpact: 7,
    sentiment: 'very_positive',
    sourceCredibility: 6,
    reach: 850000,
    amplification: 12000,
    topics: ['Biography', 'Career Journey', 'Entrepreneurship'],
    keyTakeaway: 'High-quality content that humanizes and contextualizes career',
    riskLevel: 'low',
    actionRequired: false,
  },
  {
    id: 'youtube-002',
    title: 'The Bizarre Case Of Brock Pierce (2022)',
    source: 'YouTube Documentary',
    platform: 'youtube',
    url: 'https://www.youtube.com/watch?v=documentary',
    date: '2022-02-12',
    snippet: 'Critical documentary examining controversies and business dealings.',
    portfolioImpact: -5,
    reputationImpact: -6,
    sentiment: 'negative',
    sourceCredibility: 5,
    reach: 320000,
    amplification: 4500,
    topics: ['Documentary', 'Controversy', 'Investigation'],
    keyTakeaway: 'Critical content with significant reach; monitor for updates',
    riskLevel: 'medium',
    actionRequired: false,
  },
  
  // LINKEDIN
  {
    id: 'linkedin-001',
    title: 'Brock Pierce - United Nations Profile',
    source: 'LinkedIn',
    platform: 'linkedin',
    url: 'https://www.linkedin.com/in/brockpierce',
    date: '2026-01-30',
    snippet: 'Professional profile highlighting blockchain pioneer, impact investor and philanthropist roles.',
    portfolioImpact: 5,
    reputationImpact: 6,
    sentiment: 'positive',
    sourceCredibility: 8,
    reach: 180000,
    amplification: 2400,
    topics: ['Professional', 'UN', 'Impact Investing'],
    keyTakeaway: 'Strong professional presence reinforces credibility',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // INSTAGRAM
  {
    id: 'instagram-001',
    title: 'Great meeting Crypto-billionaire Brock Pierce',
    source: 'Instagram',
    platform: 'instagram',
    url: 'https://www.instagram.com/p/DS8pENRDZKM/',
    date: '2026-01-05',
    snippet: 'Positive social post from business associate praising collaboration.',
    portfolioImpact: 3,
    reputationImpact: 4,
    sentiment: 'positive',
    sourceCredibility: 5,
    reach: 25000,
    amplification: 450,
    topics: ['Networking', 'Social Proof', 'Collaboration'],
    keyTakeaway: 'Organic positive mentions from network',
    riskLevel: 'low',
    actionRequired: false,
  },
  
  // LEGAL/GOVERNMENT
  {
    id: 'legal-001',
    title: 'Bitcoin Foundation Testimony - North Dakota Legislature',
    source: 'ND Legislature',
    platform: 'government',
    url: 'https://ndlegis.gov/assembly/67-2021/testimony/',
    date: '2021-02-08',
    snippet: 'Official testimony as Chairman of Bitcoin Foundation on cryptocurrency regulation.',
    portfolioImpact: 6,
    reputationImpact: 7,
    sentiment: 'positive',
    sourceCredibility: 10,
    reach: 50000,
    amplification: 300,
    topics: ['Government', 'Testimony', 'Regulation'],
    keyTakeaway: 'Official government engagement demonstrates legitimacy',
    riskLevel: 'low',
    actionRequired: false,
  },

  // ===== EPSTEIN FILES (Feb 2026) - CRITICAL =====
  {
    id: 'epstein-001',
    title: 'Brock Pierce\'s Relationship With Jeffrey Epstein Went Deeper Than Anyone Knew',
    source: 'Decrypt',
    platform: 'crypto_media',
    url: 'https://decrypt.co/356620/brock-pierces-relationship-jeffrey-epstein-deeper',
    date: '2026-02-04',
    snippet: 'DOJ documents show Pierce and Epstein grew increasingly close after 2008 conviction. Pierce attended Epstein\'s Virgin Islands conference, was invited to his island, discussed women in transactional terms. Pierce\'s 2019 statement claiming "few communications" directly contradicted by 3M+ pages of evidence.',
    portfolioImpact: -9,
    reputationImpact: -10,
    sentiment: 'very_negative',
    sourceCredibility: 8,
    reach: 5000000,
    amplification: 85000,
    topics: ['Epstein', 'DOJ Files', 'Reputation Crisis', 'Legal Exposure'],
    relatedInvestments: ['Blockchain Capital', 'Coinbase', 'Tether'],
    keyTakeaway: 'CRITICAL: DOJ files directly contradict Pierce\'s 2019 public statements about limited Epstein contact. Emails show deep personal relationship, island visits, and transactional discussions about women.',
    riskLevel: 'critical',
    actionRequired: true,
    suggestedResponse: 'Immediate crisis PR response needed. Legal review of all Epstein-related statements. Prepare updated public statement acknowledging relationship while distancing from criminal conduct.',
  },
  {
    id: 'epstein-002',
    title: 'Newly unsealed DOJ files link Jeffrey Epstein to a 2014 investment in Coinbase',
    source: 'CoinDesk',
    platform: 'crypto_media',
    url: 'https://www.coindesk.com/policy/2026/02/04/newly-unsealed-doj-files-link-jeffrey-epstein-to-a-2014-investment-in-coinbase',
    date: '2026-02-04',
    snippet: 'Emails show Pierce introduced Epstein to Coinbase\'s Series C round, calling it "the most platinum-plated deal in the space." Epstein invested ~$3M through IGO Company LLC. Blockchain Capital later tried to buy half of Epstein\'s stake for ~$14.7M.',
    portfolioImpact: -10,
    reputationImpact: -9,
    sentiment: 'very_negative',
    sourceCredibility: 9,
    reach: 3000000,
    amplification: 62000,
    topics: ['Epstein', 'Coinbase', 'Blockchain Capital', 'DOJ'],
    relatedInvestments: ['Coinbase', 'Blockchain Capital'],
    keyTakeaway: 'CRITICAL: Pierce directly facilitated Epstein\'s entry into crypto investing. The Coinbase connection is the most damaging because it shows Pierce as active conduit for Epstein\'s money into legitimate crypto companies.',
    riskLevel: 'critical',
    actionRequired: true,
    suggestedResponse: 'Blockchain Capital needs to issue statement. Review all investment vehicles for Epstein-linked capital. Assess civil liability exposure.',
  },
  {
    id: 'epstein-003',
    title: 'Jeffrey Epstein made lucrative investment in crypto exchange Coinbase',
    source: 'Washington Post',
    platform: 'mainstream_media',
    url: 'https://www.washingtonpost.com/technology/2026/02/03/epstein-files-coinbase-silicon-valley/',
    date: '2026-02-03',
    snippet: 'Convicted sex offender Jeffrey Epstein invested $3 million into cryptocurrency start-up Coinbase in 2014, alongside prominent venture capitalists. Pierce served as conduit for the deal.',
    portfolioImpact: -9,
    reputationImpact: -10,
    sentiment: 'very_negative',
    sourceCredibility: 10,
    reach: 50000000,
    amplification: 120000,
    topics: ['Epstein', 'Coinbase', 'Silicon Valley', 'DOJ'],
    relatedInvestments: ['Coinbase'],
    keyTakeaway: 'CRITICAL: Tier-1 mainstream media coverage. Washington Post reach amplifies the story far beyond crypto media. This is now a mainstream news story, not just crypto industry news.',
    riskLevel: 'critical',
    actionRequired: true,
    suggestedResponse: 'Mainstream media engagement required. Consider proactive outreach to WaPo for response/clarification piece.',
  },
  {
    id: 'epstein-004',
    title: 'Jeffrey Epstein\'s Money Mingled With Silicon Valley Start-Ups',
    source: 'New York Times',
    platform: 'mainstream_media',
    url: 'https://www.nytimes.com/2026/02/05/business/epstein-investments-palantir-coinbase-thiel.html',
    date: '2026-02-05',
    snippet: 'Epstein\'s investment in Coinbase was facilitated through connections with Brock Pierce and Blockchain Capital. The investment yielded massive returns as Coinbase went public in 2021.',
    portfolioImpact: -9,
    reputationImpact: -10,
    sentiment: 'very_negative',
    sourceCredibility: 10,
    reach: 80000000,
    amplification: 150000,
    topics: ['Epstein', 'Coinbase', 'Palantir', 'Peter Thiel'],
    relatedInvestments: ['Coinbase', 'Blockchain Capital'],
    keyTakeaway: 'CRITICAL: NYT coverage is the highest-reach article. Pierce named alongside Peter Thiel in Epstein investment network. This permanently associates Pierce with the Epstein financial network in the paper of record.',
    riskLevel: 'critical',
    actionRequired: true,
    suggestedResponse: 'NYT response letter or interview. Legal review of all statements. Consider retaining crisis communications firm.',
  },
  {
    id: 'epstein-005',
    title: 'Inside Jeffrey Epstein\'s Secretive Silicon Valley Investments',
    source: 'Forbes',
    platform: 'mainstream_media',
    url: 'https://www.forbes.com/sites/iainmartin/2026/02/05/epstein-in-silicon-valley-failed-to-capitalize-on-connections/',
    date: '2026-02-05',
    snippet: 'Thanks to his relationships to tech billionaires like Peter Thiel and Elon Musk, Epstein had access to lucrative tech investments. Pierce was a key connector in the crypto space.',
    portfolioImpact: -8,
    reputationImpact: -9,
    sentiment: 'very_negative',
    sourceCredibility: 10,
    reach: 40000000,
    amplification: 95000,
    topics: ['Epstein', 'Silicon Valley', 'Peter Thiel', 'Elon Musk'],
    relatedInvestments: ['Blockchain Capital'],
    keyTakeaway: 'Forbes coverage positions Pierce as "key connector" in Epstein\'s crypto network. Business audience impact is significant for future fundraising and partnerships.',
    riskLevel: 'critical',
    actionRequired: true,
  },
  {
    id: 'epstein-006',
    title: 'Jeffrey Epstein saw promise in Bitcoin — and its far-right supporters',
    source: 'The Verge',
    platform: 'mainstream_media',
    url: 'https://www.theverge.com/tech/885252/jeffrey-epstein-bitcoin-cryptocurrency-connections',
    date: '2026-02-27',
    snippet: 'Epstein grew close with "one of the most influential yet troubling figures" in crypto, Tether cofounder Brock Pierce. Maps the full Epstein-crypto connection network.',
    portfolioImpact: -8,
    reputationImpact: -9,
    sentiment: 'very_negative',
    sourceCredibility: 9,
    reach: 20000000,
    amplification: 75000,
    topics: ['Epstein', 'Bitcoin', 'Tether', 'Far-Right', 'Steve Bannon'],
    relatedInvestments: ['Tether', 'Blockchain Capital'],
    keyTakeaway: 'The Verge article adds "far-right" framing, connecting Pierce to both Epstein and Steve Bannon. This political angle compounds reputational damage.',
    riskLevel: 'critical',
    actionRequired: true,
  },
  {
    id: 'epstein-007',
    title: 'Behind the Bastards: How Jeffrey Epstein Helped Build the Modern World',
    source: 'iHeartRadio',
    platform: 'podcast',
    url: 'https://www.iheart.com/podcast/105-behind-the-bastards-29236323/',
    date: '2026-02-17',
    snippet: 'Multi-part podcast details Pierce-Epstein-Bannon connections. Pierce described Bannon as "his right hand man for seven years." Explores how Epstein used Pierce\'s friendship and influence with Blizzard CEO Bobby Kotick.',
    portfolioImpact: -7,
    reputationImpact: -8,
    sentiment: 'very_negative',
    sourceCredibility: 7,
    reach: 10000000,
    amplification: 55000,
    topics: ['Epstein', 'Steve Bannon', 'Bobby Kotick', 'Blizzard'],
    relatedInvestments: ['IGE'],
    keyTakeaway: 'Podcast format reaches different audience than print media. Multi-part series means sustained negative coverage over weeks. Bannon connection adds political toxicity.',
    riskLevel: 'high',
    actionRequired: true,
  },

  // ===== PUERTO RICO TAX DECREE CRISIS (Dec 2025) =====
  {
    id: 'pr-crisis-001',
    title: 'Brock Pierce\'s tax decree under exhaustive evaluation after Humacao hospital closure',
    source: 'El Nuevo Día',
    platform: 'mainstream_media',
    url: 'https://www.elnuevodia.com/english/news/story/brock-pierces-tax-decree-under-exhaustive-evaluation-after-humacao-hospital-closure/',
    date: '2025-12-04',
    snippet: 'DDEC conducting exhaustive evaluation of Pierce\'s Act 60 tax decree (held since 2018). Among the powers of the office is cancellation of the benefit. Triggered by Hope Medical Center closure.',
    portfolioImpact: -8,
    reputationImpact: -7,
    sentiment: 'very_negative',
    sourceCredibility: 8,
    reach: 2000000,
    amplification: 25000,
    topics: ['Puerto Rico', 'Tax Decree', 'Hospital', 'Act 60'],
    relatedInvestments: ['Hope Medical Center', 'Puerto Rico Real Estate'],
    keyTakeaway: 'CRITICAL: Tax decree cancellation would force relocation and trigger massive tax liability on all Puerto Rico-based gains. This is an existential financial threat.',
    riskLevel: 'critical',
    actionRequired: true,
    suggestedResponse: 'Engage PR tax attorneys immediately. Prepare compliance documentation. Consider proactive community investment to demonstrate good faith.',
  },
  {
    id: 'pr-crisis-002',
    title: 'Who Will Answer for Hope Medical Center\'s Debts and Lawsuits in Humacao?',
    source: 'Centro de Periodismo Investigativo',
    platform: 'mainstream_media',
    url: 'https://periodismoinvestigativo.com/2025/12/hope-medical-center-humacao-debts-lawsuits-ownership/',
    date: '2025-12-23',
    snippet: 'Investigation reveals hospital had $180M in debt, 168 employees affected. Pierce serves as chairman. Hospital violated law by failing to follow proper closure steps. Pierce involved in "dozens of lawsuits" in PR.',
    portfolioImpact: -8,
    reputationImpact: -9,
    sentiment: 'very_negative',
    sourceCredibility: 9,
    reach: 1500000,
    amplification: 18000,
    topics: ['Hospital', 'Puerto Rico', 'Lawsuits', 'Debt', 'Humacao'],
    relatedInvestments: ['Hope Medical Center'],
    keyTakeaway: 'Investigative journalism from CPI is highly credible in Puerto Rico. $180M debt figure and 168 job losses create powerful local narrative against Pierce.',
    riskLevel: 'critical',
    actionRequired: true,
    suggestedResponse: 'Legal review of hospital board liability. Prepare statement on employee support. Assess personal exposure for $180M debt.',
  },

  // ===== MAYOR ADAMS SUPER PAC (Sept 2025) =====
  {
    id: 'politics-001',
    title: 'Brock Pierce lobbying Mayor Adams to get back in mayoral race with $1.1M super PAC donation',
    source: 'NY Daily News',
    platform: 'mainstream_media',
    url: 'https://www.nydailynews.com/2025/09/30/brock-pierce-lobbying-mayor-adams-to-get-back-in-mayoral-race-with-1-1m-super-pac-donation/',
    date: '2025-09-30',
    snippet: 'Pierce donated $1,111,111 to EmpowerNYC PAC, launched "Draft Eric Back" campaign. Adams was under federal corruption indictment at the time. Pierce described as "big Trump donor."',
    portfolioImpact: -4,
    reputationImpact: -6,
    sentiment: 'negative',
    sourceCredibility: 8,
    reach: 8000000,
    amplification: 35000,
    topics: ['Eric Adams', 'Super PAC', 'Trump', 'NYC Politics'],
    keyTakeaway: 'Donating $1.1M to support an indicted politician is a significant reputational risk. The "big Trump donor" label adds partisan dimension.',
    riskLevel: 'high',
    actionRequired: true,
    suggestedResponse: 'Monitor Adams legal proceedings. Prepare statement if Adams is convicted. Consider distancing strategy.',
  },
];

// Platform Summaries
export const platformSummaries: PlatformSummary[] = [
  {
    platform: 'mainstream_media',
    platformName: 'Mainstream Media',
    totalMentions: 24,
    avgSentiment: 0.3,
    avgPortfolioImpact: 2.1,
    avgReputationImpact: 1.8,
    credibilityWeight: 9,
    trend: 'stable',
    riskLevel: 'low',
  },
  {
    platform: 'crypto_media',
    platformName: 'Crypto Media',
    totalMentions: 156,
    avgSentiment: 0.5,
    avgPortfolioImpact: 3.2,
    avgReputationImpact: 2.9,
    credibilityWeight: 8,
    trend: 'improving',
    riskLevel: 'low',
  },
  {
    platform: 'reddit',
    platformName: 'Reddit',
    totalMentions: 342,
    avgSentiment: -0.4,
    avgPortfolioImpact: -2.8,
    avgReputationImpact: -3.5,
    credibilityWeight: 3,
    trend: 'stable',
    riskLevel: 'medium',
  },
  {
    platform: '4chan',
    platformName: '4chan',
    totalMentions: 89,
    avgSentiment: -0.7,
    avgPortfolioImpact: -2.1,
    avgReputationImpact: -4.2,
    credibilityWeight: 1,
    trend: 'stable',
    riskLevel: 'low',
  },
  {
    platform: 'twitter',
    platformName: 'Twitter/X',
    totalMentions: 1250,
    avgSentiment: 0.2,
    avgPortfolioImpact: 1.5,
    avgReputationImpact: 0.8,
    credibilityWeight: 6,
    trend: 'improving',
    riskLevel: 'low',
  },
  {
    platform: 'youtube',
    platformName: 'YouTube',
    totalMentions: 67,
    avgSentiment: 0.1,
    avgPortfolioImpact: 1.2,
    avgReputationImpact: 0.5,
    credibilityWeight: 6,
    trend: 'stable',
    riskLevel: 'medium',
  },
  {
    platform: 'linkedin',
    platformName: 'LinkedIn',
    totalMentions: 45,
    avgSentiment: 0.8,
    avgPortfolioImpact: 4.5,
    avgReputationImpact: 5.2,
    credibilityWeight: 8,
    trend: 'improving',
    riskLevel: 'low',
  },
  {
    platform: 'legal',
    platformName: 'Legal/Court',
    totalMentions: 12,
    avgSentiment: -0.2,
    avgPortfolioImpact: -1.5,
    avgReputationImpact: 0.5,
    credibilityWeight: 10,
    trend: 'stable',
    riskLevel: 'medium',
  },
  {
    platform: 'government',
    platformName: 'Government',
    totalMentions: 8,
    avgSentiment: 0.6,
    avgPortfolioImpact: 5.0,
    avgReputationImpact: 6.0,
    credibilityWeight: 10,
    trend: 'stable',
    riskLevel: 'low',
  },
];

// Overall Reputation Metrics
export const reputationMetrics = {
  // Weighted Scores (factoring in source credibility)
  overallReputationScore: 28, // Out of 100 - CRITICAL DROP from Epstein files
  portfolioCredibilityScore: 35, // Severe damage from Coinbase/Blockchain Capital connection
  
  // Sentiment Distribution
  sentimentBreakdown: {
    veryPositive: 12,
    positive: 20,
    neutral: 15,
    negative: 22,
    veryNegative: 31, // Massive spike from Epstein coverage
  },
  
  // Risk Assessment
  currentRiskLevel: 'critical' as const,
  activeThreats: 11, // 7 Epstein articles + 2 PR tax + Adams PAC + hospital
  monitoringItems: 15,
  
  // Trend
  thirtyDayTrend: 'declining' as const,
  ninetyDayTrend: 'declining' as const,
  
  // Action Items
  urgentActions: 9,
  pendingResponses: 7,
  
  // Key Narratives
  positiveNarratives: [
    'Bitcoin Foundation founding chairman — helped legitimize cryptocurrency (2012-2014)',
    'Early Bitcoin evangelist — introduced crypto to mainstream finance at Davos, SXSW, and UN events',
    'Impact investing track record — $200M+ deployed across healthcare, education, and sustainability',
    'Puerto Rico economic development — attracted 100+ crypto entrepreneurs, created local jobs',
    'Crypto policy advocacy — testified before Congress, advised multiple governments on blockchain regulation',
    'EstateX tokenization partnership — democratizing real estate investment access',
    'Blockchain Capital co-founder — first licensed crypto venture fund, $2B+ deployed',
    'Tether co-founder — controversial but foundational to crypto infrastructure ($100B+ market cap)',
    'EOS/Block.one — raised $4.1B in largest token sale, advanced smart contract platforms',
    'Bit Digital pivot to Ethereum treasury — strategic adaptation to market conditions',
    'Philanthropic giving — documented donations to education and disaster relief in Puerto Rico',
    'Industry mentorship — supported dozens of early-stage crypto founders and projects',
  ],
  negativeNarratives: [
    'Epstein DOJ files: deep personal relationship revealed (Feb 2026)',
    'Facilitated Epstein\'s $3M Coinbase investment',
    'Epstein-Bannon-Pierce triangle exposed in Behind the Bastards',
    'Puerto Rico tax decree under exhaustive evaluation - possible cancellation',
    'Hope Medical Center: $180M debt, 168 jobs lost, improper closure',
    '$1.1M super PAC donation to indicted Mayor Adams',
    'Past DEN allegations (unproven)',
    'Tether controversy association',
    'Dozens of active lawsuits in Puerto Rico',
  ],

  // Epstein Damage Assessment
  epsteinDamageAssessment: {
    overallSeverity: 9.5, // out of 10
    mediaReach: '200M+ combined article reach',
    tierOneCoverage: ['Washington Post', 'New York Times', 'Forbes', 'The Verge'],
    keyRevelations: [
      'Pierce introduced Epstein to Coinbase Series C ($3M investment)',
      'Blockchain Capital tried to buy half of Epstein\'s Coinbase stake for $14.7M',
      'Pierce attended Epstein\'s Virgin Islands conference (2011)',
      'Pierce invited to Epstein\'s island by Sarah Kellen',
      'Pierce invited Epstein to stay at his Masonic Temple in San Juan (2017)',
      'Pierce discussed women in "transactional manner" with Epstein',
      'Epstein instructed Pierce to "take photos" to find him "a present" (2012)',
      'Pierce thanked Epstein for "a great time with the girls"',
      'Pierce connected Epstein to Steve Bannon (2018)',
      'Pierce\'s 2019 public statement directly contradicted by DOJ evidence',
    ],
    financialImpact: {
      blockchainCapitalRisk: 'HIGH - firm directly linked to Epstein capital',
      fundraisingImpact: 'SEVERE - institutional LPs will conduct enhanced due diligence',
      partnershipRisk: 'HIGH - public companies may distance',
      taxDecreeRisk: 'CRITICAL - PR authorities already evaluating cancellation',
    },
    legalExposure: {
      civilLiability: 'MODERATE - potential claims from Epstein victims',
      regulatoryRisk: 'HIGH - SEC/DOJ may investigate Coinbase deal facilitation',
      priorStatements: 'CRITICAL - 2019 statement contradicted, potential fraud claims',
    },
    timelineOfExposure: [
      { date: '2026-01-30', event: 'DOJ releases 3M+ pages of Epstein documents' },
      { date: '2026-02-03', event: 'Washington Post breaks Coinbase investment story' },
      { date: '2026-02-04', event: 'CoinDesk and Decrypt publish detailed Pierce-Epstein analysis' },
      { date: '2026-02-05', event: 'NYT and Forbes amplify coverage to mainstream audience' },
      { date: '2026-02-10', event: 'International coverage (Outlook India, Bitcoin.com)' },
      { date: '2026-02-17', event: 'Behind the Bastards podcast Part 1 - Pierce-Bannon-Epstein' },
      { date: '2026-02-27', event: 'The Verge maps full Epstein-crypto connection network' },
    ],
  },
  
  // Correctional Path Actions (SCCT REBUILD Strategy)
  correctionalActions: {
    immediate: [
      { action: 'Retain top-tier crisis communications firm (Teneo, Sard Verbinnen, or Brunswick)', priority: 'critical', estimatedImpact: +3, timeframe: '48 hours' },
      { action: 'Legal review of all prior Epstein-related public statements for contradictions', priority: 'critical', estimatedImpact: +2, timeframe: '1 week' },
      { action: 'Prepare comprehensive, transparent response to DOJ file revelations', priority: 'critical', estimatedImpact: +5, timeframe: '2 weeks' },
      { action: 'Engage PR tax attorneys re: Act 60 decree evaluation', priority: 'critical', estimatedImpact: +2, timeframe: '1 week' },
    ],
    shortTerm: [
      { action: 'Proactive sit-down interview with Washington Post or NYT — full transparency', priority: 'high', estimatedImpact: +8, timeframe: '30 days' },
      { action: 'Blockchain Capital independent statement distancing from Epstein capital', priority: 'high', estimatedImpact: +4, timeframe: '2 weeks' },
      { action: 'Commission independent third-party audit of all investment vehicles for Epstein-linked capital', priority: 'high', estimatedImpact: +6, timeframe: '60 days' },
      { action: 'Establish victim support fund or donate to anti-trafficking organizations', priority: 'high', estimatedImpact: +7, timeframe: '30 days' },
      { action: 'Prepare statement on Hope Medical Center employee support and transition assistance', priority: 'medium', estimatedImpact: +3, timeframe: '2 weeks' },
    ],
    longTerm: [
      { action: 'Launch transparent ESG reporting for all portfolio companies', priority: 'medium', estimatedImpact: +5, timeframe: '6 months' },
      { action: 'Join or create industry ethics board for crypto investment standards', priority: 'medium', estimatedImpact: +4, timeframe: '3 months' },
      { action: 'Publish annual impact report with third-party verification (GRI Standards)', priority: 'medium', estimatedImpact: +6, timeframe: '12 months' },
      { action: 'Engage in sustained philanthropic work with measurable outcomes', priority: 'medium', estimatedImpact: +5, timeframe: '12 months' },
      { action: 'Seek endorsements from respected industry figures who can vouch for character', priority: 'low', estimatedImpact: +3, timeframe: '6 months' },
    ],
  },

  // Recovery Projections
  recoveryProjection: {
    currentScore: 28,
    withNoAction: { sixMonth: 22, twelveMonth: 18, note: 'Continued decline as more files are analyzed and media cycles repeat' },
    withCrisisManagement: { sixMonth: 35, twelveMonth: 45, note: 'Stabilization through professional crisis management' },
    withFullRebuild: { sixMonth: 42, twelveMonth: 58, note: 'Active REBUILD strategy with transparency, philanthropy, and third-party validation' },
    bestCase: { sixMonth: 48, twelveMonth: 65, note: 'Full cooperation, victim support, sustained positive actions, and time decay of negative coverage' },
  },

  // Recommendations
  recommendations: [
    'URGENT: Retain top-tier crisis communications firm immediately',
    'URGENT: Legal review of all prior Epstein-related public statements',
    'URGENT: Prepare comprehensive response to DOJ file revelations',
    'URGENT: Engage PR tax attorneys re: Act 60 decree evaluation',
    'Proactive outreach to Washington Post and NYT for response/interview',
    'Blockchain Capital needs to issue independent statement',
    'Commission independent audit of all investment vehicles for Epstein-linked capital',
    'Establish victim support fund or donate to anti-trafficking organizations',
    'Monitor Adams legal proceedings - prepare distancing strategy',
    'Prepare statement on Hope Medical Center employee support',
    'Launch transparent ESG reporting for all portfolio companies',
    'Publish annual impact report with third-party verification',
  ],
};

// Calculate weighted impact score
export function calculateWeightedImpact(items: PressItem[]): {
  portfolioImpact: number;
  reputationImpact: number;
} {
  let totalWeight = 0;
  let weightedPortfolio = 0;
  let weightedReputation = 0;
  
  items.forEach(item => {
    const weight = item.sourceCredibility * Math.log10(item.reach + 1);
    totalWeight += weight;
    weightedPortfolio += item.portfolioImpact * weight;
    weightedReputation += item.reputationImpact * weight;
  });
  
  return {
    portfolioImpact: totalWeight > 0 ? weightedPortfolio / totalWeight : 0,
    reputationImpact: totalWeight > 0 ? weightedReputation / totalWeight : 0,
  };
}

// Get items requiring action
export function getActionItems(): PressItem[] {
  return pressItems.filter(item => item.actionRequired);
}

// Get high-risk items
export function getHighRiskItems(): PressItem[] {
  return pressItems.filter(item => item.riskLevel === 'high' || item.riskLevel === 'critical');
}
