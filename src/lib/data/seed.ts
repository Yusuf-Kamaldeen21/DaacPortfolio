import type { DataStore } from "@/lib/types";

const now = "2026-01-15T09:00:00.000Z";

export const INITIAL_DATA_STORE: DataStore = {
  settings: {
    organizationName: "DAAC DATA CONSULT",
    tagline: "Transforming Data into Strategic Decisions.",
    managingDirector: "Alex Aliyu",
    primaryPhone: "08027396383",
    alternativePhone: "08061793210",
    email: "daacdataconsult@gmail.com",
    website: "https://www.daacdataconsult.com.ng",
    address: "No. 23 Hadeija Road, CBN Quarters, Kano State, Nigeria.",
    city: "Kano",
    state: "Kano State",
    country: "Nigeria",
    logoUrl: null,
    companyProfilePdfUrl: null,
    primaryColor: "#07154D",
    secondaryColor: "#F5B51B",
    accentColor: "#EF7435",
    businessHours: "Monday – Friday, 8:30 AM – 5:00 PM WAT (confirm prior to launch)",
    whatsappNumber: "08027396383",
    whatsappConfirmed: false,
    officeMapConfirmed: false,
    officeLatitude: 12.0022,
    officeLongitude: 8.592,
    socialLinks: {
      linkedin: "",
      twitter: "",
      facebook: "",
      instagram: "",
    },
    seoTitle: "DAAC Data Consult | Data, Research & Strategic Consultancy in Kano, Nigeria",
    seoDescription:
      "DAAC Data Consult helps individuals, businesses, institutions, and corporate organizations transform data into intelligence and measurable strategic impact.",
    googleAnalyticsId: "",
    emailNotificationsEnabled: true,
    adminNotificationEmail: "daacdataconsult@gmail.com",
    enableClientPortal: true,
    privacyPolicySummary:
      "We collect only the personal and organizational information needed to respond to enquiries, schedule consultations, and deliver agreed consultancy engagements in alignment with Nigerian data protection standards (NDPA 2023).",
    termsSummary:
      "All public content marked as proposed requires management confirmation before formal engagement. Consultation requests remain pending until formally approved by DAAC Data Consult.",
    dataRetentionDays: 730,
  },

  homepage: {
    heroHeadline: "Transforming Data into Intelligence. Turning Intelligence into Impact.",
    heroSubheadline:
      "DAAC Data Consult is committed to helping organizations make informed decisions through meaningful insights, innovative solutions and strategic consultancy.",
    heroPrimaryCta: "Book a Consultation",
    heroSecondaryCta: "Explore Our Services",
    introHeading: "Built for clarity, rigour and measurable institutional value.",
    introBody:
      "Headquartered in Kano State, Nigeria, DAAC Data Consult partners with individuals, businesses, institutions and corporate organizations to convert complex operational and research data into reliable intelligence. Our multidisciplinary approach emphasizes methodological integrity, strict confidentiality and practical recommendations leadership teams can act upon.",
    ctaHeadline: "Ready to Turn Your Challenges into Opportunities?",
    ctaSubtext:
      "Discuss your analytical, research or strategic consultancy needs with our team. Every consultation request is reviewed carefully before scheduling is confirmed.",
    requiresApproval: true,
  },

  corporate: {
    overview:
      "DAAC Data Consult is a consultancy organization based in Kano State, Nigeria, led by Managing Director/CEO Alex Aliyu. We provide data-centred advisory, research support and strategic consultancy services tailored to the needs of growing enterprises, institutions, development programmes and public sector stakeholders.",
    history:
      "[Management approval required: Insert verified founding year, registration milestones, and organizational journey before public launch.]",
    mission:
      "To empower individuals and organizations through reliable data insights, innovative consultancy solutions and informed strategic decision-making.",
    vision:
      "To become a trusted consultancy organization recognized for excellence, innovation and meaningful impact.",
    coreValues: [
      {
        title: "Integrity",
        description: "Honest methodology, transparent reporting and evidence that withstands scrutiny.",
      },
      {
        title: "Excellence",
        description: "High analytical standards applied consistently from scoping through final delivery.",
      },
      {
        title: "Innovation",
        description: "Thoughtful adoption of modern tools and structured problem-solving methods.",
      },
      {
        title: "Professionalism",
        description: "Disciplined communication, realistic timelines and accountable engagement management.",
      },
      {
        title: "Confidentiality",
        description: "Strict protection of client records, datasets, identities and strategic plans.",
      },
      {
        title: "Accountability",
        description: "Clear ownership of deliverables, quality checkpoints and post-delivery reviews.",
      },
      {
        title: "Client Satisfaction",
        description: "Advisory designed around real operational context rather than generic templates.",
      },
    ],
    leadershipPhilosophy:
      "Effective consultancy starts with listening closely to decision-makers, defining the right question before analysing a single row of data, and delivering insights in clear language that teams can immediately execute.",
    methodologySummary:
      "Every engagement follows a disciplined five-stage cycle — Discovery, Problem Framing, Research & Analysis, Solution Development, and Delivery & Evaluation — ensuring alignment, data governance and measurable follow-through.",
    objectives: [
      "Support evidence-based strategic planning across private, public and development sectors.",
      "Strengthen institutional capacity to collect, govern, analyse and interpret data responsibly.",
      "Deliver practical research and advisory outputs tailored to Nigerian and regional contexts.",
      "Maintain strict ethical, analytical and data-protection standards across every mandate.",
    ],
    excellenceCommitment:
      "We do not publish unverified claims, fabricated metrics or confidential client records. Every engagement deliverable undergoes internal review for methodological accuracy, clarity and alignment with client objectives.",
    requiresApproval: true,
  },

  services: [
    {
      id: "srv-1",
      slug: "data-analysis-and-visualization",
      title: "Data Analysis and Visualization",
      shortDescription:
        "Transform raw datasets into structured insights, executive dashboards and decision-ready visual stories.",
      purpose:
        "Many organizations sit on valuable operational, sales or survey records without clear visibility into trends or bottlenecks. This proposed service turns fragmented spreadsheets and databases into clean, reproducible analyses and intuitive visual reports.",
      methodology: [
        "Data inventory, audit and quality assessment",
        "Cleaning, normalization and structured preparation",
        "Exploratory, diagnostic and trend analysis",
        "Interactive dashboard design and executive storytelling",
        "Validation walkthrough with key decision-makers",
      ],
      deliverables: [
        "Cleaned and documented analytical dataset",
        "Interactive visual dashboard (Power BI, Excel or web-based)",
        "Executive findings deck with annotated charts",
        "Actionable recommendations brief",
      ],
      benefits: [
        "Faster identification of operational trends and anomalies",
        "Shared source of truth for leadership meetings",
        "Reduced manual reporting errors and turnaround time",
      ],
      icon: "BarChart3",
      featured: true,
      displayOrder: 1,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-2",
      slug: "research-and-statistical-consulting",
      title: "Research and Statistical Consulting",
      shortDescription:
        "Rigorous study design, sampling strategies, hypothesis testing and quantitative/qualitative research support.",
      purpose:
        "Credible research demands sound methodology from the start. We support organizations, institutions and researchers in designing defensible studies, analysing complex survey or experimental data and presenting clear statistical interpretations.",
      methodology: [
        "Research question refinement and study protocol design",
        "Sampling framework and sample-size determination",
        "Survey instrument design and validation",
        "Statistical modelling, regression and inferential testing",
        "Plain-language interpretation and technical reporting",
      ],
      deliverables: [
        "Research design and methodology framework",
        "Validated questionnaire or data collection tool",
        "Statistical output tables and reproducible scripts",
        "Comprehensive technical and executive report",
      ],
      benefits: [
        "Methodologically defensible findings for stakeholders",
        "Stronger evidence quality for policy or academic review",
        "Clear distinction between correlation and actionable insight",
      ],
      icon: "FlaskConical",
      featured: true,
      displayOrder: 2,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-3",
      slug: "business-intelligence",
      title: "Business Intelligence",
      shortDescription:
        "KPI architecture, automated reporting pipelines and performance dashboards built for management visibility.",
      purpose:
        "Business Intelligence equips leadership with timely, structured visibility across finance, operations, customer activity and service delivery — shifting decisions from intuition to verified performance indicators.",
      methodology: [
        "Stakeholder KPI definition and metric governance",
        "Source system mapping and data consolidation",
        "Data model design and automated refresh workflows",
        "Executive scorecard and drill-down dashboard build",
        "User onboarding and reporting cadence handover",
      ],
      deliverables: [
        "KPI dictionary and governance blueprint",
        "Consolidated reporting data model",
        "Role-based executive and operational dashboards",
        "Documentation and user adoption guide",
      ],
      benefits: [
        "Consistent performance tracking across departments",
        "Earlier visibility into emerging operational risks",
        "Hours saved weekly on recurring management reporting",
      ],
      icon: "LineChart",
      featured: true,
      displayOrder: 3,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-4",
      slug: "monitoring-and-evaluation",
      title: "Monitoring and Evaluation",
      shortDescription:
        "Results frameworks, baseline/endline assessments, indicator tracking and programme impact evaluation.",
      purpose:
        "For development initiatives, NGOs and public programmes, demonstrating accountability and learning what works is essential. We help structure M&E systems that track progress faithfully from baseline to evaluation.",
      methodology: [
        "Theory of Change and logical framework alignment",
        "Indicator definition and M&E plan development",
        "Baseline, midline and endline data collection oversight",
        "Quantitative and qualitative evaluation analysis",
        "Learning workshops and donor-ready reporting",
      ],
      deliverables: [
        "M&E framework and indicator tracking matrix",
        "Data quality assurance protocols",
        "Baseline/evaluation analytical reports",
        "Strategic learning and adaptation brief",
      ],
      benefits: [
        "Clearer accountability to funders and beneficiaries",
        "Early detection of programme implementation gaps",
        "Actionable evidence for scaling effective interventions",
      ],
      icon: "ClipboardCheck",
      featured: true,
      displayOrder: 4,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-5",
      slug: "business-and-management-consulting",
      title: "Business and Management Consulting",
      shortDescription:
        "Evidence-backed strategy, process improvement, operational reviews and organizational decision support.",
      purpose:
        "We work alongside executives and SME founders to diagnose operational challenges, refine growth strategies and strengthen organizational execution using objective evidence rather than guesswork.",
      methodology: [
        "Organizational diagnostic and stakeholder interviews",
        "Operational, financial and workflow bottleneck mapping",
        "Strategic option modelling and prioritization",
        "Implementation roadmap with measurable milestones",
        "Periodic progress review and course correction",
      ],
      deliverables: [
        "Diagnostic assessment report",
        "Strategic plan or operational improvement blueprint",
        "Implementation tracker and governance checklist",
        "Executive advisory review sessions",
      ],
      benefits: [
        "Focused resource allocation toward highest-impact priorities",
        "Streamlined operational processes and clearer accountability",
        "Objective external perspective for leadership teams",
      ],
      icon: "Briefcase",
      featured: true,
      displayOrder: 5,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-6",
      slug: "data-collection-and-management",
      title: "Data Collection and Management",
      shortDescription:
        "Digital survey deployment, field enumeration protocols, data cleaning, governance and secure storage design.",
      purpose:
        "Poor data quality undermines even the most advanced analysis. We help organizations establish dependable field and digital data collection systems with clear validation, security and stewardship rules.",
      methodology: [
        "Form digitization and skip-logic programming",
        "Enumerator training and field pilot testing",
        "Real-time submission monitoring and quality audits",
        "Data cleaning, anonymization and coding",
        "Secure archiving and governance documentation",
      ],
      deliverables: [
        "Digital data collection forms and field manuals",
        "Quality assurance monitoring logs",
        "Structured, privacy-reviewed master datasets",
        "Data management and retention guidelines",
      ],
      benefits: [
        "Substantially fewer missing, duplicate or invalid entries",
        "Audit-ready datasets compliant with confidentiality rules",
        "Repeatable workflows for future survey cycles",
      ],
      icon: "Database",
      featured: true,
      displayOrder: 6,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-7",
      slug: "capacity-building-and-professional-training",
      title: "Capacity Building and Professional Training",
      shortDescription:
        "Hands-on corporate workshops in data literacy, analytics tools, research methods and evidence-based reporting.",
      purpose:
        "Sustainable transformation requires internal capability. We design practical, role-specific training sessions that empower teams to collect, analyse, interpret and communicate data confidently.",
      methodology: [
        "Training needs assessment across target roles",
        "Curriculum tailoring with practical domain exercises",
        "Instructor-led virtual or in-person workshops",
        "Post-training capstone tasks and feedback",
        "Follow-up resource kits and mentorship options",
      ],
      deliverables: [
        "Customized curriculum and training slide decks",
        "Hands-on practice datasets and workbooks",
        "Attendance and skills-progress summary",
        "Post-training reference materials",
      ],
      benefits: [
        "Stronger internal analytical self-sufficiency",
        "Improved consistency in team reporting quality",
        "Practical skills immediately applicable on the job",
      ],
      icon: "GraduationCap",
      featured: false,
      displayOrder: 7,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-8",
      slug: "digital-transformation-consulting",
      title: "Digital Transformation Consulting",
      shortDescription:
        "Workflow digitization, reporting modernization and practical data-system adoption roadmaps.",
      purpose:
        "Organizations moving beyond paper-based or fragmented spreadsheet operations need realistic, human-centred modernization plans. We guide technology selection, process redesign and change adoption.",
      methodology: [
        "Digital maturity and workflow readiness assessment",
        "System requirements gathering and tool comparison",
        "Phased modernization and integration roadmap",
        "Change management and staff adoption planning",
        "Post-implementation performance review",
      ],
      deliverables: [
        "Digital readiness assessment report",
        "Tooling and architecture recommendation brief",
        "Phased implementation roadmap",
        "Staff adoption and governance playbook",
      ],
      benefits: [
        "Reduced manual bottlenecks and paper dependencies",
        "Avoidance of costly, mismatched software purchases",
        "Better team adoption through structured change support",
      ],
      icon: "Cpu",
      featured: false,
      displayOrder: 8,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-9",
      slug: "market-research-and-feasibility-studies",
      title: "Market Research and Feasibility Studies",
      shortDescription:
        "Customer insights, competitive mapping, demand estimation and structured viability assessments.",
      purpose:
        "Before launching a new product, branch or capital initiative, leadership needs grounded evidence of demand, pricing realities and operational risks. Our feasibility and market studies clarify viability early.",
      methodology: [
        "Secondary industry scan and competitive benchmarking",
        "Primary customer, stakeholder or market fieldwork",
        "Demand analysis and scenario sensitivity modelling",
        "Operational and financial feasibility synthesis",
        "Go/no-go decision brief and risk mitigation notes",
      ],
      deliverables: [
        "Market landscape and customer insights report",
        "Competitive positioning matrix",
        "Scenario-based feasibility assessment",
        "Strategic entry or launch recommendations",
      ],
      benefits: [
        "Lower risk of investing in unvalidated assumptions",
        "Clearer understanding of customer expectations and pricing",
        "Stronger business cases for investors and partners",
      ],
      icon: "Compass",
      featured: false,
      displayOrder: 9,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
  ],

  industries: [
    {
      id: "ind-1",
      slug: "government-and-public-institutions",
      name: "Government and Public Institutions",
      icon: "Landmark",
      summary:
        "Supporting public bodies in planning, service-delivery monitoring, policy evidence and structured reporting.",
      challenges: [
        "Fragmented administrative records across departments",
        "High demand for transparent, verifiable performance metrics",
        "Limited internal bandwidth for statistical analysis and M&E",
      ],
      solutions: [
        "Centralized reporting frameworks and KPI dashboards",
        "Evidence synthesis and policy-support research",
        "Practical staff capacity building in data management",
      ],
      relevantServices: ["Monitoring and Evaluation", "Data Analysis and Visualization", "Capacity Building and Professional Training"],
      displayOrder: 1,
      status: "published",
      verified: false,
    },
    {
      id: "ind-2",
      slug: "non-governmental-organizations",
      name: "Non-Governmental Organizations",
      icon: "Globe2",
      summary:
        "Equipping development partners and nonprofits with credible M&E systems, surveys and donor-ready evaluation insights.",
      challenges: [
        "Rigorous donor reporting and data quality requirements",
        "Field data collection across dispersed communities",
        "Translating programme activities into measurable outcome evidence",
      ],
      solutions: [
        "Digital survey deployment with real-time QA tracking",
        "Baseline, midline and endline research design",
        "Results frameworks and clear visual impact reporting",
      ],
      relevantServices: ["Monitoring and Evaluation", "Data Collection and Management", "Research and Statistical Consulting"],
      displayOrder: 2,
      status: "published",
      verified: false,
    },
    {
      id: "ind-3",
      slug: "education-and-research",
      name: "Education and Research",
      icon: "BookOpen",
      summary:
        "Partnering with academic institutions, schools and research teams on institutional analytics and statistical rigour.",
      challenges: [
        "Tracking enrolment, retention and learning-outcome trends",
        "Designing robust sampling and analytical workflows",
        "Building quantitative confidence among staff and scholars",
      ],
      solutions: [
        "Statistical consulting and reproducible data analysis",
        "Institutional performance dashboards",
        "Workshops in research design and data visualization",
      ],
      relevantServices: ["Research and Statistical Consulting", "Capacity Building and Professional Training", "Data Analysis and Visualization"],
      displayOrder: 3,
      status: "published",
      verified: false,
    },
    {
      id: "ind-4",
      slug: "banking-and-financial-services",
      name: "Banking and Financial Services",
      icon: "Building2",
      summary:
        "Enabling financial institutions and cooperatives to strengthen customer intelligence, reporting governance and operational clarity.",
      challenges: [
        "Manual reconciliation and delayed management dashboards",
        "Understanding customer segmentation and retention drivers",
        "Maintaining strong data privacy and audit readiness",
      ],
      solutions: [
        "Executive BI scorecards and automated reporting structures",
        "Customer behaviour and portfolio trend analysis",
        "Data quality governance and feasibility evaluations",
      ],
      relevantServices: ["Business Intelligence", "Data Analysis and Visualization", "Market Research and Feasibility Studies"],
      displayOrder: 4,
      status: "published",
      verified: false,
    },
    {
      id: "ind-5",
      slug: "healthcare",
      name: "Healthcare",
      icon: "HeartPulse",
      summary:
        "Supporting clinics, hospitals and health initiatives with structured records, service-quality monitoring and epidemiological analysis.",
      challenges: [
        "Inconsistent service utilization and patient-flow tracking",
        "Strict confidentiality obligations for sensitive records",
        "Resource planning amid changing community demand",
      ],
      solutions: [
        "Anonymized utilization and operational dashboards",
        "Structured health-survey design and data collection QA",
        "Data confidentiality and governance protocols",
      ],
      relevantServices: ["Data Collection and Management", "Monitoring and Evaluation", "Research and Statistical Consulting"],
      displayOrder: 5,
      status: "published",
      verified: false,
    },
    {
      id: "ind-6",
      slug: "agriculture",
      name: "Agriculture",
      icon: "Sprout",
      summary:
        "Helping agribusinesses, cooperatives and agricultural programmes turn field, supply-chain and market data into better decisions.",
      challenges: [
        "Seasonal yield variability and fragmented extension records",
        "Limited visibility into regional market demand and pricing",
        "Tracking farmer adoption across outreach programmes",
      ],
      solutions: [
        "Mobile field enumeration and farmer registry structuring",
        "Market research and value-chain feasibility assessments",
        "Programme outcome tracking and yield trend analysis",
      ],
      relevantServices: ["Data Collection and Management", "Market Research and Feasibility Studies", "Monitoring and Evaluation"],
      displayOrder: 6,
      status: "published",
      verified: false,
    },
    {
      id: "ind-7",
      slug: "retail-and-commercial-businesses",
      name: "Retail and Commercial Businesses",
      icon: "ShoppingBag",
      summary:
        "Clarifying sales performance, inventory movement, pricing responsiveness and customer preferences for commercial growth.",
      challenges: [
        "Unstructured sales logs across multiple branches or channels",
        "Unclear profitability by product line or customer segment",
        "Expansion decisions made without local demand evidence",
      ],
      solutions: [
        "Sales, inventory and margin dashboards",
        "Customer feedback surveys and location feasibility studies",
        "Practical commercial process and strategy reviews",
      ],
      relevantServices: ["Business Intelligence", "Market Research and Feasibility Studies", "Business and Management Consulting"],
      displayOrder: 7,
      status: "published",
      verified: false,
    },
    {
      id: "ind-8",
      slug: "technology",
      name: "Technology",
      icon: "Cpu",
      summary:
        "Assisting digital ventures and technology teams with product analytics, user research and structured operational metrics.",
      challenges: [
        "Defining actionable North Star and cohort retention metrics",
        "Validating market demand prior to major product builds",
        "Connecting product telemetry with business strategy",
      ],
      solutions: [
        "KPI architecture and user-engagement dashboards",
        "Quantitative and qualitative user research",
        "Go-to-market feasibility and analytical advisory",
      ],
      relevantServices: ["Business Intelligence", "Digital Transformation Consulting", "Data Analysis and Visualization"],
      displayOrder: 8,
      status: "published",
      verified: false,
    },
    {
      id: "ind-9",
      slug: "small-and-medium-enterprises",
      name: "Small and Medium Enterprises",
      icon: "TrendingUp",
      summary:
        "Delivering right-sized advisory, simple reporting tools and growth strategy support built for ambitious Nigerian SMEs.",
      challenges: [
        "Limited time and budget for full-time in-house analysts",
        "Over-reliance on scattered spreadsheets and ad-hoc records",
        "Preparing credible data for financing or expansion plans",
      ],
      solutions: [
        "Practical spreadsheet and BI reporting setups",
        "Feasibility briefs and structured business reviews",
        "Targeted team coaching on everyday data discipline",
      ],
      relevantServices: ["Business and Management Consulting", "Data Analysis and Visualization", "Capacity Building and Professional Training"],
      displayOrder: 9,
      status: "published",
      verified: false,
    },
  ],

  projects: [
    {
      id: "prj-draft-1",
      slug: "sample-case-study-template-bi-reporting",
      title: "[DRAFT TEMPLATE] Executive Reporting Modernization — Replace Before Publishing",
      industry: "Retail and Commercial Businesses",
      serviceCategory: "Business Intelligence",
      year: 2026,
      projectType: "Advisory & Dashboard",
      clientName: "Anonymized Client (Template)",
      anonymized: true,
      overview:
        "Draft template demonstrating the required case study structure. Do NOT publish until verified client data, approved outcomes and confidentiality permissions are added by management.",
      executiveSummary:
        "Replace this placeholder with a concise 2–3 sentence verified summary covering the engagement context, deliverable and approved outcome.",
      background:
        "Describe the verified client environment and reason the organization engaged DAAC Data Consult.",
      challenges: ["Insert verified challenge 1", "Insert verified challenge 2"],
      objectives: ["Insert verified objective 1", "Insert verified objective 2"],
      methodology: ["Discovery interviews", "Data audit and structuring", "Dashboard design and handover"],
      toolsUsed: ["Excel / Power Query", "Power BI", "PostgreSQL"],
      solutionsDelivered: ["Replace with verified deliverable list"],
      outcomes: ["Replace ONLY with verified, client-approved outcomes"],
      recommendations: ["Replace with key recommendations provided to leadership"],
      imageUrl: null,
      featured: false,
      status: "draft",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
  ],

  team: [
    {
      id: "tm-alex-aliyu",
      name: "Alex Aliyu",
      role: "Managing Director / CEO",
      department: "Executive Leadership",
      isLeadership: true,
      photoUrl: null,
      bio: "Alex Aliyu leads DAAC Data Consult in Kano State, Nigeria, guiding the organization's strategic direction, client advisory standards and commitment to turning complex data into reliable decisions. [Detailed biography awaiting management submission and approval.]",
      qualifications: [],
      certifications: [],
      expertise: [],
      experienceSummary:
        "Profile fields for academic qualifications, professional certifications, areas of expertise, career history and leadership achievements are intentionally left blank until verified details are provided by management.",
      achievements: [],
      linkedinUrl: "",
      email: "daacdataconsult@gmail.com",
      phone: "08027396383",
      displayOrder: 1,
      status: "published",
      verified: false,
      createdAt: now,
      updatedAt: now,
    },
  ],

  articles: [
    {
      id: "art-1",
      slug: "why-data-quality-comes-before-dashboards",
      title: "Why Data Quality Always Comes Before Executive Dashboards",
      category: "Data Analytics",
      excerpt:
        "A visually appealing dashboard built on inconsistent records can accelerate bad decisions. Here is a practical pre-dashboard checklist for organizations.",
      content: `Organizations frequently ask for dashboards as the very first step in becoming data-driven. Yet experience across sectors shows a recurring pattern: when underlying records contain duplicate entries, missing dates or inconsistent naming, a polished chart only makes errors look more authoritative.

## Start With Three Foundational Questions
Before investing time in visualization layers, leadership teams should clarify:
1. **What exact decision will this metric inform?** If no action changes when the number moves, the metric creates noise rather than clarity.
2. **Where does the authoritative record live?** Conflicting spreadsheets across departments erode trust during executive reviews.
3. **Who owns data entry accuracy?** Technology enforces rules, but clear operational accountability sustains quality over time.

## A Practical Data Readiness Routine
A lightweight audit does not require enterprise budgets. Start by sampling recent records, standardizing category labels, documenting calculation formulas in plain language and defining a recurring review owner.

Once teams agree on definitions and trust the source data, executive dashboards immediately deliver compounding value — saving preparation time and shifting meetings from arguing over numbers to debating strategy.

*Editorial note: This introductory resource is published as general thought leadership and requires editorial sign-off by DAAC Data Consult management.*`,
      authorId: "tm-alex-aliyu",
      authorName: "DAAC Editorial Team",
      authorRole: "Consultancy Research Desk",
      coverImageUrl: null,
      resourceFileUrl: null,
      resourceFileName: null,
      readingTimeMinutes: 3,
      featured: true,
      tags: ["Data Quality", "Dashboards", "Governance"],
      status: "published",
      publishedAt: "2026-02-10T10:00:00.000Z",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "art-2",
      slug: "designing-practical-kpis-for-growing-organizations",
      title: "Designing Practical KPIs That Teams Actually Use",
      category: "Business Intelligence",
      excerpt:
        "Tracking forty metrics often means managing none. Learn how to narrow down to a focused scorecard tied directly to strategic objectives.",
      content: `One of the most common pitfalls in performance management is over-measurement. In an effort to be thorough, teams create sprawling scorecards containing dozens of indicators — leaving managers unsure which signals matter most this week.

## Pair Leading and Lagging Indicators
Lagging indicators confirm what already happened (such as monthly revenue or completed projects). Leading indicators highlight where performance is heading next (such as consultation response time, pipeline conversion or survey completion rates). Balanced scorecards combine both.

## Make Every Metric Actionable
For each proposed KPI, document four fields:
- **Definition and formula** so everyone calculates it identically
- **Target or benchmark range** agreed with leadership
- **Review cadence** (weekly operational vs. monthly strategic)
- **Accountable owner** responsible for investigating deviations

When KPIs stay concise, transparent and tied to decisions, teams treat reporting as a useful tool rather than a compliance chore.

*Editorial note: General advisory guide — subject to DAAC Data Consult editorial review.*`,
      authorId: "tm-alex-aliyu",
      authorName: "DAAC Editorial Team",
      authorRole: "Consultancy Research Desk",
      coverImageUrl: null,
      resourceFileUrl: null,
      resourceFileName: null,
      readingTimeMinutes: 3,
      featured: true,
      tags: ["KPIs", "Business Intelligence", "Strategy"],
      status: "published",
      publishedAt: "2026-03-04T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "art-3",
      slug: "protecting-respondent-privacy-in-field-research",
      title: "Protecting Respondent Privacy in Field Research and Surveys",
      category: "Research",
      excerpt:
        "Ethical data collection is both a professional obligation and a prerequisite for honest responses. Key safeguards for surveys in Nigeria.",
      content: `Whether conducting a market feasibility survey, a community needs assessment or an institutional feedback study, ethical stewardship of participant data directly determines credibility and response quality.

## Principles for Responsible Fieldwork
- **Purpose limitation:** Collect only the fields genuinely needed to answer the study questions.
- **Informed consent:** Explain clearly who is conducting the study, how responses will be used and how confidentiality is protected.
- **Data minimization and anonymization:** Separate personally identifying details from analytical tables before sharing results with analysts or stakeholders.
- **Access controls:** Store raw exports in restricted, access-logged repositories rather than open email attachments or messaging groups.

Strong confidentiality habits align with applicable Nigerian data protection requirements and build lasting trust with clients, institutions and communities alike.

*Editorial note: General educational overview, not legal advice. Review against your organization's compliance obligations.*`,
      authorId: "tm-alex-aliyu",
      authorName: "DAAC Editorial Team",
      authorRole: "Consultancy Research Desk",
      coverImageUrl: null,
      resourceFileUrl: null,
      resourceFileName: null,
      readingTimeMinutes: 3,
      featured: false,
      tags: ["Ethics", "Privacy", "NDPA", "Field Research"],
      status: "published",
      publishedAt: "2026-03-18T11:30:00.000Z",
      createdAt: now,
      updatedAt: now,
    },
  ],

  resources: [],

  metrics: [
    {
      id: "met-1",
      label: "Projects Completed",
      value: "0",
      suffix: "+",
      description: "Enter verified count before enabling public visibility.",
      displayOrder: 1,
      verified: false,
      showOnPublic: false,
    },
    {
      id: "met-2",
      label: "Clients Served",
      value: "0",
      suffix: "+",
      description: "Enter verified client count before enabling public visibility.",
      displayOrder: 2,
      verified: false,
      showOnPublic: false,
    },
    {
      id: "met-3",
      label: "Years of Experience",
      value: "0",
      suffix: "+",
      description: "Confirm organizational years of operation before publishing.",
      displayOrder: 3,
      verified: false,
      showOnPublic: false,
    },
    {
      id: "met-4",
      label: "Professionals Trained",
      value: "0",
      suffix: "+",
      description: "Enter verified trainee total before enabling public visibility.",
      displayOrder: 4,
      verified: false,
      showOnPublic: false,
    },
    {
      id: "met-5",
      label: "Industries Supported",
      value: "0",
      suffix: "",
      description: "Confirm active sectors supported before publishing.",
      displayOrder: 5,
      verified: false,
      showOnPublic: false,
    },
    {
      id: "met-6",
      label: "Client Satisfaction Rate",
      value: "0",
      suffix: "%",
      description: "Publish only when backed by verified post-project surveys.",
      displayOrder: 6,
      verified: false,
      showOnPublic: false,
    },
  ],

  testimonials: [],
  partners: [],
  consultations: [],
  enquiries: [],
  newsletter: [],
  media: [],

  users: [
    {
      id: "usr-super-1",
      email: "admin@daacdataconsult.com.ng",
      fullName: "Alex Aliyu (Super Admin)",
      role: "super_admin",
      active: true,
      lastLoginAt: null,
      createdAt: now,
    },
    {
      id: "usr-editor-1",
      email: "editor@daacdataconsult.com.ng",
      fullName: "Content Editor (Placeholder)",
      role: "content_editor",
      active: false,
      lastLoginAt: null,
      createdAt: now,
    },
  ],

  activityLogs: [
    {
      id: "log-init-1",
      actorEmail: "system@daacdataconsult.com.ng",
      actorRole: "system",
      action: "INITIALIZE_STORE",
      entityType: "system",
      entityId: "root",
      details: "Initialized workspace with draft placeholders awaiting management approval. Unverified statistics, testimonials, partner logos and case studies are hidden from the public site.",
      createdAt: now,
    },
  ],

  clientProjects: [
    {
      id: "cp-demo-1",
      clientEmail: "client@example.org",
      clientOrganization: "Sample Client Organization (Demo)",
      title: "Organizational KPI Framework & Data Audit (Demo Walkthrough)",
      serviceCategory: "Business Intelligence",
      assignedConsultant: "Alex Aliyu",
      progressPercent: 60,
      status: "active",
      startDate: "2026-02-01",
      targetEndDate: "2026-04-30",
      milestones: [
        {
          id: "ms-1",
          title: "Discovery & Stakeholder Interviews",
          dueDate: "2026-02-15",
          status: "completed",
        },
        {
          id: "ms-2",
          title: "Data Quality & Source Systems Audit",
          dueDate: "2026-03-05",
          status: "completed",
        },
        {
          id: "ms-3",
          title: "KPI Dictionary & Dashboard Prototype",
          dueDate: "2026-03-28",
          status: "in_progress",
        },
        {
          id: "ms-4",
          title: "Executive Validation & Team Handover",
          dueDate: "2026-04-30",
          status: "pending",
        },
      ],
      documents: [
        {
          id: "doc-1",
          title: "Project Scoping Brief (Demo)",
          type: "brief",
          fileUrl: "/api/portal/sample-brief",
          uploadedBy: "DAAC Consultancy Team",
          uploadedAt: "2026-02-02T10:00:00.000Z",
        },
      ],
      messages: [
        {
          id: "msg-1",
          senderName: "Alex Aliyu",
          senderRole: "consultant",
          body: "Welcome to the DAAC Client Portal demo. Here authorized clients can track milestones, share supporting documents securely and review deliverables.",
          createdAt: "2026-02-03T09:15:00.000Z",
        },
      ],
      invoices: [
        {
          id: "inv-1",
          invoiceNumber: "INV-DEMO-001",
          amountNgn: 0,
          status: "pending",
          issuedDate: "2026-02-01",
          dueDate: "2026-02-28",
        },
      ],
      feedback: "",
    },
  ],

  analytics: {
    monthlyVisitors: [
      { month: "Jan", visitors: 0, enquiries: 0, bookings: 0 },
      { month: "Feb", visitors: 0, enquiries: 0, bookings: 0 },
      { month: "Mar", visitors: 0, enquiries: 0, bookings: 0 },
      { month: "Apr", visitors: 0, enquiries: 0, bookings: 0 },
      { month: "May", visitors: 0, enquiries: 0, bookings: 0 },
      { month: "Jun", visitors: 0, enquiries: 0, bookings: 0 },
    ],
  },
};
