/**
 * Series-wide settings. Edit these when the series goes live — nothing else needs to change.
 */
export const CONFIG = {
  /** Public URL of the deployed app (e.g. "https://blindspot.example.sa/").
   *  Used in share links and captions. Leave empty to use the address the app is opened from. */
  siteUrl: '',

  /** Optional link to the community (LinkedIn page/group, sign-up form…). The "Join" buttons hide while it is empty. */
  communityUrl: '',

  /** SWWC 2027 — the annual conference the community builds toward. */
  conference: {
    start: '2027-04-07',
    end: '2027-04-08',
  },

  /** Publishing cadence in days (biweekly). */
  cadenceDays: 14,

  hashtags: {
    ar: ['#النقطة_العمياء', '#مجتمع_SWWC', '#الرفاه_الوظيفي'],
    en: ['#TheBlindSpot', '#SWWCCommunity', '#WorkplaceWellbeing'],
  },
} as const;
