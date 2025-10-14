/**
 * Marketing Packages Data
 *
 * IMPORTANT: Only the first 4 features will be shown on the card.
 * All features and details will be shown in the "Read More" modal popup.
 *
 * Structure for each package:
 * {
 *   title: string - Package name (required)
 *   features: string[] - List of features (ONLY FIRST 4 shown on card, all shown in modal) (required)
 *   price: string - Package price (optional)
 *   description: string - Brief description (shown in modal only) (optional)
 *   whatYouProvide: string[] - List of items customer needs to provide (shown in modal) (optional)
 *   isPopular: boolean - Show "MOST POPULAR" badge (optional)
 *   fullWidth: boolean - Make card span full width (optional)
 *   moreDetails: object - Additional info shown in modal when "Read More" is clicked (required for popup)
 *     {
 *       overview: string - Detailed explanation (optional)
 *       benefits: string[] - Additional benefits list (optional)
 *       deliverables: string[] - What will be delivered (optional)
 *       timeline: string - Expected timeline (optional)
 *       notes: string - Important notes or requirements (optional)
 *     }
 * }
 */

// Playlisting Services
export const playlistingPackages = [
  {
    title: "Bronze Tier – $700",
    price: "$700",
    description:
      "Entry-Level Playlist Submission Package. Ideal for emerging artists wanting to test the waters.",
    features: [
      "Submission to 10 playlists (user-curated & genre-specific)",
      "Curator feedback and engagement data",
      "Song metadata and profile optimization",
      "Monthly performance insights",
    ],
    moreDetails: {
      overview:
        "Perfect for artists just starting their streaming journey who want to build momentum and understand playlist dynamics.",
      benefits: [
        "Access to curated playlist network",
        "Direct feedback from playlist curators",
        "Profile optimization tips",
        "Performance metrics dashboard",
      ],
      deliverables: [
        "10 playlist submissions",
        "Monthly analytics report",
        "Curator feedback summary",
        "Optimized metadata setup",
      ],
      timeline: "Results typically visible within 2-4 weeks",
      notes:
        "Best suited for artists with at least 1,000 monthly listeners who are ready to expand their reach.",
    },
  },
  {
    title: "Gold Tier – $1,500",
    price: "$1,500",
    isPopular: true,
    description:
      "Advanced Playlist Strategy + Editorial Prep. Perfect for artists with a strong single, fanbase, or launch plan.",
    features: [
      "Submission to 30 playlists, including high-traffic user lists",
      "Editorial playlist consideration (Spotify for Artists pitch, verified profile setup)",
      "Social media profile review and optimization tips",
      "Editorial pitch writing and metadata alignment",
    ],
    moreDetails: {
      overview:
        "Designed for artists ready to scale their streaming presence with a strategic push toward editorial playlists and broader exposure.",
      benefits: [
        "Enhanced playlist reach and visibility",
        "Potential for algorithmic playlist triggers",
        "Professional pitch crafting for editorial consideration",
        "Comprehensive analytics for campaign refinement",
      ],
      deliverables: [
        "30 playlist submissions",
        "Editorial pitch document",
        "Social media optimization guide",
        "Detailed analytics report",
      ],
      timeline: "Results typically visible within 2-6 weeks",
      notes:
        "Best suited for artists with a growing fanbase and a strong release ready for editorial consideration.",
    },
  },
  {
    title: "Platinum Tier – $3,000",
    price: "$3,000",
    description:
      "Premier Editorial Placement Campaign. Designed for professional artists or high-priority singles with serious momentum.",
    features: [
      "Submission to 50+ playlists across major platforms",
      "Guaranteed editorial playlist placements via insider networks",
      "Artist brand and streaming profile audit",
      "Personalized editorial playlist roll-out calendar",
    ],
    moreDetails: {
      overview:
        "The ultimate playlisting package for artists seeking immediate legitimacy and exponential listener growth.",
      benefits: [
        "Guaranteed editorial placements for maximum credibility",
        "Cross-platform playlist exposure",
        "Dedicated campaign oversight for real-time optimization",
        "Data-driven insights for future campaigns",
      ],
      deliverables: [
        "50+ playlist submissions",
        "Guaranteed editorial placements",
        "Brand and profile audit report",
        "Custom campaign calendar",
        "Comprehensive analytics and ROI report",
      ],
      timeline: "Results typically visible within 2-6 weeks",
      notes:
        "Best suited for professional artists with high-priority releases aiming for label interest or major industry traction.",
    },
  },
];

