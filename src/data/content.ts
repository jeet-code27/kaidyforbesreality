// All site copy lives here so sections stay presentation-only.

export const SITE = {
  name: "Kaidy Forbes Realty",
  agent: "Kaidy Forbes",
  title: "REALTOR®",
  brokerage: "Keller Williams Elite",
  phone: "857-287-7265",
  phoneHref: "tel:+18572877265",
  smsHref: "sms:+18572877265",
  email: "kaidyforbes36@gmail.com",
  homeBase: "Taunton, MA",
  office: {
    name: "Keller Williams Elite",
    street: "25 Messenger Street, 2nd Floor",
    city: "Plainville, MA 02762",
  },
  url: "https://kaidyforbesrealty.com",
}

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Listings", href: "#listings" },
  { name: "Services", href: "#services" },
  { name: "Investors", href: "#investors" },
  { name: "Contact", href: "#contact" },
]

export const HERO = {
  badge: "REALTOR® · Keller Williams Elite · Massachusetts",
  greeting: "Hi, I'm Kaidy Forbes.",
  h1: "Buy, sell, rent & invest",
  h1Accent: "across Massachusetts.",
  body: "I'm licensed to sell real estate across Massachusetts, working out of Taunton with Keller Williams Elite. I list homes, help buyers find the right one, place tenants in rentals, and bring investors income-producing properties like my current Boston multifamily at a 9% cap rate.",
  ctaPrimary: { label: "See My Listings", href: "#listings" },
  ctaSecondary: { label: "Get In Touch", href: "#contact" },
  intents: [
    { label: "Buy", cta: "Find My Home", interest: "Buy a home", message: "I'm looking to buy a home in {area}." },
    { label: "Sell", cta: "Value My Home", interest: "Sell my home", message: "I'm thinking about selling my home in {area}." },
    { label: "Rent", cta: "See Rentals", interest: "Rent a home", message: "I'm looking for a rental in {area}." },
    { label: "Invest", cta: "Show Me Deals", interest: "Invest in property", message: "I'm looking for investment property in {area}." },
  ],
  areas: ["Anywhere in Massachusetts", "Boston", "Dorchester", "Taunton", "Plainville", "Bristol County"],
}

export const MARQUEE = [
  "Home Buying",
  "Listing & Selling",
  "Rentals",
  "Multifamily",
  "Investment Property",
  "First-Time Buyers",
  "Statewide MA",
]

export const HIGHLIGHTS = [
  { value: "Statewide", label: "Licensed across Massachusetts", color: "gold" },
  { value: "KW Elite", label: "Keller Williams brokerage", color: "pink" },
  { value: "Taunton", label: "Home base, Bristol County", color: "mint" },
  { value: "Sales + Rentals", label: "Listings and tenant placement", color: "sun" },
] as const

export const ABOUT = {
  label: "About Kaidy",
  heading: "Real estate advice you can",
  headingAccent: "act on",
  body: [
    "I work with first-time buyers, families moving up, landlords and investors from Taunton to Boston and everywhere in between.",
    "Every client gets straight numbers: what a home is worth, what it will rent for, and what it will cost to carry.",
  ],
  quote: "Invest smarter in Boston real estate.",
  specialties: ["Buyer Representation", "Listing Strategy", "Multifamily", "Rentals", "Cap Rate & Cash Flow"],
}

export const FEATURED_LISTING = {
  tag: "For Sale · Investment",
  address: "116 Lucerne St",
  city: "Boston, MA 02124",
  neighborhood: "Dorchester",
  price: "$1,475,000",
  mls: "73595786",
  headline: "Turnkey investment opportunity",
  image: "/images/116-lucerne-st-boston.jpg",
  flyer: "/images/116-lucerne-st-flyer.webp",
  stats: [
    { value: "15", label: "Rooms", icon: "house" },
    { value: "9", label: "Bedrooms", icon: "bed" },
    { value: "6", label: "Bathrooms", icon: "bath" },
    { value: "9%", label: "Cap Rate", icon: "chart" },
  ],
  features: [
    "Strong income-producing property",
    "Fully renovated and well maintained",
    "Lead paint certificate",
    "Great cash flow at a 9% cap rate",
    "Prime Boston location",
  ],
}

