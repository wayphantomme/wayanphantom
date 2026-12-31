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
    slug: "higgsfield",
    title: "Higgsfield AI",
    subtitle: "Bikin gambar dan video pakai AI",
    url: "https://higgsfield.ai?fpr=wayphantomme",
    logo: "/logos/higgsfield.png",
    sponsored: true,
  },
  {
    slug: "elevenlabs",
    title: "ElevenLabs",
    subtitle: "Bikin suara AI buat konten",
    url: "https://try.elevenlabs.io/wayphantomme",
    logo: "/logos/elevenlabs.svg",
    sponsored: true,
  },
  {
    slug: "yapp",
    title: "Sesi Coaching 1on1",
    subtitle: "Sesi strategi berbayar",
    url: "https://yapp.ink/wayphantomme",
    logo: "/logos/yapp.png",
  },
  {
    slug: "n8n",
    title: "Template n8n Gratis",
    subtitle: "8 template resmi siap pakai",
    url: "https://n8n.io/creators/wayphantomme/",
    logo: "/logos/n8n.svg",
  },
];
