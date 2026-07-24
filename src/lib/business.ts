export const business = {
  name: "Vinyl and Gutterworks of Shelbyville",
  legalName: "Vinyl and Gutterworks of Shelbyville",
  tagline: "Shelbyville's Trusted Home Improvement Professionals Since 2003",
  phone: "931-684-7772",
  phoneHref: "tel:+19316847772",
  email: "dodeneal@hotmail.com",
  emailHref: "mailto:dodeneal@hotmail.com",
  serviceArea: "Shelbyville, TN & Surrounding Communities",
  city: "Shelbyville",
  state: "TN",
  zip: "37160",
  facebook:
    "https://www.facebook.com/people/Vinyl-and-Gutterworks-of-Shelbyville/100063746672040/",
  foundedYear: 2003,
  siteUrl: "https://www.vinylandgutterworks.com",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/vinyl-siding", label: "Vinyl Siding" },
  { href: "/gutters", label: "Gutters" },
  { href: "/replacement-windows", label: "Replacement Windows" },
  { href: "/our-work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
] as const;
