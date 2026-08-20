export const services = [
  {
    tag: "1-to-1",
    title: "Personal Training",
    price: "£50",
    unit: "/ hour",
    note: "First 3 sessions £40 each — see intro offer below",
    photo: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=900&auto=format&fit=crop",
    bullets: [
      "Fully personalised programme",
      "I bring the equipment, you bring the effort",
      "Home, garden or local park",
      "Ongoing support between sessions",
    ],
    service: "1to1",
  },
  {
    tag: "Small group",
    title: "Group Training",
    price: "Get a quote",
    unit: "",
    note: "Priced by group size & location",
    photo: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?q=80&w=900&auto=format&fit=crop",
    bullets: [
      "Train with friends, family or colleagues",
      "Cost split across the group",
      "Same coaching quality, shared energy",
      "Outdoor or at-home sessions",
    ],
    service: "group",
  },
  {
    tag: "Remote",
    title: "Online Coaching",
    price: "£35",
    unit: "/ hour",
    note: "2–4 sessions/week · min. 3 month programme",
    photo: "https://images.unsplash.com/photo-1600026453346-a44501602a02?q=80&w=900&auto=format&fit=crop",
    bullets: [
      "Live coached video sessions",
      "Programme built for your equipment/space",
      "Regular check-ins & adjustments",
      "Train from anywhere",
    ],
    service: "online",
  },
];

export const packages = [
  { name: "Single session", price: "£50", note: "Pay as you go", featured: false },
  { name: "4-session package", price: "£180–£190", note: "~£45–47/session", featured: true },
  { name: "8-session package", price: "£340–£360", note: "~£42–45/session", featured: false },
  { name: "12-session package", price: "£480–£510", note: "~£40–42/session", featured: false },
];

export const steps = [
  { n: "01", title: "Choose service", body: "1-to-1, group or online." },
  { n: "02", title: "Pick date & time", body: "See real availability for your area." },
  { n: "03", title: "Your details", body: "Goals, location & anything I should know." },
  { n: "04", title: "Pay securely", body: "Card, Apple Pay or Google Pay." },
  { n: "05", title: "Get confirmed", body: "Instant booking confirmation." },
  { n: "06", title: "Reminder", body: "A nudge before every session." },
];

export const postcodes = [
  ["N2", "East Finchley"], ["N3", "Finchley"], ["N11", "Friern Barnet"], ["N12", "North Finchley"],
  ["N14", "Southgate"], ["N20", "Whetstone"], ["EN4", "Barnet"], ["EN5", "High Barnet"],
  ["N1", "Islington"], ["NW1", "Camden"], ["N19", "Archway"], ["N22", "Wood Green"],
  ["N17", "Tottenham"], ["N8", "Crouch End"], ["E17", "Walthamstow"],
];

export const runs = [
  { area: "Barnet & Finchley", detail: "N2 · N3 · N12 · EN4 · EN5 — usually Monday mornings & Wednesday afternoons." },
  { area: "Islington & Camden", detail: "N1 · NW1 · N19 — usually Tuesdays & Thursdays." },
  { area: "Southgate & Wood Green", detail: "N14 · N20 · N22 · N17 — usually Fridays & Saturday mornings." },
];

// Facebook reel URLs supplied by the client — rendered as hover-to-play embeds.
export const reels = [
  { href: "https://www.facebook.com/reel/1791207398471851/", label: "Session highlight" },
  { href: "https://www.facebook.com/reel/3165382343600623/", label: "Form breakdown" },
  { href: "https://www.facebook.com/reel/746756741148686/", label: "Client training" },
  { href: "https://www.facebook.com/reel/1124135223099255/", label: "Outdoor session" },
];

export const quals = [
  "Level 3 NVQ Diploma in Personal Training (QCF)",
  "Level 3 Diploma in Personal Training & Instruction (QCF)",
  "Level 3 Diploma in Exercise Referral (QCF)",
  "Level 2 Certificate in Fitness Instructing — Gym Based Exercise (QCF)",
  "Certificate in Nutrition — Optimum Nutrition for Health",
];
