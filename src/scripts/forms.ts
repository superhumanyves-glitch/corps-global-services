/* =============================================================================
   FORMS.TS — één generieke submit-handler voor alle formulieren
   =============================================================================
   Werking nu (zonder backend):
   1. Als `bedrijf.formulierEndpoint` in content.ts is ingevuld → POST als JSON
      naar dat endpoint (werkt o.a. direct met Formspree).
   2. Zo niet → mailto-fallback: opent het e-mailprogramma met de ingevulde
      gegevens, en logt de inzending in de console.

   Later een echte backend aansluiten = alleen `formulierEndpoint` invullen
   in content.ts. Aan dit bestand hoef je niets te wijzigen.
   ========================================================================== */

type FormOpties = {
  /** Onderwerpregel voor de (fallback-)e-mail */
  onderwerp: string;
  /** E-mailadres waar de mailto-fallback naartoe gaat */
  email: string;
  /** Endpoint-URL; leeg = mailto-fallback */
  endpoint: string;
};

export function koppelFormulier(formId: string, opties: FormOpties): void {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (!form) return;

  const succes = form.querySelector<HTMLElement>('.formulier-melding--succes');
  const fout = form.querySelector<HTMLElement>('.formulier-melding--fout');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    succes?.classList.remove('zichtbaar');
    fout?.classList.remove('zichtbaar');

    const data = Object.fromEntries(new FormData(form).entries());

    if (opties.endpoint) {
      // Echte backend (bijv. Formspree of eigen API)
      try {
        const res = await fetch(opties.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ onderwerp: opties.onderwerp, ...data }),
        });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        form.reset();
        succes?.classList.add('zichtbaar');
      } catch (err) {
        console.error('Formulier versturen mislukt:', err);
        fout?.classList.add('zichtbaar');
      }
      return;
    }

    // Tijdelijke fallback: log + open e-mailprogramma met ingevulde gegevens
    console.log(`[formulier: ${opties.onderwerp}]`, data);
    const body = Object.entries(data)
      .map(([veld, waarde]) => `${veld}: ${waarde}`)
      .join('\n');
    const mailto =
      `mailto:${opties.email}` +
      `?subject=${encodeURIComponent(opties.onderwerp)}` +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    succes?.classList.add('zichtbaar');
  });
}
