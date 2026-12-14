/** Dati del sito che non vengono dal Figma. */

export const SITE_NAME = 'Emanuele Giovanili';

/**
 * La firma che chiude **ogni** titolo di pagina.
 *
 * Prima non esisteva: ogni titolo era una stringa intera nel dizionario, e la
 * firma stava scritta sette volte — sei nei dizionari e una dentro
 * `Progetto.astro`. Nessuno la chiamava "suffisso" perche' non c'era niente da
 * chiamare: c'erano sette copie che potevano divergere, e il modo in cui lo si
 * scopre e' un titolo diverso dagli altri su una pagina sola.
 *
 * Il valore e' quello deciso dal committente, in tutte e due le lingue: e' il
 * suo nome e il suo mestiere, e non si traduce.
 */
export const MARCHIO = 'Emanuele Giovanili - Web & Product Designer';

/**
 * Il titolo di una pagina interna: il suo nome, poi la firma.
 *
 * La home non la usa — li' il titolo **e'** la firma, senza nome di pagina
 * davanti. `verify:build` controlla che ogni titolo del sito finisca con
 * `MARCHIO`, cosi' una pagina nuova che se la dimentica non arriva in
 * produzione.
 */
export function titoloConMarchio(nome: string): string {
  return `${nome} — ${MARCHIO}`;
}

/**
 * L'indirizzo di contatto: quello a cui arriva il form **e** quello mostrato
 * su /contact.
 *
 * Uno solo, e non per economia. Per un giro ne sono esistiti due — questo e
 * una copia dentro i dizionari — e bastava cambiarne uno per mostrare a
 * schermo un indirizzo e spedire le mail a un altro. Un difetto che nessuna
 * sonda vede, perche' a schermo tutto sembra giusto.
 *
 * Non e' nel Figma: l'ha scelto il committente. Finche' non c'e' un backend
 * (NOTES.md B3) il form apre il client di posta con `mailto:`, quindi questo
 * indirizzo sta **in chiaro nel sorgente pubblico e nel JavaScript del sito**:
 * e' leggibile da chiunque e raccoglibile da uno scraper. E' una conseguenza di
 * `mailto:`, non un difetto di questa riga, e la risposta se il problema si
 * pone e' un backend, non offuscare la stringa.
 *
 * Il dominio e' passato da `.it` a `.com` su richiesta del committente.
 * **Resta da verificare che `.com` sia registrato e che la casella esista**
 * (NOTES.md B21): se non lo e', queste mail continuano a non arrivare da
 * nessuna parte, e il sito lo mostra pure in pagina.
 */
export const CONTACT_EMAIL = 'hello@emanuelegiovanili.com';

/**
 * Il telefono, nella forma che va nei dati strutturati.
 *
 * In pagina su /contact si legge `+39 3313521295`, com'e' nel Figma. Qui ha
 * gli spazi perche' e' la forma che il committente ha dato per `telephone`.
 * Due forme dello stesso numero: e' voluto, ed e' segnalato — se un giorno il
 * numero cambia, cambia in due posti.
 */
export const CONTACT_PHONE = '+39 331 352 1295';

/**
 * I profili esterni, in un posto solo.
 *
 * Li usano i link del footer **e** `sameAs` nei dati strutturati, che e' il
 * punto in cui un motore di ricerca capisce che quei profili e questo sito
 * sono la stessa persona. Il committente ha chiesto esplicitamente che
 * l'elenco stia in un posto solo perche' cambiera'.
 *
 * Fuori restano per ora Contra e Malt — c'erano in `sameAs` e li ha tolti lui
 * — e Twine, che dichiara la localita' sbagliata e non linka il sito: ci
 * entra quando e' corretto, o mai.
 */
export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/emanuele-giovanili',
  instagram: 'https://www.instagram.com/whereisemanuelegiovanili',
} as const;

/**
 * L'immagine che si vede quando qualcuno incolla un link del sito.
 *
 * Sta in `src/assets/og/anteprima.jpg` — 1200x630, la misura che Facebook,
 * LinkedIn, WhatsApp e Twitter si aspettano — e la fornisce il committente.
 *
 * **Larghezza e altezza non si scrivono qui.** Le prende `Base.astro`
 * dall'import dell'immagine, cioe' dal file: dichiarare 1200x630 a mano
 * vorrebbe dire che il giorno che il file cambia misura i due numeri restano
 * quelli vecchi, e nessuno se ne accorge, perche' l'anteprima la vede solo chi
 * incolla il link da un'altra parte.
 *
 * Il testo alternativo sta nei dizionari (`comune.anteprimaAlt`): e' una
 * descrizione, e le descrizioni hanno una lingua.
 */

/** Un href ancora da riempire, per non pubblicare un link che non porta da nessuna parte. */
export function isPlaceholder(href: string): boolean {
  return href === '#';
}
