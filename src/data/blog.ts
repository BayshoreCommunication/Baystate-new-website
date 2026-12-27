import { BlogPost } from '@/types/blog';

export const blogCategories = [
  'All',
  'Housing Policy',
  'Zoning Reform',
  'GovTech & Software',
  'Grant Writing',
  'Climate Resilience',
  'Community Planning',
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'navigating-mbta-communities-act',
    title: 'Navigating the MBTA Communities Act: A Practical Guide for Municipalities',
    subtitle:
      'Balancing state multi-family zoning requirements with local infrastructure capacity, neighborhood character, and public consensus.',
    excerpt:
      'How Massachusetts towns can align state zoning mandates with local infrastructure capacity, downtown vitality, and attainable housing goals.',
    keyTakeaways: [
      'Evaluate water, sewer, and transit capacity before drawing draft district boundaries.',
      'Target underutilized commercial corridors and town-adjacent parcels to revitalize local hubs.',
      'Use clear dimensional standards and design guidelines to build board and resident confidence.',
      'Pair compliance modeling with plain-language outreach so town meeting voters understand the trade-offs.',
    ],
    sections: [
      {
        heading: 'Why Technical Compliance Alone Is Not Enough',
        paragraphs: [
          'Section 3A of the Massachusetts Zoning Act (the MBTA Communities law) requires designated municipalities to establish at least one zoning district of reasonable size where multi-family housing is permitted as of right. For many towns, meeting the state unit-capacity formula has sparked heated debate between statutory compliance and local land use priorities.',
          'From our work inside regional planning agencies and municipal housing departments, we know that durable compliance is never just about passing a spreadsheet test. A district that clears the state compliance model on paper can still fail at Town Meeting if residents cannot see how it fits their town.',
        ],
      },
      {
        heading: 'Start with Infrastructure and Site Suitability',
        paragraphs: [
          'Successful communities begin by overlaying existing water, sewer, stormwater, and transit capacity with parcel-level GIS data before drafting a single bylaw line. Identifying underutilized commercial corridors, surface parking lots, or parcels near village centers often creates a win-win: revitalizing local businesses while avoiding strain on sensitive natural resources.',
        ],
        bullets: [
          'Audit municipal water and wastewater capacity across candidate sub-districts.',
          'Test parcel aggregation scenarios so theoretical capacity reflects realistic redevelopment.',
          'Coordinate early with local DPW, conservation, and school leadership to address capacity questions.',
        ],
      },
      {
        heading: 'Write Clear Dimensional Standards and Build Public Trust',
        paragraphs: [
          'Drafting predictable dimensional standards — setbacks, step-backs, lot coverage, and site plan review criteria — reassures residents that new multi-family housing will integrate cleanly into surrounding neighborhoods.',
          'When planning boards pair visual massing examples with transparent fiscal and traffic analysis in plain language, communities move from reactive opposition to constructive local policy.',
        ],
      },
    ],
    date: 'October 14, 2025',
    publishedIso: '2025-10-14',
    author: {
      name: 'Jasifa Chowdhury',
      role: 'Founder & Principal Planner',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      bio: 'Founder of Baystate Planning & Consulting Group with over 10 years of experience in affordable housing policy, regional planning, and municipal zoning strategy.',
    },
    category: 'Housing Policy',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Massachusetts town center with residential and commercial buildings',
    tags: ['MBTA Communities', 'Zoning Compliance', 'Affordable Housing', 'Massachusetts'],
    featured: true,
  },
  {
    slug: 'small-towns-federal-grants-cdbg-bric',
    title: 'How Small Municipalities Can Compete for Federal CDBG & BRIC Grants',
    subtitle:
      'Practical steps for towns, housing authorities, and nonprofits with lean staff to build fundable, audit-ready grant pipelines.',
    excerpt:
      'Proven strategies for smaller towns and housing authorities with limited staff to write winning federal applications and build long-term funding pipelines.',
    keyTakeaways: [
      'Use GIS parcel, floodplain, and low-to-moderate-income (LMI) data to quantify acute need.',
      'Partner across municipal boundaries or with regional planning commissions to boost competitiveness.',
      'Prepare pre-scoped engineering budgets and outreach documentation months before NOFO release.',
    ],
    sections: [
      {
        heading: 'Overcoming the Capacity Gap',
        paragraphs: [
          'Smaller municipalities and local housing authorities often feel locked out of competitive state and federal programs such as HUD CDBG and FEMA BRIC. With lean administrative teams and no full-time grant writer on staff, federal compliance checklists and benefit-cost analyses can feel overwhelming.',
          'Yet federal scoring rubrics place heavy weight on documented vulnerability, household need, and regional impact — areas where smaller communities frequently have compelling stories when backed by clean data.',
        ],
      },
      {
        heading: 'Back Every Narrative Claim with Verifiable Data',
        paragraphs: [
          'Grant reviewers score what can be verified. Combining local parcel records, U.S. Census American Community Survey tables, and hazard mapping gives reviewers clear empirical evidence of who benefits and why the investment is urgent.',
        ],
        bullets: [
          'Map low-to-moderate-income (LMI) census block groups against proposed infrastructure repairs.',
          'Document historical storm or flood damage with municipal maintenance logs and photos.',
          'Align project milestones directly with state programs like Massachusetts Community One Stop for Growth.',
        ],
      },
      {
        heading: 'Turn Grant Writing into a Year-Round Pipeline',
        paragraphs: [
          'Rather than scrambling weeks before a Notice of Funding Opportunity (NOFO) closes, treat grant readiness as a standing capital workflow. Maintaining updated capital plans, preliminary cost estimates, and resident engagement records positions small towns to apply immediately when funding windows open.',
        ],
      },
    ],
    date: 'November 2, 2025',
    publishedIso: '2025-11-02',
    author: {
      name: 'Amara',
      role: 'Housing Specialist · Housing Authority Operations',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      bio: 'Housing authority operations and federal program specialist focused on removing administrative bottlenecks and putting public funding to work for families.',
    },
    category: 'Grant Writing',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Grant writing strategy documents and financial analysis',
    tags: ['Federal Grants', 'HUD CDBG', 'FEMA BRIC', 'Municipal Funding'],
  },
  {
    slug: 'bridging-policy-and-code-govtech-procurement',
    title: 'Bridging Policy and Code: What GovTech Teams Misunderstand About Municipal Procurement',
    subtitle:
      'Why polished software demos stall in city halls — and how aligning software architecture with statutory workflows unlocks adoption.',
    excerpt:
      'Why slick software demos stall out in city halls, and how tech teams can align custom platforms with real planning workflows and statutory rules.',
    keyTakeaways: [
      'Local government workflows are governed by statutory notice timelines, public records laws, and audit trails.',
      'Software must support abutter lists, ADA accessibility, and municipal GIS standards out of the box.',
      'Co-designing product workflows with urban planners shortens procurement and onboarding cycles.',
    ],
    sections: [
      {
        heading: 'Where Great Interfaces Meet Statutory Reality',
        paragraphs: [
          'Over the past decade, new software tools have transformed private-sector workflows, yet many civic technology platforms still struggle to move past initial municipal pilots. Technology teams frequently assume slow adoption reflects resistance to change inside city hall.',
          'In practice, the gap is almost always regulatory fit. Municipal permitting, housing waitlists, and public procurement operate under strict statutory timelines, open meeting laws, and public records retention mandates.',
        ],
      },
      {
        heading: 'Designing for Planners, Clerks, and Residents Together',
        paragraphs: [
          'A software engineer thinks in terms of relational schemas and API endpoints; a town planner thinks in terms of statutory review clocks, certified abutter notices, and board decision filings. When a platform overlooks those legal checkpoints, staff end up running parallel spreadsheets anyway.',
        ],
        bullets: [
          'Build immutable audit logs and public-record export formats directly into permitting and lottery workflows.',
          'Ensure WCAG 2.1 AA accessibility and multilingual support on every resident-facing portal.',
          'Integrate cleanly with existing parcel GIS layers and municipal finance systems.',
        ],
      },
      {
        heading: 'How Multidisciplinary Delivery Works',
        paragraphs: [
          'When software engineers work side by side with urban planners and procurement specialists from day one, digital tools reinforce statutory compliance instead of fighting it — cutting review backlogs and giving residents faster, clearer service.',
        ],
      },
    ],
    date: 'December 18, 2025',
    publishedIso: '2025-12-18',
    author: {
      name: 'Daniel',
      role: 'Civic Technology · Public Portals & Software',
      image:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
      bio: 'Civic technology specialist building accessible portals, custom software, and data tools that help public agencies serve residents with less friction.',
    },
    category: 'GovTech & Software',
    readTime: '7 min read',
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Software engineering and civic technology portal review',
    tags: ['GovTech', 'Civic Tech', 'Procurement', 'Digital Transformation'],
  },
  {
    slug: 'climate-vulnerability-assessments-capital-planning',
    title: 'Climate Vulnerability Assessments: Turning Data into Actionable Capital Plans',
    subtitle:
      'Moving beyond static hazard binders to embed heat, stormwater, and flood resilience directly into annual municipal budgets.',
    excerpt:
      'Moving past static hazard maps to embed urban heat, stormwater, and flood resilience directly into everyday capital improvement schedules.',
    keyTakeaways: [
      'Tie resilience metrics directly into annual culvert, road, and facility replacement schedules.',
      'Prioritize frontline neighborhoods facing high impervious surface coverage and urban heat exposure.',
      'Sequence green infrastructure projects so they qualify cleanly for state MVP and federal resilience grants.',
    ],
    sections: [
      {
        heading: 'Getting Resilience Plans Off the Shelf',
        paragraphs: [
          'Across New England and nationwide, hundreds of cities and towns have completed climate vulnerability assessments. Yet too often those thick reports remain static PDFs while routine capital improvement plans rely on outdated 20th-century rainfall curves.',
          'Operational climate resilience happens when vulnerability data sits inside the annual budgeting table — informing culvert sizing, roadway reconstruction, backup power for public housing, and coastal setback rules.',
        ],
      },
      {
        heading: 'Centering Frontline Neighborhoods',
        paragraphs: [
          'Extreme heat and urban flooding do not affect every neighborhood equally. Older dense districts with limited tree canopy, aging stormwater mains, and higher shares of cost-burdened renters bear the brunt of climate shocks.',
        ],
        bullets: [
          'Overlay heat-island and flood-depth layers with demographic and housing vulnerability indicators.',
          'Pair grey drainage upgrades with bioswales, permeable paving, and shade canopy expansion.',
          'Coordinate municipal capital plans with housing authority modernization cycles.',
        ],
      },
      {
        heading: 'Sequencing Funding for Long-Term Execution',
        paragraphs: [
          'By breaking long-range resilience strategies into phased, costed capital actions with named departments and matching grant targets, municipalities turn vulnerability findings into funded construction.',
        ],
      },
    ],
    date: 'January 9, 2026',
    publishedIso: '2026-01-09',
    author: {
      name: 'Sofia',
      role: 'Senior Consultant · Climate Resilience',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
      bio: 'Climate resilience and vulnerability planner helping exposed communities design adaptation strategies and secure implementation grants.',
    },
    category: 'Climate Resilience',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Climate vulnerability and environmental analysis maps',
    tags: ['Climate Adaptation', 'Resilience Planning', 'Capital Planning', 'Stormwater'],
  },
  {
    slug: 'revising-antiquated-zoning-bylaws',
    title: 'Revising Antiquated Zoning Bylaws to Unlock Attainable Housing Production',
    subtitle:
      'Targeted zoning updates — from dimensional standards to ADUs and overlay districts — that expand housing choices without disrupting neighborhood fabric.',
    excerpt:
      'A practical playbook for planning boards looking to modernize dimensional standards, parking minimums, and accessory dwelling unit (ADU) bylaws.',
    keyTakeaways: [
      'Surgical bylaw updates often pass faster and deliver more units than multi-year full recodifications.',
      'Reforming excessive parking minimums and frontage rules lowers per-unit development costs.',
      'Clear GIS mapping and visual massing models remove uncertainty during public hearings.',
    ],
    sections: [
      {
        heading: 'How Outdated Rules Drive Up Housing Costs',
        paragraphs: [
          'Many local zoning codes still reflect mid-century suburban assumptions: oversized lot minimums, rigid single-use separations, and one-size-fits-all parking ratios. Even when a community wants starter homes, senior housing, or mixed-use village infill, the underlying dimensional table quietly makes them illegal or financially unfeasible.',
        ],
      },
      {
        heading: 'High-Impact Amendments Planning Boards Can Advance Now',
        paragraphs: [
          'Modernizing zoning does not always require a multi-year comprehensive rewrite. Targeted amendments tailored to local parcel patterns often earn stronger consensus and deliver measurable housing options sooner.',
        ],
        bullets: [
          'Streamline Accessory Dwelling Unit (ADU) permitting with clear, objective design standards.',
          'Right-size off-street parking minimums near downtowns, village centers, and transit corridors.',
          'Use overlay districts and incentive zoning to pair attainable units with infrastructure upgrades.',
        ],
      },
      {
        heading: 'Show, Don’t Just Tell, Before the Vote',
        paragraphs: [
          'Parcel-level GIS maps and straightforward building-scale diagrams help planning board members and residents see exactly what a bylaw change permits on real lots — eliminating guesswork before public adoption.',
        ],
      },
    ],
    date: 'January 28, 2026',
    publishedIso: '2026-01-28',
    author: {
      name: 'Marcus',
      role: 'Senior Consultant · Spatial Analysis & Mapping',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      bio: 'Spatial analysis and GIS specialist with 8 years of municipal experience translating parcel data into fair, actionable land use and zoning decisions.',
    },
    category: 'Zoning Reform',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Planners reviewing zoning maps and permitting rules',
    tags: ['Zoning Bylaws', 'ADU', 'GIS Mapping', 'Housing Production'],
  },
  {
    slug: 'community-engagement-beyond-the-hearing-room',
    title: 'Community Engagement Beyond the Hearing Room: Reaching Working Families',
    subtitle:
      'Why Tuesday-night hearings leave out renters and shift workers — and how multilingual, multi-channel outreach builds lasting plans.',
    excerpt:
      'Why traditional evening hearings miss working residents, and how culturally responsive, multi-channel engagement produces stronger planning outcomes.',
    keyTakeaways: [
      'Meet residents where they already gather instead of relying solely on evening city hall hearings.',
      'Provide surveys and workshops in the languages spoken across your community.',
      'Combine accessible offline outreach with simple mobile-friendly digital feedback tools.',
    ],
    sections: [
      {
        heading: 'The Limits of the 7:00 PM Public Hearing',
        paragraphs: [
          'For decades, standard municipal outreach centered on a Tuesday-evening hearing inside city or town hall. While open to everyone on paper, in practice it favors residents with flexible schedules, childcare, reliable transit, and comfort speaking at a microphone.',
          'Shift workers, renters, young parents, and older adults frequently go unheard — leaving critical housing, transit, and neighborhood priorities out of adopted plans.',
        ],
      },
      {
        heading: 'Going to Where Communities Already Gather',
        paragraphs: [
          'Effective outreach brings the planning table into daily community life. Combining on-the-ground pop-ups with accessible digital tools captures voices that traditional hearings routinely miss.',
        ],
        bullets: [
          'Host pop-up feedback stations at transit stops, libraries, grocery plazas, and community events.',
          'Translate meeting materials, flyers, and surveys into every primary language spoken locally.',
          'Partner with neighborhood associations, housing authorities, and faith-based groups as trusted hosts.',
        ],
      },
      {
        heading: 'Turning Feedback into Transparent Decisions',
        paragraphs: [
          'Residents stay engaged when they see how their comments shaped the draft plan. Publishing clear "what we heard and what changed" summaries builds lasting trust between local boards and the people they serve.',
        ],
      },
    ],
    date: 'February 15, 2026',
    publishedIso: '2026-02-15',
    author: {
      name: 'James',
      role: 'International Planning & Community Engagement',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      bio: 'Urban planner specializing in community-led planning, informal settlement upgrading, and participatory engagement strategies across diverse communities.',
    },
    category: 'Community Planning',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1601933973783-43cf8a7d4c5f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Inclusive community planning workshop and public outreach',
    tags: ['Community Engagement', 'Public Participation', 'Equity', 'Master Planning'],
  },
];
