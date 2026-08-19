// Quiet Systems direction: keep founder-editable contact details centralized and visibly honest.
export const siteConfig = {
  brand: "AutoGroX",
  location: "Ahmedabad, Gujarat, India",
  phone: "8780364767",
  email: "autogroxai@gmail.com",
  domain: "[DOMAIN]",
  linkedIn: "[LINKEDIN_URL_OR_REMOVE]",
  formDestination: "[FORM_DESTINATION]",
  legalLine: "AutoGroX is a brand of Sukhadia Chandnani Ventures LLP.",
} as const;

export const contactHref = (value: string) =>
  value.startsWith("[") ? undefined : `tel:${value.replace(/[^+\d]/g, "")}`;

export const emailHref = (value: string) =>
  value.startsWith("[") ? undefined : `mailto:${value}`;

export const isPlaceholder = (value: string) => value.startsWith("[");
