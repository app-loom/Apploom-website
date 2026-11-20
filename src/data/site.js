export const company = {
  name: 'Apploom Technologies',
  legalName: 'Apploom Technologies Private Limited',
  tagline: 'Applied AI Engineering',
  url: 'https://apploomtech.com',
  email: 'info@apploomtech.com',
  phones: ['+91 97876 23574', '+91 96599 94737', '+91 89250 45113'],
  addressLines: [
    '1st Floor, Vetri E-Square, New Bus Stand Road,',
    'AVP Azhagammal Nagar, Thanjavur,',
    'Tamil Nadu – 613005, India',
  ],
  mapUrl: 'https://maps.app.goo.gl/8SCgGE37SviazNJt7',
  social: [
    { label: 'Instagram', handle: '@Apploom_Tech', href: 'https://www.instagram.com/apploom_tech', icon: 'lucide:instagram' },
    { label: 'LinkedIn', handle: 'Apploom Tech', href: 'https://www.linkedin.com/company/apploom-tech', icon: 'lucide:linkedin' },
  ],
  summary:
    'Apploom Technologies Private Limited is a technology company focused on Applied AI Engineering, custom software development and digital product innovation.',
};

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];

export const clients = [
  { logo: 'logo1.png', alt: 'Red and blue interlocking figures' },
  { logo: 'logo2.png', alt: 'Two Rings' },
  { logo: 'logo3.png', alt: 'Royal Enfield' },
  { logo: 'logo4.png', alt: 'Equitas Small Finance Bank' },
  { logo: 'logo5.png', alt: 'St. Xavier ITI' },
  { logo: 'logo6.png', alt: 'St. John de Britto College of Education' },
  { logo: 'logo7.png', alt: 'Gold SN monogram' },
  { logo: 'logo8.png', alt: 'TherMite Educare' },
  { logo: 'logo9.png', alt: 'ChelChris Infotech' },
  { logo: 'logo10.png', alt: 'Annai Vailankanni Arts and Science College' },
  { logo: 'logo11.png', alt: 'Tamil Nadu Billiards & Snooker Association' },
  { logo: 'logo12.png', alt: 'House in an open box emblem' },
  { logo: 'logo13.png', alt: 'Regional Grand Lodge of Southern India' },
];

export const recognitions = [
  { name: 'Startup India', detail: 'DPIIT Recognised Startup', icon: 'lucide:rocket' },
  { name: 'StartupTN', detail: 'Tamil Nadu startup ecosystem', icon: 'lucide:landmark' },
  { name: 'MSME', detail: 'Registered Enterprise', icon: 'lucide:badge-check' },
];

