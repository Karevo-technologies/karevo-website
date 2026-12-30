// Site-wide settings and contact details, kept in one place.

// Set in next.config.ts from NEXT_PUBLIC_APP_URL (or VITE_APP_URL).
export const APP_URL = process.env.KAREVO_APP_URL ?? "https://app.karevo.id";
export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;

export const SITE_URL = "https://www.karevo.id";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Why Karevo", href: "/why-karevo" },
  { label: "Features", href: "/features" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact us", href: "/contact" },
] as const;

export const WHATSAPP_URL = "https://chat.whatsapp.com/JXtPVDJgNI7EalIMnTmbX9?s=cl&p=i&ilr=0";

export const PHONES = [
  { label: "+234 807 604 1327", href: "tel:+2348076041327" },
  { label: "+234 707 032 8209", href: "tel:+2347070328209" },
] as const;

export const LOCATION = "Ogbomoso, Oyo State";
