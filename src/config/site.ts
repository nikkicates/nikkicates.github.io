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

// Leader Readiness Circle (/readiness-circle/; the old /coaching-circle/ URL redirects here). The founding rate runs through December 31, 2026.
// Dollar amounts are not shown on the site (prices not final, Dec 5, 2026); the amounts live in Kit only.
// Dec 8, 2026: the founding-rate wording and enroll buttons stay, by Nikki's decision.
// From READINESS_CIRCLE_FULL_RATE_STARTS (midnight January 1, 2027, Eastern time) the page and the
// homepage section switch to the full-rate products automatically: at build time, and in the
// visitor's browser (components/RateSwitch.astro), so no rebuild is needed on the day.
export const READINESS_CIRCLE_FULL_RATE_STARTS = '2027-01-01T00:00:00-05:00';
export const READINESS_CIRCLE_PAGE = '/readiness-circle/';
export const READINESS_CIRCLE_FOUNDING_FULL_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle-founding';
export const READINESS_CIRCLE_FOUNDING_PLAN_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle-founding-plan';
export const READINESS_CIRCLE_FULL_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle';
export const READINESS_CIRCLE_PLAN_URL = 'https://strategic-transformations-readiness-group.kit.com/products/leader-readiness-circle-plan';
// "Not ready yet? Get updates" goes to this program's Kit updates form (uid 297cf8df49).
export const READINESS_CIRCLE_UPDATES_URL = 'https://strategic-transformations-readiness-group.kit.com/297cf8df49';

// Microsoft Bookings page (discovery calls, speaking inquiries, and other appointments).
export const CALENDAR_URL = 'https://bookings.cloud.microsoft/book/STReadinessGroup@strategictransformations.net/';

// Direct links to each Bookings service, so visitors skip the "select a service" step.
// Copy a new link from Bookings > Services > (service) > Copy link if a service is recreated.
export const BOOKING_SERVICES = [
  {
    name: 'Discovery and Scoping Session',
    desc: 'For organizations and leaders exploring training, consulting, a structural review, governance and policy, or fractional support.',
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

export const TAGLINE = 'Ethical AI readiness and governance for mission-driven organizations';
