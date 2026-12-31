export type Offer = {
  slug: string;
  title: string;
  subtitle: string;
  url: string;
  logo: string;
  code?: string;
  sponsored?: boolean;
};

export const offers: Offer[] = [
  {
    slug: "hostinger",
    title: "Hostinger VPS: up to 20% off",
    subtitle: "Use code WAYPHANTOMME",
    url: "https://www.hostinger.com/id?REFERRALCODE=WAYPHANTOMME",
    logo: "/logos/hostinger.svg",
    code: "WAYPHANTOMME",
    sponsored: true,
  },
  {
    slug: "yapp",
    title: "Book a strategy session",
    subtitle: "Paid 1:1 consult · limited slots",
    url: "https://yapp.ink/wayphantomme",
    logo: "/logos/yapp.png",
  },
];
