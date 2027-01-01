const cld = (path: string, transform: string) =>
  `https://res.cloudinary.com/dwsapeq3m/image/upload/${transform}/${path}`;

const image = (path: string) => cld(path, "f_auto,q_auto,w_320");
const badgeImage = (path: string) => cld(path, "f_auto,q_auto,w_160");
const pdfPreview = (path: string) => cld(path, "f_auto,q_auto,w_320,pg_1");
const badgePdf = (path: string) => cld(path, "f_auto,q_auto,w_160,pg_1");

export type HomeCredential = {
  name: string;
  issuer: string;
  href: string;
  image: string;
};

export const homeCertificates: HomeCredential[] = [
  {
    name: "Claude Code in action",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/verify/3f1cc8980170a18bdccd31b27112a8fe",
    image: pdfPreview("v1796459088/certificates/claude-claude-code-in-action-certificate.pdf"),
  },
  {
    name: "Claude Code 101",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/verify/f07135d50ef1a7e146a305d6a219b8e7",
    image: pdfPreview("v1796397198/certificates/claude-academy-badge-claude-code-101.pdf"),
  },
  {
    name: "AI Fluency Framework and Foundations",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/verify/69882bba6d075abb604e4c8cb4640a03",
    image: pdfPreview("v1796397203/certificates/claude-academy-badge-ai-fluency.pdf"),
  },
  {
    name: "AI201 Introduction to Agents",
    issuer: "n8n Academy",
    href: "https://learn.n8n.io/certificates/b9f6e2f2bc15417fac262046d86b2557",
    image: image("v1796347391/n8n-academy/ai201-certificate-frompdf.png"),
  },
  {
    name: "Apply AI at Work Pathway Completion",
    issuer: "OpenAI Academy",
    href: "https://oaiacademy.credential.net/a67fac04-a9fb-41b9-b80d-b8333261eff3",
    image: image("v1796786851/certificates/openai-apply-ai-at-work-pathway-certificate.png"),
  },
  {
    name: "Make AI Agent Builder",
    issuer: "Make Academy",
    href: "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile",
    image: image("v1796043787/5ac5a476-aa29-4ce9-a30c-da10600f26f9.png"),
  },
  {
    name: "Zapier Engineer Build AI Systems",
    issuer: "Zapier",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: pdfPreview(
      "v1796044019/certificate-Wayan-Phantom-Megaditha-04-Engineer--Build-AI-systems-_acmi7i.pdf",
    ),
  },
];

export const homeBadges: HomeCredential[] = [
  {
    name: "Introduction to evals",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/badges/683f50e3-3bb7-404e-a1bd-fadf23389850",
    image: badgePdf("v1796459088/certificates/claude-introduction-to-evals-certificate.pdf"),
  },
  {
    name: "Tool use with the Messages API",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/badges/592c282a-f43e-41b6-8ad7-0bbb43968f9a",
    image: badgePdf("v1796459088/certificates/claude-tool-use-with-the-messages-api-certificate.pdf"),
  },
  {
    name: "Claude Code in action",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/badges/830ee0f7-25a7-4127-9361-c3af0cb41f57",
    image: badgePdf("v1796459088/certificates/claude-claude-code-in-action-certificate.pdf"),
  },
  {
    name: "AI capabilities and limitations",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/badges/dd6d0cb2-e768-4029-9c61-5936cc8ae8e9",
    image: badgePdf("v1796545367/certificates/claude-ai-capabilities-and-limitations-certificate.pdf"),
  },
  {
    name: "Building effective human-agent teams",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/badges/d3d773b5-f61f-4888-bd1d-ad50b5293ff9",
    image: badgePdf("v1796545367/certificates/claude-building-effective-human-agent-teams-certificate.pdf"),
  },
  {
    name: "AI Fluency for builders",
    issuer: "Claude Academy",
    href: "https://academy.claude.com/badges/67497b8b-5e43-4f36-96b8-ad711cfc16f8",
    image: badgePdf("v1796545367/certificates/claude-ai-fluency-for-builders-certificate.pdf"),
  },
  {
    name: "QS101 n8n Quickstart",
    issuer: "n8n Academy",
    href: "https://badges.n8n.io/c0725488-8b91-4fea-8866-b758da575351",
    image: badgeImage("v1796347388/n8n-academy/n8n-quickstart-certificate-frompdf.png"),
  },
  {
    name: "N8N101 Essentials",
    issuer: "n8n Academy",
    href: "https://badges.n8n.io/f751d3b7-1c2c-4cfe-9359-f8c5d5d02adf",
    image: badgeImage("v1796347389/n8n-academy/n8n101-certificate-frompdf.png"),
  },
  {
    name: "N8N102 Integrations",
    issuer: "n8n Academy",
    href: "https://badges.n8n.io/1fc1686c-a6bb-45b9-a39a-8cf16cdc4d4b",
    image: badgeImage("v1796347389/n8n-academy/n8n102-certificate-frompdf.png"),
  },
  {
    name: "N8N103 In Practice",
    issuer: "n8n Academy",
    href: "https://badges.n8n.io/8946e457-c1f8-4550-aefe-ddc8ad106cfb",
    image: badgeImage("v1796347390/n8n-academy/n8n103-certificate-frompdf.png"),
  },
  {
    name: "Make AI Agent Builder",
    issuer: "Make Academy",
    href: "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile",
    image: badgeImage("v1796044024/ai-agent-builder.1_kw9pml.png"),
  },
  {
    name: "AI Foundations",
    issuer: "OpenAI Academy",
    href: "https://oaiacademy.credential.net/e053bf1e-a7fc-4b74-9226-fa47449ad886",
    image: badgeImage("v1796725033/certificates/openai-ai-foundations-badge.png"),
  },
  {
    name: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    href: "https://oaiacademy.credential.net/5fd0b60c-19f8-432e-85ec-af06b189f104",
    image: badgeImage("v1796725040/certificates/openai-applied-ai-foundations-badge.png"),
  },
  {
    name: "Agents and Workflows",
    issuer: "OpenAI Academy",
    href: "https://oaiacademy.credential.net/2765d084-6596-40bb-8a66-1a9485ccffde",
    image: badgeImage("v1796725040/certificates/openai-agents-and-workflows-badge.png"),
  },
  {
    name: "Prompt Design in Agent Platform",
    issuer: "Google Cloud",
    href: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1796610272/certificates/google-prompt-design-agent-platform.png",
    image: badgeImage("v1796610272/certificates/google-prompt-design-agent-platform.png"),
  },
];