// Public Relations Services
export const publicRelationsPackages = [
  {
    title: "Artist/Band Bio – $550",
    price: "$550",
    description:
      "Your Story Starts Here. Every artist needs a professional bio for promoters, journalists, playlist editors, and venues.",
    features: [
      "Custom-written artist/band bio (press-ready, 300–400 words)",
      "Optional: Short 'About' version for streaming platforms or EPK",
    ],
    moreDetails: {
      overview:
        "A professionally crafted bio to establish your brand and make a strong first impression across industry touchpoints.",
      benefits: [
        "Press-ready content for immediate use",
        "Tailored storytelling to highlight your unique journey",
        "Versatile formats for multiple platforms",
      ],
      deliverables: [
        "Full bio (300–400 words)",
        "Optional short 'About' version",
      ],
      timeline: "Delivered within 1-2 weeks",
      notes:
        "Best suited for artists needing a professional narrative for press kits, websites, or streaming profiles.",
    },
  },
  {
    title: "Published Online Music Reviews – $1,500",
    price: "$1,500",
    isPopular: true,
    description:
      "Let the Music Speak Through Critics. Get real music journalists to review your song, EP, or album.",
    features: [
      "Submission to 7–10 respected indie music blogs and digital magazines",
      "Published reviews with links to stream/download your music",
      "Full press link report for social sharing",
    ],
    moreDetails: {
      overview:
        "Boost your SEO and credibility with published reviews from trusted music publications.",
      benefits: [
        "Increased discoverability through media coverage",
        "Credibility boost from third-party endorsements",
        "Shareable content for social media promotion",
      ],
      deliverables: ["7–10 published reviews", "Press link report"],
      timeline: "Results typically visible within 2-4 weeks",
      notes:
        "Best suited for artists launching a new release and seeking press coverage to enhance credibility.",
    },
  },
  {
    title: "Q&A Interview Features – $2,250",
    price: "$2,250",
    description:
      "Your Voice. Your Story. In Your Words. Connect with fans and industry insiders through online Q&A interviews.",
    features: [
      "Placement in 5 music blogs/magazines",
      "Edited answers for clarity and polish",
      "Publication with photos, links, and optional video embed",
    ],
    moreDetails: {
      overview:
        "Deepen fan engagement and showcase your personality through curated interviews on credible platforms.",
      benefits: [
        "Authentic storytelling to build fan connection",
        "Professional editing for polished presentation",
        "Multi-platform content for broader reach",
      ],
      deliverables: [
        "5 published Q&A interviews",
        "Edited interview content",
        "Media link report",
      ],
      timeline: "Results typically visible within 2-4 weeks",
      notes:
        "Best suited for artists looking to share their story and build deeper connections with their audience.",
    },
  },
  {
    title: "Urban/Hip-Hop Press Campaign – $3,500",
    price: "$3,500",
    description:
      "Fuel the Streets and the Blogs. Targets hip-hop and urban culture outlets with a custom press release.",
    features: [
      "Custom-written artist feature/press release",
      "Distribution to 100+ music platforms & urban blogs",
      "Embeds of video, links, and social profiles",
      "Press link report",
    ],
    moreDetails: {
      overview:
        "A high-impact campaign to amplify your presence in the hip-hop and urban music space.",
      benefits: [
        "Extensive reach across niche music platforms",
        "Enhanced visibility in urban culture communities",
        "Shareable press assets for social promotion",
      ],
      deliverables: [
        "Custom press release",
        "100+ media placements",
        "Press link report",
      ],
      timeline: "Results typically visible within 2-6 weeks",
      notes:
        "Best suited for hip-hop and urban artists launching a project and seeking targeted media exposure.",
    },
  },
  {
    title: "National Press Release Campaign – $5,500",
    price: "$5,500",
    description:
      "From the Underground to the Front Page. Uses a mainstream media wire service for broad exposure.",
    features: [
      "A professionally written press release",
      "National newswire distribution",
      "Media link report for sharing and archiving",
    ],
    moreDetails: {
      overview:
        "Maximize your reach with national media coverage across entertainment and culture outlets.",
      benefits: [
        "Exposure on Google News, Yahoo, and other major platforms",
        "Long-term archiving for credibility",
        "Broad audience reach for maximum impact",
      ],
      deliverables: [
        "Custom press release",
        "National distribution report",
        "Media link archive",
      ],
      timeline: "Results typically visible within 2-6 weeks",
      notes:
        "Best suited for artists aiming for mainstream media attention and national brand recognition.",
    },
  },
];

