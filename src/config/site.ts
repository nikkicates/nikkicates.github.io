// Shared links used across pages. Change a value here and every page picks it up.

// Past-event page and downloadable agenda for the Nov 21, 2026 Stewarding the Shift webinar.
// The Zoom registration link was removed after the event.
export const WEBINAR_PAGE = '/webinar/';
export const WEBINAR_AGENDA_URL = '/downloads/stewarding-the-shift-agenda.pdf';

// AI Starter Lab: the free gift for Stewarding the Shift attendees.
// The sign-up form on /ai-starter-lab/ posts straight to the Kit form "AI Starter Lab".
// KIT_FORM_ID is the number in that form's embed code (app.kit.com/forms/<ID>/subscriptions).
export const KIT_FORM_ID = '10181749';
export const KIT_FORM_ACTION = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;
export const AI_STARTER_LAB_PAGE = '/ai-starter-lab/';
export const AI_STARTER_LAB_TOOL = '/ai-starter-lab/lab/';

// First AI Policy starter sheet: the free public sign-up on the homepage and /starter-sheet/.
// Posts to its own Kit form (uid 9b0643b8a8), separate from the AI Starter Lab form above,
// so the starter sheet sign-up never sends people the Lab. Kit emails the PDF and adds them
// to the weekly email. STARTER_SHEET_KIT_FORM_ID is the number in that form's embed code
// (app.kit.com/forms/<ID>/subscriptions). Kit form name: "First AI Policy Starter Sheet".
export const STARTER_SHEET_KIT_FORM_ID = '10264483';
export const STARTER_SHEET_FORM_ACTION = `https://app.kit.com/forms/${STARTER_SHEET_KIT_FORM_ID}/subscriptions`;
export const STARTER_SHEET_PAGE = '/starter-sheet/';

// Leader Readiness Circle (/readiness-circle/; the old /coaching-circle/ URL redirects here). The founding rate runs through January 31, 2027.
// Prices shown on the page (set Dec 9, 2026): $1,000 full price; $800 founding rate, or 2 payments of $400.
// From READINESS_CIRCLE_FULL_RATE_STARTS (12:00 AM February 1, 2027, Eastern time) the page and the
// homepage section switch to the full-rate products automatically: at build time, and in the
// visitor's browser (components/RateSwitch.astro), so no rebuild is needed on the day.
export const READINESS_CIRCLE_FULL_RATE_STARTS = '2027-02-01T00:00:00-05:00';
export const READINESS_CIRCLE_PAGE = '/readiness-circle/';
export const READINESS_CIRCLE_FOUNDING_FULL_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle-founding';
export const READINESS_CIRCLE_FOUNDING_PLAN_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle-founding-plan';
export const READINESS_CIRCLE_FULL_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle';
export const READINESS_CIRCLE_PLAN_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle-plan';
// "Not ready yet? Get updates" goes to this program's Kit updates form (uid 297cf8df49).
export const READINESS_CIRCLE_UPDATES_URL = 'https://strategic-transformations-readiness-group.kit.com/297cf8df49';

// Temporary homepage box (Dec 2026): links to the Kit form "STRG Partner Interest 2027".
// Remove the box in src/pages/index.astro (search "PARTNER INTEREST BOX") when the call closes.
export const PARTNER_INTEREST_URL = 'https://strategic-transformations-readiness-group.kit.com/partnerinterest';

// UNMASK Blueprint eBook pages in Kit (live Dec 29, 2026). Replaced the old recalibratehere.com checkout.
// Vol. 2 has no Kit page yet, so its button reads "Not available" with no link.
const KIT_PRODUCTS = 'https://strategic-transformations-readiness-group.kit.com/products';
export const BOOK_VOL1_URL = `${KIT_PRODUCTS}/unmask-blueprint-vol-1-ebook`;
export const BOOK_VOL3_URL = `${KIT_PRODUCTS}/unmask-blueprint-vol-3-ebook`;
export const BOOK_BUNDLE_URL = `${KIT_PRODUCTS}/unmask-blueprint-vol-1-and-3-ebooks`;

// Temporary homepage banner line (Dec 2026): Kit sign-up page for The Equipping Window, Season One.
// Remove the line in src/pages/index.astro (search "EQUIPPING WINDOW LINE") when no longer needed.
export const EQUIPPING_WINDOW_URL = 'https://strategic-transformations-readiness-group.kit.com/01a7e2c6f0';

// Published Kit page "STRG Friday Newsletter Sign-up 2027" (form 10357017). Linked from the homepage.
export const NEWSLETTER_URL = 'https://strategic-transformations-readiness-group.kit.com/newsletter';

// Microsoft Bookings page (discovery calls, speaking inquiries, and other appointments).
export const CALENDAR_URL = 'https://bookings.cloud.microsoft/book/STReadinessGroup@strategictransformations.net/';

// Direct links to each Bookings service, so visitors skip the "select a service" step.
// Copy a new link from Bookings > Services > (service) > Copy link if a service is recreated.
export const BOOKING_SERVICES = [
  {
    name: 'Discovery and Scoping Session',
    desc: 'For organizations and leaders exploring training, a Digital Readiness project, or AI governance.',
    href: `${CALENDAR_URL}s/LBqZask5FE-Bm1Z03hX-4A2`,
  },
  {
    name: 'Pilot Interest Call',
    desc: 'For organizations interested in joining a pilot.',
    href: `${CALENDAR_URL}s/JXrdfopLsEufWQj-sZYIBA2`,
  },
  {
    name: 'Speaking Inquiry',
    desc: 'For keynotes, team trainings, and board briefings.',
    href: `${CALENDAR_URL}s/mr01R_P7qUeZ3bXdIISexQ2`,
  },
  {
    name: 'General Conversation',
    desc: 'For anything else, including media.',
    href: `${CALENDAR_URL}s/Qp36CvsTHU6jjLzR_V32LA2`,
  },
];

// Every "Contact Me" link points here.
export const CONTACT_PAGE = '/contact/';

// Public contact email, shown on the contact page, footer, and Nexus page.
export const CONTACT_EMAIL = 'hello@strategictransformations.net';

// Shown in small text under "Book a Call" buttons.
export const BOOKING_NOTE = 'Choose a Discovery and Scoping Session, pilot interest call, speaking inquiry, or general conversation.';

// The main call to action on every page: the Discovery and Scoping Session.
// The service is still named "Discovery Call" inside Microsoft Bookings; the link is unchanged.
export const DISCOVERY_URL = `${CALENDAR_URL}s/LBqZask5FE-Bm1Z03hX-4A2`;
export const DISCOVERY_LABEL = 'Book a Discovery and Scoping Session';

// Research & Scholarship page and the founder's scholarly profiles.
export const RESEARCH_PAGE = '/research/';
export const ORCID_URL = 'https://orcid.org/0009-0007-1789-6316';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/nikkicatesmiller/';

export const TAGLINE = 'Ethical AI readiness and governance for mission-driven organizations';
