export const site = {
  name: "Wayan Phantom Megaditha",
  title: "Wayan Phantom Megaditha · AI Automation Specialist",
  description:
    "AI Automation Specialist in Bali. I build AI workflows with Claude, AI agents, n8n, Make, and Zapier that save founders and small teams hours.",
  url: "https://wayanphantom.pages.dev/",
  jobTitle: "AI Automation Specialist",
  workUrl: "https://wayanphantom.vercel.app/work",
  websiteUrl: "https://wayanphantom.vercel.app",
  speakingUrl: "https://wayanphantom.vercel.app/blog?category=speaking",
  n8nCreatorUrl: "https://n8n.io/creators/wayphantomme/",
  linkedinUrl: "https://www.linkedin.com/in/wayphantomme/",
  githubUrl: "https://github.com/wayphantomme",
  instagramUrl: "https://www.instagram.com/wayphantomme/",
  youtubeUrl: "https://www.youtube.com/@wayphantomme",
  devtoUrl: "https://dev.to/wayphantomme",
} as const;

export const sameAs = [
  site.websiteUrl,
  site.linkedinUrl,
  site.n8nCreatorUrl,
  site.githubUrl,
  site.instagramUrl,
  site.youtubeUrl,
  site.devtoUrl,
];

export const faqs = [
  {
    question: "Which tools do you use?",
    answer:
      "I use the simplest tool that fits the job. That is often Claude, AI agents, n8n, Make, or Zapier.",
  },
  {
    question: "Do I need n8n?",
    answer:
      "Not always. If another tool is a better fit for your team, I will use that instead.",
  },
  {
    question: "Can you work remotely?",
    answer:
      "Yes. I work remotely with teams in Singapore and worldwide.",
  },
  {
    question: "How do we start?",
    answer:
      "Send a message on LinkedIn, or book a call on the main site.",
  },
] as const;

export const templates = [
  {
    id: "20797",
    title: "Create monday.com tasks from Fireflies transcripts",
    href: "https://n8n.io/workflows/20797-create-mondaycom-tasks-from-fireflies-transcripts-with-gemini-and-slack/",
  },
  {
    id: "20866",
    title: "Score and route GoHighLevel leads",
    href: "https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/",
  },
  {
    id: "21040",
    title: "Send daily executive briefings",
    href: "https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/",
  },
  {
    id: "24534",
    title: "Monitor WhatsApp sales SLAs",
    href: "https://n8n.io/workflows/24534-monitor-whatsapp-sales-slas-and-escalate-chats-with-gemini-and-postgres/",
  },
  {
    id: "24752",
    title: "Verify WhatsApp payment receipts",
    href: "https://n8n.io/workflows/24752-verify-whatsapp-payment-receipts-with-gemini-and-google-sheets/",
  },
  {
    id: "24772",
    title: "Audit freight carrier invoices",
    href: "https://n8n.io/workflows/24772-audit-freight-carrier-invoices-against-rate-cards-with-gemini-and-google-sheets/",
  },
  {
    id: "24773",
    title: "Flag junk Meta lead ad submissions",
    href: "https://n8n.io/workflows/24773-flag-junk-meta-lead-ad-submissions-with-gemini-google-sheets-and-whatsapp/",
  },
  {
    id: "24952",
    title: "Grade device trade-ins and approve buyback offers",
    href: "https://n8n.io/workflows/24952-grade-device-trade-ins-and-approve-buyback-offers-with-gemini-postgres-and-slack/",
  },
] as const;