// Social Media Marketing & Public Relations
export const socialMediaMarketingPackages = [
  {
    title: "Bronze Tier – $800/month",
    price: "$800/month",
    description:
      "For artists just getting started with social media presence and branding.",
    features: [
      "Social media profile setup and optimization (IG, TikTok, YouTube, Twitter/X)",
      "Content plan and strategy overview",
      "Branded design templates for consistent visuals",
      "One PR release per month (written + distributed)",
    ],
    moreDetails: {
      overview:
        "Foundational tools to launch your online presence with professionalism and consistency.",
      benefits: [
        "Professional profile setup for brand consistency",
        "Strategic content planning for audience growth",
        "Monthly PR to boost visibility",
      ],
      deliverables: [
        "Optimized social media profiles",
        "Content strategy plan",
        "Branded design templates",
        "Monthly PR release",
      ],
      timeline:
        "Ongoing monthly service, with initial setup completed in 1-2 weeks",
      notes:
        "Best suited for new artists establishing their digital presence with professional branding.",
    },
  },
  {
    title: "Gold Tier – $2,500/month",
    price: "$2,500/month",
    isPopular: true,
    description:
      "For artists ready to scale and be seen with a robust social media and PR strategy.",
    features: [
      "Full social media content calendar (4 weeks, 3–5 posts/week per platform)",
      "Content creation oversight: captions, visuals, video clips",
      "Bi-monthly PR releases (pitching for coverage in blogs, magazines, interviews)",
      "Influencer outreach and collaboration setup (non-paid)",
    ],
    moreDetails: {
      overview:
        "A comprehensive plan to build engagement and align your brand during a release cycle.",
      benefits: [
        "Consistent, high-quality content across platforms",
        "Targeted PR for media coverage",
        "Influencer connections for organic growth",
      ],
      deliverables: [
        "4-week content calendar",
        "Visual and video content assets",
        "Bi-monthly PR releases",
        "Influencer outreach report",
        "Monthly engagement analytics",
      ],
      timeline:
        "Ongoing monthly service, with initial content delivered in 1-2 weeks",
      notes:
        "Best suited for independent artists rolling out a single or EP, seeking engagement and brand growth.",
    },
  },
  {
    title: "Platinum Tier – $5,000/month",
    price: "$5,000/month",
    description:
      "For artists launching albums or long-term campaigns with hands-free social media management.",
    features: [
      "Full social media management and publishing (hands-free execution)",
      "Weekly PR releases across key online music outlets",
      "Influencer campaigns, cross-platform partnerships (non-paid)",
      "Daily engagement and follower management",
    ],
    moreDetails: {
      overview:
        "A premium, fully managed solution for artists aiming for major releases or national campaigns.",
      benefits: [
        "Hands-free social media execution",
        "Frequent PR for sustained visibility",
        "Strategic influencer partnerships",
        "Real-time campaign optimization",
      ],
      deliverables: [
        "Fully managed social media content",
        "Weekly PR releases",
        "Influencer campaign reports",
        "Bi-weekly performance reviews",
        "Engagement analytics dashboard",
      ],
      timeline: "Ongoing monthly service, with initial setup in 1-2 weeks",
      notes:
        "Best suited for artists with major releases, tours, or campaigns needing comprehensive management.",
    },
  },
  {
    title: "OMG 6-Month Social Media Campaign Plan – $4,500/month",
    price: "$4,500/month",
    description:
      "Custom Execution. A six-month strategy to build awareness, release momentum, and fan engagement.",
    features: [
      "Month 1: Awareness & Brand Launch (announcements, visual branding, fan Q&A)",
      "Month 2: Pre-Release Momentum (teasers, influencer collabs, studio sneak peeks)",
      "Month 3: Release Campaign & Growth (release coordination, UGC, YouTube premiere)",
      "Month 4: Album Storytelling & Engagement (trailers, virtual release party, fan shares)",
    ],
    moreDetails: {
      overview:
        "A long-term campaign to establish and grow your digital presence through strategic storytelling.",
      benefits: [
        "Phased approach for sustained momentum",
        "Cross-platform content integration",
        "Fan-driven engagement strategies",
        "Data-backed planning for future campaigns",
      ],
      deliverables: [
        "Monthly content calendars",
        "Visual and video assets",
        "Influencer and fan engagement reports",
        "Analytics and performance reviews",
      ],
      timeline: "6-month campaign, with monthly deliverables",
      notes:
        "Best suited for artists launching albums or building a long-term digital brand.",
    },
  },
];

