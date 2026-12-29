// Structured data (schema.org) shared across pages. Completed credentials only:
// leave out the MLS (begins January 2027) and the AIGP (in preparation) until they are earned,
// and leave out the Structural Recalibration Institute until it exists.
import { LINKEDIN_URL, ORCID_URL, RESEARCH_PAGE, TAGLINE } from './site';

const SITE = 'https://strategictransformations.net';
export const PERSON_ID = `${SITE}/#nikki-cates-miller`;
export const ORG_ID = `${SITE}/#organization`;

export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Strategic Transformations Readiness Group',
  alternateName: 'STRG',
  url: `${SITE}/`,
  logo: `${SITE}/logos/strg-logo.png`,
  description: `${TAGLINE}.`,
  founder: { '@id': PERSON_ID },
};

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  // Professional name first; the academic name stays as alternateName so ORCID and research records still match.
  name: 'Nikki Cates',
  alternateName: 'Nikki Cates Miller',
  jobTitle: 'CEO and Founder',
  worksFor: { '@id': ORG_ID },
  url: `${SITE}${RESEARCH_PAGE}`,
  image: `${SITE}/images/nikki-cates-speaker.png`,
  sameAs: [ORCID_URL, LINKEDIN_URL],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Emory University, Candler School of Theology',
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Master of Religion and Public Life',
    credentialCategory: 'degree',
  },
  knowsAbout: [
    'Artificial intelligence ethics and governance',
    'Emerging technology law',
    'Institutional justice',
    'Responsibility-Authority Asymmetry',
    'Womanist theology',
    'Liberation theology',
    'Systematic theology',
  ],
};

export const volumes = [
  { number: 1, title: 'Deconstruction of the Grind' },
  { number: 2, title: 'Redesigning Systems for the AI Acceleration Era' },
  { number: 3, title: 'The Soul of the System' },
];

export const books = volumes.map((v) => ({
  '@type': 'Book',
  name: `The UNMASK Blueprint, Volume ${v.number}: ${v.title}`,
  volumeNumber: v.number,
  author: { '@id': PERSON_ID },
  url: `${SITE}/books/#vol-${v.number}`,
  image: `${SITE}/images/vol-${v.number}-cover.png`,
}));

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
