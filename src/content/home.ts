export type HomeEvent = {
  title: string;
  date: string;
  place: string;
  action: string;
  href: string;
  badge?: string;
  image?: {
    src: string;
    alt: string;
  };
};

export const home = {
  heroLines: ["Visit,", "Live Well,", "Explore More."],
  heroLede: "A lifestyle inspired by Greystones — people, places, and wellbeing by the sea.",
  heroImage: {
    src: "/home/hero.jpg",
    alt: "A wave cresting toward the Greystones coastline at dusk",
  },
  photoCredit: "Photo by Niall Meehan",
  appCta: "Get your Greystones & Beyond app",
  bookCta: "See what's coming up",
  bookHref: "/events",
  upcoming: {
    title: "Coming Up Next",
    events: [
      {
        title: "Free Festive Pilates & Community Gathering",
        date: "Sun, Dec 06",
        place: "Newtownmountkennedy Community Centre",
        action: "RSVP",
        href: "/events",
      },
      {
        title: "Christmas Market and Celebration at Woodstock House Druids Glen",
        date: "Wed, Dec 09",
        place: "Woodstock House",
        action: "RSVP",
        href: "/events",
      },
      {
        title: "Intro to Greystones Community Rowing",
        date: "Sat, Jan 09",
        place: "Church Road",
        action: "Buy Tickets",
        href: "/events",
      },
      {
        title: "Valentine's Reformer Pilates | Self-Love & Compassion",
        date: "Fri, Feb 12",
        place: "Repower Pilates",
        action: "Buy Tickets",
        href: "/events",
        badge: "Membership Offer",
      },
    ] satisfies readonly HomeEvent[],
  },
  pillars: {
    title: "OUR THREE COMMUNITY PILLARS",
    items: [
      {
        name: "THE GREYSTONES WAY",
        text: "Visit. Explore. Experience.",
        image: "/home/pillar-greystones-way.jpg",
        href: "https://www.thewellnesshubireland.com/_files/ugd/e633ea_cb3dc92609ed45e3aa58097154fecba0.pdf",
        external: true,
      },
      {
        name: "GREYSTONES & BEYOND MAGAZINE",
        text: "Our Community, Our People, Our Lifestyle & More!",
        image: "/home/pillar-magazine.jpg",
        href: "/magazine",
        external: false,
      },
      {
        name: "THE WELLNESS HUB",
        text: "Explore Classes. Practitioners & Experiences.",
        image: "/home/pillar-wellness-hub.jpg",
        href: "/book",
        external: false,
      },
    ],
  },
  join: {
    title: "Ready to be part of something bigger?",
    cta: "Join now",
    href: "/pass",
    body: "Whether you're a practitioner, local business, or simply seeking greater connection and a healthier, happier way of living. Be part of the Greystones Way & Beyond.",
    image: "/home/join.jpg",
  },
  partners: {
    title: "Trusted by local business & partners including",
    items: [
      { name: "Shop Local Love Local", src: "/partners/shop-local.jpg" },
      { name: "Greystones Tidy Towns", src: "/partners/tidy-towns.webp" },
      { name: "AIB", src: "/partners/aib.webp" },
      { name: "SuperValu Charlesland", src: "/partners/supervalu-charlesland.webp" },
      { name: "The Happy Pear", src: "/partners/happy-pear.webp" },
      { name: "Nature's Gold Wholefood Store", src: "/partners/natures-gold.jpg" },
      { name: "RePower", src: "/partners/repower.webp" },
      { name: "McCauley", src: "/partners/mccauley.webp" },
      { name: "Druids Glen Hotel & Golf Resort", src: "/partners/druids-glen.webp" },
      { name: "Whale Theatre Greystones", src: "/partners/whale-theatre.png" },
    ],
  },
  newsletter: {
    title: "Join our newsletter",
    body: "Subscribe today and stay tuned for everything wellness in Greystones.",
    submit: "Submit",
    success: "Thanks for submitting.",
  },
};