// Social Media Advertising Packages
export const socialMediaAdvertisingPackages = [
  {
    title: "Starter Campaign – $750",
    price: "$750",
    description:
      "Kickstart Your Visibility. A targeted ad campaign to boost initial reach.",
    features: [
      "Ad campaign setup on one platform (IG, TikTok, or Facebook)",
      "One creative concept with static image or short video",
      "Audience targeting setup (genre, artist likeness, geo)",
      "5-day campaign duration",
    ],
    moreDetails: {
      overview:
        "Perfect for new releases or merchandise launches needing quick visibility.",
      benefits: [
        "Precise audience targeting",
        "Professional ad creative",
        "Measurable performance data",
      ],
      deliverables: [
        "One ad campaign setup",
        "Creative ad asset",
        "Performance report",
      ],
      timeline: "5-day campaign, with setup completed in 3-5 days",
      notes:
        "Best suited for artists launching singles, videos, or merch with limited budgets.",
    },
  },
  {
    title: "Growth Campaign – $1,800",
    price: "$1,800",
    isPopular: true,
    description:
      "Build Buzz + Engagement. A multi-platform ad campaign to grow followers and traction.",
    features: [
      "Ad campaign across two platforms (Instagram + TikTok or IG + Facebook)",
      "Three creative ad variations: reels, story ads, and posts",
      "Full demographic targeting (genre, artist match, behaviors, age, geo)",
      "10-day campaign duration with mid-week optimization",
    ],
    moreDetails: {
      overview:
        "Designed to amplify engagement and visibility for growing artists.",
      benefits: [
        "Multi-platform reach",
        "Optimized ad variations for performance",
        "Integrated PR for broader impact",
      ],
      deliverables: [
        "Two-platform ad campaign",
        "Three creative ad assets",
        "Mid-campaign optimization report",
        "Final performance report",
      ],
      timeline: "10-day campaign, with setup in 3-5 days",
      notes:
        "Best suited for artists aiming to grow followers or boost playlist traction.",
    },
  },
  {
    title: "Pro Campaign – $3,500",
    price: "$3,500",
    description:
      "Dominate the Feed. An omnichannel ad campaign for maximum reach and impact.",
    features: [
      "Omnichannel ad campaign across Instagram, TikTok, YouTube Shorts, and Facebook",
      "Custom creative suite: short-form videos, animated graphics, carousels, story takeovers",
      "Split testing (A/B) on targeting, creative formats, and call-to-actions",
      "Daily monitoring and campaign optimization",
    ],
    moreDetails: {
      overview:
        "A high-impact campaign for artists launching major releases or tours.",
      benefits: [
        "Cross-platform ad dominance",
        "Advanced targeting and optimization",
        "Lead generation for long-term growth",
      ],
      deliverables: [
        "Omnichannel ad campaign",
        "Custom creative suite",
        "Daily optimization reports",
        "Full analytics dashboard",
        "ROI analysis",
      ],
      timeline: "14-day campaign, with optional 7-day extension",
      notes:
        "Best suited for artists with album drops or national campaigns seeking maximum exposure.",
    },
  },
];

