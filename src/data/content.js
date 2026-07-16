export const expertise = [
  "UEFA Qualified Coaches",
  "Experience Leading Teams In Scottish Elite Football Academies",
  "International Coaching Experience — USA & Sweden",
  "Professional Football Playing Experience",
];

export const locationBadges = ["Corstorphine Area", "S. Queensferry / Kirkliston"];

export const sessionTypes = [
  {
    number: "01",
    tag: "Individual",
    tagline: "Personal Focus",
    title: "1-2-1 Sessions",
    description: "Tailored 1-2-1 Sessions are available for any age and ability level",
  },
  {
    number: "02",
    tag: "Team",
    tagline: "2-8 Players",
    title: "Small Group Sessions",
    description: "Small Group Sessions are available for groups of similar age and ability level",
  },
  {
    number: "03",
    tag: "Clubs",
    tagline: "Ongoing Contracts",
    title: "Team / Club Coaching",
    description: "Structured coaching for grassroots teams and clubs looking to add regular training sessions",
  },
];

export const availability = [
  { day: "Monday", slot: "6PM - 8PM" },
  { day: "Tuesday", slot: "5PM - 8PM" },
  { day: "Thursday", slot: "5PM - 8PM" },
  { day: "Friday", slot: "4PM - 7PM" },
  { day: "Saturday", slot: "AM" },
  { day: "Sunday", slot: "AM/PM" },
];

export const pillars = [
  {
    title: "Player Specific",
    description: "Tailored to your individual profile.",
  },
  {
    title: "Position Specific",
    description: "Tailored position based training",
  },
  {
    title: "Technical",
    description: "Ball mastery & passing",
  },
  {
    title: "Conditioning",
    description: "Football-specific fitness & speed.",
  },
];

export const locations = [
  { area: "Corstorphine Area", place: "Gyle Park" },
  { area: "S. Queensferry / Kirkliston", place: "and Surrounding Areas" },
  { area: "Fife", place: "and Surrounding Areas" },
];

export const packages = [
  {
    name: "1-2-1 Sessions",
    price: "£35",
    unit: "Per 60-minute session",
    features: [
      "Individual performance analysis",
      "Tailored developmental plan",
      "Corstorphine / S. Queensferry areas",
    ],
  },
  {
    name: "Small Group",
    price: "Flexible",
    unit: "Per player (2-8 players)",
    features: [
      "Competitive",
      "Position-specific drills",
      "Social & team focus",
      "Fixed weekly slots",
    ],
  },
  {
    name: "Block Booking (5 Sessions)",
    price: "£155",
    unit: "Multi-session 1-2-1 package",
    features: [
      "5 x 60-minute sessions",
      "Progress tracking report after 5 sessions",
      "Save £20 on total price",
    ],
    highlight: true,
  },
];

export const bookingSessionTypes = [
  "1-2-1 Session",
  "Small Group",
  "Block Booking (1-2-1)",
  "Conditioning Programme Enquiry",
  "Team / Club Coaching Enquiry",
];

export const contact = {
  phone: "07535874841",
  phoneHref: "tel:+447535874841",
  email: "ryanbaptie2@gmail.com",
  handle: "@playerperformancezone",
  whatsappNumber: "447535874841",
};

export function buildWhatsappHref(message) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
