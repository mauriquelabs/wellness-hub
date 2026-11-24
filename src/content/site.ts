export type NavItem = {
  href: string;
  label: string;
  external?: boolean;
};

export const site = {
  name: "Greystones & Beyond",
  lotus: "/brand/lotus.svg",
  wordmark: "/brand/wordmark.svg",
  lifestyleMark: "/brand/lifestyle.svg",
  lifestyle:
    "A lifestyle inspired by Greystones. People. Places & Wellbeing.",
  organisation: "The Wellness Hub",
  tagline: "Built on Connection. Powered by Community.",
  locale: "Greystones, Co. Wicklow",
  email: "thewellnesshub.ie@gmail.com",
  phone: "085 8509471",
  liveSite: "https://www.thewellnesshubireland.com/",
  appUrl: "https://fitness.wix.app/mobile.apps/OR4cYO6?ref=mam",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/book", label: "Book Here" },
    { href: "/pass", label: "Greystones & Beyond Pass" },
    { href: "/events", label: "Events" },
    { href: "/shop", label: "Shop" },
    { href: "/gift-card", label: "Gift Card" },
    { href: "/magazine", label: "Magazine" },
    { href: "/directory", label: "Directory" },
    { href: "/contact", label: "Contact Us" },
  ] satisfies NavItem[],
};