export const services = [
  {
    slug: 'ai-agents',
    imageAlt: 'An engineer approving a step in an AI agent workflow shown on a large monitor',
    icon: 'lucide:bot',
    title: 'AI Agents & Agentic AI Development',
    tagline: 'Intelligent Agents. Autonomous Workflows.',
    short: 'Build intelligent agents that automate workflows, process information and support business operations.',
    description:
      'We develop AI agents that understand business context, interact with systems and execute defined workflows with appropriate human oversight.',
    capabilities: [
      'Custom AI agent development',
      'Multi-agent workflow architecture',
      'Business process automation',
      'Retrieval-augmented generation (RAG)',
      'Tool and API integrations',
      'AI-powered conversational assistants',
      'Human-in-the-loop workflows',
    ],
  },
  {
    slug: 'custom-llm-slm',
    imageAlt: 'An engineer reviewing a language-model fine-tuning dashboard with training and evaluation charts',
    icon: 'lucide:brain-circuit',
    title: 'Custom LLM & SLM Development',
    tagline: 'Language Models Engineered for Your Domain.',
    short: 'Develop specialised language models aligned with your domain, data and business requirements.',
    description:
      'We develop and adapt language models to support specialised business use cases, domain-specific knowledge and organisational requirements.',
    capabilities: [
      'Custom LLM and SLM development',
      'Domain-specific model adaptation',
      'Fine-tuning and evaluation',
      'RAG-based knowledge systems',
      'Private knowledge assistants',
      'Model deployment and optimisation',
    ],
  },
  {
    slug: 'document-processing',
    imageAlt: 'An engineer reviewing a scanned handwritten form beside the fields extracted from it',
    icon: 'lucide:scan-text',
    title: 'Intelligent Document Processing',
    tagline: 'Transform Documents into Structured Intelligence.',
    short: 'Convert complex documents, scanned records and handwritten information into structured digital data.',
    description:
      'We build AI-powered document processing systems that extract, classify and organise information from digital, scanned and handwritten records.',
    capabilities: [
      'OCR and intelligent data extraction',
      'Handwriting recognition',
      'Document classification',
      'Information segregation',
      'Historical record digitisation',
      'Automated validation and processing',
    ],
  },
  {
    slug: 'enterprise-software',
    imageAlt: 'An engineer working on an enterprise dashboard with inventory, attendance and records panels',
    icon: 'lucide:building-2',
    title: 'Custom Software & Enterprise Solutions',
    tagline: 'Software Built Around Your Operations.',
    short: 'Build ERP, CRM, LMS and domain-specific platforms that simplify business operations.',
    description:
      'We develop custom enterprise platforms that connect departments, streamline workflows and improve operational visibility.',
    capabilities: [
      'ERP development',
      'CRM platforms',
      'Education management systems',
      'Healthcare operations software',
      'Construction management platforms',
      'Inventory and workforce management',
      'Workflow automation',
    ],
  },
  {
    slug: 'web-mobile',
    imageAlt: 'An engineer holding a phone that shows the same application as the monitor in front of him',
    icon: 'lucide:monitor-smartphone',
    title: 'Web & Mobile Application Development',
    tagline: 'Digital Experiences Across Every Platform.',
    short: 'Develop scalable web, Android and iOS applications designed around user and business needs.',
    description: 'We build user-focused applications for businesses, institutions and digital product companies.',
    capabilities: [
      'Web application development',
      'Android application development',
      'iOS application development',
      'Cross-platform applications',
      'Backend and API development',
      'Application maintenance and enhancement',
    ],
  },
  {
    slug: 'saas-product',
    imageAlt: 'An engineer working on a SaaS dashboard with analytics, subscription plans and customer accounts',
    icon: 'lucide:layers',
    title: 'SaaS & Digital Product Engineering',
    tagline: 'From Product Concept to Scalable Platform.',
    short: 'Transform product ideas into scalable, secure and commercially viable software platforms.',
    description:
      'We help organisations transform ideas into market-ready digital products with scalable architectures.',
    capabilities: [
      'SaaS architecture and development',
      'Multi-tenant applications',
      'Subscription and billing systems',
      'Admin and analytics dashboards',
      'Product prototyping',
      'Cloud-ready application development',
    ],
  },
  {
    slug: 'system-integration',
    imageAlt: 'An engineer viewing a map of business systems connected through a central hub',
    icon: 'lucide:network',
    title: 'System Integration & Digital Transformation',
    tagline: 'Connected Systems. Smarter Operations.',
    short: 'Connect systems, modernise workflows and integrate intelligent technology into existing operations.',
    description:
      'We help organisations integrate technology into existing business environments and modernise their operational workflows.',
    capabilities: [
      'API development and integration',
      'Third-party system integration',
      'Legacy application modernisation',
      'Cloud migration and integration',
      'Data workflow automation',
      'Enterprise system connectivity',
    ],
  },
];

export const deliverySteps = [
  { name: 'Understand', text: 'Study the business challenge and requirements.' },
  { name: 'Architect', text: 'Define the solution and technical architecture.' },
  { name: 'Engineer', text: 'Develop and integrate the solution.' },
  { name: 'Validate', text: 'Test functionality, performance and reliability.' },
  { name: 'Deploy', text: 'Release the solution into the target environment.' },
  { name: 'Evolve', text: 'Maintain, optimise and enhance the solution.' },
];

export const challenges = [
  'Staff re-enter the same information across forms and applications.',
  'Handwritten records and scanned documents are difficult to search.',
  'Teams reconcile data by hand because their systems do not connect.',
  'Managers wait for reports to see where work has stalled.',
  'Existing software struggles to keep up as transaction volumes grow.',
];

