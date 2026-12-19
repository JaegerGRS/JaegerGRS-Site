// Single source of truth for facts that recur across pages. Edit a value here and every page follows.
// Values marked "unverified" are carried over from the owner's own description and need confirming.

export const PROFILE = {
  name: 'Jaeger Stratton',
  fullName: 'Jaeger George Richard Stratton',
  jobTitle: 'IT Technician and Independent Developer',
  location: 'United Kingdom',
  availability: 'Open to remote, hybrid and international IT opportunities',
  interestSince: '2013', // confirmed by the owner 2026-12-19: in tech since 2013 (interest, not paid employment)
  firstWebsites: '2014', // unverified
  pcBuildingSince: '2016', // unverified: year of first own PC and first builds
};

// The owner's own description of the main machine. Not read from the live panel, and not yet confirmed.
export const WORKSTATION = { cpu: 'AMD Ryzen 9 5950X', ram: '64 GB', gpu: 'NVIDIA RTX 3070 Ti', verified: false };

// Allowed values, defined on the Projects page status key.
export const STATUS = {
  hardware: 'Active',
  rigApi: 'Early access',
  svart: 'In development',
  jae: 'Prototype',
  greySignal: 'Active',
  jaethetech: 'Active',
  storyAi: 'In development',
  personalAi: 'In development',
};

export const PROJECT_COUNT = 7; // entries in the Projects directory

// The "Now" section on the home page. Edit this one object each month, then run npm run generate.
// asOf is the date the list was last checked. state is a short label: Building, Next or Live.
export const NOW = {
  asOf: '2026-12-19',
  label: 'December 2026',
  items: [
    { project: 'Svart AI', state: 'Building', href: 'projects/svart-security/', text: 'A private desktop AI. The model runs on your PC, and your Svart account sets monthly request and token limits. Public release is targeted for the end of February 2027.' },
    { project: 'Svart Browser', state: 'Next', href: 'projects/svart-security/tools/', text: 'Follows Svart AI. Work starts in March 2027.' },
    { project: 'This website', state: 'Live', href: 'changelog/', text: 'A new look that sounds more like me, with the story since 2013 up front.' },
  ],
};

export const GITHUB = 'https://github.com/JaegerGRS';
export const REPOS = {
  site: `${GITHUB}/JaegerGRS-Site`,
  jae: `${GITHUB}/JAE`,
  jaethetech: `${GITHUB}/JaeTheTech-Site`,
};

// No CV is published until the owner approves a document. To publish one, copy it into
// public/assets/ and set, for example: { file: 'assets/Jaeger_Stratton_CV.pdf', updated: 'October 2026' }
export const CV = null;

// Cloudflare Email Routing forwards this address to the owner's own inbox, which stays private.
export const CONTACT_EMAIL = 'contact@jaegergrs.com';