// Social Media Posting Packages
export const socialMediaPostingPackages = [
  {
    title: "Starter Package – $1,000",
    price: "$1,000",
    description:
      "Great for EP rollouts, short-term campaigns, or early-stage development.",
    features: [
      "100 custom-crafted posts for use across IG, TikTok, Facebook, and Twitter/X",
      "Strategic content planning (themes, voice, release schedule)",
      "Platform-optimized visuals and caption writing",
      "Standard content calendar (spreadsheet format)",
    ],
    moreDetails: {
      overview:
        "A foundational package for consistent, professional social media presence.",
      benefits: [
        "Platform-specific content optimization",
        "Strategic release alignment",
        "Easy-to-use content calendar",
      ],
      deliverables: [
        "100 custom posts",
        "Content calendar",
        "Visual and caption assets",
      ],
      timeline: "Content delivered within 1-2 weeks",
      notes:
        "Best suited for artists launching EPs or building early social media presence.",
    },
  },
  {
    title: "Momentum Package – $2,250",
    price: "$2,250",
    isPopular: true,
    description:
      "Ideal for long-term artist development or multi-month social activity.",
    features: [
      "250 posts delivered with monthly roll-out plans",
      "Visual mix of quotes, song promos, teaser templates, and BTS content",
      "Customized content for multiple platforms",
      "2 revisions per batch + milestone strategy check-in",
    ],
    moreDetails: {
      overview:
        "A robust package for sustained social media growth and engagement.",
      benefits: [
        "Diverse content types for audience engagement",
        "Flexible revisions for campaign alignment",
        "Strategic milestone planning",
      ],
      deliverables: [
        "250 custom posts",
        "Monthly roll-out plans",
        "Visual and caption assets",
        "Strategy check-in report",
      ],
      timeline: "Content delivered over 2-3 months",
      notes:
        "Best suited for artists seeking consistent, long-term social media growth.",
    },
  },
  {
    title: "Accelerator Package – $4,250",
    price: "$4,250",
    description:
      "Designed for aggressive content campaigns, tour promos, or label-level consistency.",
    features: [
      "500 platform-specific posts with variations for Reels, Shorts, Stories, and carousels",
      "Weekly drop scheduling strategy with caption optimization",
      "Image/visual bundle included (resized for all formats)",
      "Content hierarchy and rollout narrative management",
    ],
    moreDetails: {
      overview:
        "A high-volume package for artists needing label-level social media presence.",
      benefits: [
        "Comprehensive platform coverage",
        "Optimized scheduling for maximum visibility",
        "Narrative-driven content strategy",
      ],
      deliverables: [
        "500 custom posts",
        "Weekly scheduling strategy",
        "Visual bundle",
        "Narrative management plan",
      ],
      timeline: "Content delivered over 3-4 months",
      notes:
        "Best suited for artists with tours, major releases, or label-backed campaigns.",
    },
  },
];