export const outcomes = [
  { value: '~97%', label: 'extraction performance on the drawings evaluated in the Siemens proof of concept' },
  { from: '3–5 days', value: '~35 min', label: 'estimated time per Siemens drawing in the proof of concept, including technical review' },
  { value: '400+', label: 'employees supported by the INSONS onboarding and time-tracking platform' },
  { value: '200+', label: 'properties and shops covered by the rental management platform' },
  { from: '₹2 lakh', value: '₹8 lakh+', label: 'monthly revenue reported by OXI Gifts before and after implementation' },
];

export const industries = [
  { name: 'Education & EdTech', icon: 'lucide:graduation-cap' },
  { name: 'Healthcare & Medical Institutions', icon: 'lucide:stethoscope' },
  { name: 'Agriculture & Research', icon: 'lucide:sprout' },
  { name: 'Engineering & Manufacturing', icon: 'lucide:factory' },
  { name: 'Construction & Infrastructure', icon: 'lucide:hard-hat' },
  { name: 'Retail & E-commerce', icon: 'lucide:shopping-bag' },
  { name: 'Workforce & Enterprise Operations', icon: 'lucide:users' },
  { name: 'Property & Asset Management', icon: 'lucide:building' },
];

export const products = [
  {
    slug: 'ai-lms',
    name: 'AI LMS',
    icon: 'lucide:graduation-cap',
    description:
      'An AI-powered learning management platform that supports learning, assessment and performance tracking.',
  },
  {
    slug: 'salesforce-ai',
    name: 'Salesforce AI',
    icon: 'lucide:cloud',
    description: 'AI-powered solutions built for Salesforce environments.',
  },
  {
    slug: 'two-rings',
    name: 'Two Rings',
    icon: 'lucide:heart-handshake',
    description:
      'A digital matrimony platform designed to connect individuals and support profile discovery and membership-based services.',
  },
  {
    slug: 'apploom-pos',
    name: 'Apploom POS',
    icon: 'lucide:receipt',
    description:
      'A point-of-sale solution designed to support billing and business operations across retail environments.',
    features: [
      'Billing and invoicing',
      'Product and inventory management',
      'Sales tracking',
      'Customer management',
      'Business reports',
      'POS hardware integration',
    ],
  },
];

