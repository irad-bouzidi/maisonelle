import type { Category } from "@/types/product";

const img = (slug: string, name: string) => ({
  src: `/images/categories/${slug}.webp`,
  alt: name,
  width: 800,
  height: 1000,
});

export const categories: Category[] = [
  // Maisonelle Beauty — cosmetic categories
  {
    slug: "skincare",
    businessType: "BEAUTY",
    name: "Skincare",
    description:
      "Cleansers, serums and moisturisers selected for visible results and gentle daily rituals.",
    image: img("skincare", "Skincare bottles on an ivory stone surface"),
    order: 1,
  },
  {
    slug: "makeup",
    businessType: "BEAUTY",
    name: "Makeup",
    description: "Soft-focus complexion, lips and eyes: refined makeup for an effortless finish.",
    image: img("makeup", "Lipsticks and a blush compact"),
    order: 2,
  },
  {
    slug: "haircare",
    businessType: "BEAUTY",
    name: "Haircare",
    description: "Nourishing oils, masks and treatments for healthy, luminous hair.",
    image: img("haircare", "Hair oil bottle with a wooden comb"),
    order: 3,
  },
  {
    slug: "body",
    businessType: "BEAUTY",
    name: "Body",
    description: "Body creams, scrubs and oils that turn everyday care into a moment of calm.",
    image: img("body", "Body cream jar and a linen towel"),
    order: 4,
  },
  {
    slug: "fragrance",
    businessType: "BEAUTY",
    name: "Fragrance",
    description: "Delicate eaux de parfum and mists inspired by Mediterranean flowers.",
    image: img("fragrance", "Glass perfume bottle with jasmine flowers"),
    order: 5,
  },
  {
    slug: "sets",
    businessType: "BEAUTY",
    name: "Gift Sets",
    description: "Curated beauty sets, beautifully boxed and ready to offer.",
    image: img("sets", "A boxed beauty gift set"),
    order: 6,
  },

  // Maisonelle Moments — occasions
  {
    slug: "engagement",
    businessType: "MOMENTS",
    name: "Engagement",
    description:
      "Personalized keepsakes and handmade gifts to celebrate a promise: engraved boxes, trays and ring holders.",
    image: img("engagement", "An engraved engagement keepsake box with roses"),
    order: 1,
  },
  {
    slug: "wedding",
    businessType: "MOMENTS",
    name: "Wedding",
    description:
      "Handcrafted wedding favours, guest books and decor, personalized with your names and date.",
    image: img("wedding", "Wedding favours wrapped in ivory ribbon"),
    order: 2,
  },
  {
    slug: "birthday",
    businessType: "MOMENTS",
    name: "Birthday",
    description:
      "Thoughtful personalized birthday gifts, made by hand to make their day unforgettable.",
    image: img("birthday", "A personalized birthday gift box"),
    order: 3,
  },
  {
    slug: "baby",
    businessType: "MOMENTS",
    name: "Baby & Birth",
    description:
      "Soft, personalized gifts to welcome a new baby and celebrate the first milestones.",
    image: img("baby", "A personalized baby keepsake frame"),
    order: 4,
  },
  {
    slug: "anniversary",
    businessType: "MOMENTS",
    name: "Anniversary",
    description: "Celebrate every year together with handmade, personalized anniversary keepsakes.",
    image: img("anniversary", "An anniversary keepsake with dried flowers"),
    order: 5,
  },
  {
    slug: "eid-ramadan",
    businessType: "MOMENTS",
    name: "Eid & Ramadan",
    description: "Festive handmade gift boxes and decorations to share the joy of Ramadan and Eid.",
    image: img("eid-ramadan", "A festive Eid gift box with lanterns"),
    order: 6,
  },
  {
    slug: "graduation",
    businessType: "MOMENTS",
    name: "Graduation",
    description: "Personalized gifts to honour a graduate's achievement and the next chapter.",
    image: img("graduation", "A personalized graduation keepsake"),
    order: 7,
  },
  {
    slug: "custom",
    businessType: "MOMENTS",
    name: "Custom Creations",
    description:
      "Have an idea in mind? Tell us your story and we will handcraft a one-of-a-kind creation.",
    image: img("custom", "Handmade craft materials on a workbench"),
    order: 8,
  },
];