// Email Marketing Campaign Packages
export const emailMarketingPackages = [
  {
    title: "Launch Blast – $500",
    price: "$500",
    description:
      "Perfect for new singles, music videos, or basic artist intros.",
    features: [
      "Campaign sent to up to 5,000 curated music fan or industry emails",
      "One email design and copywriting (artist bio, release info, links)",
      "Performance tracking (opens, clicks, unsubscribes)",
      "One round of edits",
    ],
    moreDetails: {
      overview:
        "A quick, targeted email campaign to introduce your music or brand.",
      benefits: [
        "Direct inbox access to fans and industry contacts",
        "Professional email design",
        "Measurable engagement data",
      ],
      deliverables: [
        "One email campaign",
        "Performance tracking report",
        "Edited email design",
      ],
      timeline: "Results visible within 1-2 weeks",
      notes:
        "Best suited for artists launching new content or building initial fan connections.",
    },
  },
  {
    title: "Momentum Campaign – $1,250",
    price: "$1,250",
    isPopular: true,
    description: "For EP rollouts, tour promo, or merch drops.",
    features: [
      "Three-part email series (teaser, release, follow-up)",
      "Up to 15,000 emails delivered",
      "Advanced segmentation (by genre/location/interest)",
      "Copywriting + visual creative included",
    ],
    moreDetails: {
      overview: "A multi-part campaign to build momentum and drive action.",
      benefits: [
        "Targeted segmentation for higher engagement",
        "Lead capture for fanbase growth",
        "Detailed analytics for campaign optimization",
      ],
      deliverables: [
        "Three-part email series",
        "Lead capture form",
        "Analytics dashboard",
      ],
      timeline: "Results visible within 2-4 weeks",
      notes: "Best suited for artists promoting EPs, tours, or merchandise.",
    },
  },
  {
    title: "Max Impact Series – $2,500",
    price: "$2,500",
    description: "Ideal for full album campaigns or major brand announcements.",
    features: [
      "Five-part email campaign (launch, spotlight, event, exclusive, finale)",
      "Up to 30,000 email sends",
      "Multi-segment targeting (fans, press, promoters, buyers)",
      "A/B testing of subject lines and email formats",
    ],
    moreDetails: {
      overview:
        "A comprehensive email strategy for major releases or campaigns.",
      benefits: [
        "Extensive audience reach",
        "Advanced A/B testing for optimization",
        "Seamless platform integration",
      ],
      deliverables: [
        "Five-part email campaign",
        "Custom HTML email designs",
        "Weekly analytics reports",
        "Integrated ticketing/pre-save links",
      ],
      timeline: "Results visible within 2-6 weeks",
      notes:
        "Best suited for artists with album launches or large-scale campaigns.",
    },
  },
];

// Influencer Marketing Packages
export const influencerMarketingPackages = [
  {
    title: "Starter Impact – $8,500",
    price: "$8,500",
    description: "3–5 micro-influencers to promote your music or brand.",
    features: [
      "3–5 micro-influencers (10K–50K followers)",
      "TikTok or Instagram focus",
      "1x post + 1x story or mention per influencer",
    ],
    moreDetails: {
      overview:
        "A cost-effective way to boost visibility through micro-influencers.",
      benefits: [
        "Authentic influencer endorsements",
        "Targeted platform exposure",
        "Measurable engagement metrics",
      ],
      deliverables: [
        "3–5 influencer posts/stories",
        "Campaign performance report",
      ],
      timeline: "Results visible within 1-2 weeks",
      notes:
        "Best suited for artists promoting singles or seeking short-term social proof.",
    },
  },
  {
    title: "Momentum Push – $15,000",
    price: "$15,000",
    isPopular: true,
    description: "5–8 mid-tier influencers for broader reach and engagement.",
    features: [
      "5–8 mid-tier influencers (50K–100K followers)",
      "Platform mix (TikTok + IG or TikTok + YouTube Shorts)",
      "Song challenge creation or product unboxing campaign",
      "Includes repost rights to OMG and artist channels",
    ],
    moreDetails: {
      overview:
        "A strategic push to build momentum through influencer collaborations.",
      benefits: [
        "Cross-platform visibility",
        "Repostable content for extended use",
        "Custom campaign themes for engagement",
      ],
      deliverables: [
        "5–8 influencer campaigns",
        "Repostable content assets",
        "Performance report",
      ],
      timeline: "Results visible within 2-4 weeks",
      notes: "Best suited for artists launching new projects or merchandise.",
    },
  },
  {
    title: "Culture Driver – $20,000",
    price: "$20,000",
    description:
      "10–12 influencers to create a trend or theme around your music.",
    features: [
      "10–12 influencers (micro to mid-tier)",
      "Custom scripting and creative planning for 1 trend or theme",
      "Influencer campaign video montage delivered to artist",
      "Placement across 3 platforms minimum",
    ],
    moreDetails: {
      overview:
        "A trend-focused campaign to drive cultural relevance and visibility.",
      benefits: [
        "Custom trend creation for viral potential",
        "Multi-platform campaign reach",
        "Professional video montage for promotion",
      ],
      deliverables: [
        "10–12 influencer campaigns",
        "Video montage",
        "Multi-platform placement report",
      ],
      timeline: "Results visible within 2-4 weeks",
      notes:
        "Best suited for artists aiming for viral trends or tour promotion.",
    },
  },
  {
    title: "Buzz Builder – $35,000",
    price: "$35,000",
    description: "15–20 influencers for a high-impact, viral campaign.",
    features: [
      "15–20 influencers (mid to macro-tier, 100K–500K followers)",
      "Combination of: skits, reaction videos, fashion/music crossover, dance/reel challenges",
      "Exclusive artist-fan interaction concept (e.g. influencer-hosted giveaways or fan duets)",
      "4-week timeline with full campaign management and reporting",
    ],
    moreDetails: {
      overview: "A premium campaign for major releases or viral moments.",
      benefits: [
        "High-profile influencer collaborations",
        "Fan-driven engagement concepts",
        "Extensive campaign management",
      ],
      deliverables: [
        "15–20 influencer campaigns",
        "Custom engagement content",
        "Full campaign report",
      ],
      timeline: "4-week campaign",
      notes:
        "Best suited for artists launching albums or seeking viral impact.",
    },
  },
];

