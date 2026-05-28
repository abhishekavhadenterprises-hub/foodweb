export interface PolicySection {
  title: string;
  id: string;
  content: string;
}

export interface PolicyFAQ {
  question: string;
  answer: string;
}

export interface Policy {
  slug: string;
  title: string;
  lastUpdated: string;
  summary: string[];
  sections: PolicySection[];
  faqs?: PolicyFAQ[];
}

export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    lastUpdated: "May 10, 2026",
    summary: [
      "We collect only essential data needed for delivery and billing.",
      "Your information is never sold to third parties.",
      "You have full control over your account data and preferences."
    ],
    sections: [
      {
        id: "collection",
        title: "1. Information Collection",
        content: "We collect information you provide directly to us, such as when you create an account, place an order, or contact us for support. This includes your name, email, phone number, and delivery address."
      },
      {
        id: "use",
        title: "2. Use of Information",
        content: "We use the information we collect to provide, maintain, and improve our services, such as to process your transactions and send you related information, including confirmations and invoices."
      },
      {
        id: "security",
        title: "3. Data Security",
        content: "We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction."
      }
    ],
    faqs: [
      { question: "How can I delete my data?", answer: "You can request data deletion by emailing us at legal@healthylife.com." }
    ]
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    lastUpdated: "May 10, 2026",
    summary: [
      "Subscriptions can be paused or resumed anytime through the portal.",
      "Payments are due monthly for residential subscriptions.",
      "Delivery times are estimated between 3:30 AM and 9:00 AM."
    ],
    sections: [
      {
        id: "acceptance",
        title: "1. Acceptance of Terms",
        content: "By accessing or using our services, you agree to be bound by these Terms and Conditions and our Privacy Policy."
      },
      {
        id: "subscriptions",
        title: "2. Subscription Terms",
        content: "Subscriptions are billed on a monthly basis. You can pause or cancel your subscription with 24-hour notice before the next delivery cycle."
      },
      {
        id: "quality",
        title: "3. Product Quality",
        content: "Healthy Life guarantees the purity of its products. If you receive a damaged or substandard product, please report it within 4 hours of delivery for a replacement."
      }
    ]
  },
  {
    slug: "shipping-policy",
    title: "Shipping & Delivery Policy",
    lastUpdated: "May 10, 2026",
    summary: [
      "Deliveries happen 365 days a year, including holidays.",
      "Our cold chain ensures products remain at 4°C until your doorstep.",
      "Real-time tracking is available for bulk business orders."
    ],
    sections: [
      {
        id: "schedule",
        title: "1. Delivery Schedule",
        content: "Standard residential deliveries occur between 3:30 AM and 9:00 AM. We aim for 100% on-time delivery every day."
      },
      {
        id: "cold-chain",
        title: "2. Cold Chain Commitment",
        content: "All products are transported in temperature-controlled vehicles to maintain freshness and safety."
      }
    ]
  },
  {
    slug: "cancellation-refund",
    title: "Cancellation & Refund",
    lastUpdated: "May 10, 2026",
    summary: [
      "Cancellations are free if made 24 hours before delivery.",
      "Refunds for damaged products are processed within 48 hours.",
      "Subscription refunds are prorated based on remaining balance."
    ],
    sections: [
      {
        id: "cancellation",
        title: "1. Cancellation Policy",
        content: "Users can cancel their daily orders or entire subscriptions through the app or website. A 24-hour lead time is required for next-day delivery cancellations."
      },
      {
        id: "refunds",
        title: "2. Refund Process",
        content: "In cases of damaged packaging or quality issues, refunds are issued to the original payment method or as wallet credits within 48 business hours."
      }
    ]
  }
];