export const caseStudies = [
  {
    slug: 'siemens',
    client: 'Siemens',
    title: 'Engineering Drawing Intelligence',
    industry: 'Engineering & Manufacturing',
    status: 'Proof of Concept (PoC)',
    featured: true,
    summary: 'A proof of concept that reads engineering drawings and prepares CAD files for an engineer to review, rather than redraw by hand.',
    challenge:
      'The client holds an estimated 80,000–1,00,000 engineering drawings, both hand-drawn and digitally generated. Each one went through manual data extraction, interpretation, verification and redrawing, taking about 3–5 days per drawing and limiting scale to available manpower.',
    solution:
      'An AI-powered CAD drawing extraction and reconstruction system. The client supplies drawings as PDFs; the system reads them, rebuilds the drawing and produces a file in one mutually agreed Siemens-compatible import format, which the engineering team opens directly in their own Siemens CAD environment.',
    how: [
      'Reads scanned and digitally generated PDF drawings using computer vision, OCR and specialised small language models (SLMs)',
      'Extracts electrical harness and wiring data, component identification and connectivity, Bill of Materials, symbols, annotations, dimensions and drawing references',
      'Reconstructs the drawing and generates an import-ready output file',
      'Keeps a technical reviewer in the loop to check the extracted data and the generated drawing',
    ],
    impact:
      'Engineering teams no longer redraw each drawing by hand: they import the generated file, inspect it and validate it inside the system they already use.',
    impactPoints: [
      'Approximately 97% extraction performance on the evaluated dataset, against about 35–40% for existing AI tools.',
      'Processing falls from 3–5 days to about 5 minutes automated plus about 30 minutes of technical validation, roughly 35 minutes in total.',
      'Built for batch processing, so throughput is no longer limited by a specialised team working drawing by drawing.',
      'Human verification stays in the workflow, keeping engineering sign-off with the client.',
    ],
    note: 'Figures come from the evaluated proof of concept and will be validated in PoC and production-scale testing. Extraction performance may vary with drawing quality, resolution, annotations and format consistency. This is not a production performance guarantee.',
  },
  {
    slug: 'aira-bot',
    client: 'AIRA BOT',
    title: 'AI Agriculture Advisory',
    industry: 'Agriculture & Research',
    status: 'User Acceptance Testing (UAT)',
    featured: true,
    summary: 'A conversational assistant, now in user testing, that helps farmers find answers in agricultural reference material.',
    challenge:
      'Farmers and agricultural stakeholders need intelligent, accessible guidance, but specialised agricultural knowledge is hard to reach and rarely available in a conversational form.',
    solution:
      'An AI-powered agriculture assistance platform built with a PhD researcher from Punjab Agricultural University. Users ask questions in a chat interface and get context-aware answers drawn from agricultural knowledge sources. The project was presented through a pitch deck at a university innovation event and secured ₹4 lakh in Central Government grant funding for initial development.',
    how: [
      'Conversational agricultural guidance through an AI chatbot',
      'Retrieval-augmented generation (RAG) that pulls relevant information from agricultural knowledge sources',
      'Third-party LLM integration to understand queries and generate responses',
      'Information on farming practices, crops and agricultural activities',
      'Scalable architecture designed for future expansion',
    ],
    impact:
      'Moved the idea from a university pitch to a working application now in User Acceptance Testing, validating functionality, user experience and response quality.',
    impactPoints: [
      'Gives the project a practical base without the cost of training an independent foundation model, using existing LLM services with RAG.',
      'Roadmap: complete UAT and release, then build a specialised agriculture-focused SLM or LLM and knowledge base to reduce reliance on third-party providers.',
      'Long-term vision: crop selection, soil health, irrigation, pest and disease advisory, weather-informed recommendations, harvest planning, market prices and farm management in one ecosystem.',
    ],
    note: 'Funding: ₹4 lakh Central Government grant. Apploom plans to showcase AIRA BOT at the next innovation event in March.',
  },
  {
    slug: 'niepmd',
    client: 'NIEPMD',
    title: 'Historical Patient Record Digitisation',
    industry: 'Healthcare & Institutional Records',
    featured: true,
    summary: 'Handwritten patient records from 2001 to 2015 became searchable digital records linked to individual patient IDs.',
    challenge:
      'A national institute with a college and hospital held a large archive of handwritten patient records from 2001 to 2015 that had to be digitised into its management software ecosystem.',
    solution:
      'AI agents that take a complete uploaded record, digitise and segregate its contents, create a unique patient ID and store the extracted data in structured digital form.',
    how: [
      'Upload a complete handwritten record',
      'AI reads and digitises the handwriting',
      'Contents are segregated into structured fields',
      'A unique patient ID is created and the data is stored digitally',
    ],
    impact:
      'Handwritten records from 2001–2015 became structured, searchable patient information inside the institute’s software.',
    impactPoints: [
      'Records are segregated and linked by a unique patient ID instead of being handled as paper files.',
      'Manual record handling is no longer needed to find or use historical patient information.',
    ],
  },
  {
    slug: 'svnirtar',
    client: 'SVNIRTAR',
    title: 'Historical Patient Record Digitisation',
    industry: 'Healthcare & Institutional Records',
    challenge:
      'A national institute with a college and hospital held a large archive of handwritten patient records from 2001 to 2015 that had to be digitised into its management software ecosystem.',
    solution:
      'AI agents that take a complete uploaded record, digitise and segregate its contents, create a unique patient ID and store the extracted data in structured digital form.',
    how: [
      'Upload a complete handwritten record',
      'AI digitises and segregates the contents',
      'A unique patient ID is created',
      'Extracted data is stored in structured digital form',
    ],
    impact:
      'Historical handwritten records from 2001–2015 were digitised and made available as structured patient information within the management software.',
    impactPoints: [
      'Reduced dependency on manual record handling.',
      'Patient data now lives inside the institute’s management software in structured form.',
    ],
  },
  {
    slug: 'insons',
    client: 'INSONS Singapore',
    title: 'Workforce Onboarding & Time Tracking',
    industry: 'Workforce & Enterprise Operations',
    featured: true,
    summary: 'A mobile workflow connects identity documents, attendance and handwritten timesheets for a workforce of more than 400.',
    challenge:
      'INSONS is an engineering and automation company that executes construction sites and deploys manpower to other companies. With 400+ employees it struggled with slow onboarding, workforce management and tracking of working hours.',
    solution:
      'An AI agent and mobile application that reads documents, records attendance and tracks working hours with minimal manual typing.',
    how: [
      'Reads an uploaded resume and passport and creates a single employee ID with all individual details',
      'Records location-based attendance in the app',
      'Reads handwritten timesheets to tally working hours',
      'Predicts backlogs and alerts the team',
      'Tracks visa, passport and other document expiry dates and notifies both employee and employer automatically',
    ],
    impact: 'Onboarding is automated: data entry from resumes and passports is replaced by document reading.',
    impactPoints: [
      'One unified employee ID connects each person’s records, attendance and documents.',
      'Attendance and handwritten timesheets feed one working-hour calculation, with backlog alerts for the team.',
      'Automatic expiry notifications replace manual tracking across 400+ employees.',
    ],
  },
  {
    slug: 'medtech-career',
    client: 'MedTech Career',
    title: 'Education Management & Assessment',
    industry: 'Education & Medical Coding',
    featured: true,
    summary: 'Trainers manage question papers, assessments and certificates in one place and can see where a student needs support.',
    challenge:
      'MedTech Career is an education company focused on medical coding training and career guidance. It found it hard to track staff, set question papers, evaluate answers and monitor student performance.',
    solution: 'An education management and AI assessment platform with one dashboard for management.',
    how: [
      'AI question bank that sets questions automatically',
      'Automatic evaluation of student answers',
      'Student performance monitoring with insight into why a student is lagging',
      'Auto-generated certificates with class of pass such as First Class, Distinction and Second Class',
      'One management dashboard for all details and performance',
    ],
    impact: 'Question setting and answer evaluation are automated, removing manual effort from assessments.',
    impactPoints: [
      'Learning gaps are identified per student, not only scores.',
      'Certificates are generated automatically.',
      'Management sees staff, students and performance in one place.',
    ],
  },
  {
    slug: 'oxi-gifts',
    client: 'OXI Gifts',
    title: 'Lead & Order Management',
    industry: 'Retail & E-commerce',
    featured: true,
    summary: 'Sales staff receive enquiries from social ads in one place, review requirements gathered by an AI assistant and confirm orders themselves.',
    challenge:
      'OXI Gifts is a return gift company. Poor tracking of leads, orders and processes caused a big gap in sales conversion.',
    solution: 'A custom AI-powered operations and lead management tool with human-controlled sales workflows.',
    how: [
      'Leads from social media ads flow into one portal and are passed to the sales team',
      'An AI assistant chats naturally with each customer and gathers their requirements',
      'The sales team can take over in human mode to chat, call and confirm orders',
      'Every employee has work notes and status tracking',
    ],
    impact: 'All leads sit in one portal instead of being tracked separately.',
    impactPoints: [
      'The AI assistant answers and collects requirements immediately, so the team starts from a qualified lead.',
      'Humans take over to confirm orders, keeping the sales conversion in people’s hands.',
      'Work notes and status tracking make every employee’s progress visible.',
    ],
    note: 'Reported outcome: monthly revenue grew from about ₹2 lakh (until April) to ₹8 lakh+ after implementation. This is a reported business outcome, not an independently verified causal result.',
  },
  {
    slug: 'idhaya-college',
    client: 'Idhaya Engineering College for Women',
    title: 'College ERP',
    industry: 'Education',
    challenge:
      'The college evaluated many market products, found them cluttered and wanted an in-house system without those problems.',
    solution: 'A user-friendly, working college management system built around the college’s own needs.',
    how: [
      'Mostly drag-and-drop workflows with little manual work',
      'Voice-based marks entry',
      'Student and staff administration and academic workflow management',
      'AI training for the college’s students, who now help improve the ERP under Apploom’s guidance',
    ],
    impact:
      'Replaced the limits of generic market products with a platform shaped around the college’s own processes.',
    impactPoints: [
      'Staff do less typing: drag-and-drop and voice entry replace manual work.',
      'The college’s students are trained in AI and help improve the ERP, so the system keeps evolving.',
    ],
  },
  {
    slug: 'dawoodiya-trust',
    client: 'Dawoodiya Trust & Other Trusts',
    title: 'Property Management',
    industry: 'Property & Asset Management',
    challenge:
      'Three trusts manage 200+ properties and shops, and rent collection depended on trusted employees visiting in person.',
    solution:
      'A digital property and rental management platform covering onboarding, collection, reminders and accounts.',
    how: [
      'Simplifies tenant onboarding and rent collection',
      'Sends reminders to both admin and tenants',
      'Voice commands such as “send bill to tenant” send the bill automatically on WhatsApp',
      'Easy filing and tracking of the trust’s income and expenses',
    ],
    impact: 'Rent management across 200+ properties is digital and no longer needs in-person collection visits.',
    impactPoints: [
      'Automated reminders reach admin and tenants.',
      'Billing runs through voice commands on WhatsApp.',
      'Income and expenses are tracked in one place.',
    ],
  },
];

