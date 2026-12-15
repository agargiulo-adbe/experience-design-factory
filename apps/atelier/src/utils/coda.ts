/** Copiato da axa-quando-serve (15 dic 2026), non importato: ogni app tiene i suoi util.
 *
 * coda — la frase non chiude a capo su una o due parole sole (famiglia `F` di
 * audit:wrap). Gli ultimi tre GRUPPI di ogni frase finiscono in un blocco inline
 * (`.ex-frase`, già nel global.css con il suo perché) e vanno a capo insieme.
 *
 * Un gruppo è ciò che sta fra due spazi NORMALI: le parole già unite da `lega`
 * con lo spazio unificatore contano come una — è come le conta l'audit, ed è la
 * ragione per cui la prima versione («tre parole») lasciava ancora code orfane.
 * E così una parola di servizio legata alla seguente entra nel blocco con lei,
 * invece di restare fuori, appesa, davanti al blocco.
 * Non si usa lo spazio unificatore sull'intera coda: sul blocco sborda.
 */
const FRASE = /(?<![^ ])((?:[^ ]+ ){0,2}[^ ]+?[.?!:]»?)(?= |$)/gu;
const FINE = /(?<![^ ])((?:[^ ]+ ){0,2}[^ ]+)$/u;
export const coda = (s: string): string => {
  let out = s.replace(FRASE, '<span class="ex-frase">$1</span>');
  if (!/[.?!:]»?$/.test(s.trim()) && !/<\/span>$/.test(out)) {
    // La coda si cerca solo DOPO l'ultimo blocco già chiuso. Prima la cercava su tutta la
    // stringa, e quando la frase precedente era corta (lega la rende un gruppo solo, «In AXA:»)
    // i tre gruppi finali comprendevano il tag appena inserito: a schermo usciva
    // `class="ex-frase">` come testo.
    const cut = out.lastIndexOf('</span>');
    const testa = cut < 0 ? '' : out.slice(0, cut + 7);
    out = testa + out.slice(testa.length).replace(FINE, '<span class="ex-frase">$1</span>');
  }
  return out;
};
