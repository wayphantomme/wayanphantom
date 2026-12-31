export type Offer = {
  slug: string;
  title: string;
  subtitle: string;
  url: string;
  badge?: string;
  code?: string;
  sponsored?: boolean;
};

export const offers: Offer[] = [
  {
    slug: "hostinger",
    title: "Hostinger VPS: up to 20% off",
    subtitle: "Self-host n8n and AI agents. Use my code at checkout.",
    url: "https://www.hostinger.com/id?REFERRALCODE=WAYPHANTOMME",
    code: "WAYPHANTOMME",
    badge: "Promo code",
    sponsored: true,
  },
  {
    slug: "yapp",
    title: "Book a strategy session",
    subtitle: "Paid 1:1 consult on what to automate in your business. Limited slots.",
    url: "https://yapp.ink/wayphantomme",
    badge: "Yapp",
  },
];
