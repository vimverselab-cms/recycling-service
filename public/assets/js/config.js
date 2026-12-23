/* config.js: the only file you need to edit for business settings. Rates, charges and routes are samples. */
'use strict';
const CONFIG = {
  brandName: "Ferot",
  tagline: "Sorted materials, collected from your door",
  refPrefix: "RC",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I have a question about a recycling pickup",
  currency: "৳",
  contact: { phone: "01817807594", email: "hello@ferot.example", address: "Shed 3, Beribadh Road, Mohammadpur, Dhaka 1207", hours: "Sat to Thu, 9:00–18:00" },

  /* Sample amounts we might pay for one kg. 0 means "priced after we see it". bagKg is what one packed 50 litre bag usually weighs. */
  rates: [
    { materialId: "paper", unit: "kg", indicativeRate: 12, bagKg: 8 },
    { materialId: "cardboard", unit: "kg", indicativeRate: 9, bagKg: 5 },
    { materialId: "plastic", unit: "kg", indicativeRate: 18, bagKg: 2 },
    { materialId: "metal", unit: "kg", indicativeRate: 35, bagKg: 4 },
    { materialId: "glass", unit: "kg", indicativeRate: 2, bagKg: 10 },
    { materialId: "electronics", unit: "kg", indicativeRate: 0, bagKg: 6 }
  ],
  ratesUpdated: "December 2026",
  pickup: {
    freeFromKg: 25,                        // the pickup charge is dropped from this weight, on route areas only
    minKg: 5,                              // below this we suggest waiting or sharing with a neighbour
    maxBags: 40, maxKg: 400,               // most that the form accepts for one material
    cutoffHour: 18,                        // after this hour in Dhaka, tomorrow is no longer offered
    daysAhead: 21,
    windows: ["Morning, 9:00–12:00", "Afternoon, 12:00–15:00", "Late afternoon, 15:00–18:00"],
    types: ["Household collection", "Moving house or clear-out", "Repeat household pickup"]
  },

  /* status "available" = on a route, on the listed days. status "ask" = no route, we answer case by case. charge = sample pickup charge. */
  areas: [
    { id: "dhanmondi", name: "Dhanmondi", status: "available", days: ["Sat", "Tue"], charge: 50, note: "Road-side loading only. Please bring bags down to the gate." },
    { id: "mohammadpur", name: "Mohammadpur", status: "available", days: ["Sat", "Tue"], charge: 40, note: "Closest area to our sorting shed." },
    { id: "lalmatia", name: "Lalmatia", status: "available", days: ["Sat"], charge: 50, note: "One round a week, before noon." },
    { id: "mirpur", name: "Mirpur", status: "available", days: ["Sun", "Wed"], charge: 60, note: "Sections 1, 2, 6, 10 and 11. Ask us about other sections." },
    { id: "kallyanpur", name: "Kallyanpur", status: "available", days: ["Sun"], charge: 50, note: "Combined with the Mirpur round." },
    { id: "gulshan", name: "Gulshan", status: "available", days: ["Mon", "Thu"], charge: 70, note: "Give the guard our name so the van can stop inside." },
    { id: "banani", name: "Banani", status: "available", days: ["Mon", "Thu"], charge: 70, note: "Weekday parking is short. Have the bags ready." },
    { id: "badda", name: "Badda", status: "available", days: ["Mon"], charge: 60, note: "Main road and the lanes a van can enter." },
    { id: "bashundhara", name: "Bashundhara R/A", status: "available", days: ["Thu"], charge: 70, note: "Blocks A to J. A gate pass may be needed." },
    { id: "uttara", name: "Uttara", status: "available", days: ["Wed"], charge: 70, note: "Sectors 1 to 14." },
    { id: "tejgaon", name: "Tejgaon", status: "available", days: ["Tue"], charge: 60, note: "Homes and small workshops. No industrial waste." },
    { id: "old-dhaka", name: "Old Dhaka", status: "ask", days: [], charge: 90, note: "Narrow lanes. We check whether a hand cart can reach you." },
    { id: "jatrabari", name: "Jatrabari", status: "ask", days: [], charge: 90, note: "Possible when a few homes ask together." },
    { id: "savar", name: "Savar", status: "ask", days: [], charge: 150, note: "Larger loads only, by arrangement." },
    { id: "tongi", name: "Tongi", status: "ask", days: [], charge: 120, note: "Sometimes joined to the Uttara round." }
  ],
  storageKeys: { draft: "rc.draft.v1", business: "rc.business.v1", history: "rc.history.v1", tip: "rc.tip.v1", theme: "rc.theme.v1" }
};
