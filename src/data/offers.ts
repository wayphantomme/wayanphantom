export type Offer = {
  title: string;
  subtitle: string;
  url: string;
  badge?: string;
  code?: string;
};

// Add real offer links here when the owner sends them.
// Leave this array empty until then. Do not invent URLs or codes.
//
// Example shape only:
// {
//   title: "Offer title",
//   subtitle: "Short supporting line",
//   url: "https://example.com/replace-with-real-link",
//   badge: "Optional badge",
//   code: "OPTIONALCODE",
// },
export const offers: Offer[] = [];