export const RENTAL = {
  tag: "For Rent",
  title: "3-Bedroom Rental",
  price: "$3,800",
  period: "/ month",
  stats: [
    { value: "3", label: "Bedrooms", icon: "bed" },
    { value: "2", label: "Bathrooms", icon: "bath" },
  ],
  amenities: [
    { label: "Dishwasher", icon: "sparkles" },
    { label: "Off-street parking", icon: "car" },
    { label: "Refrigerator", icon: "fridge" },
    { label: "Oven & stove", icon: "stove" },
  ],
  utilities: [
    { label: "Water", who: "Landlord pays", icon: "water" },
    { label: "Heat", who: "Tenant pays", icon: "flame" },
    { label: "Electricity", who: "Tenant pays", icon: "zap" },
  ],
}

export const SERVICES = [
  {
    n: "01",
    title: "Buy a Home",
    body: "Pre-approval guidance, on- and off-market search, showings, offer strategy and negotiation through closing.",
    icon: "search",
  },
  {
    n: "02",
    title: "Sell Your Home",
    body: "A pricing plan based on recent sales, listing photos and video, MLS exposure through Keller Williams, and offer review.",
    icon: "house",
  },
  {
    n: "03",
    title: "Invest in Multifamily",
    body: "Income properties with real numbers: rent rolls, cap rate, cash flow and lead paint compliance checked up front.",
    icon: "building",
  },
  {
    n: "04",
    title: "Rent a Home",
    body: "Apartment and house rentals with help on applications, move-in costs and lease terms.",
    icon: "key",
  },
  {
    n: "05",
    title: "Lease Your Property",
    body: "For landlords: rent pricing, marketing the unit, showings and tenant screening.",
    icon: "clipboard",
  },
  {
    n: "06",
    title: "Free Home Valuation",
    body: "Find out what your home could sell or rent for today, with comparable sales from your street.",
    icon: "calculator",
  },
] as const

export const INVESTORS = {
  label: "For Investors",
  heading: "Invest smarter in",
  headingAccent: "Boston real estate",
  body: "Looking to expand your portfolio or buy your first multifamily? I'll walk you through the income, the expenses and the upside before you make an offer.",
  cta: "Join My Investor List",
  steps: [
    { title: "Consult", body: "Your budget, timeline and goals: home, rental income or long-term hold." },
    { title: "Run the Numbers", body: "Comparable sales, rents, cap rate and monthly cash flow on every property you consider." },
    { title: "Tour", body: "Private showings, video walk-throughs for out-of-town buyers." },
    { title: "Negotiate", body: "Offer terms, inspections and contingencies handled for you." },
    { title: "Close", body: "Coordination with your lender, attorney and inspector until you get the keys." },
  ],
}

export const AREAS = {
  heading: "Serving buyers and sellers across",
  headingAccent: "Massachusetts",
  towns: ["Taunton", "Boston", "Dorchester", "Plainville", "Bristol County", "Statewide MA"],
}

export const VALUATION = {
  heading: "What's your home worth today?",
  body: "Get a free, no-obligation valuation based on recent sales near you. Thinking of renting it out instead? I'll price that too.",
  cta: "Get My Free Valuation",
}

export const CONTACT = {
  label: "Contact",
  heading: "Ready to make your",
  headingAccent: "move?",
  body: "Tell me what you're looking for and I'll get back to you within one business day. Your first consultation is free.",
  interests: [
    "Buy a home",
    "Sell my home",
    "Invest in property",
    "Rent a home",
    "Lease my property",
    "Get a home valuation",
  ],
  note: "Free consultation. No obligation.",
}

export const FOOTER = {
  disclaimer: "Each Keller Williams office is independently owned and operated. Equal Housing Opportunity.",
}
