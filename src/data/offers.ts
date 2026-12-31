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
    title: "Hostinger VPS: diskon s/d 20%",
    subtitle: "Pakai kode WAYPHANTOMME",
    url: "https://www.hostinger.com/id?REFERRALCODE=WAYPHANTOMME",
    logo: "/logos/hostinger.svg",
    code: "WAYPHANTOMME",
    sponsored: true,
  },
  {
    slug: "yapp",
    title: "Konsultasi 1:1",
    subtitle: "Sesi strategi berbayar · slot terbatas",
    url: "https://yapp.ink/wayphantomme",
    logo: "/logos/yapp.png",
  },
];
