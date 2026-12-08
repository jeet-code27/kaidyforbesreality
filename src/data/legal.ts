import { SITE } from "./content"

/**
 * Privacy Policy and Terms and Conditions, from "Kaidy Forbes Realty Privacy Policy and Terms.docx".
 * A block is a paragraph (string), a bold lead-in paragraph ({ lead, text }) or a list.
 * A list item may be a plain string or [bold lead, rest of the sentence].
 */
export type LegalBlock = string | { lead: string; text?: string } | { list: (string | [string, string])[] }
export type LegalSection = { heading: string; blocks: LegalBlock[] }
export type LegalDoc = {
  title: string
  slug: string
  description: string
  effective: string
  intro: string
  sections: LegalSection[]
}

const EFFECTIVE = "December 8, 2026"
const BROKERAGE_ADDRESS = `${SITE.brokerage}, ${SITE.office.street}, ${SITE.office.city}`
const CONTACT_LINE = `${SITE.name}, ${BROKERAGE_ADDRESS} · ${SITE.phone} · ${SITE.email}`

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  slug: "/privacy-policy",
  description: `How ${SITE.name} collects, uses and protects the personal information you share through this website, by phone, text and email.`,
  effective: EFFECTIVE,
  intro: `This Privacy Policy explains how ${SITE.name} ("we," "us") collects, uses and shares personal information through www.kaidyforbesreality.com (the "Site") and related calls, texts and emails. ${SITE.agent} is a licensed Massachusetts real estate salesperson (License #${SITE.license}) affiliated with ${BROKERAGE_ADDRESS}. Each Keller Williams office is independently owned and operated.`,
  sections: [
    {
      heading: "1. Information we collect",
      blocks: [
        { lead: "Information you give us:" },
        {
          list: [
            "Contact details: name, phone number, email address.",
            "Your goal (buy, sell, invest, rent, lease or valuation) and anything you write in a message.",
            "Property details for a home valuation: property address, property type, size (bedrooms, bathrooms and square footage), condition, recent upgrades, whether you want a sale or rental value, your timeline, how you prefer to be contacted and any notes you add.",
            "Showing, rent roll and investor list requests, including the property you ask about.",
            "Information you share later by phone, text or email, such as budget, timeline, financing status, or for rentals, rental history and application details.",
          ],
        },
        {
          lead: "Information collected automatically:",
          text: "like most websites, our host records basic technical data such as IP address, browser type, device type, pages viewed and referring site. We also use Vercel Web Analytics to count page visits; it does not use cookies. See section 5.",
        },
        {
          lead: "Seller net sheet:",
          text: "the calculator runs in your browser. The figures you enter are not sent to us unless you include them in a form or message.",
        },
      ],
    },
    {
      heading: "2. How we use it",
      blocks: [
        {
          list: [
            "To answer your inquiry, usually within one business day.",
            "To prepare a home valuation or market analysis and walk you through it.",
            "To schedule showings, send listing details, flyers and rent rolls, and represent you in a transaction.",
            "To send listing alerts, market updates or investor opportunities you asked for. You can opt out at any time.",
            "To run, secure and improve the Site.",
            "To meet legal, licensing, brokerage record-keeping and fair housing obligations.",
          ],
        },
        "Your property address is used to find comparable sales near you and prepare your valuation. We do not use it for any unrelated purpose.",
      ],
    },
    {
      heading: "3. How we share it",
      blocks: [
        { lead: "We do not sell your personal information, and we do not share it with third parties for their own marketing.", text: "We share it only as follows:" },
        {
          list: [
            ["Keller Williams Elite,", "our supervising brokerage, which is required to oversee and keep records of real estate activity."],
            [
              "Service providers",
              "who help us run the Site and our business, such as Vercel (website hosting and analytics), our secure database provider, and our email and texting tools. They may use your data only to provide services to us.",
            ],
            ["Parties to your transaction,", "when you ask us to act: for example cooperating agents, lenders, attorneys, inspectors, landlords or property owners."],
            ["Legal and safety reasons:", "to comply with law, court orders or regulators, or to protect rights, property or safety."],
            ["Business transfer:", "if the business is sold or reorganized, subject to this Policy."],
          ],
        },
      ],
    },
    {
      heading: "4. Rental applicants and tenant screening",
      blocks: [
        "If you apply for a rental we market, we or the landlord may obtain a consumer report (credit, eviction or background check) only with your written authorization, as required by the federal Fair Credit Reporting Act. Application information goes only to the landlord and the screening company. If an application is denied based on a consumer report, you will receive the notice the law requires.",
      ],
    },
    {
      heading: "5. Cookies and analytics",
      blocks: [
        "Cookies are small files stored by your browser. The Site only uses cookies that are needed for it to work. We use Vercel Web Analytics to understand which pages are visited; it measures visits without cookies and does not follow you across other websites. We do not use advertising pixels. You can block or delete cookies in your browser settings; some features may not work if you do. Where technically supported, we treat a Global Privacy Control signal as a request to opt out of targeted advertising.",
      ],
    },
    {
      heading: "6. How long we keep it",
      blocks: [
        "We keep inquiry and client information as long as needed to serve you and as long as Massachusetts licensing rules and brokerage policy require for transaction records. Marketing contacts who do not engage are deleted or anonymized after 24 months.",
      ],
    },
    {
      heading: "7. Security",
      blocks: [
        "We use reasonable administrative, technical and physical safeguards, consistent with Massachusetts data security regulations (201 CMR 17.00). No method of transmission or storage is fully secure. Please do not send Social Security numbers, bank account numbers or similar sensitive data through the Site's forms or by text. If a breach affects your personal information, we will notify you and the authorities as required by M.G.L. c. 93H.",
      ],
    },
    {
      heading: "8. Your choices and rights",
      blocks: [
        {
          list: [
            ["Access, correct or delete:", "email us and we will respond within 45 days. We may need to keep some records that law or brokerage policy requires."],
            ["Email:", "use the unsubscribe link in any marketing email."],
            ["Text messages:", "reply STOP to end texts. Reply HELP for help."],
            ["Calls:", "ask us to stop calling and we will add you to our internal do-not-call list."],
          ],
        },
        "If Massachusetts or another state's privacy law gives you additional rights, we will honor them.",
      ],
    },
    {
      heading: "9. Text messaging (SMS) program",
      blocks: [
        `If you give us your mobile number through a form on the Site, you agree to receive calls and text messages from ${SITE.name} about your inquiry, listings and real estate services, which may be sent using automated technology. Consent is not a condition of any purchase or service. Message frequency varies. Message and data rates may apply. Reply STOP to cancel or HELP for help. Carriers are not liable for delayed or undelivered messages.`,
        { lead: "Mobile numbers and text opt-in consent are never sold or shared with third parties or affiliates for their marketing." },
      ],
    },
    {
      heading: "10. Children",
      blocks: [
        "The Site is not directed to anyone under 18, and we do not knowingly collect personal information from children under 13. If you believe a child has sent us information, contact us and we will delete it.",
      ],
    },
    {
      heading: "11. Links to other sites",
      blocks: ["The Site may link to MLS listings, Keller Williams pages, lenders and other sites. Their privacy practices are their own."],
    },
    {
      heading: "12. Changes to this Policy",
      blocks: ["We may update this Policy. The effective date above shows the latest version. Material changes will be posted on this page."],
    },
    { heading: "13. Contact", blocks: [CONTACT_LINE] },
  ],
}