// Blog Creation & Management Packages
export const blogPackages = [
  {
    title: "Starter Blog Setup – $500",
    price: "$500 (One-Time)",
    description:
      "Blog platform setup for artists starting their digital publishing journey.",
    features: [
      "Blog platform setup (WordPress, Squarespace, Wix, or integration into existing website)",
      "Custom branded layout",
      "Artist bio, social links, and archive structure",
      "One launch article (welcome post, mission, or introduction)",
    ],
    moreDetails: {
      overview:
        "A permanent publishing space to establish your online presence and storytelling.",
      benefits: [
        "SEO-optimized blog setup",
        "Custom branding for professional look",
        "Evergreen content for long-term visibility",
      ],
      deliverables: [
        "Fully set up blog platform",
        "Launch article",
        "Branded layout design",
      ],
      timeline: "Setup completed within 1-2 weeks",
      notes:
        "Best suited for artists needing a professional blog for storytelling and SEO.",
    },
  },
  {
    title: "Monthly Blog Management – $650/month",
    price: "$650/month",
    isPopular: true,
    description: "Ongoing blog content to keep your audience engaged.",
    features: [
      "2 artist blog posts per month (500–700 words each)",
      "SEO-optimized content",
      "Internal links to your music, videos, merch, and socials",
      "Scheduled publishing + social sharing assets",
    ],
    moreDetails: {
      overview:
        "Consistent storytelling to grow your blog as a fan resource and SEO tool.",
      benefits: [
        "Regular content for audience retention",
        "SEO boost for discoverability",
        "Shareable assets for social promotion",
      ],
      deliverables: [
        "2 monthly blog posts",
        "Social sharing assets",
        "SEO optimization report",
      ],
      timeline: "Ongoing monthly service",
      notes:
        "Best suited for artists building a long-term fanbase through storytelling.",
    },
  },
  {
    title: "Momentum Series – $1,500",
    price: "$1,500 (6-Part Blog Campaign)",
    description: "6 themed blog posts for a cohesive campaign rollout.",
    features: [
      "6 themed blog posts rolled out over 6–8 weeks",
      "Includes a mini-campaign plan for rollout (social teasers + email support)",
      "Full edit + formatting + image integration per post",
      "Optional media kit repurpose (turn blog series into artist one-pager or PDF)",
    ],
    moreDetails: {
      overview:
        "A strategic blog series to support new releases or fan engagement.",
      benefits: [
        "Cohesive storytelling for campaign impact",
        "Multi-channel promotion support",
        "Repurposable content for media kits",
      ],
      deliverables: [
        "6 blog posts",
        "Campaign rollout plan",
        "Social/email teasers",
        "Optional media kit PDF",
      ],
      timeline: "6–8 week campaign",
      notes:
        "Best suited for artists launching projects with deep storytelling needs.",
    },
  },
];

