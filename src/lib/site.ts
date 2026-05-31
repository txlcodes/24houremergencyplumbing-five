export const site = {
  name: "24 Hour Emergency Plumber NYC",
  borough: "Brooklyn",
  phone: "(347) 462-0214",
  phoneHref: "tel:+13474620214",
  address: "915 43rd St, Brooklyn, NY 11219",
  mapsHref: "https://maps.google.com/?q=915+43rd+St+Brooklyn+NY+11219",
  hours: "Open 24 Hours · 7 Days a Week",
  tagline: "Brooklyn's around-the-clock emergency plumbers",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Service Area", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  title: string;
  desc: string;
  icon: string;
  img: string;
};

export const services: Service[] = [
  {
    title: "Emergency Repairs",
    desc: "Burst pipes, flooding and sudden leaks handled fast — any hour, any day. We arrive promptly and work efficiently.",
    icon: "Siren",
    img: "/images/pipe-burst.jpg",
  },
  {
    title: "Drain Cleaning",
    desc: "Clogged sinks, tubs, toilets and floor drains cleared with professional equipment and lasting results.",
    icon: "Waves",
    img: "/images/drain.jpg",
  },
  {
    title: "Sewer Service",
    desc: "Main sewer line blockages located and cleared, with camera inspection to confirm the fix.",
    icon: "Pipette",
    img: "/images/sewer.jpg",
  },
  {
    title: "Water Heaters",
    desc: "Repair, replacement and installation of tank and tankless water heaters for reliable hot water.",
    icon: "Flame",
    img: "/images/heater.jpg",
  },
  {
    title: "Pipe Repair & Re-Piping",
    desc: "Broken, leaking or aging pipes repaired or replaced to code — copper, PVC and more.",
    icon: "Wrench",
    img: "/images/hero.jpg",
  },
  {
    title: "Fixtures & Remodels",
    desc: "Faucets, sinks, toilets and full bath plumbing installed cleanly and built to last.",
    icon: "ShowerHead",
    img: "/images/bath.jpg",
  },
];

export const reasons = [
  {
    title: "Available 24/7",
    desc: "Day or night, weekends and holidays — experienced professionals ready whenever an emergency strikes.",
    icon: "Clock",
  },
  {
    title: "Prompt Arrival",
    desc: "We arrive on time and work quickly and efficiently to get your plumbing back up and running.",
    icon: "Zap",
  },
  {
    title: "Competitive Rates",
    desc: "Fair, honest pricing — plus financing options to help you manage the cost of larger repairs.",
    icon: "BadgeDollarSign",
  },
  {
    title: "Experienced Pros",
    desc: "Years of experience fixing every kind of plumbing problem, from a clogged drain to a broken main.",
    icon: "Award",
  },
];

export const stats = [
  { value: "24/7", label: "Always Available" },
  { value: "365", label: "Days a Year" },
  { value: "Financing", label: "Options Available" },
  { value: "Brooklyn", label: "& All NYC" },
];

export const steps = [
  {
    step: "I",
    title: "Call Us Anytime",
    desc: "Reach a real person at (347) 462-0214 — 24 hours a day, every day of the year.",
  },
  {
    step: "II",
    title: "Prompt Arrival",
    desc: "An experienced plumber heads your way quickly, fully equipped for the job.",
  },
  {
    step: "III",
    title: "Honest Quote",
    desc: "We diagnose the issue and explain the fix with competitive, upfront pricing — financing available.",
  },
  {
    step: "IV",
    title: "Fixed Right",
    desc: "Efficient, professional repair that gets your plumbing back up and running — and stays fixed.",
  },
];

export const testimonials = [
  {
    name: "Daniel R.",
    area: "Borough Park, Brooklyn",
    text: "Water heater died on a freezing night and they were here within the hour. Professional, fair price, and they walked me through the financing. Couldn't ask for more.",
  },
  {
    name: "Aisha M.",
    area: "Sunset Park, Brooklyn",
    text: "Burst pipe flooding the kitchen at 3 AM — they actually answered and showed up fast. Calm, efficient, and cleaned everything up. My go-to plumber now.",
  },
  {
    name: "Vincent T.",
    area: "Bay Ridge, Brooklyn",
    text: "Main sewer line backed up across the whole house. They cleared it, ran a camera to be sure, and the price was honest. True professionals.",
  },
];

export const areas = [
  "Borough Park",
  "Sunset Park",
  "Bay Ridge",
  "Park Slope",
  "Bensonhurst",
  "Williamsburg",
  "Brooklyn Heights",
  "Flatbush",
  "Bushwick",
  "Dyker Heights",
  "Gravesend",
  "Crown Heights",
];

export const faqs = [
  {
    q: "Are you really available 24 hours?",
    a: "Yes. 24 Hour Emergency Plumber NYC is available 24/7, every day of the year. When you call (347) 462-0214, a real person is ready to help — even in the middle of the night.",
  },
  {
    q: "How quickly can you get to me in Brooklyn?",
    a: "We're based at 915 43rd St in Brooklyn and arrive promptly. Emergencies are given priority so we can get your plumbing back up and running as fast as possible.",
  },
  {
    q: "Do you offer financing?",
    a: "We do. Along with competitive rates, we offer financing options to help you manage the cost of larger repairs and installations.",
  },
  {
    q: "What kinds of jobs do you handle?",
    a: "Everything — broken and burst pipes, clogged drains, sewer backups, water heaters, fixtures, re-piping and general emergency repairs. Our team has years of experience with every kind of plumbing problem.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve all of Brooklyn — including Borough Park, Sunset Park, Bay Ridge, Park Slope, Williamsburg and beyond — as well as the wider NYC area.",
  },
];
