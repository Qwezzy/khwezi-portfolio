export function getSiteData({ Layers, Smartphone, Cpu, Zap }) {
  const projects = [
    {
      year: '2025',
      client: 'USAASA',
      title: 'HR Onboarding Automation',
      blurb:
        'End-to-end automation of new-hire workflows for a state agency — from candidate intake through document signoff to system provisioning.',
      tags: ['Power Automate', 'Microsoft 365', 'HR Systems'],
      stage: 'Scoped and accepted',
      problem:
        'Manual HR onboarding took 15+ hours per hire, involving 4 departments and significant paper trail risks.',
      solution:
        'Built a Power Automate workflow, with SharePoint holding the records, that triggers on contract sign-off, auto-provisioning system access and digital file creation.',
    },
    {
      year: '2025',
      client: 'Kusasa Cleaning',
      title: 'On-Demand Service Mobile App',
      blurb:
        'Customer-facing mobile app and operations dashboard for a Gauteng cleaning service — booking, payments, scheduling, and field-team management.',
      tags: ['React Native', 'Mobile', 'Service Marketplace'],
      stage: 'In delivery',
      problem:
        'Reliance on WhatsApp for bookings led to scheduling conflicts and missed payments during peak times.',
      solution:
        'Developed a custom React Native app with integrated Stripe payments and a real-time dispatcher dashboard for field teams.',
    },
    {
      year: '2025',
      client: 'Grandeur Listings',
      title: 'Redefine Properties API & Site Optimisation',
      blurb:
        'Listing-feed integration with Redefine Properties and a top-to-bottom performance pass on the Grandeur platform.',
      tags: ['API Integration', 'Real Estate', 'Performance'],
      stage: 'Delivered',
      problem:
        'Property listings were delayed by 48 hours due to manual sync, causing Grandeur to lose leads to faster competitors.',
      solution:
        'Implemented a high-frequency API sync and optimized Next.js image handling, reducing listing delay to under 10 minutes.',
    },
    {
      year: 'Apr–Nov 2025',
      client: 'Goscor Group',
      title: 'Group-Wide Digital Transformation',
      blurb:
        'Digitised HR recruitment across a 961-employee organisation. Four production-grade JotForm pipelines (E1, PD1, PD2, PD3) with automated tracking across divisions.',
      tags: ['Power Platform', 'JotForm', 'Automation'],
      stage: 'Delivered',
      problem:
        'Recruitment for 900+ employees was handled via email attachments, making compliance audits and candidate tracking impossible.',
      solution:
        'Engineered four secure JotForm pipelines feeding into a central SharePoint repository with automated compliance scoring and status tracking.',
    },
  ];

  const services = [
    {
      tag: 'Start here',
      name: 'AI Quick-Win Audit',
      price: 'R4,500',
      cadence: 'One-week diagnostic, fixed fee',
      description:
        'A fixed-fee audit of your operations. Guaranteed deliverable: 3 to 5 prioritised opportunities with rough ROI, effort and next steps, ending with an implementation-phase recommendation.',
      includes: [
        '1-hour discovery call',
        'Process and systems review',
        '3 to 5 prioritised opportunities',
        'Rough ROI and effort for each',
        'Implementation-phase recommendation',
      ],
      cta: 'Book the audit',
      featured: true,
    },
    {
      tag: 'Next step',
      name: '30/60-Day Implementation Sprint',
      price: 'From R48,000',
      cadence: 'Fixed scope, 30 days. 60-day sprint from R90,000',
      description:
        'Builds the top one or two items from your audit inside your Microsoft 365 tenant. Scope and price are fixed before work starts, so there are no open-ended invoices.',
      includes: ['Fixed scope from the audit', 'Design and build in your tenant', 'User training', 'Documentation', '30-day support window'],
      cta: 'Discuss a sprint',
      featured: false,
    },
    {
      tag: 'Ongoing',
      name: 'Retainer and Governance Support',
      price: 'R8.5k to R30k',
      cadence: 'Per month, 10 to 40 reserved hours',
      description:
        'Monthly hours for optimisation, governance, training and ongoing AI and automation work. Outside a retainer: support R700/h, build R900/h, specialist R1,150/h.',
      includes: ['Reserved monthly hours', 'Priority response', 'Microsoft 365 and Power Platform governance', 'Iterative builds', 'Monthly review'],
      cta: 'Lock in capacity',
      featured: false,
    },
  ];

  const packages = [
    { name: 'Power Automate workflow', price: 'From R12,000', note: 'One process, up to 5 steps' },
    { name: 'M365 tenant setup and hardening', price: 'From R18,000', note: 'Up to 25 users, POPIA basics' },
    { name: 'Custom MCP server', price: 'From R28,000', note: 'One system, documented' },
    { name: 'AI agent', price: 'From R32,000', note: 'Grounded in your tenant data' },
    { name: 'Power App', price: 'From R38,000', note: 'One core process' },
    { name: 'SharePoint document management', price: 'From R45,000', note: 'Up to 50 users, with training' },
    { name: 'SharePoint intranet', price: 'From R75,000', note: 'News, department sites, governance' },
    { name: 'EDRMS and records design', price: 'From R120,000', note: 'File plan, retention, migration plan' },
  ];

  const capabilities = [
    {
      group: 'Microsoft',
      icon: Layers,
      items: ['Power Automate', 'Power Apps', 'Copilot Studio', 'Power BI', 'Power Pages', 'Dataverse', 'Microsoft 365', 'SharePoint Online', 'Azure'],
    },
    {
      group: 'Web & Mobile',
      icon: Smartphone,
      items: ['React', 'React Native', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      group: 'AI & Automation',
      icon: Cpu,
      items: ['LLM integration', 'MCP servers', 'n8n workflows', 'JotForm pipelines', 'Custom agents'],
    },
    {
      group: 'Integration',
      icon: Zap,
      items: ['REST & GraphQL', 'SOAP / legacy', 'Postman tooling', 'MiX Telematics', 'Sage Cloud', 'Keyloop'],
    },
  ];

  // Dates follow the email record (Nov 2026 review), not recollection.
  const experience = [
    { period: 'Apr 2025 – Nov 2025', role: 'SharePoint & RPA Developer', org: 'Goscor Group · contract' },
    { period: 'Jun 2018 – Nov 2020', role: 'SharePoint Developer & Administrator, promoted to SharePoint Administrator', org: 'Motus Holdings Limited' },
    { period: 'Jun 2012 – 2016', role: 'Web & Database Developer · Montpellier, France', org: 'CNRS / CEFE research centre · via Khemo IT Solutions' },
    { period: 'Jul 2008 – Dec 2011', role: 'Web Developer', org: 'SANBI' },
    { period: '2006 – 2007', role: 'Web Developer · CIE and SADCMET websites', org: 'CSIR / NMISA metrology team · via Khemo' },
    { period: '2006 – now', role: 'Co-founder & consultant', org: 'Khemo IT Solutions CC (registered 2008) · private, public and international clients' },
  ];

  // The long-form story for the About section. Public-safe: no family or contract details.
  const story = [
    {
      period: '2006 – 2007',
      place: 'Pretoria · Vienna',
      title: 'A standards body, a visa and a flight',
      text:
        'Fresh from a Damelin diploma, I started Khemo with Phillip Malele and joined the metrology team at the CSIR, which became NMISA. I built the website for SADCMET, the SADC measurement network, and the new site for the CIE, the International Commission on Illumination. In 2007 the CIE flew me to Vienna to deploy it at their Central Bureau. The visa came through the morning before the flight.',
    },
    {
      period: '2008 – 2011',
      place: 'Cape Town',
      title: 'Biodiversity data at SANBI',
      text:
        'As web developer at the South African National Biodiversity Institute, most of the work was data. One job merged five museum collections, 224,872 specimen records, into a single database behind the national SABIF portal.',
    },
    {
      period: '2012 – 2016',
      place: 'Montpellier, France',
      title: 'A research lab, in two languages',
      text:
        'At CNRS, in the CEFE ecology lab, I migrated the lab’s website from Joomla 1.5 to 2.5. There was no upgrade path between those versions: new install, new database structure, four departments and sixteen research units moved across. Then I built the full English version alongside the French. I also built the FarmLand research database and redesigned ABORI, a site on Aboriginal ecotourism around the world. I learned French along the way, to B2.',
    },
    {
      period: '2018 – 2020',
      place: 'Johannesburg',
      title: 'Microsoft 365 at Motus scale',
      text:
        'At Motus Holdings I started as SharePoint Developer & Administrator and was promoted to SharePoint Administrator, on a Microsoft 365 and SharePoint Online rollout for more than 5,000 users.',
    },
    {
      period: '2025',
      place: 'Chloorkop',
      title: 'Automation and RPA at Goscor Group',
      text:
        'As SharePoint and RPA developer I digitised HR recruitment for a group of about 961 people: four JotForm pipelines feeding SharePoint, plus rollouts across divisions.',
    },
    {
      period: '2026',
      place: 'Benoni',
      title: 'Flatela, and building in public',
      text:
        'Flatela (Pty) Ltd now carries new work: Power Platform, Microsoft 365 and AI automation for businesses that want admin to run itself. Khemo is still going, and on Qwezzy on Tech I show the work as I go.',
    },
  ];

  const stats = [
    { num: '20', label: 'Years building, since 2006' },
    { num: '5,000+', label: 'Users on the Motus Microsoft 365 rollout' },
    { num: '961', label: 'People served at Goscor' },
    { num: 'R4,500', label: 'Quick-Win Audit entry' },
  ];

  const methodology = [
    {
      step: '01',
      title: 'Diagnostic & ROI Audit',
      desc: 'We start with a surgical look at your current operations. I identify the 3–5 highest-leverage automation opportunities and provide an ROI roadmap.',
      duration: '1 Week',
    },
    {
      step: '02',
      title: 'Solution Architecture',
      desc: 'I map out the M365 tenant configuration, security protocols, and AI integration paths. This ensures the solution is scalable and compliant.',
      duration: '2-3 Weeks',
    },
    {
      step: '03',
      title: 'Surgical Implementation',
      desc: 'Solutions are built within your environment. No downtime, no data leaks — just professional software deployed into production.',
      duration: 'Varies',
    },
    {
      step: '04',
      title: 'Governance & Handover',
      desc: 'Training your team and signing off on documentation. I ensure your staff are empowered to own the system once it is live.',
      duration: 'Ongoing',
    },
  ];

  const proof = [
    {
      org: 'Motus Holdings Limited',
      period: '2018 – 2020',
      line: 'Organisation-wide Microsoft 365 rollout for 5,000+ users, with SharePoint Online as the document layer and governance on top.',
    },
    {
      org: 'SANBI',
      period: '2008 — 2011',
      line: 'SABIF web portal, server infrastructure and GBIF stakeholder integrations.',
    },
    {
      org: 'Goscor Group',
      period: 'Apr – Nov 2025 · contract',
      line: 'Automated HR recruitment pipelines and RPA across a ~961-person group.',
    },
    {
      org: 'USAASA',
      period: '2025',
      line: 'Power Automate HR onboarding workflow, scoped and accepted for a state agency.',
    },
    {
      org: 'Telkom / BCX',
      period: 'Contract',
      line: 'Independent Microsoft and web work delivered through a national systems integrator.',
    },
    {
      org: 'CIE, CNRS and NMISA',
      period: '2006 — 2016 · International',
      line: 'The CIE website, deployed on site in Vienna in 2007; the SADCMET site for the SADC metrology network; a Joomla 1.5 to 2.5 migration and full English build of the CEFE lab site in Montpellier.',
    },
    {
      org: 'Khemo IT Solutions CC',
      period: 'Co-founded 2008',
      line: 'Consulting vehicle for international and enterprise integration work, including webMethods for Wesbank via Software AG.',
    },
    {
      org: 'Flatela (Pty) Ltd',
      period: 'Vehicle for new work',
      line: '2026/291183/07 · B-BBEE Level 1 EME · CSD MAAA1734821 · Benoni.',
    },
  ];

  const trustClients = [
    { name: 'Motus', color: '#0033A0', font: 'sans-serif', weight: '800' },
    { name: 'SANBI', color: '#2E7D32', font: 'sans-serif', weight: '700' },
    { name: 'Goscor Group', color: '#E31E24', font: 'sans-serif', weight: '800' },
    { name: 'USAASA', color: '#005A32', font: 'serif', weight: '700' },
    { name: 'Kusasa Cleaning', color: '#00A4E4', font: 'sans-serif', weight: '600' },
    { name: 'Grandeur Listings', color: '#D4AF37', font: 'serif', weight: '400' },
  ];

  return { projects, services, packages, capabilities, experience, story, stats, methodology, proof, trustClients };
}
