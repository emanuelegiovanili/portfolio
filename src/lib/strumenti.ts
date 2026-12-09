/**
 * I tool con cui un progetto e' fatto.
 *
 * Nel Figma (473:152, 473:224, 473:249) sono tre celle sotto la descrizione,
 * una per tool, con il logo a colori alto 32. Qui sono un **dato del
 * progetto**: ogni case study dichiara i suoi, e la pagina disegna una cella
 * per ciascuno. Il file del Figma li mostra tutti e tre insieme "per
 * dimostrazione" — parole del committente — quindi quello che vale e' l'elenco
 * nel JSON, non quello che si vede nel frame.
 *
 * ---------------------------------------------------------------------------
 * PERCHE' I LOGHI STANNO QUI DENTRO E NON SU UN CDN
 *
 * Sono gli SVG esportati dal file, mandati dal committente. Stanno nel
 * repository perche' un logo caricato da fuori e' una richiesta in piu' che
 * puo' fallire, e perche' le regole del progetto vogliono le icone **inline**:
 * un `<img src="logo.svg">` non eredita niente dalla pagina e non si puo'
 * nemmeno colorare.
 *
 * Non li ho ridisegnati e non ne ho preso i tracciati da un pacchetto di
 * icone: i marchi altrui si riproducono come li da' chi li possiede. Le
 * versioni di `simple-icons` sono a tinta unita, e il Figma li vuole a colori.
 * ---------------------------------------------------------------------------
 */

/** Le chiavi ammesse in `strumenti` dentro il JSON di un progetto. */
export const STRUMENTI = ['figma', 'shopify', 'wordpress'] as const;
export type Strumento = (typeof STRUMENTI)[number];

/**
 * Il nome con cui ogni tool si presenta.
 *
 * Non e' decorazione: il logo e' l'unico contenuto della cella, non c'e'
 * nessuna etichetta accanto, e chi usa un lettore di schermo sentirebbe un
 * blocco vuoto. Questo nome diventa il `<title>` dell'SVG, cioe' il suo
 * testo alternativo. Maiuscole come le scrive chi possiede il marchio.
 */
export const NOME_STRUMENTO: Record<Strumento, string> = {
  figma: 'Figma',
  shopify: 'Shopify',
  wordpress: 'WordPress',
};

/**
 * Quanti ne entrano in una riga.
 *
 * A lg le celle sono 1x1 a partire dalla colonna 8 e la griglia finisce alla
 * 11: quattro. A base sono 2x2 dalla colonna 2 e il contenuto finisce alla 9:
 * ancora quattro. Il limite sta anche nello schema della collection, cosi' un
 * quinto tool ferma la build invece di uscire fuori griglia.
 */
export const MAX_STRUMENTI = 4;
