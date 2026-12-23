/* data.js: what is accepted, what is not, and how to prepare it. Edit the lists to match the buyers you really work with. */
'use strict';
const MATERIALS = [
  { id: "paper", name: "Paper", short: "Books, newspapers, office paper", color: "#D9A866", image: "167538", imageAlt: "Bundles of old newspapers tied with string",
    accepted: ["Newspapers and magazines", "Exercise books and textbooks", "Office paper and envelopes", "Paper bags and wrapping paper without foil", "Old files with the metal clips removed"],
    rejected: ["Tissue, napkins and kitchen paper", "Wet or mouldy paper", "Shop receipts and other thermal paper", "Laminated, waxed or foil-lined paper", "Paper with food on it"],
    preparation: ["Keep it dry from the start. A covered shelf is better than a balcony.", "Stack flat and tie with jute string or put it in a paper bag.", "Pull out plastic covers, spiral wire and clips. Staples can stay."],
    contamination: "One wet or oily bundle can spoil the clean paper around it. If it got wet and dried again without a smell or mould, ask us first.",
    notes: "Tear or shred pages with ID numbers, bank details or signatures before you hand them over. We do not offer certified document destruction." },
  { id: "cardboard", name: "Cardboard", short: "Cartons, boxes, egg trays", color: "#B98450", image: "1555199", imageAlt: "Edges of flattened corrugated cardboard in a stack",
    accepted: ["Corrugated cartons", "Shoe, cereal and medicine boxes", "Paper egg trays", "Cardboard tubes", "The clean lid of a pizza box"],
    rejected: ["Greasy food boxes", "Milk and juice cartons with a plastic or foil layer", "Wet cardboard", "Boxes with foam still glued inside"],
    preparation: ["Empty the box and take out foam, bubble wrap and plastic bags.", "Slit the tape and fold it flat. Small pieces of tape can stay.", "Tie flat sheets into a bundle you can lift with one hand."],
    contamination: "Oil soaks into the fibre and cannot be washed out. Tear off the greasy part and keep only the clean part.",
    notes: "Bundles over 15 kg are hard to carry down stairs. Make two smaller ones." },
  { id: "plastic", name: "Clean plastic", short: "Bottles, jars, rigid tubs", color: "#7FAFD6", image: "7767813", imageAlt: "Empty clear plastic drink bottles",
    accepted: ["Drink and water bottles", "Shampoo, detergent and cleaner bottles", "Rigid food tubs and jars", "Buckets, mugs and unbroken household plastic", "Bottle caps, screwed back on"],
    rejected: ["Chips and biscuit packets", "Thin polythene bags and cling film", "Foam boxes and cups", "Pesticide, paint or engine oil containers", "Syringes and anything medical"],
    preparation: ["Empty it, then rinse with a little used washing water.", "Let it dry upside down for an hour.", "Squash bottles and put the cap back on to save space."],
    contamination: "Leftover oil, milk or sauce sticks to everything in the bag. A quick rinse is enough. It does not need to be spotless.",
    notes: "Bottles that held acid, pesticide or fuel are not accepted, even when washed." },
  { id: "metal", name: "Metal", short: "Cans, tins, pots, small scrap", color: "#9BABB3", image: "6591428", imageAlt: "Opened food tins and drink cans",
    accepted: ["Drink cans", "Food tins and their lids", "Old pots, pans and cutlery", "Clean foil trays", "Small scrap such as taps, hinges and screws"],
    rejected: ["Gas cylinders, full or empty", "Pressurised spray cans that still have contents", "Paint and chemical tins", "Loose blades and needles"],
    preparation: ["Rinse food tins and let them drain.", "Tuck a sharp lid inside its tin and pinch the top closed.", "Keep heavy scrap apart from light cans."],
    contamination: "Food left in tins draws insects and makes the load unpleasant to handle. Rinse on the day you open them.",
    notes: "Never puncture or crush a spray can or a gas canister. Ask the seller of a cylinder to take it back." },
  { id: "glass", name: "Glass", short: "Jars and bottles, whole", color: "#6FB196", image: "8286621", imageAlt: "Empty clear, green and brown glass bottles and jars",
    accepted: ["Jam, pickle and coffee jars", "Sauce and drink bottles", "Clear, green and brown glass", "Clean, empty cosmetic jars"],
    rejected: ["Broken glass", "Window glass and mirrors", "Light bulbs and tube lights", "Drinking glasses and ovenproof dishes", "Medicine vials"],
    preparation: ["Rinse and drain. Labels can stay on.", "Take off metal lids and put them with metal.", "Stand jars upright in a box or bucket, not in a bag."],
    contamination: "Ovenproof glass and window glass melt differently from jars, so a few pieces can spoil a batch.",
    notes: "Our crew carries bags by hand. Do not put broken glass in any bag, even when it is wrapped." },
  { id: "electronics", name: "Small electronics", short: "Phones, chargers, cables", color: "#8D8A9E", image: "4004228", imageAlt: "Old cables, chargers and small electronic parts laid out on a floor",
    accepted: ["Chargers, cables and adapters", "Old phones and keypads", "Keyboards, mice and speakers", "Routers and set-top boxes", "Small kitchen appliances, unplugged and empty"],
    rejected: ["Loose or swollen batteries and power banks", "Old box televisions and monitors", "Fridges and air conditioners", "Tube lights and energy-saving bulbs", "Anything already smashed open"],
    preparation: ["Back up and erase phones, and take out SIM and memory cards.", "Leave the item whole. Do not open it.", "Tie up cables and list the main items in your request."],
    contamination: "A loose battery in a mixed bag can catch fire. Remove batteries that slide out, tape the ends and keep them at home until you have asked us.",
    notes: "We look at each item before we take it. If a battery is swollen, hot or leaking, do not touch or move it more than you have to, and keep it away from anything that burns." }
];
/* Everyday things for the "Can this go in the bag?" lookup. verdict: yes, part, ask or no. material is optional. */
const ITEMS = [
  { name: "Pizza box", verdict: "part", material: "cardboard", why: "Tear it in two. The clean lid goes with cardboard, the greasy base does not." },
  { name: "Water bottle", verdict: "yes", material: "plastic", why: "Empty it, squash it and screw the cap back on." },
  { name: "Milk or juice carton", verdict: "no", material: "", why: "It has layers of plastic and foil stuck to the paper, and our sample buyers cannot separate them." },
  { name: "Pickle jar", verdict: "yes", material: "glass", why: "Wipe out the oil and rinse. The metal lid goes with metal." },
  { name: "Chips packet", verdict: "no", material: "", why: "The shiny film is plastic and metal together." },
  { name: "School books", verdict: "yes", material: "paper", why: "Take off the plastic covers and tie the books in a stack." },
  { name: "Shop receipt", verdict: "no", material: "", why: "Most receipts are thermal paper, which has a chemical coating." },
  { name: "Egg tray", verdict: "yes", material: "cardboard", why: "Paper trays only, dry and without broken egg. Plastic trays go with plastic." },
  { name: "Drink can", verdict: "yes", material: "metal", why: "Drain it. You can squash it to save space." },
  { name: "Broken drinking glass", verdict: "no", material: "", why: "It can cut our crew, and it is not the same glass as jars." },
  { name: "Polythene bag", verdict: "no", material: "", why: "Thin bags tangle in sorting. Reuse them for as long as they last." },
  { name: "Phone charger", verdict: "yes", material: "electronics", why: "Tie up the cable and keep it out of the other bags." },
  { name: "Power bank", verdict: "ask", material: "electronics", why: "It has a lithium battery inside. Keep it apart and message us before you add it." },
  { name: "Cooking oil bottle", verdict: "part", material: "plastic", why: "Fine once you have drained it and washed it with soap. Not while it is still oily." },
  { name: "Spray can", verdict: "ask", material: "metal", why: "Only when completely empty. Do not pierce or crush it. Ask us first." },
  { name: "Tube light", verdict: "no", material: "", why: "It is fragile and contains a little mercury. Keep it whole and do not put it in any bag." },
  { name: "Foam food box", verdict: "no", material: "", why: "Foam is mostly air and usually greasy, so our sample buyers do not take it." },
  { name: "Old frying pan", verdict: "yes", material: "metal", why: "A handle that does not come off is fine." }
];
/* Starting points for the business form. kg is a guess for one visit, for you to change. */
const BUSINESS_TYPES = [
  { id: "office", name: "Office", streams: ["paper", "cardboard", "plastic"], kg: 40, cadence: "fortnightly", containers: "crates", note: "Mostly printer paper and delivery cartons, with drink bottles from the pantry." },
  { id: "cafe", name: "Cafe or restaurant", streams: ["cardboard", "metal", "glass", "plastic"], kg: 60, cadence: "weekly", containers: "sacks", note: "Supplier cartons, food tins, sauce bottles and jars. Rinsing at closing time keeps insects away." },
  { id: "shop", name: "Small shop", streams: ["cardboard", "plastic"], kg: 30, cadence: "weekly", containers: "none", note: "Flattened cartons take most of the space. Tie them as you open stock." }
];
const CADENCES = [
  { id: "weekly", name: "Weekly", visits: 4 },
  { id: "fortnightly", name: "Fortnightly", visits: 2 },
  { id: "monthly", name: "Monthly", visits: 1 }
];
const CONTAINERS = [
  { id: "none", name: "We have our own" },
  { id: "crates", name: "Stacking crates" },
  { id: "sacks", name: "Sacks on a frame" },
  { id: "advice", name: "Not sure, please advise" }
];
