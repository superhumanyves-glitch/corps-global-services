/**
 * Hulpfunctie voor interne links.
 *
 * Op het echte domein staat de site in de root ("/contact").
 * Op de GitHub Pages-demo staat hij in een submap
 * ("/corps-global-services/contact"). Deze functie plakt automatisch
 * het juiste voorvoegsel voor de omgeving waarin gebouwd wordt.
 *
 * Gebruik in componenten: href={pad('/contact')}
 */
export function pad(p: string): string {
  const basis = import.meta.env.BASE_URL.replace(/\/$/, '');
  return basis + p;
}
