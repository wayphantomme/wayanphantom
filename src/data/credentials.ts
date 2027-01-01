const cld = (path: string, transform: string) =>
  `https://res.cloudinary.com/dwsapeq3m/image/upload/${transform}/${path}`;

const image = (path: string) => cld(path, "f_auto,q_auto,w_320");
const pdfPreview = (path: string) => cld(path, "f_auto,q_auto,w_320,pg_1");

export type HomeCredential = {
  name: string;
  issuer: string;
  href: string;
  image: string;
};

export const homeCredentials: HomeCredential[] = [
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
    image: image("v1796044024/ai-agent-builder.1_kw9pml.png"),
  },
  {
    name: "Zapier Engineer, Build AI Systems",
    issuer: "Zapier",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: pdfPreview(
      "v1796044019/certificate-Wayan-Phantom-Megaditha-04-Engineer--Build-AI-systems-_acmi7i.pdf",
    ),
  },
  {
    name: "Prompt Design in Agent Platform",
    issuer: "Google Cloud",
    href: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1796610272/certificates/google-prompt-design-agent-platform.png",
    image: image("v1796610272/certificates/google-prompt-design-agent-platform.png"),
  },
];
