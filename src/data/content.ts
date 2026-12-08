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
  url: "https://www.kaidyforbesreality.com",
  license: "9630924",
}

export const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Listings", href: "/#listings" },
  { name: "Services", href: "/services" },
  { name: "Home Value", href: "/home-value" },
  { name: "Investors", href: "/#investors" },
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
    slug: "buy",
    title: "Buy a Home",
    body: "Pre-approval guidance, on- and off-market search, showings, offer strategy and negotiation through closing.",
    icon: "search",
  },
  {
    n: "02",
    slug: "sell",
    title: "Sell Your Home",
    body: "A pricing plan based on recent sales, listing photos and video, MLS exposure through Keller Williams, and offer review.",
    icon: "house",
  },
  {
    n: "03",
    slug: "invest",
    title: "Invest in Multifamily",
    body: "Income properties with real numbers: rent rolls, cap rate, cash flow and lead paint compliance checked up front.",
    icon: "building",
  },
  {
    n: "04",
    slug: "rent",
    title: "Rent a Home",
    body: "Apartment and house rentals with help on applications, move-in costs and lease terms.",
    icon: "key",
  },
  {
    n: "05",
    slug: "lease",
    title: "Lease Your Property",
    body: "For landlords: rent pricing, marketing the unit, showings and tenant screening.",
    icon: "clipboard",
  },
  {
    n: "06",
    slug: "value",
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

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export const ABOUT_PAGE = {
  meta: {
    title: "About Kaidy Forbes",
    description:
      "Meet Kaidy Forbes, a Massachusetts REALTOR® with Keller Williams Elite based in Taunton, helping clients buy, sell, rent and invest from Bristol County to Boston.",
  },
  hero: {
    eyebrow: "About Kaidy",
    lead: "Meet",
    accent: "Kaidy Forbes",
    body: "A Massachusetts REALTOR® based in Taunton, helping people buy, sell, rent and invest from Bristol County to Boston.",
  },
  story: {
    label: "My Story",
    heading: "Real estate, explained in",
    headingAccent: "plain numbers.",
    body: [
      "I'm Kaidy Forbes, a licensed REALTOR® with Keller Williams Elite. I work out of Taunton and help clients all over Massachusetts, from first apartments and first homes to multifamily buildings in Boston.",
      "My approach is simple. Before you make a decision, you should know what a home is worth, what it will rent for and what it will really cost to own. I put those numbers in front of you early, so every offer, list price and lease is a choice you understand.",
      "Whether you're buying your first home, selling the one you raised your family in, or adding an income property to your portfolio, you get one point of contact who keeps the process moving.",
    ],
  },
  pillars: [
    {
      icon: "house",
      title: "Local expertise",
      body: "Licensed statewide and based in Taunton, with active work from Bristol County to Dorchester and Boston.",
    },
    {
      icon: "calculator",
      title: "Clear guidance",
      body: "Comparable sales, rent estimates and cost-to-own numbers up front, explained in plain language.",
    },
    {
      icon: "key",
      title: "Real results",
      body: "A plan built around your goals, and a steady hand from the first call to closing day.",
    },
  ],
  clients: {
    label: "Who I Help",
    heading: "From rentals to",
    headingAccent: "investments.",
    body: "Real estate solutions that grow with you.",
    items: [
      { icon: "search", title: "First-time buyers", body: "Pre-approval to keys, with every step explained.", href: "/services#buy" },
      { icon: "house", title: "Home sellers", body: "A pricing plan and marketing that shows your home at its best.", href: "/services#sell" },
      { icon: "building", title: "Investors", body: "Multifamily and income property with the numbers run first.", href: "/services#invest" },
      { icon: "key", title: "Renters", body: "Apartments and houses, with help on applications and leases.", href: "/services#rent" },
      { icon: "clipboard", title: "Landlords", body: "Rent pricing, marketing, showings and tenant screening.", href: "/services#lease" },
      { icon: "calculator", title: "Curious homeowners", body: "A free valuation to see what your home is worth today.", href: "/home-value" },
    ],
  },
  brokerage: {
    label: "My Brokerage",
    heading: "Backed by",
    headingAccent: "Keller Williams Elite.",
    body: [
      "I'm affiliated with Keller Williams Elite in Plainville. That means my listings get full MLS exposure, my clients benefit from a wide professional network, and there's an experienced office behind every transaction.",
      "You still work directly with me, from the first conversation to the closing table.",
    ],
  },
  lifestyle: {
    lead: "More than a home.",
    accent: "A lifestyle you'll love.",
    body: "Tell me where you want to be, and I'll help you find the way there.",
  },
}

/* ------------------------------------------------------------------ */
/* Services page                                                       */
/* ------------------------------------------------------------------ */

export const SERVICES_PAGE = {
  meta: {
    title: "Real Estate Services in Massachusetts",
    description:
      "Buy, sell, rent or invest in Massachusetts with Kaidy Forbes, REALTOR® at Keller Williams Elite. Buyer representation, listing strategy, multifamily investing, rentals, landlord leasing and free home valuations.",
  },
  hero: {
    eyebrow: "Services",
    lead: "Buy, Sell or",
    accent: "Invest",
    tail: "in Massachusetts.",
    body: "Homes, investments and rentals, all in one place.",
    pillars: ["Local expertise.", "Clear guidance.", "Real results."],
  },
  details: [
    {
      slug: "buy",
      n: "01",
      label: "Buy a Home",
      lead: "Your next move",
      accent: "starts here.",
      intro: "Whether it's your first home or your next one, I'll help you set a budget, find the right place and negotiate a deal you feel good about.",
      stepsTitle: "Steps to buying your home",
      steps: [
        { icon: "search", title: "Plan your goals", body: "We talk budget, timing and must-haves, and I connect you with a lender for pre-approval." },
        { icon: "house", title: "Find the right home", body: "On- and off-market search, private showings and video tours, with comparable sales on every home you like." },
        { icon: "key", title: "Close with confidence", body: "Offer strategy, negotiation, inspection and appraisal, coordinated until you have the keys." },
      ],
      includes: [
        "Pre-approval guidance and lender introductions",
        "On- and off-market home search",
        "Private showings and video walk-throughs",
        "Offer strategy and negotiation",
        "Inspection, appraisal and closing coordination",
      ],
      interest: "Buy a home",
      cta: "Start My Home Search",
    },
    {
      slug: "sell",
      n: "02",
      label: "Sell Your Home",
      lead: "Thinking about",
      accent: "selling?",
      intro: "Let's maximize your home's value. You'll get a pricing plan based on real sales nearby, marketing that shows your home at its best, and a clear read on every offer.",
      stepsTitle: "How I sell your home",
      steps: [
        { icon: "calculator", title: "Price it right", body: "A pricing plan built from recent comparable sales on and around your street." },
        { icon: "sparkles", title: "Prepare and market", body: "Prep advice, professional photos and video, and full MLS exposure through Keller Williams." },
        { icon: "clipboard", title: "Negotiate and close", body: "Offer review, terms that protect you, and coordination all the way to closing." },
      ],
      includes: [
        "Comparative market analysis",
        "Pre-listing preparation advice",
        "Professional listing photos and video",
        "MLS and Keller Williams network exposure",
        "Offer review and negotiation",
      ],
      interest: "Sell my home",
      cta: "Plan My Sale",
    },
    {
      slug: "invest",
      n: "03",
      label: "Invest in Multifamily",
      lead: "Invest in",
      accent: "Boston real estate.",
      intro: "Build long-term wealth with the right opportunities. I'll walk you through the income, the expenses and the upside before you make an offer.",
      stepsTitle: "How we find your next investment",
      steps: [
        { icon: "search", title: "Consult", body: "Your budget, timeline and goals: first multifamily, rental income or a long-term hold." },
        { icon: "chart", title: "Run the numbers", body: "Rent rolls, comparable sales, cap rate and monthly cash flow on every property you consider." },
        { icon: "key", title: "Tour, negotiate and close", body: "Private or video tours, offer terms and inspections handled for you through closing." },
      ],
      includes: [
        "Rent roll and expense review",
        "Cap rate and cash flow analysis",
        "Lead paint compliance checked up front",
        "Video tours for out-of-town buyers",
        "Coordination with your lender, attorney and inspector",
      ],
      interest: "Invest in property",
      cta: "Join My Investor List",
    },
    {
      slug: "rent",
      n: "04",
      label: "Rent a Home",
      lead: "Find your",
      accent: "next rental.",
      intro: "Apartments and houses for rent across Massachusetts, with help on applications, move-in costs and lease terms so there are no surprises.",
      stepsTitle: "How I help renters",
      steps: [
        { icon: "search", title: "Search", body: "Tell me your budget, area and move-in date, and I'll line up rentals that fit." },
        { icon: "clipboard", title: "Apply", body: "Help putting together a strong application and understanding move-in costs." },
        { icon: "key", title: "Move in", body: "Lease terms reviewed with you before you sign, then the keys." },
      ],
      includes: [
        "Rental search by budget and area",
        "Showings that fit your schedule",
        "Application help",
        "Move-in cost breakdown",
        "Lease review before you sign",
      ],
      interest: "Rent a home",
      cta: "Find My Rental",
    },
    {
      slug: "lease",
      n: "05",
      label: "Lease Your Property",
      lead: "Lease your",
      accent: "property.",
      intro: "For landlords: I'll price your rent, market the unit, run the showings and screen applicants, so you get a qualified tenant without the legwork.",
      stepsTitle: "How I lease your unit",
      steps: [
        { icon: "calculator", title: "Price the rent", body: "A rent price based on comparable rentals in your area." },
        { icon: "sparkles", title: "Market and show", body: "Listing photos, online exposure and showings handled for you." },
        { icon: "clipboard", title: "Screen and sign", body: "Applicant screening and a lease ready for a qualified tenant." },
      ],
      includes: [
        "Rental pricing analysis",
        "Listing photos and online marketing",
        "Showings and applicant follow-up",
        "Tenant screening",
        "Lease preparation",
      ],
      interest: "Lease my property",
      cta: "Lease My Property",
    },
  ],
  valuation: {
    slug: "value",
    n: "06",
    label: "Free Home Valuation",
    lead: "What's your home",
    accent: "worth?",
    body: "Get a professional home valuation today, based on recent sales near you. Thinking of renting it out instead? I'll price that too.",
    interest: "Get a home valuation",
    cta: "Get My Free Valuation",
  },
  faq: {
    label: "Questions",
    heading: "Good questions,",
    headingAccent: "straight answers.",
    items: [
      {
        q: "Is the first consultation really free?",
        a: "Yes. Your first consultation is free and comes with no obligation. We'll talk through your goals and I'll tell you honestly what I think your next step should be.",
      },
      {
        q: "Which areas do you cover?",
        a: "I'm licensed across Massachusetts and work out of Taunton. Most of my clients are in Taunton, Bristol County, Plainville, Dorchester and Boston, but I can help anywhere in the state.",
      },
      {
        q: "Can you help me buy if I live out of state?",
        a: "Yes. I offer video walk-throughs for out-of-town buyers and coordinate with your lender, attorney and inspector so you can buy with confidence from a distance.",
      },
      {
        q: "Do you work with multifamily investors?",
        a: "Yes. I review rent rolls, expenses, cap rate, cash flow and lead paint compliance before you make an offer. Join my investor list to hear about new opportunities first.",
      },
      {
        q: "I'm a landlord. Can you find a tenant for my unit?",
        a: "Yes. I'll price the rent, market the unit, run the showings and screen applicants, then prepare the lease for a qualified tenant.",
      },
      {
        q: "How quickly will you get back to me?",
        a: "Within one business day. For anything urgent, call or text me at 857-287-7265.",
      },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Home value page                                                     */
/* ------------------------------------------------------------------ */

export const HOME_VALUE = {
  meta: {
    title: "Free Home Valuation in Massachusetts",
    description:
      "What's your home worth? Get a free, no-obligation home valuation from Kaidy Forbes, REALTOR® at Keller Williams Elite, based on recent comparable sales near you. Sale and rental value for Taunton, Boston and all of Massachusetts.",
  },
  hero: {
    eyebrow: "Free Home Valuation",
    lead: "What's your home",
    accent: "worth?",
    body: "Answer a few quick questions and I'll prepare a valuation based on real sales near you, not an algorithm's guess.",
    points: ["Free and no obligation", "Based on comparable sales near you", "Sale price, rent price, or both"],
  },
  towns: ["Taunton", "Boston", "Dorchester", "Plainville", "Raynham", "Norton", "Attleboro", "Brockton", "Fall River", "New Bedford", "Mansfield", "Easton"],
  propertyTypes: [
    { value: "Single-family", icon: "house", hint: "Detached home" },
    { value: "Condo", icon: "building", hint: "Unit in a building" },
    { value: "Multi-family", icon: "buildings", hint: "2 to 4+ units" },
    { value: "Townhouse", icon: "townhouse", hint: "Attached home" },
    { value: "Land", icon: "land", hint: "Lot or acreage" },
    { value: "Other", icon: "other", hint: "Mixed use and more" },
  ],
  conditions: [
    { value: "Needs work", hint: "Repairs or updates needed" },
    { value: "Average", hint: "Lived-in, well kept" },
    { value: "Updated", hint: "Some recent upgrades" },
    { value: "Fully renovated", hint: "Move-in ready, like new" },
  ],
  upgrades: ["Kitchen", "Bathrooms", "Roof", "Windows", "Heating / AC", "Flooring", "Fresh paint", "Finished basement", "Solar", "Deck / patio"],
  goals: [
    { value: "Sale price", hint: "I'm thinking about selling" },
    { value: "Rental price", hint: "I may rent it out" },
    { value: "Both", hint: "Show me my options" },
  ],
  timelines: ["As soon as possible", "1 to 3 months", "3 to 6 months", "6 to 12 months", "Just curious"],
  contactMethods: ["Call", "Text", "Email"],
  steps: [
    {
      icon: "clipboard",
      title: "Tell me about your home",
      body: "Address, size, condition and upgrades. It takes about two minutes.",
    },
    {
      icon: "search",
      title: "I pull the comparable sales",
      body: "Recent sales and active listings near you, adjusted for your home's size, condition and updates.",
    },
    {
      icon: "key",
      title: "You get your valuation",
      body: "A price range with the comps behind it, plus a rent estimate if you asked for one. Then we talk through your options.",
    },
  ],
  compare: {
    label: "Why not just an online estimate?",
    heading: "An algorithm can't",
    headingAccent: "walk through your door.",
    online: [
      "Can't see your renovations or upgrades",
      "Relies on public records that may be out of date",
      "Treats every home on the street the same",
      "No rental analysis for landlords and investors",
    ],
    kaidy: [
      "Accounts for the condition and upgrades you describe",
      "Built from recent sales and listings near you",
      "Comes with a pricing strategy, not just a number",
      "Includes rent value if you're thinking of renting",
    ],
  },
  calculator: {
    label: "Seller Net Sheet",
    heading: "What would you",
    headingAccent: "walk away with?",
    body: "Plug in your own numbers to estimate what you'd net from a sale. Everything here is adjustable.",
    disclaimer:
      "For illustration only, not a quote. Commissions are negotiable and the figures shown are example defaults. Massachusetts deed excise is estimated at the standard $4.56 per $1,000 of sale price; some counties differ. Your attorney's settlement statement is the final word.",
  },
  faq: [
    {
      q: "Is the valuation really free?",
      a: "Yes. It's free and there's no obligation to list your home with me or with anyone.",
    },
    {
      q: "How is this different from an online estimate?",
      a: "Online estimates are calculated from public records. I look at recent sales and listings near you and adjust for your home's condition and upgrades, which an algorithm can't see.",
    },
    {
      q: "Do you need to come to my house?",
      a: "No. I can prepare a valuation from the details you share. If you'd like a more precise number, we can schedule a walk-through.",
    },
    {
      q: "Can you value a multifamily or rental property?",
      a: "Yes. For multifamily and rentals I'll also look at rents, so you can see both the sale value and the income side.",
    },
    {
      q: "What happens after I send my details?",
      a: "I'll reach out within one business day by your preferred method to confirm a few details, then send your valuation and walk you through it.",
    },
  ],
}
