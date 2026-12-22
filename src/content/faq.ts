import type { FaqGroup } from "./types";

export const faqDescription =
  "Answers to common questions about ordering from Maisonelle, personalizing Moments gifts, our beauty products, delivery and returns.";

export const faqGroups: FaqGroup[] = [
  {
    title: "Ordering",
    items: [
      {
        question: "How do I place an order?",
        answer:
          "Add products to your cart from Maisonelle Beauty and/or Maisonelle Moments, fill in your details at checkout and press “Send order on WhatsApp”. WhatsApp opens with your full order ready to send. We then confirm everything with you.",
      },
      {
        question: "Can I order beauty products and personalized gifts together?",
        answer:
          "Yes. The cart is shared between both storefronts, so everything is sent in one single WhatsApp order.",
      },
      {
        question: "Do I need an account?",
        answer: "No account is needed. Your cart and wishlist are saved in your browser.",
      },
      {
        question: "How do I pay?",
        answer:
          "Payment is arranged on WhatsApp when we confirm your order — usually cash on delivery. A deposit may be requested for personalized items.",
      },
    ],
  },
  {
    title: "Personalization (Moments)",
    items: [
      {
        question: "What can I personalize?",
        answer:
          "Each Moments product lists its options: names, dates, initials, colours, messages and more. You see a summary of your personalization before adding it to your cart.",
      },
      {
        question: "Can I change my personalization after adding it to the cart?",
        answer:
          "Yes. In your cart, use “Edit personalization” on the item. Once your order is confirmed on WhatsApp, contact us quickly if you need a change.",
      },
      {
        question: "How long does a handmade creation take?",
        answer:
          "Usually 3 to 10 working days depending on the piece, plus delivery. Each product page shows its typical lead time.",
      },
    ],
  },
  {
    title: "Products (Beauty)",
    items: [
      {
        question: "Are your beauty products authentic?",
        answer: "Yes. We source every product directly from the brand or its official distributor.",
      },
      {
        question: "How do I choose the right product for my skin?",
        answer:
          "Each product page lists ingredients and how to use it. You can also message us on WhatsApp for personal advice.",
      },
    ],
  },
  {
    title: "Delivery",
    items: [
      {
        question: "Where do you deliver?",
        answer:
          "We deliver across Tunisia. Greater Tunis usually takes 1–2 working days, other governorates 2–4 working days.",
      },
      {
        question: "How much is delivery?",
        answer: "Delivery fees depend on your city and are confirmed on WhatsApp before shipping.",
      },
    ],
  },
  {
    title: "Returns",
    items: [
      {
        question: "Can I return a product?",
        answer:
          "Unopened beauty products can be returned within 7 days of delivery. Personalized items are made for you and are generally non-returnable, unless they arrive damaged or different from the confirmed details.",
      },
    ],
  },
];
