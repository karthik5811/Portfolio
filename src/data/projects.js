import forme from "../assets/projects/forme.jpg?inline";
import luxe from "../assets/projects/luxespace.jpg?inline";
import mint from "../assets/projects/mint-dental.jpg?inline";

export default [
  {
    name: "FORME",
    category: "E-commerce",
    url: "#forme",
    image: forme,
    headline: "The fitting room starts with a photo.",
    summary:
      "A shirt looks great on the model. How will it look on you? FORME lets shoppers save a shortlist, explore a virtual try-on and pick a size without losing their place.",
    details: [
      [
        "A shortlist without a sign-up",
        "Shoppers browse 20 shirts priced in rupees and save favourites as guests. They can come back to a linen shirt they liked without searching the catalogue again.",
      ],
      [
        "A closer look before checkout",
        "A shopper selects a shirt and uploads a photo. The demo simulates the result. With an image provider connected, the service combines the shopper’s photo and garment image to generate a personalised preview.",
      ],
      [
        "One shirt, two sizes",
        "The cart keeps each size on its own line, so changing the quantity of a medium leaves the large untouched. Checkout creates a simulated order without collecting payment.",
      ],
    ],
    stack: "React, TypeScript, FastAPI and optional Supabase storage",
  },
  {
    name: "LuxeSpace",
    category: "AI Designer",
    url: "#luxespace",
    image: luxe,
    headline: "A new room, before the first coat of paint.",
    summary:
      "Start with a photo of the room you have. LuxeSpace brings a design preview and a budget estimate together, so the first conversation with a designer starts with a concrete plan.",
    details: [
      [
        "What would this room cost?",
        "Choose a style and finish, then enter the room dimensions. For example, a 15 × 12 ft room gives the estimator 180 square feet to price against the homeowner’s budget.",
      ],
      [
        "The same room, side by side",
        "Drag the divider across the original photo to compare it with a preview. The standard tool adjusts colour. With Gemini connected, homeowners can generate a new design concept and download it for discussion.",
      ],
      [
        "A brief the designer can use",
        "Homeowners can include their estimate with a consultation request. The server recalculates the total before forwarding the brief to Cloudflare D1 or a webhook when configured. Demo mode validates the form without saving personal details.",
      ],
    ],
    stack:
      "Next.js, TypeScript, Sharp and optional Gemini and Cloudflare D1 integrations",
  },
  {
    name: "Mint Dental",
    category: "AI Receptionist",
    url: "#mint-dental",
    image: mint,
    headline: "The front desk, after hours.",
    summary:
      "It’s late, the clinic is closed and tomorrow’s plans have changed. Mint Dental lets visitors ask about opening hours, find a time and move a booking without waiting for a callback.",
    details: [
      [
        "A question before a booking",
        "Visitors can explore the site in English or Spanish and ask Mint AI about clinic hours or services. The receptionist uses prepared answers by default. An optional OpenAI connection handles service questions.",
      ],
      [
        "A calendar on both sides of the desk",
        "Visitors choose an available appointment and can reschedule or cancel it from My visits. Staff use the dashboard to review enquiries, block unavailable days and mark visits complete.",
      ],
      [
        "A reminder before the visit",
        "A scheduled check queues a reminder within 24 hours of a visit. The dashboard previews notifications, with optional email and WhatsApp delivery to test recipients. This fictional clinic demo uses sample data only.",
      ],
    ],
    stack:
      "React, Cloudflare Workers, D1 and optional OpenAI, Resend and WhatsApp integrations",
  },
];
