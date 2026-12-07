/**
 * Single source of truth for brand + contact data.
 *
 * Everything marked TODO is a placeholder the client still has to supply -- see
 * PLAN.md section 7. Nothing here is invented; blanks stay blank until confirmed.
 */

export const site = {
  name: "Лабораторија на вештини",
  tagline: "едукативен центар",
  // TODO(client): confirm the Cyrillic brand name and supply the Cyrillic logo (ideally SVG).
  // The bundled logo is the English "SKILLS LAB" lockup.
  description:
    "Едукативен центар за обуки, работилници и мастер-класови од областа на лидерството, менаџментот, комуникациските вештини и професионалниот развој.",
} as const;

export const contact = {
  phoneDisplay: "071 388 876",
  phoneHref: "tel:+38971388876",
  viberHref: "viber://chat?number=%2B38971388876",
  email: "vestini.lab@gmail.com",
  // TODO(client): address and social links for the footer.
  address: "",
  social: [] as { label: string; href: string }[],
} as const;

/**
 * The one call to action on the page: the phone number, on every breakpoint.
 * Desktop shows the number as text rather than a form link, so the visitor can
 * dial it by hand where `tel:` does nothing.
 */
export const cta = {
  label: "Јави се",
  href: contact.phoneHref,
  display: contact.phoneDisplay,
} as const;

export const nav = [
  { label: "Теми", href: "#temi" },
  { label: "Мисија", href: "#misija" },
  { label: "Галерија", href: "#galerija" },
  { label: "Болоња", href: "#bolonja" },
] as const;