/*
 * The quotes below are the sample wording from the content draft, not approved client statements.
 * The site only renders entries with `approved: true`, so nothing here is published until each
 * quote is confirmed by the client and given a real name and designation.
 */
export const testimonials = [
  {
    approved: false,
    quote:
      'Assessments that used to take our staff hours are now set and evaluated automatically, and we can see exactly where each student is struggling.',
    name: '',
    role: 'Director',
    organisation: 'MedTech Career',
  },
  {
    approved: false,
    quote:
      'Onboarding is much faster now. Documents are read for us, attendance is tracked in the app and we are alerted before passports and visas expire.',
    name: '',
    role: 'Operations Head',
    organisation: 'INSONS, Singapore',
  },
  {
    approved: false,
    quote:
      'All our leads now come into one place, the AI assistant gathers each customer’s requirements, and our team steps in to confirm the order.',
    name: '',
    role: 'Founder',
    organisation: 'OXI Gifts',
  },
  {
    approved: false,
    quote:
      'After trying several market products, we wanted something simple. The ERP fits our college, and entering marks by voice saves our staff a lot of time.',
    name: '',
    role: 'Administrator',
    organisation: 'Idhaya Engineering College for Women',
  },
  {
    approved: false,
    quote:
      'We no longer depend on people visiting every property to collect rent. Reminders and bills go out on WhatsApp, and our accounts are in one place.',
    name: '',
    role: 'Trustee',
    organisation: 'Dawoodiya Trust',
  },
];

