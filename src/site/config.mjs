// Site-wide constants. Change external URLs and the release version here.
export const VERSION = '0.5.0';
export const DATE = '2026-12-19';
export const SITE = 'https://jaegergrs.com';

// The owner's network. jaegergrs.com is the professional hub and links to every site below.
export const SVART = 'https://svartsecurity.org';   // Svart Security, the owner's security company
export const JTT = 'https://jaethetech.com';         // JaeTheTech: tech and JaeTheTech gaming streams
export const JTT_TWITCH = 'https://www.twitch.tv/jaethetechgaming';
export const GREYSIGNAL = 'https://greysignal.uk';  // Grey Signal: extraction-shooter gaming channel and its own site
export const YT = 'https://www.youtube.com/@GreySignalYT';
export const TWITCH = 'https://www.twitch.tv/grey_signal';
export const LI = 'https://www.linkedin.com/in/jaegergrs/';
export const XJ = 'https://x.com/JaegerGRS';
export const FB = 'https://www.facebook.com/JaegerGRStratton';
import { CONTACT_EMAIL, GITHUB as GH } from './facts.mjs';
export const GITHUB = GH;
export const MAIL = `mailto:${CONTACT_EMAIL}`;

// Every profile or site that represents the owner. Used for Person.sameAs in the structured data.
export const SAME_AS = [
  'https://github.com/JaegerGRS',
  'https://github.com/JaeTheTech',
  'https://www.linkedin.com/in/jaegergrs',
  'https://x.com/JaegerGRS',
  JTT,
  GREYSIGNAL,
  JTT_TWITCH,
  TWITCH,
  YT,
];

export const NAV = [
  ['home', 'Home', ''],
  ['projects', 'Projects', 'projects/'],
  ['expertise', 'Expertise', 'expertise/'],
  ['about', 'About', 'about/'],
];
