export const samples = [
  {
    id: 'customers',
    icon: 'people',
    title: 'Find My Next Customers',
    description: 'I’ll find 5 potential customers for your business.',
    deliverable: 'Five researched prospects, relevant contact details where publicly available, and why each could be a good fit.',
    body: "Hi Nate,\n\nI'd love to try your free customer lead sample!\n\nBusiness name:\nWebsite (if applicable):\nMy ideal customers:\n\nThanks!",
  },
  {
    id: 'automation',
    icon: 'workflow',
    title: 'Find My Automation Opportunities',
    description: 'Discover 3 ways to save time using AI and automation.',
    deliverable: 'Three practical automation ideas tailored to your business and how you work.',
    body: "Hi Nate,\n\nI'd love to see how AI and automation could help my business.\n\nBusiness name:\nWebsite (if applicable):\nA little about what we do:\n\nThanks!",
  },
  {
    id: 'competitors',
    icon: 'chart',
    title: 'Analyze My Competitors',
    description: 'Find out what your competitors are doing and where you could stand out.',
    deliverable: 'Research on three relevant competitors and practical ways to differentiate or grow.',
    body: "Hi Nate,\n\nI'd love to see your free competitor analysis.\n\nBusiness name:\nWebsite (if applicable):\nIndustry or service area:\n\nThanks!",
  },
] as const

export const consultation = {
  subject: 'Free Business Consultation',
  body: "Hi Nate,\n\nI'd love to schedule a free consultation to discuss my business and how AI or automation might help.\n\nBusiness name:\nA little about my business:\nWhat I'd like help with:\n\nThanks!",
}

export const caseStudies = [
  {
    id: 'good-life-tallow',
    icon: 'chart',
    category: 'E-Commerce & Business Intelligence',
    title: 'Good Life Tallow',
    summary: 'I co-founded this Nebraska skincare and tallow products business. I built tools to make it easier to see how the business is doing and where to look for wholesale opportunities.',
    features: [
      'A live dashboard that combines Shopify sales with Meta advertising data to track revenue, orders, and ad performance.',
      'Automated wholesale prospect research and personalized email drafts.',
      'Recurring business reports and AI-assisted analysis.',
    ],
  },
  {
    id: 'cleaning-business',
    icon: 'people',
    category: 'Customer Acquisition & Outreach Automation',
    title: 'Cleaning Business',
    summary: 'This Nebraska cleaning business is looking to grow its commercial and post-construction work. I built a system that cuts down on manual prospect research.',
    features: [
      'Research for commercial prospects and home builders, organized by city and business category.',
      'Personalized cold email drafts in an approval queue.',
      'Tracking for outreach and follow-ups.',
    ],
    ongoing: 'Ongoing work centers on reviewing new prospects and deciding which opportunities to pursue.',
  },
] as const

export const services = [
  {
    id: 'customer-acquisition',
    icon: 'people',
    title: 'Customer Acquisition',
    summary: 'Find the right businesses to contact and keep track of your next steps.',
    features: ['Targeted lead research', 'Personalized email outreach', 'Competitor research', 'Follow-up workflows'],
  },
  {
    id: 'business-automation',
    icon: 'workflow',
    title: 'AI & Business Automation',
    summary: 'Spend less time moving information, sending routine emails, and pulling reports.',
    features: ['Repetitive task automation', 'Customized AI workflows', 'Email marketing automation', 'Automated business reporting'],
  },
  {
    id: 'custom-software',
    icon: 'chart',
    title: 'Custom Software & Dashboards',
    summary: 'Get tools built for the way you work and see the numbers that matter in one place.',
    features: ['Business performance dashboards', 'Internal business tools', 'Custom web applications', 'Software and API integrations'],
  },
  {
    id: 'digital-growth',
    icon: 'app',
    title: 'Website & Digital Growth',
    summary: 'Make it easier for customers to find your business and take the next step online.',
    features: ['Website improvements', 'SEO and AI search visibility', 'Customer experience improvements', 'Digital workflow optimization'],
  },
] as const

export const questions = [
  ['Do you work with businesses outside Nebraska?', 'Yes. I serve Omaha and the rest of Nebraska and work remotely with businesses elsewhere.'],
  ['Can you work with the tools I already use?', 'I review your setup first. Where your tools support a suitable integration or export, I can build around them. I can also help your team learn tools like ChatGPT.'],
  ['How much does a project cost?', 'The sample and initial 20-minute consultation are free. I scope and quote any paid work individually based on the tools, implementation, and support you need.'],
  ['How do you handle business data and approvals?', 'I review what information the workflow needs and who should have access. I use limited permissions, secure credential storage, and human review where errors could affect your customers or decisions.'],
] as const
