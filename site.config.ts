// EXAMPLE DATA — a fictional interior design studio, so the site is never empty. Replace it with your own
// business: name, services, prices, work, reviews, questions. Tell your agent what you do — AGENTS.md says how.
// Set `example: false` when the texts are yours: `example: true` keeps the site out of search engines.
// What the site SAYS lives here; how it LOOKS is style.json. Schema: lib/site-core/schema.ts.
import type { SiteConfigInput } from "@/lib/site-core/schema";

const art = (src: string, alt: string) => ({ src, alt, origin: "generated" as const, width: 1200, height: 900 });

export const siteConfig: SiteConfigInput = {
  example: true,
  business: {
    name: "Lightline Interiors",
    whatWeDo: "Interior design for apartments and houses, from the floor plan to the day you move in",
    logo: null,
    city: "Austin",
    cityPhrase: "in Austin",
    serviceArea: "Austin and nearby towns",
    address: { street: "100 Example Street, Suite 10", city: "Austin", region: "TX", postalCode: "78701" },
    phone: "+1 512 555 0100",
    email: "hello@example.com",
    hours: [
      { days: "Mon–Fri", time: "10:00–19:00" },
      { days: "Sat", time: "11:00–16:00" },
    ],
    messengers: [{ kind: "whatsapp", value: "+15125550100" }],
    platforms: [
      { id: "instagram", url: "https://instagram.com/lightline_example" },
      { id: "google-maps", url: "https://maps.google.com/?q=Lightline+Interiors+example" },
    ],
    rating: { source: "google", value: 4.9, count: 127 },
    stats: [
      { value: "12 years", label: "designing interiors in Austin" },
      { value: "340", label: "projects handed over" },
      { value: "85%", label: "of clients come by recommendation" },
      { value: "3 weeks", label: "to a floor plan and a concept" },
    ],
  },
  locale: { country: "US", countryConfirmed: true, languages: ["en"], currency: "USD" },
  domain: null,
  leads: { to: ["telegram", "email"], email: "", fields: ["name", "phone", "email", "message"], cta: "Talk about your project" },
  hero: {
    title: "Interior design",
    subtitle: "Calm interiors that are easy to live in. Floor plans, renderings, drawings for the builders and site visits until you move in.",
    image: { src: "/example/hero.svg", alt: "A light living room with a sofa and a floor lamp", origin: "generated", width: 1600, height: 1000 },
  },
  about: {
    title: "About the studio",
    text: "We are a small studio of five people. We run no more than six projects at a time, so every client knows their designer in person.\n\nWe start with how you live: who gets up first, where the laundry dries, where the bike goes. Beauty comes after comfort.",
    image: art("/example/about.svg", "A designer's desk with material samples"),
  },
  offer: { title: "The floor plan is on us", text: "Order a full design project before the end of the month and the floor plan is free.", cta: "Get a floor plan" },
  services: [
    {
      id: "apartment",
      name: "Apartment design project",
      summary: "The full project: floor plan, concept, renderings and working drawings.",
      description: "A project the builders can follow to get exactly what you saw in the renderings. We count the budget for finishes and furniture up front, so there are no surprises.\n\nIt takes 6 to 10 weeks, depending on the size.",
      price: { amount: 30, from: true, unit: "per sq ft" },
      includes: ["Measured plan and 2–3 floor plan options", "Concept and materials", "3D renderings of every room", "Working drawings for the builders", "Finishes and furniture list"],
      image: art("/example/case-1.svg", "A living room in light colours"),
      seo: { query: "Apartment interior design", extraQueries: ["apartment interior design cost", "interior designer for an apartment"] },
    },
    {
      id: "house",
      name: "House interior design",
      summary: "A house interior that takes in the wiring, the lighting and the garden.",
      price: { amount: 27, from: true, unit: "per sq ft" },
      includes: ["Floor plans of every level", "Lighting scenes", "Renderings and drawings"],
      image: art("/example/case-2.svg", "The living room of a house with a wooden floor"),
      seo: { query: "House interior design" },
    },
    {
      id: "floor-plan",
      name: "Floor plan",
      summary: "Two or three floor plans with the furniture in place, in a week.",
      price: { amount: 11, from: true, unit: "per sq ft" },
      includes: ["Measuring on site", "2–3 floor plan options", "Furniture and plumbing in place"],
      seo: { query: "Apartment floor plan design" },
    },
    {
      id: "site-visits",
      name: "Site supervision",
      summary: "We come to the site, answer the builders and make sure it all matches the project.",
      price: { amount: 900, from: true, unit: "a month" },
      includes: ["Up to 4 visits a month", "Answers to the builders within a day", "Work checked stage by stage"],
      seo: { query: "Interior designer site supervision" },
    },
  ],
  portfolio: [
    {
      id: "family-apartment",
      title: "A 840 sq ft apartment for a family with a child",
      summary: "Three rooms and a walk-in closet out of a two-room flat, without touching the bearing walls.",
      description: "The clients wanted a nursery and a study but did not want to move. We moved the kitchen into the living room, made the old kitchen a study and turned the hall into a walk-in closet.\n\nLight oak, warm white and a little green: an interior that will not get old in five years.",
      images: [art("/example/case-1.svg", "A living room with a green accent"), art("/example/case-3.svg", "A study in the former kitchen")],
      serviceIds: ["apartment", "site-visits"],
      facts: [
        { label: "Size", value: "840 sq ft" },
        { label: "Project time", value: "8 weeks" },
        { label: "Year", value: "2025" },
      ],
    },
    {
      id: "house-by-the-woods",
      title: "A 1,700 sq ft house by the woods",
      summary: "Warm wood, big windows and one kitchen-living room across the whole ground floor.",
      description: "A house for a couple who work from home. The ground floor is one space with the kitchen and a fireplace; upstairs are the bedrooms and two work corners looking at the woods.",
      images: [art("/example/case-2.svg", "A living room with wooden walls")],
      serviceIds: ["house"],
      facts: [
        { label: "Size", value: "1,700 sq ft" },
        { label: "Year", value: "2024" },
      ],
    },
    {
      id: "rental-studio",
      title: "A 350 sq ft studio for rent",
      summary: "A plan and finishes that stand up to tenants and look good in photos.",
      description: "Simple hard-wearing materials, a lot of storage and light that makes a small room feel bigger.",
      images: [art("/example/case-3.svg", "A studio with grey-blue walls")],
      serviceIds: ["apartment", "floor-plan"],
      facts: [{ label: "Size", value: "350 sq ft" }],
    },
    {
      id: "terrace-apartment",
      title: "A 1,300 sq ft apartment with a terrace",
      summary: "A calm palette, a kitchen island and a bedroom that opens onto the terrace.",
      description: "A large apartment for a family of four. The main goal: everyone has a place of their own, and the shared room brings them together in the evening.",
      images: [art("/example/case-4.svg", "A living room in beige tones")],
      serviceIds: ["apartment", "site-visits"],
      facts: [{ label: "Size", value: "1,300 sq ft" }],
    },
  ],
  reviews: [
    { author: "Maria K.", text: "They did the project for our apartment in two months. The builders said drawings like these are a pleasure to work with.", rating: 5, source: "google" },
    { author: "Alex and Dina", text: "What we liked most: they talked with us about how we live, not about trendy colours. Home is very comfortable now.", rating: 5, source: "google" },
    { author: "Irene P.", text: "Site supervision paid for itself: the designer spotted a mistake with the sockets before the tiles went down.", rating: 5, source: "yelp" },
  ],
  faq: [
    { q: "How much does a design project cost?", a: "From $30 per sq ft for the full project. We name the exact price after measuring and talking about the job — it depends on the size and what the project includes." },
    { q: "How long does a project take?", a: "A floor plan takes a week, a full apartment project 6 to 10 weeks." },
    { q: "Do you work outside Austin?", a: "Yes. In Austin and nearby towns we come in person; in other cities we work remotely and visit at the key stages." },
    { q: "Can I order only a floor plan?", a: "Yes, the floor plan is a separate service. If you order the full project later, we take its price off." },
    { q: "What do you need to start?", a: "Leave a request and we agree on a time to measure. If you have a plan of the apartment, have it at hand." },
  ],
  steps: [
    { title: "Meeting and measuring", text: "We come to the site and talk about how you live and what you want to change." },
    { title: "Floor plan and concept", text: "We offer 2–3 floor plans and pick the style, materials and colours." },
    { title: "Renderings and drawings", text: "We show every room in 3D and prepare drawings for the builders." },
    { title: "Site supervision", text: "We watch the building work and answer questions until you move in." },
  ],
  team: [],
  clients: [],
  gallery: [],
  // No classic "contacts" block on the home page: the offer heads the one form in "cta".
  home: ["hero", "services", "portfolio", "stats", "about", "steps", "reviews", "faq", "cta"],
  titles: { cta: "Let's talk about your interior", "cta-text": "Leave your phone number. We call back within a day and agree on a time to measure." },
  seo: {
    home: { query: "Interior design in Austin", description: "Interior design studio in Austin: apartment and house design projects from $30 per sq ft, floor plans and site supervision." },
    services: { query: "Interior designer services" },
    portfolio: { query: "Interior designer portfolio" },
    prices: { query: "Interior design prices" },
    contacts: { query: "Interior design studio contacts" },
  },
};