export const values = [
  { name: 'Innovation', text: 'Continuously exploring better ways to solve complex problems.', icon: 'lucide:lightbulb' },
  { name: 'Engineering Excellence', text: 'Building reliable and scalable technology.', icon: 'lucide:drafting-compass' },
  { name: 'Integrity', text: 'Maintaining transparency and accountability.', icon: 'lucide:shield-check' },
  { name: 'Customer Focus', text: 'Understanding business needs before engineering solutions.', icon: 'lucide:handshake' },
  { name: 'Human Intelligence', text: 'Keeping human judgement and decision-making central to technology.', icon: 'lucide:brain' },
];

export const capabilities = [
  'Applied AI and Agentic AI',
  'Custom LLM and SLM engineering',
  'Intelligent document processing',
  'Enterprise application development',
  'Web and mobile engineering',
  'SaaS product architecture',
  'Cloud infrastructure and integration',
  'Business process automation',
];

export const jobListingFields = [
  'Job title',
  'Department',
  'Employment type',
  'Work location',
  'Experience required',
  'Required skills',
  'Key responsibilities',
  'Application deadline',
];

/*
 * Add an object here to publish a vacancy on the Careers page, for example:
 * {
 *   title: 'AI Engineer',
 *   department: 'Engineering',
 *   type: 'Full-time',
 *   location: 'Thanjavur',
 *   experience: '2+ years',
 *   skills: ['Python', 'LLM application development'],
 *   responsibilities: ['Build and evaluate AI agents'],
 *   deadline: '31 January 2027',
 * }
 */
export const openings = [];