export const TERMS: LegalDoc = {
  title: "Terms and Conditions",
  slug: "/terms",
  description: `The terms for using the ${SITE.name} website, including listing, valuation, investment and fair housing disclosures.`,
  effective: EFFECTIVE,
  intro: `These Terms govern your use of www.kaidyforbesreality.com (the "Site"), operated by ${SITE.agent}, a licensed Massachusetts real estate salesperson (License #${SITE.license}) affiliated with ${SITE.brokerage}. By using the Site, you agree to these Terms and our Privacy Policy. If you do not agree, please do not use the Site.`,
  sections: [
    {
      heading: "1. Brokerage information",
      blocks: [
        `Real estate services are provided through ${BROKERAGE_ADDRESS}. Each Keller Williams office is independently owned and operated. Keller Williams® is a trademark of Keller Williams Realty, LLC. REALTOR® is a registered mark of the National Association of REALTORS® and identifies members who subscribe to its Code of Ethics.`,
      ],
    },
    {
      heading: "2. No agency relationship from using the Site",
      blocks: [
        "Browsing the Site, submitting a form or receiving a valuation does not create an agency or client relationship. Representation begins only after you receive the Massachusetts Mandatory Licensee-Consumer Relationship Disclosure and sign a written agreement where one is required, such as a buyer representation agreement or listing agreement. Until then, do not share confidential information, such as the most you would pay or the least you would accept, that you would not want disclosed to another party.",
      ],
    },
    {
      heading: "3. Information on the Site",
      blocks: [
        "Site content is general information about Massachusetts real estate. It is not legal, tax, mortgage, appraisal, engineering, environmental or investment advice. Consult a qualified attorney, accountant, lender, inspector or other professional before making decisions.",
      ],
    },
    {
      heading: "4. Listings",
      blocks: [
        "Listing information comes from sellers, landlords, MLS PIN and other sources believed reliable but is not guaranteed. Prices, availability, square footage, room counts, taxes, rents and features may change or contain errors, and properties may be sold, rented or withdrawn without notice. Verify all details independently before making an offer or signing a lease.",
      ],
    },
    {
      heading: "5. Investment property information",
      blocks: [
        "Cap rates, rent rolls, income, expense and cash-flow figures are based on information provided by sellers or estimates, and have not been audited or verified by us. They are not a promise of future performance. Past rents do not guarantee future rents. Review leases, financial records and the property itself with your own advisors before you buy.",
      ],
    },
    {
      heading: "6. Home valuations and the seller net sheet",
      blocks: [
        "A home valuation from this Site is a comparative market analysis or opinion of value prepared by a real estate licensee. It is not an appraisal and should not be relied on for lending or legal purposes. The seller net sheet is for illustration only and is not a quote. Commissions are negotiable and are not set by law or by any association. Actual closing costs, taxes (including Massachusetts deed excise) and proceeds depend on your transaction and should be confirmed with your attorney.",
      ],
    },
    {
      heading: "7. Lead paint",
      blocks: [
        "References to lead paint certificates or compliance reflect documents provided by owners. Buyers and tenants of housing built before 1978 receive the federal and Massachusetts lead disclosures required by law. Confirm certificate status with the owner, an inspector or the Massachusetts Childhood Lead Poisoning Prevention Program. If a child under six will live in the home, the Massachusetts Lead Law applies.",
      ],
    },
    {
      heading: "8. Rentals",
      blocks: [
        "Rental listings are subject to landlord approval and availability. Any broker fee or move-in cost is charged only as permitted by Massachusetts law and disclosed to you in writing before you commit. Tenant screening is done only with your written authorization.",
      ],
    },
    {
      heading: "9. Fair housing",
      blocks: [
        "We are committed to equal housing opportunity. We comply with the federal Fair Housing Act and Massachusetts anti-discrimination law (M.G.L. c. 151B) and do not discriminate based on race, color, religion, national origin, sex, sexual orientation, gender identity, age, ancestry, marital status, familial status (including children), disability, veteran or military status, genetic information, or receipt of public assistance or rental assistance, including housing vouchers.",
      ],
    },
    {
      heading: "10. Communications",
      blocks: [
        "When you submit a form, you agree that we may contact you by phone, text and email about your inquiry, as described in our Privacy Policy. You may opt out of texts by replying STOP and out of emails through the unsubscribe link.",
      ],
    },
    {
      heading: "11. Acceptable use",
      blocks: [
        "You agree not to: submit false information or someone else's information; scrape, copy or republish listings or content; use the Site for unlawful, discriminatory or harassing purposes; attempt to interfere with the Site's security or operation; or send spam through the forms.",
      ],
    },
    {
      heading: "12. Intellectual property",
      blocks: [
        `Site text, photos, videos, flyers and design belong to ${SITE.name} or its licensors, including sellers, photographers and MLS PIN. You may view and print pages for personal, non-commercial use connected with buying, selling or renting property. Any other use requires our written permission.`,
      ],
    },
    {
      heading: "13. Third-party links",
      blocks: ["Links to other websites are provided for convenience. We do not control and are not responsible for their content, accuracy or privacy practices."],
    },
    {
      heading: "14. Disclaimer of warranties",
      blocks: [
        'The Site is provided "as is" and "as available." To the fullest extent permitted by law, we disclaim all warranties, express or implied, including accuracy, completeness, fitness for a particular purpose and uninterrupted availability.',
      ],
    },
    {
      heading: "15. Limitation of liability",
      blocks: [
        `To the fullest extent permitted by law, ${SITE.name}, ${SITE.brokerage} and their agents are not liable for any indirect, incidental, consequential or punitive damages, or for any loss arising from your reliance on Site content, from your use of or inability to use the Site. Nothing in these Terms limits liability that cannot be limited under Massachusetts law, including under M.G.L. c. 93A. Your rights under any signed representation agreement are governed by that agreement.`,
      ],
    },
    {
      heading: "16. Indemnification",
      blocks: [`You agree to indemnify and hold harmless ${SITE.name} and ${SITE.brokerage} from claims arising from your misuse of the Site or your violation of these Terms.`],
    },
    {
      heading: "17. Governing law",
      blocks: [
        "These Terms are governed by the laws of the Commonwealth of Massachusetts. Any dispute will be brought in the state or federal courts located in Massachusetts, Bristol County, and you consent to their jurisdiction.",
      ],
    },
    {
      heading: "18. Changes and severability",
      blocks: [
        "We may update these Terms by posting a new version with a new effective date. Continued use of the Site means you accept the update. If any provision is found unenforceable, the rest remain in effect.",
      ],
    },
    { heading: "19. Contact", blocks: [CONTACT_LINE, { lead: "Equal Housing Opportunity" }] },
  ],
}

/** Short consent line shown under every form. */
export const FORM_CONSENT = `By submitting, you agree to be contacted by ${SITE.name} by phone, text and email about your inquiry, including by automated means. Consent is not required to buy or sell. Msg & data rates may apply. Reply STOP to opt out.`
