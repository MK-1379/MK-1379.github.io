export const deskItemIds = [
  'lolstats',
  'kumafy',
  'cv',
  'about',
  'contact',
] as const

export type DeskItemId = (typeof deskItemIds)[number]