// Merchandise Packages
export const merchandisePackages = [
  {
    title: "BRONZE | Merch Starter Kit – $1,000 Setup + 20% Commission",
    price: "$1,000 Setup + 20% Commission",
    description: "Test merch with minimal inventory risk for emerging artists.",
    features: [
      "1-2 product designs (T-shirt or hoodie + hat or tote)",
      "E-commerce storefront setup (1-page landing site)",
      "Mockup creation + product descriptions",
      "Social media graphics for promo",
    ],
    moreDetails: {
      overview:
        "A simple merch solution to test fan interest and build brand identity.",
      benefits: [
        "Low-risk entry into merch sales",
        "Professional storefront setup",
        "Promotional graphics for social media",
      ],
      deliverables: [
        "1-2 product designs",
        "E-commerce landing page",
        "Product mockups",
        "Social media graphics",
      ],
      timeline: "Setup completed within 2-3 weeks",
      notes: "Best suited for emerging artists exploring merchandise sales.",
    },
  },
  {
    title: "SILVER | Launch Collection – $2,500 Setup + 20% Commission",
    price: "$2,500 Setup + 20% Commission",
    isPopular: true,
    description: "A full merch rollout for artists with growing fanbases.",
    features: [
      "Up to 5 custom product designs",
      "Full Shopify site setup with 5 pages (Home, Shop, About, Contact, FAQs)",
      "Branded banner, logo, and product photography",
      "Email signup & discount code setup",
    ],
    moreDetails: {
      overview: "A complete merch collection to monetize your growing fanbase.",
      benefits: [
        "Multi-product offerings for variety",
        "Professional e-commerce platform",
        "Integrated email marketing tools",
      ],
      deliverables: [
        "5 product designs",
        "Shopify site with 5 pages",
        "Branded visuals",
        "Email signup system",
      ],
      timeline: "Setup completed within 3-4 weeks",
      notes:
        "Best suited for artists with established fans ready for a merch launch.",
    },
  },
  {
    title: "GOLD | Deluxe Merch Line – $5,000 Setup + 15% Commission",
    price: "$5,000 Setup + 15% Commission",
    description: "A premium merch line for touring or label-backed artists.",
    features: [
      "10+ product SKUs (hoodies, joggers, dad hats, accessories, bundles)",
      "Custom packaging design (bags, tags, cards)",
      "Advanced e-commerce build (store filters, upsells, cross-sells)",
      "Inventory & restock tracking dashboard",
    ],
    moreDetails: {
      overview:
        "A scalable merch solution for artists with significant fanbases.",
      benefits: [
        "Diverse product range for fan engagement",
        "Advanced e-commerce features",
        "Data-driven sales insights",
      ],
      deliverables: [
        "10+ product SKUs",
        "Custom packaging",
        "Advanced e-commerce store",
        "Sales analytics dashboard",
      ],
      timeline: "Setup completed within 4-6 weeks",
      notes: "Best suited for touring artists or those scaling merch revenue.",
    },
  },
  {
    title: "PLATINUM | Merch Empire Suite – $10,000 Setup + 12% Commission",
    price: "$10,000 Setup + 12% Commission",
    description:
      "A full-scale merch solution for established artists or lifestyle brands.",
    features: [
      "Unlimited SKUs, variant management, and international fulfillment",
      "Artist-branded online store (premium layout, mobile-optimized)",
      "Omnichannel store integration (YouTube Merch Shelf, Instagram Shop, etc.)",
      "Merch marketing campaign setup (email blasts, social ad assets)",
    ],
    moreDetails: {
      overview:
        "A comprehensive merch empire for artists with global ambitions.",
      benefits: [
        "Unlimited product scalability",
        "Omnichannel sales integration",
        "Dedicated marketing and support",
      ],
      deliverables: [
        "Unlimited product SKUs",
        "Premium e-commerce store",
        "Marketing campaign assets",
        "Ongoing support and reports",
      ],
      timeline: "Setup completed within 6-8 weeks",
      notes:
        "Best suited for established artists or collectives launching lifestyle brands.",
    },
  },
];

/**
 * Additional package categories are available in src/data/additionalPackages.js:
 * - Street Marketing Packages
 * - Record Pool Campaign Packages
 * - Mix Show DJ Campaign Packages
 * - College Tour Packages
 * - Music Video Production Packages
 * - Music Video Promotion Packages
 * - Music Production Packages
 * - Songwriting Packages
 * - Artist Feature Packages
 */
