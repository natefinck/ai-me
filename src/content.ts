export const services = [
  {
    id: 'workflow-automation',
    icon: 'workflow',
    title: 'AI Workflow Automation',
    summary: 'Connect the tools you already use and take routine administrative work off your list.',
    details: 'I map how work moves through your business and automate the parts that are repetitive and predictable. That can include moving information between tools, organizing incoming data, gathering research, or preparing recurring reports.',
    example: 'Turn new website inquiries into organized records and send your team a summary for follow-up.',
  },
  {
    id: 'email-marketing',
    icon: 'mail',
    title: 'Email Marketing & Lead Generation',
    summary: 'Find promising prospects and make outreach and follow-ups easier to manage.',
    details: 'I build workflows that identify potential customers or partners, research relevant business details, and draft personalized messages. I can connect those steps to your email or CRM tools so you can track replies and follow-ups, with human approval before sending where appropriate.',
    example: 'Build a shortlist of retail partners and review personalized introductions before anyone receives an email.',
  },
  {
    id: 'custom-applications',
    icon: 'app',
    title: 'Custom AI Applications',
    summary: 'Get a web app or internal tool built around the way your business works.',
    details: 'I develop custom web applications and internal tools for specific business needs. I can also integrate AI into software you already use, such as adding document search, extracting details from intake forms, or helping staff draft responses.',
    example: 'Give your team a quoting tool that pulls customer details and prepares a draft for review.',
  },
  {
    id: 'dashboards',
    icon: 'chart',
    title: 'Business Intelligence & Dashboards',
    summary: 'Bring sales, marketing, and operations into one view you can use to make decisions.',
    details: 'I connect the tools that hold your business data and build dashboards around the metrics you actually use. Automated reports can surface changes, and AI-generated summaries can give you a starting point for investigating them.',
    example: 'See online sales and ad performance together and receive a weekly summary linked to the underlying figures.',
  },
  {
    id: 'agents',
    icon: 'agent',
    title: 'AI Agents & Assistants',
    summary: 'Set up an assistant to handle recurring research, monitoring, or reporting.',
    details: 'I configure AI assistants to perform defined tasks on a schedule or when you ask. An assistant can monitor relevant information, gather research, summarize updates, and hand work back to your team at agreed review points.',
    example: 'Monitor public bid listings and send a shortlist of opportunities that match the work your team does.',
  },
  {
    id: 'consulting-training',
    icon: 'training',
    title: 'AI Consulting & Training',
    summary: 'Get help choosing tools, training your team, and deciding where AI will fit.',
    details: 'I help you identify promising use cases, compare tools, and make an implementation plan that fits your budget and team. I offer hands-on training for tools such as ChatGPT, along with ongoing technical assistance as your needs change.',
    example: 'Start with a working session on one recurring task, then leave with a repeatable workflow your team can try.',
  },
] as const

export const industries = [
  ['Retail stores & boutiques', 'Summarize product feedback and prepare inventory review notes.'],
  ['E-commerce businesses', 'Combine store and advertising data in a weekly performance report.'],
  ['Cleaning companies', 'Organize commercial quote requests by service needs and follow-up date.'],
  ['Contractors & home services', 'Gather job details from incoming requests and prepare draft estimates.'],
  ['Real estate professionals', 'Turn listing notes into draft descriptions and client updates for review.'],
  ['Professional services', 'Sort intake requests and compile meeting notes into action items.'],
  ['Local manufacturers', 'Summarize production logs and flag recurring issues for supervisors.'],
  ['Independent business owners', 'Pull invoices, open tasks, and follow-ups into a weekly checklist.'],
] as const

export const solutions = [
  {
    id: 'ecommerce-dashboard',
    icon: 'chart',
    category: 'Sales & reporting',
    title: 'E-commerce Analytics Dashboard',
    summary: 'A custom dashboard that brings Shopify sales, advertising performance, and automated reporting into one place.',
    problem: 'Sales and advertising platforms each tell part of the story. Pulling numbers together manually makes weekly reporting harder to keep up with.',
    workflow: ['Connect Shopify sales and advertising data.', 'Organize performance metrics in a shared dashboard.', 'Generate recurring reports and AI summaries for review.'],
    outcome: 'A business owner can see what changed, open the underlying figures, and decide where to look next.',
  },
  {
    id: 'wholesale-outreach',
    icon: 'mail',
    category: 'Research & outreach',
    title: 'Automated Wholesale Outreach',
    summary: 'An AI-assisted workflow that finds potential retail partners, drafts personal introductions, and tracks communication.',
    problem: 'Finding wholesale partners involves researching stores, making sure they’re a fit, and keeping track of who has already been contacted.',
    workflow: ['Identify retail businesses that fit the wholesale criteria.', 'Research each business and prepare a personalized email draft.', 'Review outreach and track communication and follow-ups.'],
    outcome: 'Each prospect has a research record, an outreach draft, and a place to track what happens next.',
  },
  {
    id: 'commercial-leads',
    icon: 'workflow',
    category: 'Business development',
    title: 'Commercial Lead Generation',
    summary: 'A workflow that identifies commercial opportunities for service businesses and organizes potential customer outreach.',
    problem: 'Service businesses need a way to gather opportunities and decide which ones are worth a conversation.',
    workflow: ['Define the target area and types of businesses or opportunities.', 'Collect and organize relevant public business information.', 'Review the shortlist and record outreach status.'],
    outcome: 'A team can review a single list of opportunities and see which ones need follow-up.',
  },
] as const

export const process = [
  ['Discover', 'We talk through your business, what takes up your time, and where you’d like things to work better.'],
  ['Plan', 'I outline practical options that fit your needs and budget, with a clear scope before work starts.'],
  ['Implement', 'I build, configure, and integrate the solution with your existing tools and team.'],
  ['Support', 'I provide guidance, maintenance, and improvements as needed.'],
] as const

export const questions = [
  ['Where should a small business start with AI?', 'Start with one task your team repeats often, such as assembling a weekly report or sorting incoming inquiries. I can help you decide whether AI, a simpler automation, or a change in the workflow is the right fit.'],
  ['Can you work with the software we already use?', 'Yes, where your tools support a suitable integration or export. I review your current setup first and recommend an approach that works with it.'],
  ['Do you offer AI consulting in Omaha and elsewhere in Nebraska?', 'Yes. I serve small businesses in Omaha and throughout Nebraska, and I work remotely with businesses outside the state.'],
  ['Can you train my team to use ChatGPT?', 'Yes. I offer practical ChatGPT training based on the work your team does, including how to write useful prompts, review outputs, and decide what information is appropriate to share.'],
  ['How are projects priced?', 'I scope and quote each project individually. The cost depends on the tools involved, the work needed, and the level of support you want. We discuss those details before implementation.'],
  ['How do you handle business data and access?', 'I discuss which information a workflow needs, where it is processed, and who should have access. I use limited permissions, secure credential storage, and human review where mistakes could affect customers or business decisions.'],
  ['Can you support the solution after launch?', 'Yes. We can scope ongoing help with troubleshooting, tool changes, team training, or improvements as your workflow evolves.'],
] as const
