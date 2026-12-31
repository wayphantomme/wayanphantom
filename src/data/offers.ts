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
    title: "Diskon Hostinger s/d 20%",
    subtitle: "Kode WAYPHANTOMME",
    url: "https://www.hostinger.com/id?REFERRALCODE=WAYPHANTOMME",
    logo: "/logos/hostinger.svg",
    code: "WAYPHANTOMME",
    sponsored: true,
  },
  {
    slug: "yapp",
    title: "Sesi satu lawan satu",
    subtitle: "Sesi strategi berbayar",
    url: "https://yapp.ink/wayphantomme",
    logo: "/logos/yapp.png",
  },
];
