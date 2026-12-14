# NOTES — scostamenti consapevoli e difetti del file

Ogni voce elenca cosa fa il codice, cosa fa il Figma, e perché divergono.
File Figma: `JnQzL6FnsjioRZNZQYoz9Q`. Frame di riferimento in `README.md`.

---

## 1. Decisioni prese su richiesta del committente (18 set 2026)

| # | Decisione | Effetto sul codice |
|---|---|---|
| D1 | Fondo dei blocchi **sempre `rgba(247,246,249,.5)`** | Uniformato. Nel Figma il fondo è misto: opaco su `265:1082`, `266:1123`, `299:310`, `300:354`, `300:432`; al 50% su hero description, skill card, about, form, footer; assente (trasparente) su logo, hero text, CTA, paginazione e frecce |
| D2 | Blocchi viola **restano opachi** e senza bordo | Scelta mia dentro D1: `#603CFF` al 50% su fondo off-white diventa lavanda e perde la funzione di accento. Coerente col Figma, che non applica mai alpha al viola |
| D3 | Linee di griglia **anche sui bordi** del contenitore | Il frame desktop ha solo linee interne (verticali 120→1320, orizzontali da y=120); i frame 390 e 767 hanno anche le linee di bordo. Uniformato sulla versione mobile |
| D4 | Marquee **full bleed a tutti i tier** | Nel Figma sfora solo a 767 (1440px su 767). A 1440 e a 390 è a filo viewport |
| D5 | Frecce prev/next dei testimonial **solo a desktop** | Confermato dal committente. `266:1177` non ha equivalente nei frame 767 e 390 |
| D6 | Ordine di entrata delle Skill card: **Product Design → Web Design → Branding** | Cioè `262:937` → `262:939` → `262:930`. Coincide con l'ordine per riga (9, 10, 12) |
| D7 | Copertina Spotify: **valori reali del Figma** | `get_motion_context` su `301:543`: rotazione da `0.017rad` a `-6.266rad` in **2,515428s**, `linear`, infinita, **senso antiorario**. Non i +360°/1s di `disc-3` proposti in `home-handoff` §9 |
| D8 | Nome canonico del tag: **`Product`** | Il filtro su `/works` dice `Product`, la card di `/works/[slug]` e quella di Seezy su `/works` dicono `Product Design`. Vince `Product` |

## 2. Decisioni prese in autonomia (mandato del committente)

| # | Decisione | Motivo |
|---|---|---|
| D9 | Breakpoint **md ≥ 720px**, **lg ≥ 1200px** | Le fonti ne davano tre serie incompatibili: `grid-system` §2 dice 680/1200, il codice in §3 dichiara solo 1200, `home-handoff` §3 dice 768/1280. A 680 la cella vale 68px contro i 76,7 del disegno (11% sotto) e i due campi affiancati del form scendono a 203px: regge, ma senza margine. 720 dà 72px di cella e nessun campo sotto i 215px |
| D10 | `text-box-trim: trim-both` + `text-box-edge: cap alphabetic` su **tutti** i display Getai | Nel Figma è applicato in modo irregolare: c'è su `274:1931`, `274:1933`, `300:355`, `268:1255`, `266:1126`, `266:1101`; **manca** su `299:311` ("My secret recipe") e `300:433` ("Now playing"), entrambi Getai 40px. Senza trim la posizione dipende dalle metriche di Getai e non è deterministica, quindi uniformo verso il trim |
| D11 | Contatori dei filtri su `/works` **calcolati dalla collection** | Vedi §3.1: il numero scritto nel Figma è sbagliato |
| D12 | Navigazione invariata rispetto al disegno | `/contact` resta raggiungibile solo da bottone header (`Square-button` variante Mail, viola, `lucide/send`), da "Let's work together" (footer e megamenu) e dal Send button. Non aggiungo voci non disegnate |
| D13 | Il tag `" Web Design"` viene normalizzato a `"Web Design"` | Nel Figma ha uno **spazio iniziale** in tutte e quattro le occorrenze (`265:1081`, `310:1447`, `310:1573`, `310:1580`). Uno spazio iniziale in una chiave di filtro è un bug funzionale, non una scelta tipografica |
| D14 | Indicatore di link attivo del footer **derivato dalla route** | Nel Figma è sotto "Home" su tutte e cinque le pagine (`268:1290`, `310:1405`, `310:1694`, `312:2133`, `274:2041`): il footer è stato ricopiato senza aggiornare lo stato |

---

## 3. Errori del file Figma riprodotti o corretti

### 3.1 Il contatore "All: 4" è sbagliato, i progetti sono 3
I tre progetti su `/works` e i loro tag, letti dai nodi:

| Progetto | Nodo | Tag |
|---|---|---|
| Seezy | `310:1607` | Branding, Product Design |
| TAMA caffè | `310:1569` | Web Design |
| Noranutrizione | `310:1441` | Web Design, Branding |

Conteggi derivati: **Web Design 2, Branding 2, Product 1** — che coincidono esattamente con i tre contatori del Figma. Solo "All" dice 4 invece di 3. Non esiste nessun quarto progetto: il numero è stale. Il codice calcola tutti e quattro i contatori dalla collection.

### 3.2 La paginazione del carosello home dice "1/5"
`299:308` mostra `1/5` con tre progetti in collection. Calcolata a runtime.

### 3.3 Blocchi fuori griglia
Nel codice si usa sempre lo **span**, mai il valore in pixel del Figma.

| Nodo | Pagina | Valore | Atteso | Scarto |
|---|---|---|---|---|
| `321:2861` Contact Form | home 767 | y = 3910 | 3850 | **60px** |
| `321:2815` Primary-button | home 767 | 240×120 a y=1882 | 3×1 a y=1848 | istanza mai riscalata dal desktop |
| `310:1798`, `312:1991` | work-page | x = 114, w = 606 | 120, 600 | 6px |
| `312:1990` | work-page | w = 606 a x = 720 | 600 | sfora la colonna 12 di 6px |
| `300:432` "Now playing" | about | x = 839, w = 361 | 840, 360 | 1px |
| `266:1185`, `310:1502`, `312:2170` Contact Form | home, works, contact | h = 719 | 720 | 1px |
| `310:1502`, `310:1530`, `310:1533` | works | y = 2281 / 2401 / 2761 | 2280 / 2400 / 2760 | 1px |
| `321:2823`, `321:2889`, `321:2898` | home 767 | x = 79 / 78 / 76 | 76,7 | 1-2px |
| vari | home 390 | y a 1832, 1871, 1910, 2300, 3082 | 1833, 1872, 1911, 2301, 3081 | 1px |

### 3.4 `--rows` reali, diversi dalla tabella in `grid-system` §3
La tabella contava l'altezza del **frame**, che ha righe vuote in fondo. Qui il fondo del contenuto.

| Pagina | tier | fondo | righe | tabella diceva |
|---|---|---|---|---|
| `/` | lg | 5040 | **42** | 42 |
| `/` | md | 4851 | **63** | 64 |
| `/` | base | 4095 | **105** | 107 |
| `/about` | lg | 3480 | **29** | 30 |
| `/works` | lg | 3480 | **29** | 29 |
| `/works/[slug]` | lg | 5520 | **46** | 46 |
| `/contact` | lg | 1560 | **13** | 13 |
Nel codice `--rows` non è scritto a mano: è derivato dalla mappa di layout come `max(row + rowSpan - 1)`.

### 3.5 Errori di lingua e di fatto riprodotti, non corretti
- `268:1238` / `310:1529` / `312:2197`: *"I agree with the processing my personal data"*, manca una preposizione. Forma corretta: *"I agree to the processing of my personal data"*. **Riprodotto com'è.**
- Marquee `250:196`: l'etichetta **"Teacher"**. L'insegnamento è finito a settembre 2026. **Riprodotta com'è.**
- `274:2065` bio su `/about`: *"I also teach interface design"*, al presente. Stesso problema. **Riprodotta com'è.**
- Il testo del consenso rimanda a una privacy policy che non esiste.
- `303:1080`, prima scheda della ricetta: *"…how the system comes together. then I look at…"*, punto fermo e poi la minuscola. **Riprodotta com'è.**

### 3.6 Difetti di contenimento
- `300:354` su `/about`: blocco largo 360px (3 colonne) con dentro un testo largo 438px. Sfora di 78px.
- `321:2900` su home 767: `Active Footer Link Indicator` largo 240px dentro un blocco da 154px.
- `314:2674` / `314:2679` su home 390: frecce del carosello 39×39px, sotto il minimo di 44×44 per il touch.
- `310:1788` su work-page: tag "Product Design" (110px di testo) in una cella da 120px.

### 3.7 Rumore da ripulire nel file
- `grid-bg` è alto 6244px su tutte le pagine, indipendentemente dall'altezza del frame. Su `/contact` il frame è alto 1680.
- Frame `empty` 24×24 residui dentro le voci footer mobile e 767 (`314:2700`, `314:2710`, `321:2998`, `321:3003`).
- Due voci footer con testo chiamato `LinkedIn Link` su mobile e 767: una delle due è Instagram.
- `265:1068` si chiama "Previous Testimonial" ma è la freccia del carosello **works**.
- `Frame 157` indica tre cose diverse; `Frame 164` due; `Frame 103` il titolo di sezione su tre pagine.

---

## 4. Correzioni ai documenti di handoff

Verificate sul file, sostituiscono quanto scritto negli handoff.

1. **Le card progetto NON sono immagini nude.** `home-handoff` §10.3 e `pagine-interne` §7.4 lo affermano sulla base di `get_metadata`, che su questi nodi restituisce frame senza figli. Con `get_design_context` compaiono: titolo Getai Black 24px in un blocco 3×1 e uno o due tag Poppins Bold 14px in blocchi 1×1, tutti nell'ultima riga della card. Vale sia per `265:1044` (home) sia per le tre card di `/works`.
2. **`Icon-1x1` (`266:1158`) contiene `;)`**, Poppins Medium 24px. È decorativo. Chiude la domanda aperta in `home-handoff` §10.5.
3. **Esiste un quinto colore non documentato: `#B0ADB9`** (Light Grey). Usato per: nomi dei testimonial inattivi, placeholder e asterischi del form, bordi della `Testimonial Row`, e **il fondo del Send button**.
4. **Il Send button è disegnato nello stato disabilitato.** `314:2226`, `310:1533` e `312:2199` hanno fondo `#B0ADB9`. Non è un bottone primario viola.
5. **Il filtro attivo su `/works` è disegnato**: `310:1587` ("All") ha fondo `#603CFF` e testo `#F7F6F9`; gli altri tre sono off-white con testo nero.
6. **`Square-button 1x1` ha tre varianti, non due**: `Menu` (`lucide/menu`), `Mail` (viola, `lucide/send`), `Profile` (`lucide/user-round`). La variante Profile è nel blocco bottoni dell'hero, non documentata in nessuna mappa.
7. **Il blocco bottoni dell'hero non è in nessuna mappa.** Dentro `255:762` c'è `257:818` con un `Square-button` variante Profile e un `Primary-button-2x1` "Discover more", che occupano l'ultima riga del blocco 3×3.
8. **Il tier md esiste.** `home-handoff` §10.1 lo dà per non disegnato; il frame `321:2716` è completo e verificato. Restano senza md e senza base le quattro pagine interne e il megamenu.
9. **`get_metadata` è inaffidabile sui figli** su molti più nodi di quanto segnalato: oltre a `274:1855`, restituisce frame vuoti anche per `265:1044`, `310:1607`, `310:1569`, `310:1441`, `310:1735`, `310:1831`, `312:1994`, `310:1798`, `312:1990`, `312:1991`, `310:1802`, `310:1807`. Vale come fonte per coordinate e dimensioni, mai per la presenza di contenuto.
10. **`--baseline` non esiste più.** `home-handoff` §2 lo usa come unità delle line-height; `grid-system` §6 lo ritira. Restano validi i valori assoluti: body 16/24, titolo blocco 24/36, meta 12/24.

---

## 6. Fase 1 — come il sistema garantisce l'invariante

### D15. Linee e blocchi stanno nello stesso grid
`grid-system-handoff` §4 proponeva un `.grid-lines` in `position: absolute; inset: 0` con un proprio
`display: grid` e righe in `1fr`. Non e' stato fatto.

Il motivo e' che sarebbero due griglie distinte: quella del contenuto posa tracce da `var(--cell)`,
quella dell'overlay divide in parti uguali l'altezza *misurata* del contenitore. Con la cella
frazionaria (a 1280px vale 105,4167px) i due algoritmi arrotondano in modo diverso, e su 105 righe
lo scarto si accumula. E' lo stesso difetto che il documento attribuiva al `repeating-linear-gradient`,
spostato di un livello.

Qui le linee sono figlie dello **stesso** `.grid` dei blocchi, sotto di essi per `z-index`. Un solo
algoritmo di layout, un solo arrotondamento. Il nodo `aria-hidden` che le raccoglie ha
`display: contents`, quindi non introduce il livello che si voleva evitare.

Per lo stesso motivo le colonne sono `repeat(var(--cols), var(--cell))` e non `repeat(var(--cols), 1fr)`:
con `1fr` le colonne si dividono la larghezza reale, e basta una scrollbar o un padding perche'
smettano di valere `100cqw / --cols`.

### D16. Il blocco disegna solo il filo alto e sinistro
> **Superata da D44 e D45.** Valeva finche' le linee di griglia e i bordi dei componenti erano dello
> stesso colore. Il ragionamento sul modello di scatola resta valido e spiega perche' i fili non
> sono `border`.
Un `border` in CSS sta **dentro** la scatola. Se un blocco alle colonne 3-5 disegnasse anche il
bordo destro, quel bordo occuperebbe l'ultimo pixel dentro la colonna 5, mentre la linea della
colonna 6 occupa il primo pixel dentro la colonna 6: **due pixel scuri adiacenti invece di uno**.
Il bordo alto e sinistro invece cade sullo stesso pixel della linea e ci si sovrappone senza
ispessirla.

Quindi il blocco disegna `border-top` e `border-left`; il lato basso e il lato destro sono la linea
di griglia successiva, che cade esattamente li'. Questo funziona solo perche' le linee stanno anche
sui bordi del contenitore (D3): e' quello che garantisce che una linea esista sempre a destra e
sotto l'ultimo blocco. Se D3 cambiasse, cambierebbe anche questo.

Visivamente il risultato e' identico al Figma: 1px scuro a ogni confine di blocco. Cambia il
meccanismo, non il disegno.

### D17. `--rows` e' derivato, non scritto
Vedi §3.4 per gli errori che la tabella scritta a mano conteneva. `deriveRows()` in
`src/lib/layout.ts` lo calcola come `max(riga + span - 1)` sui blocchi reali, tier per tier. Se un
blocco scende, la pagina cresce e l'ultima linea scende con lui.

La stessa funzione valida le posizioni: un blocco che sforerebbe l'ultima colonna del proprio tier
fa fallire la build con il nome del blocco, invece di creare una colonna implicita che allarga la
griglia e disallinea tutte le linee.

### D18. Interlinea 1.5 ovunque per Poppins, anche dove l'handoff diceva altro
`home-handoff` §2 dava una tabella con `Meta / location 12px / 24px`. Sul nodo reale (`257:834`,
alto 36px per due righe da 12px) sono **12px/18px**, cioe' 1.5 come tutto il resto. Verificato
anche su `255:763` (72px per due righe da 24px) e `255:794` (72px per tre righe da 16px).

L'unica eccezione e' la citazione dei testimonial, `266:1129`, che e' 24px con interlinea **1.75**.

Nessuna `line-height: normal` nel CSS.

### D19. Query a intervallo per le sole regole di visibilita'
`grid-system-handoff` §2 chiede breakpoint in `min-width`, mobile-first. Vale per tutto tranne due
regole: quella che nasconde un blocco nei tier in cui non esiste, e quella che accende il gruppo di
linee giusto. Li' le tre condizioni devono essere **mutuamente esclusive**, altrimenti un blocco
visibile riceve comunque una dichiarazione di `display` e il suo componente non puo' piu' essere
`grid` o `flex`. Sono scritte con la sintassi a intervallo (`720px <= width < 1200px`).

### D20. Font
- **Poppins**: self-hostato da Google Fonts, sottoinsieme **latino**, solo i pesi **500 e 700**, che
  sono i due che il Figma usa.
- **DT Getai Grotesk Display Black**: fornito dal committente, 16 KB, 135 glifi, nessun carattere
  mancante sul copy del sito. `unitsPerEm` 1000, **cap-height 740**.

Il fallback metrico di entrambi e' calcolato dai woff2 reali con `scripts/font-metrics.mjs`, non
stimato. Il `size-adjust` del peso 700 di Poppins e' calcolato contro Arial Regular e non Arial
Bold, perche' Arial Bold non e' misurabile da qui.

### D21. I due font si pareggiano su grandezze diverse
`size-adjust` puo' pareggiare la larghezza media dei glifi **oppure** la cap-height, non entrambe.
Quale conti dipende dal ruolo del font, e sbagliare non e' una sfumatura:

- **Poppins** e' testo di lettura che va a capo davvero. Conta la **larghezza**: pareggiandola, il
  numero di righe non cambia e il blocco di testo resta alto uguale. `size-adjust: 125.37%` per il
  Medium, `130.33%` per il Bold.
- **Getai** sta sotto `text-box-edge: cap alphabetic`, dove la scatola del titolo vale
  `cap-height x font-size` e **nessun override CSS agisce sulla cap-height**: la puo' spostare solo
  `size-adjust`. Pareggiando la larghezza (140,21%) la scatola di un titolo da 64px passerebbe da
  47px a **64px** e il titolo sfonderebbe la propria cella. Pareggiando la cap-height (**103,31%**)
  cambia invece dove va a capo, che su titoli brevi e quasi tutti `nowrap` si nota molto meno.

`scripts/font-metrics.mjs --match cap|width` calcola l'uno o l'altro.

### D22. La catena di `local()` nei fallback
Gli override sono tarati su Arial, che non esiste ovunque. Il `src` elenca quindi
`Arial, Helvetica Neue, Helvetica, Liberation Sans, Arimo`: Helvetica copre macOS, Liberation Sans e
Arimo coprono Linux e hanno le stesse larghezze di avanzamento di Arial.

Se il `src` non risolve **nessun** font, il `@font-face` e' invalido e gli override non vengono
applicati affatto. E' il modo silenzioso in cui questa tecnica smette di funzionare, e nel primo
giro e' successo davvero: con il solo `local('Arial')` il fallback misurava 41,91px invece di 47,36,
cioe' il font di sistema nudo. `npm run verify:type` lo intercetta.

### D23. `font-display: optional` per Getai, con preload
`swap` sposterebbe i titoli a pagina gia' disegnata, e sotto `text-box-trim` lo spostamento sarebbe
di parecchi pixel (vedi D21). `optional` non fa nessuno scambio a meta' strada: usa Getai se e'
pronto al primo paint, altrimenti tiene il fallback per tutta la vita della pagina. CLS zero in
entrambi i casi. Il `preload` in `Base.astro` fa partire la richiesta insieme all'HTML, cosi'
"pronto al primo paint" e' il caso normale.

Poppins resta su `swap`: li' il fallback e' pareggiato in larghezza e lo scambio non muove niente.

### Verifica
`npm run verify` apre `/grid` in Chromium a 320 · 390 · 430 · 719 · 720 · 768 · 1024 · 1199 · 1200 ·
1280 · 1440 · 1680 · 1920, a tre posizioni di scroll, e misura quanto distano i bordi dei blocchi
dai confini di griglia. Non guarda screenshot: legge le coordinate, perche' uno screenshot a 1440
non mostra uno scarto di 0,3px.

Il metodo non sa nulla della mappa di posizionamento: raccoglie i confini disegnati dalle linee
visibili e per ogni bordo di ogni blocco cerca il confine piu' vicino. Se qualcosa si rompe a monte,
si vede comunque.

Include 719/720 e 1199/1200 perche' il salto di tier e' il punto in cui il sistema ha piu'
probabilita' di sbagliare.

`npm run verify:type` verifica che i titoli display abbiano **esattamente** l'altezza dei text node
Figma. Con `line-height: 1` e `text-box: trim-both cap alphabetic` la scatola vale
`cap-height x font-size` per la prima riga piu' un `font-size` pieno per ogni riga successiva, e la
cap-height di Getai e' 0,74em:

| Nodo | Caso | Atteso (Figma) | Misurato |
|---|---|---|---|
| `310:1336` | "My work", 64px, 1 riga | 47 | 47,36 |
| `266:1126` | "People with good taste", 64px, 2 righe | 111 | 111,36 |
| `264:968` | "What's in the mix", 64px, 2 righe | 111 | 111,36 |
| `266:1101` | hero, 204px, 2 righe | 355 | 354,95 |

E' la conferma che `text-box-trim` e' davvero quello che il Figma applica: i quattro numeri vengono
dai text node, non da una formula riscritta.

---

## 7. Fase 2 — componenti condivisi

### D24. Il Send button e' davvero disabilitato, non dipinto di grigio
`314:2226`, `310:1533` e `312:2199` hanno fondo `#B0ADB9` su tutte e tre le pagine. Non e' un
bottone primario di un altro colore: e' lo **stato disabilitato**, disegnato con il form vuoto. E'
l'unico stato oltre al default che il Figma contenga, insieme al filtro attivo su `/works`.

Nel codice il bottone parte con l'attributo `disabled` nell'HTML, quindi senza JavaScript resta
esattamente com'e' disegnato, e un piccolo listener lo accende quando il form diventa valido.
Renderlo grigio e basta avrebbe riprodotto il pixel e perso il significato.

Il colore del bottone **abilitato** non e' disegnato da nessuna parte: uso il viola degli altri
bottoni primari. E' un'inferenza, segnalata qui perche' e' l'unico modo di avere un form usabile.

### D25. lucide-static 1.47, non 0.544
`blender` non esiste nella 0.x: e' stato aggiunto nella 1.x. Il Figma lo usa su `/about`
(`299:332`), e il glifo renderizzato dal file e' una caraffa da frullatore, non le due
circonferenze sovrapposte di `blend`, che sarebbe stata la sostituzione ovvia e sbagliata.

Tutti e diciassette i glifi sono stati renderizzati e guardati uno per uno prima di considerarli
equivalenti a quelli del Figma. `chef-hat` non e' cambiato fra le due versioni, quindi il favicon
resta valido.

### D26. Le icone sono diciassette, non sedici
`pagine-interne` §5 ne conta sedici. Manca `user-round`, che sta nella variante **Profile** del
`Square-button`, nel blocco bottoni dell'hero: un blocco che nessuna mappa degli handoff elenca.
Resta statica.

### D26-bis. Gli URL social non sono nel Figma
Le etichette "LinkedIn" e "Instagram" ci sono, i link no. Sono stati forniti dal committente e stanno
in `src/lib/site.ts`, non sparsi nel markup, perche' cambiano indipendentemente dal disegno.

### D27. SVG inline, con elenco chiuso
Le icone sono inline nel markup e non `<img src>`: un'immagine esterna non e' animabile, e sette di
queste hanno un'animazione. L'elenco dei nomi ammessi sta in `src/lib/icons.ts` ed e' chiuso: un
nome fuori da li' non compila, e un file lucide mancante fa fallire la build con il nome dell'icona
invece di lasciare un buco scoperto in produzione.

### D28. `max-width` in px sui testi, mai sui blocchi
Il Figma vincola la larghezza di alcuni *testi* per imporre il punto di a capo: il titolo della CTA
e' largo 376px dentro un blocco da 480. E' una proprieta' del testo, non del blocco, e non tocca la
geometria della griglia. Se un testo dovesse sforare il proprio blocco, la sonda di `/grid` lo
segnala fra i "blocchi che sforano".

### D29. Il display scala con la cella a lg
La scala del Figma e' tarata su una cella da 120px, cioe' su un contenitore da 1440. Sotto, la
cella si stringe ma il testo no, e i blocchi piu' stretti non lo contengono piu'. Misurato sul
blocco CTA, che e' 4x3 e ha il margine piu' sottile di tutti:

| Viewport | Cella | Contenuto del blocco | Serve | Avanzo |
|---|---|---|---|---|
| 1200 | 98,75 | 355x256 | 351 | **-95** |
| 1280 | 105,42 | 382x276 | 287 | **-11** |
| 1320 | 108,75 | 395x286 | 287 | **-1** |
| 1366 | 112,58 | 410x298 | 287 | +10 |
| 1440 | 118,75 | 435x316 | 287 | +29 |

Alla larghezza di disegno il margine e' 29px su 316, cioe' il 9%: e' un blocco fragile gia' nel
Figma, e infatti il file lo taglia con `overflow-clip`.

`grid-system-handoff` §2 direbbe di alzare il confine invece di ridurre il testo, ma qui il confine
andrebbe a **1366** e i portatili da 1280 prenderebbero il layout disegnato per 767. Fra le due,
scalare e' la deviazione piu' piccola: a 1280 il titolo e' 56px invece di 64, la composizione resta,
e sopra 1440 il testo non cresce comunque.

La formula e' `min(dimensione, calc(var(--cell) * dimensione / 120))`, applicata ai due ruoli
display a lg. Sotto lg le dimensioni vengono dai frame 767 e 390.

Due correzioni collegate, trovate dalla stessa misura:

- Le larghezze dei testi della CTA sono `min(100%, 307px)` e `min(100%, 376px)`, non percentuali
  pure. In percentuale il lead scendeva sotto i 307px del Figma gia' a 1400 e passava a tre righe:
  era il lead, non il titolo, a far sforare il blocco.
- Il `scrollbar-gutter: stable` che serviva a non far saltare la griglia all'apertura del megamenu (**superato da D58**: la scrollbar di sistema ora e' nascosta e non occupa larghezza)
  costa **circa l'1% su ogni cella**: a 1440 di viewport il contenitore e' 1425 e la cella 118,75
  invece di 120. E' un costo che nessuna alternativa evita, perche' qualunque blocco dello scroll
  toglie la scrollbar, ma va saputo: il disegno a 1440 ha gia' l'1% in meno di quanto il Figma
  assuma.

### D30. Tre grandezze per il logo e per le voci del footer
Lette dai nodi, non stimate.

| Elemento | base (390) | md (767) | lg (1440) |
|---|---|---|---|
| Logo e brand del footer | Getai **20px**, nome su **due righe** | Getai 24px, una riga | Getai 40px, una riga |
| Voce di navigazione del footer | Poppins Bold 12px | 16px | 16px |
| Voce social del footer | 12px, **icona sopra** l'etichetta | 12px, icona sopra | 16px, icona di fianco |

A base il Figma spezza il nome esplicitamente su "Emanuele" / "Giovanili", quindi nel markup sono
due span e l'a capo e' una regola, non un caso.

Le voci del footer non hanno padding sotto lg: nel Figma il testo usa tutta la cella e con 20px per
lato "Instagram" non entra in una cella da 39px. Il gruppo icona piu' etichetta e' centrato invece
che appoggiato in alto come nel file: sono 16px, in una cella che sotto i 390 il disegno non copre
comunque.

L'etichetta ha il tetto a 12px e scala sotto la larghezza di disegno, perche' a 320 (che e' sotto il
frame base, che sta a 390) una voce da due colonne e' larga 61px e "Instagram" a 12px non ci entra.

---

## 8. Fase 3 — la home

### D31. `src/content.config.ts`, non `src/content/config.ts`
Il prompt di progetto indicava la posizione di Astro 4. Astro 5 vuole il file alla radice di `src/`.

### D32. `--u`, il pixel di disegno
E' la decisione piu' grossa della fase, e viene da una misura.

Ogni tier del Figma e' disegnato a una larghezza precisa: 390, 767, 1440. `grid-system-handoff` §2
dice, giustamente, che un layout **regge bene sopra la propria larghezza di disegno e male sotto**,
e che i confini vanno messi perche' ogni layout lavori sopra. Poi pero' fissa i confini a 680 e
1200, cioe' **sotto**: a 1200 la cella vale 98,75 contro i 120 del disegno, il 17% in meno.

Misurato sulla home, con la scala del Figma presa alla lettera:

| Blocco | 720 | 768 | 1200 | 1280 |
|---|---|---|---|---|
| Hero | +33w | +5w | +7w | +5w |
| About | +17h | | | |
| Logo | | | +6h | +3h |
| Testimonial | | | +13h | |
| Form di contatto | +29h | +9h | +14h | |

`--u` e' quanto vale, in questa cella, un pixel del frame: `min(1px, cella / cella-di-disegno)`.
Vale **esattamente 1px alla larghezza di disegno**, scende in proporzione sotto, e sopra non sale
mai. Tutte le grandezze del Figma sono espresse in pixel di disegno: `calc(var(--u) * 20)` invece
di `20px`.

Sostituisce lo `min(64px, calc(var(--cell) * 64 / 120))` della Fase 2, che faceva la stessa cosa ma
solo a lg.

Tre eccezioni, ognuna per un motivo misurato:

1. **Il testo di lettura ha un pavimento a 14px** (`max(14px, calc(var(--u) * 16))`). A 1200 il
   fattore e' 0,82 e un corpo a 13px non e' piu' un testo.
2. **Le larghezze di riga non si scalano.** I due testi della CTA sono vincolati a 307 e 376px nel
   Figma per imporre il punto di a capo. Scalandoli il blocco sforava di **37px a 1200** invece che
   di 1: stringere una riga aggiunge righe, che e' il contrario di quel che serve.
3. **L'hero non si dimensiona in pixel di disegno** ma in frazione della larghezza interna del
   proprio blocco (`25,5cqi`). E' l'unico testo che nel Figma riempie esattamente lo spazio utile
   con `nowrap`: qualunque restringimento lo fa sforare, e a base sfora gia' nel file.

### D33. `--cell` e `--u` sono registrate con `@property`
Senza registrazione, `100cqw` dentro una custom property si risolve sul contenitore dell'elemento
che la **usa**, non di quello che la dichiara. Bastava un `container-type` su un blocco qualsiasi
(e l'hero ne ha uno) perche' tutti i suoi discendenti si ritrovassero una cella diversa. Registrate
come `<length>`, si risolvono una volta sola su `.grid`.

### D34. Gli sfori gia' presenti nel Figma sono dichiarati, non nascosti
Sei blocchi della home non contengono il proprio contenuto **nemmeno nel file**, che li taglia con
`overflow-clip`. Sono marcati in pagina con `data-known-overflow`, che ne porta il nodo e il
motivo, e `npm run verify:grid` li stampa a parte invece di farli fallire: vanno visti, non vanno
confusi con una regressione.

| Blocco | Nodo | Quanto |
|---|---|---|
| Hero | `314:2437` | il titolo a 72px chiede 125px dentro 116 di spazio utile |
| About | `314:2325` | sotto i 390 il corpo guadagna righe che il blocco non ha |
| Selected Works | `314:2336` | titolo piu' didascalia chiedono 57px dentro 38 |
| Testimonials | `314:2372` | il titolo va su tre righe: 88px dentro 77 |
| CTA | `314:2402` | lead e titolo chiedono 156px dentro 155 |
| Form di contatto | `321:2861` | a md il file lo fa alto 633 contro i 616 di otto righe |

### D35. Sotto i 390 non c'e' niente a cui essere fedeli
Il frame piu' piccolo del Figma e' a 390. A 320 le linee restano al loro posto (scarto 0,000px) ma
il logo e il bottone primario sfiorano la cella di tre pixel. La verifica lo misura e lo stampa,
non lo fa fallire: non esiste un disegno con cui confrontarsi.

### D36. La verifica emula un telefono sotto i 720
Con la scrollbar classica il varco riservato da `scrollbar-gutter: stable` toglie 15px su 390, il
4% della larghezza, e i blocchi di testo guadagnano una riga che sul dispositivo reale non hanno. I
telefoni hanno scrollbar a sovrapposizione e il varco vale zero. Senza questa emulazione la
verifica falliva su blocchi che in mano a un utente stanno benissimo.

### D37. La riga dei testimonial e' un blocco a tutti e tre i tier
Nel Figma a lg sta **dentro** il contenitore bordato (`266:1148` e' figlio di `266:1107`), a md e
base e' un blocco separato sopra. Qui e' sempre un blocco, con una posizione per tier: a lg cade
sulla prima riga del contenitore, che parte una riga piu' sotto. Il risultato in pagina e' lo
stesso e il markup delle schede non va duplicato.

Conseguenza minore: nel Figma il filo fra la riga e il testo e' grigio chiaro e largo otto colonne;
qui e' la linea di griglia, scura e larga dieci. Un pixel di sfumatura.

### D38. La sonda misura gli sfori sui rettangoli dei figli, non su `scrollHeight`
`text-box-trim` accorcia la scatola del titolo alla cap-height ma le line box restano alte quanto il
font: `scrollHeight` conta sempre lo scarto che il trim ha appena tolto. Segnalava l'hero come
sforante di 35px a 1440, dove ha 84px di margine. Ora il confronto e' fra i rettangoli dei figli e
il box del contenuto, saltando i figli in posizione assoluta, che stanno dove li hai messi.

---

## 9. Fase 4 — le pagine interne, e il movimento

### D39. Una pagina disegnata solo a desktop tiene le sue dodici colonne ovunque
Le quattro pagine interne dichiarano solo il tier lg. Senza accorgimenti, sotto i 1200 `--cols`
sarebbe passata a 10 mentre i blocchi restavano posizionati per 12: la dodicesima colonna sarebbe
diventata implicita, la griglia si sarebbe allargata e **ogni linea avrebbe smesso di combaciare**.

`Grid.astro` ora dichiara sulla griglia i tier che la pagina usa davvero, e il CSS tiene le dodici
colonne dove il tier lg e' l'unico. Sotto i 1200 quelle pagine diventano un desktop rimpicciolito.
Non e' un disegno, e' il meno peggio finche' un disegno non esiste (B2).

Stessa ragione per la regola che nasconde i blocchi fuori tier: vale solo se la **pagina** dichiara
quel tier, altrimenti sotto i 720 avrebbe nascosto tutto.

### D40. `<Picture>` mette la classe sull'`<img>`, non sul `<picture>`
Il wrapper restava `display: inline` e alto quanto l'immagine, e ogni card progetto si ritrovava un
figlio piu' alto del proprio span: **+70px a 1200**. E' il tipo di errore che uno screenshot non
mostra, perche' il blocco ha `overflow: clip`.

### D41. Lo scroll morbido e' ScrollSmoother, e la struttura che chiede ha una conseguenza
Dalla 3.13 tutti i plugin GSAP sono gratuiti: ScrollSmoother e SplitText inclusi. Niente librerie
in piu', come chiede il prompt.

`#smooth-content` viene **traslato**, e una trasformazione rende l'elemento il contenitore di
riferimento dei propri discendenti in `position: fixed`. Tutto cio' che deve restare ancorato alla
finestra va quindi **fuori**: `Base.astro` ha uno slot `fixed` apposta, gia' usato dal pannello di
debug e pronto per il megamenu della Fase 5.

I due elementi non hanno stile proprio: li imposta ScrollSmoother a runtime. Se il JavaScript non
arriva, la pagina scorre in modo nativo e nulla e' fuori posto.

`normalizeScroll` resta **spento**: sposta su JavaScript anche il tab e le frecce, che su una pagina
con un form devono restare quelle del browser.

### D42. Le linee si disegnano quando le raggiungi
Le **orizzontali** si allungano da sinistra quando entrano nella vista, con uno scarto di 40ms fra
una e l'altra.

Le **verticali** no: attraversano tutta la pagina, e disegnarne una intera in mezzo secondo
mostrerebbe una linea che arriva fin dove non sei ancora. Si allungano verso il basso in proporzione
allo scroll, tenendo il proprio capo appena sotto il bordo inferiore della finestra:
`scaleY` va da `altezza finestra / altezza pagina` a 1, legata allo scroll.

I **bordi dei blocchi** sono un caso a parte, e il motivo e' D16: cadono sulla stessa linea di
griglia, ma il fondo del blocco e' al 50% e la smorza, quindi il bordo serve a riportarla piena. Un
`border` non si puo' accorciare, cosi' il filo e' diventato una coppia di gradienti la cui lunghezza
sta in `--rule-x` e `--rule-y`, registrate come numeri perche' GSAP possa interpolarle.
`background-origin: border-box` li fa partire esattamente dove stava il border, e il valore iniziale
e' 1: **senza JavaScript la pagina resta quella di prima**, ed e' l'animazione ad accorciare i fili
prima di ridisegnarli.

### D43. Il movimento si verifica, non si guarda
`npm run verify:motion` controlla tre cose:

- con `prefers-reduced-motion: reduce` non viene creato niente: scroll nativo, linee intere, fili
  interi;
- senza quella preferenza lo scroll e' morbido e le linee partono corte;
- **arrivati in fondo, ogni linea e ogni filo sono a lunghezza piena.** E' il controllo che conta:
  un'animazione che non si completa lascia un bordo a meta' su una griglia a vista, e si vede da
  tre metri.

`verify:grid` continua a passare con il movimento attivo, e non e' un caso: le orizzontali si
scalano dal lato sinistro e le verticali dall'alto, quindi il bordo che la sonda legge non si
sposta mai.

---

## 10. Correzioni dopo la prima revisione

### D44. Due grigi, non uno
`grid-system-handoff` §3 dava `--line-color: var(--dark-grey)`, cioe' **#504D5C anche per le linee
di griglia**. E' sbagliato, e con un colore solo la griglia e i componenti si confondevano: non si
distingueva piu' un bordo di blocco da una linea di fondo.

I valori corretti, indicati dal committente:

| Ruolo | Colore |
|---|---|
| Linee di griglia | **#D8D6DD** |
| Bordi dei componenti | **#504D5C** |

Il primo non compare nell'elenco stili che il Figma restituisce, ma e' disegnato **dentro l'asset
della copertina Spotify** (`301:522`), che si porta dietro la griglia di pagina: sedici `<line>` in
`#D8D6DD`. E' la prova che il colore delle linee e' quello, ed e' anche il motivo per cui da
quell'SVG la griglia era stata tolta (vedi `src/assets/README.md`).

### D45. Il blocco disegna tutti e quattro i fili
Conseguenza diretta di D44. Finche' linee e bordi erano dello stesso colore, il blocco poteva
disegnare solo il filo alto e sinistro e prendere in prestito dalla griglia gli altri due. Con la
griglia molto piu' chiara quel prestito non regge: un blocco con due lati scuri e due chiari e'
sbilenco.

Ora sono quattro, come nel Figma (`border: 1px solid #504D5C`). Restano gradienti e non `border`
per il motivo di D16: un border non si puo' accorciare, e questi fili si disegnano allo scroll.

Due blocchi adiacenti producono quindi 2px di scuro, esattamente come nel file, dove ogni componente
ha il proprio bordo interno.

### D46. Un `.block` che non e' figlio della griglia e' rotto per costruzione
Il quadrato accanto a "Discover more" era annidato in un contenitore flex insieme al bottone
primario. Le sue custom property di posizione non facevano niente, la larghezza la decideva il flex,
e il flex non sa niente della griglia: la riga era larga quanto il **contenuto** del blocco che la
ospitava, cioe' due pixel meno del blocco, e il confine fra i due bottoni cadeva fuori colonna.

Nel Figma sono annidati davvero (`257:818` sta dentro `255:762`), ma geometricamente stanno su
colonne intere. Qui sono blocchi a se':

| | base | md | lg |
|---|---|---|---|
| Quadrato profilo | `[3,15,2,2]` | `[5,10,1,1]` | `[9,5,1,1]` |
| "Discover more" | `[5,15,5,2]` | `[6,10,4,1]` | `[10,5,2,1]` |

Stessa cosa per le frecce dei testimonial, che erano figlie di un blocco `Testimonials Navigation`
e ora sono due celle alle colonne 10 e 11.

**La sonda ora conta i blocchi che non sono figli diretti della griglia e li fa fallire a qualunque
larghezza.** Non e' una questione di misura, e' un errore di struttura: non dipende dal disegno,
dipende da dove sta il blocco nel markup. Con il controllo attivo, sulle sette route non ne resta
nessuno.

Nello stesso giro il titolo della card progetto e' passato da larghezza-del-testo a un numero intero
di celle (sei a base, quattro a md, tre a lg): con `white-space: nowrap` il suo bordo destro cadeva
dove finiva la parola invece che su una colonna.

### D47. Inerzia dello scroll a 0,8s
Era 0,9. Sta in `src/motion/tokens.ts`.

---

## 11. Fase 5 — il megamenu

Il frame e' `268:1498`, 1440x840: dodici colonne da 120 e **sette** righe, l'ultima vuota. Qui le
righe sono sei e il nero del pannello copre da solo il resto della finestra. A schermo e' identico,
e una riga vuota dichiarata sarebbe una riga che qualcuno un giorno prova a riempire.

| Blocco | Figma | Posizione |
|---|---|---|
| Logo | x=0 y=0 480x120 | `[1,1,4,1]` |
| Let's work together | x=840 y=0 480x120 | `[8,1,4,1]` |
| Chiudi | x=1320 y=0 120x120 | `[12,1,1,1]` |
| Work | x=120 y=120 1200x240 | `[2,2,10,2]` |
| About | x=120 y=360 1200x240 | `[2,4,10,2]` |
| LinkedIn | x=840 y=600 240x120 | `[8,6,2,1]` |
| Instagram | x=1080 y=600 240x120 | `[10,6,2,1]` |

### D48. Tre variabili, non un tema
Il megamenu e' lo stesso sistema con tre valori diversi, dichiarati su `.megamenu__panel`:

| | Sito | Megamenu | Perche' |
|---|---|---|---|
| `--rule-color` | `#504D5C` | `#F7F6F9` | Sul nero il grigio dei componenti sparisce |
| `--block-bg` | off-white 50% | `transparent` | Mezzo off-white sul nero sarebbe una foschia che nel file non c'e' |
| `color` | `#020202` | `#F7F6F9` | — |

Le tinte del frame sono tre: White, Black, Purple. Non ce n'e' una quarta, ed e' il motivo per cui
`--rule-color` era stato separato da `--dark-grey` prima ancora di scrivere il componente:
`--dark-grey` e' anche un colore di testo, e ribaltarlo avrebbe schiarito i `.t-meta` di mezzo sito.

**Nessuna griglia di sfondo** (`<Grid lines={false}>`): sul nero il file disegna solo i blocchi
bordati. E' l'unica griglia del progetto senza linee.

### D49. Il bottone di chiusura non ha filo
`268:1503` e' l'istanza di `Square-button 1x1` con `lucide/x`, e sul nero non mostra nessun bordo,
mentre la stessa variante sul sito ce l'ha come tutti i blocchi. Il componente ha ora una prop
`surface` che scavalca la variante, usata solo qui.

### D50. Il logo del megamenu porta a casa
Nel file e' un frame di testo, non un link. Il menu non ha una voce "Home" (B7) e un logo muto
dentro una navigazione a tutto schermo e' un vicolo cieco: qui e' un link a `/`. Non e' una voce in
piu' (D12 resta), e' l'unico elemento gia' disegnato che possa portarci.

### D51. La tendina si muove, i blocchi no
Il pannello entra da destra (`xPercent` 100 -> 0) e il suo contenuto si contro-trasla della stessa
quantita' (`xPercent` -100 -> 0), con la stessa durata e la stessa curva. Il risultato a schermo e'
che **si muove il ritaglio, non i blocchi**: ogni bordo resta dove sara' alla fine, per tutta
l'animazione. E' l'unico modo di far entrare un pannello senza violare la regola zero.

Dietro alla tendina i fili si disegnano (`--rule-x`/`--rule-y` da 0) e il contenuto compare in
opacita', con lo stesso stagger delle linee di pagina: 0,04s fra un blocco e il successivo.

Sotto `prefers-reduced-motion: reduce` non si costruisce nessuna timeline. Il pannello compare e
sparisce, e tutto il resto — fuoco, `inert`, blocco dello scroll — funziona identico.

### D52. La trappola del fuoco e' `inert`, non un ciclo di keydown
All'apertura `#smooth-wrapper` diventa `inert`: tutto cio' che sta dietro esce dall'ordine di
tabulazione e dall'albero di accessibilita' in un colpo solo. Il fuoco va al bottone di chiusura e
alla chiusura torna alla hamburger — dopo aver tolto `inert`, perche' `focus()` su un elemento
inerte non fa niente. Esc chiude; il resto della tastiera resta del browser.

Lo scroll lo ferma `ScrollSmoother.paused(true)`, che e' chi lo governa. Senza smoother (reduced
motion, o GSAP che non arriva) si torna a `overflow: hidden` sulla radice, che non fa saltare niente
perche' il varco della scrollbar e' gia' riservato da `scrollbar-gutter: stable`.

Senza JavaScript il pannello resta chiuso e la hamburger non fa niente: la navigazione vive comunque
nel footer, che sta su ogni pagina.

### D53. La sonda misura anche una griglia senza linee
Il megamenu non ne disegna nessuna, quindi non ci sarebbero confini da confrontare. Invece di
fidarsi, la sonda legge le **tracce risolte** di `grid-template-columns`/`rows` e le somma dal bordo
del contenitore: sono le stesse coordinate che una linea occuperebbe, lette dal layout del browser e
non ricalcolate da me. `verify:grid` apre il menu su `/` a tutte e tredici le larghezze e lo misura
aperto, a entrata finita.

### D54. Le pagine disegnate solo a lg sparivano sotto i 1200
Trovato aprendo il megamenu a 320px, ma non e' del megamenu: c'era dalla Fase 4 su tutte e quattro
le pagine interne.

`placementStyle()` emette solo i tier che il blocco dichiara, e la catena in `grid.css` guardava solo
verso il basso:

```css
.block { --col: var(--col-base); }
@media (min-width: 720px)  { .block { --col: var(--col-md, var(--col-base)); } }
@media (min-width: 1200px) { .block { --col: var(--col-lg, var(--col-md, var(--col-base))); } }
```

Su un blocco che esiste solo a lg, sotto i 1200 `--col-base` e `--col-md` non esistono: `--col` resta
senza valore, `grid-column: var(--col) / span var(--c)` diventa invalido e il blocco cade in
posizionamento automatico. Misurato a 1024 su `/about`: `grid-column: auto`, rettangolo **0x0**.
L'intero contenuto delle quattro pagine interne, sotto i 1200, non c'era. Restava l'header, che i
tre tier li dichiara tutti.

La catena ora va in tutte e due le direzioni, nello stesso ordine di `resolveTier`: tier corrente,
poi il piu' vicino verso il basso, infine quello verso l'alto.

**Perche' nessuna misura se ne era accorta.** La sonda considerava spento un elemento con rettangolo
nullo — serviva a saltare i blocchi messi a `display: none` da una media query — e quei blocchi
erano accesi e nulli. Venivano scartati tutti, e restava misurato il solo header, che e' allineato:
scarto 0,0000px su una pagina vuota. Ora la prova e' sul `display` calcolato, che e' il meccanismo
vero: un blocco acceso viene misurato anche se misura zero.

E' il secondo caso in cui una verifica passava misurando la cosa sbagliata (il primo era
`scrollHeight` contro `text-box-trim`, D40). Tutte e due le volte il rimedio e' stato misurare il
meccanismo invece del sintomo.

### D55. Il padding non ha mai scalato con la cella
Trovato misurando il megamenu a 320px, e vale per tutto il sito da sempre.

I tre token stavano su `:root`:

```css
:root { --u: 1px; --pad: calc(var(--u) * 20); }
```

Dentro una custom property il `var()` si risolve **sull'elemento che la dichiara**, non su quello che
la usa. Su `:root`, dove `--u` vale 1px, `--pad` diventa `20px` e da li' in giu' eredita **20px
fissi**: `.grid` cambia `--u` tier per tier, ma `--pad` era gia' un numero e non se ne accorgeva.
L'uso diretto (`font-size: calc(var(--u) * 40)` su una regola qualsiasi) e' sempre stato corretto,
perche' li' il `var()` si risolve sull'elemento che lo usa. Era rotta solo l'indirezione.

Non e' un problema di spaziatura. Con `box-sizing: border-box` una scatola non puo' essere piu' bassa
del proprio padding piu' i bordi: in una cella da 26,7px un blocco con 20px di padding per lato era
alto **42px comunque**, cioe' quindici fuori dalla propria traccia, e il suo bordo cadeva a meta' di
un'altra riga. E' cosi' che il megamenu sforava a 320, 390 e 430.

I tre token sono ora ridichiarati su `.grid`, dove `--u` ha il valore del tier. Su `:root` restano
come ripiego per chi stesse fuori da una griglia.

**Effetto sugli sfori gia' noti**, senza toccare nient'altro:

| Blocco | Prima | Dopo |
|---|---|---|
| `about-section` (home) | +44h | +30h |
| `prose` (`/about`) | +18h | +7h |
| `hero-text` (home) | +9h | +5h |
| `recipe-card`, `playlist` (`/about`) | +12h, +3h | spariti |


### D56. Il filo gira attorno alla sagoma, non si gonfia
Prima erano due variabili, `--rule-x` e `--rule-y`: i quattro lati crescevano **insieme**, i due
orizzontali da sinistra e i due verticali dall'alto. Vista da fuori non era una linea che si
disegnava, era una cornice che si apriva a ventaglio da due angoli.

Ora le variabili sono quattro — `--rule-t`, `--rule-r`, `--rule-b`, `--rule-l` — e ciascun lato e'
ancorato all'angolo da cui il tratto **arriva**: alto a sinistra, destro in alto, basso a destra,
sinistro in basso. Il filo parte dall'angolo in alto a sinistra, gira in senso orario e si chiude
dov'era partito. E' un trim path fatto con quattro gradienti invece che con un `stroke-dashoffset`.

**Perche' non un `<svg><rect>` con `stroke-dasharray`**, che sarebbe la via ovvia: lo stroke di un
SVG e' centrato sul tracciato, quindi mezzo pixel cadrebbe fuori dalla scatola e mezzo dentro, e il
bordo non starebbe piu' dove sta la linea di griglia. Rientrarci vorrebbe dire un `viewBox` in
pixel, cioe' misurare ogni blocco in JavaScript e rimisurarlo a ogni resize. I gradienti stanno gia'
esattamente sul border box, ed e' quello che `verify:grid` misura a 0,0000px.

**L'avanzamento e' uno solo**, da 0 a 1 sul perimetro, ripartito fra i quattro lati in proporzione
alla loro lunghezza (`src/motion/trace.ts`). Quattro tween in sequenza avrebbero percorso un lato da
120px e uno da 960px nello stesso tempo, e ogni angolo sarebbe stato uno scatto: con un avanzamento
solo la velocita' e' costante lungo il giro e l'ease vale sul giro intero.

Le misure si prendono alla partenza e non alla costruzione, perche' il megamenu costruisce la
propria timeline al caricamento della pagina e si apre molto dopo.

### D57. Il bottone del menu e' l'unica cosa che non cambia
Richiesta del committente. La tendina entra da destra, quindi il **primo** quadrato che scopre e'
proprio quello in alto a destra, dove sta la hamburger: a 1440 la cella e' la stessa, colonna 12
riga 1, sia nella griglia di pagina sia in quella del menu.

Tre conseguenze:

1. Il bottone del megamenu porta l'icona `menu`, non `x`. La X e' il punto d'arrivo del morph, non
   un'icona diversa.
2. Quel blocco e' **fuori dalla dissolvenza** dei blocchi: e' a opacita' piena dal primo fotogramma.
   Tutto il resto della pagina viene coperto, lui resta.
3. Le due icone `menu` in pagina — quella della hamburger e quella del menu — sono pilotate dalla
   **stessa** sorgente di stato, l'`aria-expanded` della hamburger. Si danno il cambio nell'istante
   in cui il bordo della tendina attraversa quel quadrato, quindi devono trovarsi allo stesso punto
   del morph: due timeline indipendenti si sarebbero sfasate di qualche fotogramma e si sarebbe
   visto un salto.

Misurato: la tendina scopre la dodicesima colonna a circa 0,19s su 0,7, mentre il morph (0,45s) e'
ancora in corso. Quel che si vede e' un quadrato che non si muove, con dentro un'icona che si sta
trasformando, e il resto dello schermo che diventa nero attorno.

Sotto i 1200 le due celle non coincidono per larghezza — la pagina ha dieci colonne, il menu dodici
— ma stanno tutte e due all'estremita' destra della prima riga, quindi il gesto regge. E' un altro
effetto di B2.


### D58. Niente scrollbar di sistema
La scrollbar occupava una quindicina di pixel sul lato destro, e quei pixel non sono una cella: la
griglia partiva a filo a sinistra e lasciava una striscia scoperta a destra. Misurato: a 1440 la
griglia era larga 1425, a 1366 era 1351, e la striscia era sempre 15px.

Per decisione del committente lo schermo deve contenere **solo celle intere**, quindi la scrollbar
sparisce (`scrollbar-width: none` piu' il selettore WebKit per Safari sotto la 18.2). Non e' una
perdita di funzione — lo scroll qui lo governa ScrollSmoother, e rotella, tastiera, touch e trackpad
funzionano identici — ma si perde l'indicatore di posizione, e quello e' il prezzo.

**Effetto che vale piu' della richiesta.** A 1440 la cella torna a valere **esattamente 120px**,
cioe' la cella del frame Figma. Con il varco riservato ne valeva 118,75: tutto il sito stava un
punto percentuale sotto la scala di disegno, e `--u` con lui.

Cade anche `scrollbar-gutter: stable`, che esisteva solo per non far saltare la griglia quando il
megamenu bloccava lo scroll: senza scrollbar non c'e' niente che possa saltare.

### D59. L'ingresso e' mezza schermata, non il varco sotto la piega
Il committente non riusciva a vedere il filo disegnarsi. Non era una questione di durata: la
finestra era sbagliata.

Con `start: 'top bottom'` il tratto comincia quando il bordo alto del blocco tocca il fondo della
finestra, cioe' quando il blocco e' ancora **tutto sotto la piega**. Campionato su una skill card:
meta' del giro succedeva fuori schermo, e quando il blocco diventava visibile il filo era gia' fatto
per tre quarti. Con la finestra che finiva a "blocco entrato per intero", il giro si chiudeva
nell'istante esatto in cui il bordo basso spuntava: il rettangolo intero non si vedeva mai.

Ora la finestra va da `top 90%` a `top 40%` — mezza schermata di scroll, uguale per tutti i blocchi,
alti o bassi — ed e' **agganciata allo scroll** invece che lanciata a tempo. Il filo si disegna
mentre il blocco sale dentro lo schermo, dove lo si vede.

Due dettagli che sono costati due giri di verifica:

1. **I blocchi della prima schermata non hanno un ingresso da fare.** La loro finestra si chiude
   prima dello scroll zero, quindi il trigger non viene mai disegnato e i fili restano a zero, cioe'
   invisibili, per sempre. Un `ScrollTrigger.refresh()` non basta: il trigger non e' in ritardo, e'
   fuori corsa. Quei blocchi si disegnano **a tempo** all'apertura, sfalsati fra loro, che e' anche
   quello che si vuole vedere quando la pagina si apre.
2. **I blocchi dell'ultima schermata non arrivano mai a quattro decimi**: sotto di loro la pagina e'
   finita. `clamp()` sulle due posizioni tiene la finestra dentro la corsa disponibile.

Un blocco spento da una media query non riceve ne' azzeramento ne' trigger: nasce con i fili interi,
cosi' una rotazione dello schermo non lo scopre senza bordo.

### D60. Le immagini si scoprono dall'alto
Richiesta del committente: un reveal allo scroll dall'alto verso il basso, come se il contenitore si
espandesse.

E' un `clip-path: inset(0 0 100% 0)` che si apre da sopra, sulla **stessa finestra** del filo che
gira attorno al blocco: cornice e contenuto si riempiono insieme, e quando il blocco e' entrato
l'immagine c'e' tutta.

Il clip sta **sull'immagine** e non sul blocco. Un blocco bordato non cambia misura nemmeno per un
fotogramma, che e' la regola zero; ma siccome l'immagine occupa tutta la cella, quel che si vede e'
comunque un riquadro che si riempie. La finestra pero' e' quella del blocco che la contiene, non
dell'immagine: e' il contenitore a dettare il tempo.

Le immagini marcate sono le cinque di contenuto (`data-reveal` sui `<Picture>` di `WorkCard`,
`/about` e `/works/[slug]`). La copertina Spotify e' esclusa: ha gia' una rotazione sua, e un taglio
orizzontale su un oggetto ruotato non vuol dire niente.


### D61. Il filo cade sulla linea, non accanto
Il committente ha visto una sovrapposizione su un fermo-immagine. Non era un'impressione: misurati i
pixel dipinti di una skill card a densita' 1,

| lato | pixel |
|---|---|
| alto | `y=200` filo — la linea di griglia e' **coperta** |
| basso | `y=439` filo, `y=440` linea di griglia — **due pixel appaiati** |

Un bordo di un pixel dentro la scatola cade sulla linea solo in alto e a sinistra. In basso e a
destra le sta accanto, perche' la scatola finisce dove la linea comincia. Due lati con un pixel
scuro e due con uno scuro piu' uno chiaro: a schermo sembra un bordo doppio da un lato solo.

I quattro gradienti sono passati dal blocco a uno **pseudo-elemento piu' grande di lui**: si estende
di un `--line` a destra e in basso, cioe' fin sopra le due linee che chiudono il blocco. Ora tutti e
quattro i fili cadono esattamente sulla propria linea. E' la regola zero del progetto portata dalla
scatola al pixel.

Tre cose che sono costate un giro ciascuna:

1. **Il riferimento di un figlio assoluto e' il padding box**, non il border box. Su un blocco
   bordato e' gia' un `--line` dentro e va compensato; su uno senza bordo no. Con i soli valori del
   primo caso il riempimento di un bottone viola sbordava di due pixel invece di uno.
2. **`@property --rule-*` era `inherits: false`.** Lo pseudo-elemento e' un elemento a se': GSAP
   animava il valore sul blocco e lo pseudo continuava a leggere il proprio iniziale, cioe' 1. I fili
   restavano interi e l'animazione non si vedeva affatto.
3. **`overflow-clip-margin: calc(var(--line) * 2)` viene scartata** e il valore calcolato torna a
   zero, quindi il ritaglio di `clip` si mangiava i fili su tutti e quattro i lati. Serve il valore
   per esteso.

E una conseguenza sulla sonda: lo pseudo-elemento sporgente finisce in `scrollWidth`, che lo conta
come contenuto che sfora — due pixel su ogni blocco bordato del sito, 168 misure rosse. Ora lo
sbordo del decoro si scorpora, misurandolo invece di indovinarlo.

### D62. `verify:edges` — una verifica sui pixel dipinti
`verify:grid` misura le **scatole**, e le scatole erano giuste: scarto 0,0000px mentre il disegno era
sbagliato di un pixel su due lati. Nessuna delle misure esistenti poteva accorgersene, e infatti a
trovarlo e' stato l'occhio del committente su un fermo-immagine.

`scripts/verify-edges.mjs` ritaglia strisce alte o larghe un pixel che attraversano i quattro lati di
cinque blocchi diversi, le legge con sharp a densita' 1 — un pixel dell'immagine e' un pixel CSS — e
controlla due cose per lato: che il filo ci sia dove deve, e che **subito fuori** non resti griglia
scoperta. Controlla anche che lo strato dell'hover copra il blocco piu' esattamente un pixel.

### D63. L'hover dei bottoni
Disegnato dal committente: `258:872` per il quadrato, `314:2215` per il primario. E' un'inversione.

| | default | hover |
|---|---|---|
| Mail | viola, icona off-white | off-white, icona nera |
| Menu | off-white, icona nera | viola, icona off-white |
| Menu Open | nero, X off-white | viola, X off-white |
| Profile | off-white, icona nera | il **ritratto** di `/about` |
| Primario | viola, testo off-white | off-white, testo nero |

Il riempimento sale dal basso, come richiesto. Il meccanismo e' un secondo strato sovrapposto che
porta il proprio fondo **e una copia del contenuto** nel colore d'arrivo; un `clip-path` li ritaglia
insieme. E' questo che fa cambiare colore all'icona e alla scritta **esattamente dove passa il bordo
del riempimento**: con una copia sola si potrebbe solo farle cambiare tutte in una volta a meta'
strada.

I fili **restano** anche in hover: vedi D64, che corregge la prima versione di questa decisione.

Tre note:

- **E' una transizione CSS, non una timeline GSAP.** L'hover non ha bisogno di JavaScript e senza
  JavaScript deve funzionare lo stesso. Durata e curva stanno in `--hover-time` e `--hover-ease`.
- **Solo dove c'e' un puntatore** (`@media (hover: hover)`): su touch `:hover` resta appiccicato dopo
  il tocco e il bottone resterebbe riempito finche' non se ne tocca un altro.
- **Le frecce dei caroselli** riusano la forma del `Square-button 1x1` e prendono lo stesso hover,
  pur non avendo una variante propria nel file. Su una freccia disabilitata non parte.

Il "Let's work together" del footer e del megamenu erano due `Block` scritti a mano: sono diventati
`PrimaryButton`, che e' quello che sono nel file, e con questo hanno preso l'hover.


### D64. Il filo resta anche in hover
Prima versione: i fili si spegnevano col ritaglio complementare mentre il riempimento saliva, perche'
il Figma disegna il Menu Hover come viola pieno senza bordo (258:869).

Il committente ha chiesto il contrario, e ha ragione: senza contorno un bottone riempito di off-white
su una pagina off-white **galleggia**, e il blocco esce dalla griglia proprio nell'istante in cui lo
stai puntando. E' una deviazione voluta dal file, in nome dell'invariante del progetto.

Due casi:

- **Bottone bordato** (il menu): non c'e' niente da fare. Lo pseudo-elemento che disegna i fili e'
  l'ultimo figlio, quindi sta gia' sopra al riempimento; e' bastato togliere il ritaglio e lo
  `z-index` che lo strato si era preso.
- **Bottone viola** (mail, primario): il filo non esiste, perche' un blocco viola non ha bordo (D2).
  Lo porta **lo strato stesso**, come immagine di sfondo sopra al proprio colore, cosi' viene
  ritagliato insieme al riempimento e cresce con lui invece di comparire tutto in una volta.

`verify:edges` ora controlla anche questo: si mette in hover su tre bottoni, aspetta la fine della
transizione e rilegge i quattro lati.

### D65. Sul bordo della griglia il filo torna dentro
Conseguenza di D61, trovata dalla verifica appena e' stata estesa all'hover.

Un filo che sporge di un pixel cade sulla linea di griglia che chiude il blocco. Ma **sul bordo del
contenitore quella linea e' disegnata dall'altra parte**: l'ultima verticale sta dentro l'ultima
colonna, non fuori, altrimenti finirebbe oltre lo schermo e non si vedrebbe. E' l'eccezione che le
linee `data-edge` hanno da sempre, e i blocchi devono seguirla. Misurato: il filo destro del bottone
del menu, che sta in dodicesima colonna, cadeva sul pixel 1440 di uno schermo largo 1440.

Non serve nessun dato in piu': `--col` e `--c` stanno sul blocco, `--cols` e `--rows` sulla griglia,
e due `max()` bastano.

```css
--edge-x: max(0, calc(var(--col) + var(--c) - var(--cols)));
--edge-y: max(0, calc(var(--row) + var(--r) - var(--rows)));
```

Un blocco che finisce all'ultima colonna da' 1, tutti gli altri zero. Il decoro e lo strato di hover
lo sommano al proprio scostamento e tornano dentro.

Nello stesso giro: `border: 0` esplicito sui blocchi `accent` e `bare`. Su un `<button>`, senza,
resta il bordo dell'UA — `outset`, che su fondo scuro disegna una L grigia in alto a sinistra. Si
vedeva sul bottone di chiusura del megamenu, l'unico blocco `bare` cliccabile del sito.

### D66. Megamenu: una colonna di rientro, e sette righe piene
Il committente ha mandato un fermo-immagine del file e tre correzioni. La mappa ora e' questa:

| Blocco | base (10 col) | md (10 col) | lg (12 col) |
|---|---|---|---|
| Logo | `[1,1,5,2]` | `[1,1,6,1]` | `[1,1,4,1]` |
| Chiudi | `[9,1,2,2]` | `[10,1,1,1]` | `[12,1,1,1]` |
| Let's work together | `[2,12,8,2]` | `[7,1,3,1]` | `[8,1,4,1]` |
| Work | `[2,4,8,3]` | `[2,3,8,3]` | `[2,2,10,2]` |
| About | `[2,7,8,3]` | `[2,6,8,3]` | `[2,4,10,2]` |
| LinkedIn | `[2,10,4,2]` | `[4,9,3,2]` | `[8,6,2,2]` |
| Instagram | `[6,10,4,2]` | `[7,9,3,2]` | `[10,6,2,2]` |

**1. Niente full width: una colonna di rientro per lato, a ogni tier.** Non e' una regola nuova, e'
quella del file: a desktop le voci stanno da 2 a 11 di 12. La riga 1 fa eccezione e va da bordo a
bordo — logo, CTA, chiudi — perche' cosi' e' disegnata.

**2. I social si attaccano sotto ad About e occupano due righe.** Il frame e' alto 840, cioe' sette
righe da 120, e i nodi ne riempiono sei: con i social in sesta e settima il menu riempie il frame
invece di lasciarne fuori un ottavo. E' la lettura che torna con la misura del file, ed e' quella
che il committente ha chiesto.

A base la voce social va a `padding: 0`: quattro celle da 39 fanno 156px e "Instagram" piu' la
freccia ne chiedono 132, che con 20px per lato non ci starebbero. E' la stessa cosa che fa gia' la
voce social del footer sotto lg.

**3. La hamburger diventa nera al click e ci resta.** E' la variante `Menu / Open` (268:1518). Prima
restava off-white finche' la tendina non le passava sopra, e siccome dopo un click il puntatore e'
fermo li', l'hover la faceva diventare viola. Il file ha anche un `Menu / Open Hover` viola
(268:1555): per decisione del committente **non si usa**, ne' sulla hamburger ne' sul bottone di
chiusura del pannello. Aperto e' nero, e basta.

Lo stato e' `aria-expanded`, lo stesso che pilota il morph dell'icona: uno solo, e non si puo'
desincronizzare.

**Cosa resta proposta.** I tier base e md: un frame per gli schermi piccoli non esiste. Le scelte
derivate, non inventate, sono sempre quelle: il bottone di chiusura nella cella della hamburger di
pagina tier per tier (D57), il logo che copia quello dell'header, la CTA che a base scende a fondo
come fa gia' il footer, e il rientro di una colonna che e' la regola del punto 1.

Misurato: 13 righe a base (507px), 10 a md (767px), 7 a lg (840px, cioe' il frame esatto). Nessuno
sforo a nessuna delle tredici larghezze.

### D67. Il bottone di chiusura ha il filo
Era `bare`, cioe' senza superficie: nel pannello nero risultava un quadrato senza contorno, e
usciva dalla griglia. Ora e' un blocco bordato come gli altri — fondo nero al 50% sul nero del
pannello, cioe' nero, e filo off-white come tutto il resto del megamenu.

Resta fuori **anche dal giro del filo**, oltre che dalla dissolvenza: quel quadrato non si
costruisce sotto gli occhi di chi guarda, e' gia' fatto quando la tendina lo scopre (D57).

`verify:edges` ora apre il megamenu e misura i fili di due suoi blocchi, con l'off-white come
colore atteso invece del grigio dei componenti.

---

## 12. Fase 5 — marquee, carosello, testimonial

### D68. Il marquee scorre, e il passo lo decide la misura
Il file chiama quel layer "Marquee autoscroll" ma non dice ne' a che velocita' ne' con che
spaziatura: a 1440 mette le cinque parole distribuite sull'intera larghezza, che e' una
composizione **ferma**.

Il punto e' tutto nel passo. Si misura quanto spazio avanza fra le parole quando un solo giro
riempie esattamente il contenitore, e quello diventa il gap:

```
passo = (larghezza utile − somma delle parole) / numero di parole
```

Si divide per `n` e non per `n − 1` come farebbe `space-between`: un passo in piu' serve fra
l'ultima parola di un giro e la prima del giro dopo, altrimenti la sequenza si incolla a se'
stessa. In cambio il ciclo e' largo quanto il contenitore, e la ripetizione non ha salti. E' uno
scarto di un passo su cinque rispetto alla distribuzione ferma.

Da fermo — senza JavaScript, o sotto reduced motion — restano la distribuzione e il passo del
Figma. Misurato a 1440: passo 143,2px, tre copie della lista, 70px al secondo.

**La velocita' e' in pixel al secondo e non in secondi per giro**, cosi' su uno schermo largo il
testo non scorre piu' in fretta. 70px/s e' una scelta, tarata perche' una parola da 32px resti
leggibile mentre passa.

Si ferma sotto al puntatore e quando qualcosa dentro prende il fuoco. Non e' nel Figma: e' il
requisito 2.2.2 delle WCAG, che su un contenuto in movimento automatico piu' lungo di cinque
secondi chiede un modo per metterlo in pausa.

### D69. Il carosello non gira in tondo
Il file mostra una paginazione e due frecce. Un contatore che dice a che punto sei ha senso se una
fine c'e': ai capi la freccia si disabilita, e l'animazione dell'icona non parte, che era gia'
previsto in `icons.ts` (§12 degli handoff: "quando la freccia e' disabilitata l'hover non deve
partire").

La slide che esce e quella che entra scorrono insieme, nella direzione del comando. Non e' un blocco
che si muove: le slide sono contenuto dentro un blocco che resta dov'e'.

**Il ritaglio sta su un contenitore proprio**, non sul blocco. Il blocco bordato concede al proprio
filo due pixel oltre il padding box (D61), e in quei due pixel si sarebbe vista spuntare la slide in
uscita.

### D70. Carosello e testimonial stanno fuori dal contesto del movimento
Tutto il resto vive dentro `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, e sotto
reduced motion semplicemente non esiste. Questi due no: **cambiare slide o scheda e' un comando**,
e un comando deve funzionare sempre. Li' il cambio dura zero e l'avanzamento automatico non parte,
che e' esattamente quello che quella preferenza chiede.

### D71. I testimonial sono pronti per testi che non ci sono
Il modulo fa quello che serve — tablist, frecce da tastiera fra le sole schede raggiungibili,
dissolvenza del pannello, avanzamento automatico con la barra come conto alla rovescia — ma oggi
**non fa niente di visibile**, perche' le schede selezionabili sono una sola (B13).

Due conseguenze scritte apposta:

- **L'avanzamento automatico parte solo da due schede in su.** Con una sola non c'e' nessun
  avanzamento da annunciare, e la barra resta piena invece che a zero: una barra a zero sotto la
  scheda attiva sembra rotta.
- **Il testo di ogni scheda viaggia sui suoi attributi**, non in un secondo pacchetto di dati
  spedito a parte. Al server la lista la conosce gia' Astro; al client serve solo poterla
  rileggere.

Nel Figma la barra e' a 191 su 240, cioe' tre quarti: un fermo-immagine a meta' corsa, che e'
l'unico indizio del fatto che l'avanzamento automatico esista. La durata, 7 secondi, e' una scelta.


### D72. Il filo basso del marquee non c'era
Segnalato dal committente. Il marquee non e' un blocco bordato: sfora di proposito su tutta la
larghezza della finestra, e i suoi due fili se li disegna da solo — quello alto e' un `border-top`,
quello basso uno pseudo-elemento un pixel sotto, per cadere sulla linea di riga invece che
affiancarla (stessa regola di D61, scritta a mano).

Il ritaglio che serve al testo che scorre se lo mangiava: lo pseudo-elemento sta **fuori** dal
padding box, e `overflow: clip` nudo non lo disegna affatto. Due pixel di
`overflow-clip-margin` bastano, gli stessi dei blocchi bordati — e anche qui il valore va scritto per
esteso, perche' con un `calc()` su custom property la dichiarazione viene scartata (D61).

`verify:edges` ora controlla anche i due fili del marquee, su una colonna lontana dalle parole.

### D73. Titolo e categorie spuntano dal basso
Richiesta del committente: un effetto su nome e categorie delle card progetto, in sequenza.

I riquadri stanno appoggiati al fondo della card (265:1075) e sono blocchi bordati a tutti gli
effetti, larghi un numero intero di celle. Salgono uno dopo l'altro — prima il titolo, poi le
categorie nell'ordine in cui stanno — da sotto il bordo della card.

**La maschera e' il contenitore**, che non si muove: sono i riquadri a traslare dentro di lui. Non
serve un wrapper per ognuno, perche' il gruppo e' gia' un elemento a se' appoggiato al fondo, e
basta dargli `overflow: clip`. Nessun blocco della griglia si sposta.

Parte in due momenti:

- quando la card arriva nella vista, come tutto il resto del sito;
- quando una slide del carosello diventa quella attiva, perche' li' la card e' nuova e si compone
  davanti a chi guarda.

Tre trappole, tutte trovate misurando e non guardando.

**1. Il trigger stava sulla card, e i riquadri stanno in fondo alla card.** Una card e' alta cinque
celle: con `start: 'top 85%'` sul suo bordo alto l'animazione partiva quando i riquadri erano ancora
quattrocento pixel sotto la piega, e finiva prima che diventassero visibili. C'era e non si vedeva
mai. E' lo stesso errore di D59, che li' riguardava il filo, e la correzione e' la stessa: il
trigger va sull'elemento che si anima, non sul suo contenitore. Ora sta sul gruppo dei riquadri con
`start: 'bottom bottom'`, cioe' il primo istante in cui il gruppo e' entrato per intero.

Misurato a finestra 800: prima partivano col gruppo a `808..928`, cioe' fuori; ora a `628..748`.

**2. Al cambio slide salivano mentre la slide era ancora in viaggio.** Lo scorrimento dura 0,55s e i
riquadri ne duravano 0,5: finivano prima che la slide si fermasse. Ora partono a scorrimento finito,
che e' il primo istante in cui la slide e' ferma e tutta visibile. Misurato: fermi fino a 450ms,
salgono a 620ms.

**3. La timeline di una slide nasce mentre la slide e' `hidden`**, e li' l'altezza e' zero, cioe' il
100% da cui i riquadri dovrebbero salire vale zero pixel. Al cambio slide serve `invalidate()`, e
subito dopo un `pause(0)` che li rimanda sotto la maschera mentre la slide viaggia.

Le durate sono una scelta — l'effetto non e' nel Figma — abbastanza lente da leggersi e abbastanza
sfalsate da sentirsi come una sequenza e non come un blocco solo che si alza.


### D74. `hidden` perdeva contro `display: block`
Il committente ha descritto quello che vedeva nel video: il primo progetto senza titolo ne'
categorie, poi un "avanti" che mostrava per un attimo il progetto giusto e tornava su quello
sbagliato. Non erano due difetti dell'animazione: era **una sola slide che ne copriva tre**.

Nel foglio di stile dell'UA `[hidden]` vale `display: none`, ma ha la specificita' di una classe.
`.works-card__slide { display: block }` lo scavalcava. Misurato: tutte e tre le slide con
`display: block`, due delle quali marcate `hidden`.

Le slide sono `position: absolute; inset: 0`, quindi si sovrapponevano tutte nello stesso posto e a
schermo vinceva **l'ultima del markup**, che e' l'ultimo progetto per ordine. I suoi riquadri erano
a `yPercent: 100` perche' per il JavaScript quella slide era nascosta e la sua timeline non era mai
partita: da qui "senza titolo e campi". E ogni comando del carosello muoveva slide che nessuno
poteva vedere.

La regola sta ora nel reset, con `!important`, ed e' il punto: **`hidden` e' un'affermazione di
stato, non di presentazione**, e non deve poter essere contraddetta da una regola di impaginazione.
E' il rimedio che i reset moderni adottano da anni.

`verify:motion` ora controlla che nessun elemento con `hidden` abbia un `display` diverso da `none`.
Sembra un controllo ovvio: non lo e', ed e' l'unico modo perche' una regola d'autore che scavalca
uno stato non passi di nuovo in silenzio.

Verificato dopo: Seezy -> TAMA caffe' -> Noranutrizione -> TAMA caffe', una sola slide visibile per
volta tranne durante lo scorrimento, e i riquadri che salgono da 120 a zero a scorrimento finito.

**Uno strascico, scoperto subito dopo.** Con le slide finalmente nascoste davvero, le loro immagini
non si caricavano piu': solo la prima e' `eager`, le altre sono `lazy`, e dentro a `display: none` il
browser non le carica **affatto** — non le rimanda, proprio non parte. Al primo "avanti" la slide
arrivava vuota e l'immagine compariva dopo. Prima non si vedeva solo perche' le slide erano tutte
visibili per sbaglio, il che le teneva in carico.

Si promuovono a `eager` quando il browser ha un momento libero (`requestIdleCallback`), e si chiede
anche la decodifica: scaricata non basta, perche' decodificare un'immagine grande costa un
fotogramma e quel fotogramma cadrebbe proprio sul cambio slide. Misurato campionando una riga di
pixel della card durante tutto lo scorrimento: zero pixel di fondo scoperto, in ogni istante.


---

## 13. Fase 6 — la pubblicazione

### D75. Ogni link interno costava un viaggio in piu'

Il sito scrive `href="/about"`, senza barra finale, e la build mette la pagina in
`dist/about/index.html`. Servita da Workers con le impostazioni predefinite,
`/about` risponde **307** e rimanda a `/about/`: la pagina arriva, ma dopo un
secondo giro completo, e all'indirizzo che il markup non usa. Su ogni
navigazione, su ogni pagina.

Misurato, non dedotto: sette route interrogate sul runtime di Cloudflare, sei
rispondevano 307.

`"html_handling": "drop-trailing-slash"` serve la pagina all'indirizzo che il
sito usa davvero, e toglie la barra a chi la scrive. Ora tutte e sette
rispondono 200 al primo colpo, e `/about/` e' quella che rimanda alla forma
canonica.

### D76. I font si ricontrattavano a ogni visita

I file sotto `/_astro/` hanno l'impronta nel nome e Workers li tiene per sempre
da se'. I font no: il nome ce l'hanno fisso, e prendevano
`max-age=0, must-revalidate` — cioe' una domanda al server prima di poter
disegnare il testo, a ogni pagina. `public/_headers` li dichiara immutabili: se
un giorno cambiassero, cambierebbe il nome.

Nello stesso file due intestazioni che non c'entrano con la cache e che un sito
pubblico dovrebbe avere: `X-Content-Type-Options: nosniff` e
`Referrer-Policy: strict-origin-when-cross-origin`.

### D77. Si verifica la build, non solo il sorgente

Tutte le sonde di questo progetto hanno sempre misurato `astro dev`. Fra quello
e quel che va online ci sono quattro differenze: il CSS e' minificato, i nomi
hanno l'impronta, `/grid` non esiste piu', e davanti c'e' Workers con le sue
regole. Quattro posti in cui un difetto puo' stare senza che nessuna misura lo
veda — che e' esattamente la forma di errore che in questo progetto e' gia'
passata tre volte (D59, D61, D74).

`scripts/verify-build.mjs` costruisce, serve la build con `wrangler dev`, e
rimisura li': gli indirizzi (200 al primo colpo, `/grid` in 404), le richieste
di ogni pagina (niente 404, niente errori in console) e poi le due sonde di
sempre, puntate sul server di Workers invece che su quello di sviluppo.

`verify-grid.mjs` ha preso un `--paths` per questo: senza, andava a cercare
`/grid`, che nella build non c'e' piu'.

**Esito sulla build, non sul sorgente:** 286 misure su 7 route, scarto massimo
**0,0038px**; 45 controlli a livello di pixel sui fili; 21 pagine caricate a
390, 768 e 1440 senza un errore in console ne' una richiesta fallita.

### D78. Il worker si chiama `emanuelegiovanili`

Un indirizzo `workers.dev` ha la forma `<nome-worker>.<sottodominio>.workers.dev`,
e la prima etichetta c'e' sempre. Il committente ha scelto `emanuelegiovanili`
per il nome del worker: e' l'unica delle due parti che si decide qui, perche' il
sottodominio si sceglie una volta sola sull'account e in questo momento non e'
ancora stato assegnato.

Nel codice non c'e' niente che dipenda dal nome. Non ci sono URL assoluti in
pagina, i link interni sono tutti relativi alla radice, e il worker non sa dove
sta: cambia solo l'indirizzo.

### D79. Il deploy passa dalla sonda, e pubblica quello che ha misurato

`.github/workflows/deploy.yml`: su push al ramo di produzione costruisce,
misura, e pubblica. In quest'ordine, e senza ricostruire in mezzo: i byte che
vanno online sono gli stessi che sono passati sotto la sonda. Ricostruire dopo
la verifica vorrebbe dire pubblicare qualcosa che nessuno ha guardato.

La sonda che gira e' `verify:build`, non tutte. Le altre misurano il sorgente, e
il sorgente e' gia' quello che e': qui interessa la cosa pubblicata.

**Una conseguenza immediata.** Mettere `npm run check` nel workflow ha fatto
saltare fuori un errore di tipi che c'era gia' e che nessuno vedeva: `verify` non
chiama `astro check`, e nessuno lo lanciava a mano. In `carousel.ts`,
`if ('requestIdleCallback' in window)` restringeva il ramo `else` a `never`,
perche' quella funzione e' ormai dichiarata come sempre presente. TypeScript
considerava irraggiungibile proprio la ripiegatura che esiste per i Safari
vecchi. L'annotazione esplicita a `| undefined` la tiene viva.

E' la quarta volta in questo progetto che un difetto sopravvive perche' nessuna
misura lo guardava (D59, D61, D74, e questo).

### D80. Il nome del worker non e' un'impostazione del sito

Nel codice non c'e' niente che dipenda dal nome: cambia solo la prima etichetta
dell'indirizzo `workers.dev`. Il sito non sa dove sta, non ci sono URL assoluti
in pagina, e i link interni sono tutti relativi alla radice.

### D81. Pubblicato, e il sottodominio se l'e' scelto Cloudflare

Prima run verde il 19 settembre 2026: 130 file caricati, worker
`emanuelegiovanili` attivo su

    https://emanuelegiovanili.emanuele-giovanili-ap.workers.dev

Il sottodominio dell'account non e' stato chiesto a nessuno: Cloudflare lo
deriva dall'indirizzo email al primo worker. Di qui la ripetizione
`emanuelegiovanili.emanuele-giovanili-ap`, che e' brutta ma non e' un difetto
del sito: e' un'impostazione dell'account, e si cambia dal pannello senza
toccare una riga di codice. La risposta vera e' un dominio proprio.

**Cosa ha dimostrato la corsa.** La sonda ha girato su una macchina GitHub
pulita, con un Chromium diverso da quello di questo ambiente: 286 misure,
scarto massimo 0,0038px, 45 controlli sui fili, 21 pagine senza un errore in
console. L'invariante non dipendeva dall'ambiente in cui e' stato costruito.

**Quello che non ho potuto misurare.** Il sito pubblicato non lo raggiungo:
`workers.dev` e' bloccato dal proxy di uscita come `api.cloudflare.com` e
`figma.com`. Di quell'indirizzo ho la parola del log di wrangler, non una mia
misura. La verifica sul vivo tocca al committente.

---

## 14. Fase 7 — nove correzioni dal committente

### D82. I bordi si chiudono prima di meta' schermo

La finestra d'ingresso andava da `top 90%` a `top 40%`: il filo si chiudeva
quando il bordo alto del blocco era **sopra** la meta' dello schermo, cioe'
quando il blocco l'aveva gia' passata. Ora va da `top 95%` a `top 60%`: il
bordo alto e' ancora nella meta' bassa quando il giro finisce, quindi il blocco
arriva al centro gia' fatto, qualunque sia la sua altezza.

### D83. Una slide nascosta ha sempre i campi giu'

Tornando indietro nel carosello si vedevano i campi gia' alzati, poi
l'azzeramento, poi l'animazione: il committente ha descritto la sequenza
esatta. La slide che usciva restava a fine corsa, e chi la rivedeva la trovava
cosi' per il fotogramma prima che GSAP rendesse — `pause(0)` sposta la testina,
ma il disegno arriva al tick dopo, e in mezzo il browser ha gia' dipinto.

`resetCardMeta` scrive lo stile **adesso**, con un `gsap.set`, e il carosello lo
chiama nel momento in cui la slide sparisce. Non c'e' piu' nessun fotogramma in
cui una slide visibile abbia i campi su prima del tempo.

Misurato da `verify:motion`, che ora guarda lo stato a riposo delle slide
nascoste dopo un avanti e un indietro.

### D84. I nomi dei clienti hanno un filo, e a base vanno a capo

Il committente ha chiesto il bordo attorno a ogni nome. Un bordo deve cadere su
una linea di griglia, e a base la riga era **a scorrimento orizzontale**
(home-handoff §4-bis): dentro un contenitore che scorre il filo si stacca dalla
sua linea appena trascini. Le due cose non stanno insieme.

Il blocco della riga a base e' alto due celle, quindi quattro schede da quattro
colonne ci stanno esatte: 2x2, ogni lato su una linea, niente scorrimento. Da md
in su restano su una riga sola come nel file.

**E le tracce sono fisse, non `flex`.** Quattro schede a `flex-basis: cell * 2`
dentro otto celle fanno una somma esatta in aritmetica e non in layout: a 719px
di viewport arrotondavano un capello oltre il contenitore e l'ultima scheda
andava a capo, raddoppiando l'altezza della riga. A 720 e 768 no. E' il modo in
cui un errore di sotto-pixel si fa riconoscere, e l'ha trovato `verify:grid`.

### D85. La sonda sa che un figlio puo' disegnare un filo

Le schede stanno dentro un blocco `bare` e il filo se lo disegnano da sole:
l'ultima sporge di un pixel oltre il contenitore, che e' il pixel della linea, e
`scrollWidth` lo contava come sforo. Lo scorporo del decoro c'era gia' per i
blocchi bordati e per i bottoni; ora c'e' anche per chi dichiara `data-ruled`.

Nello stesso passaggio e' sparita l'esenzione per i contenitori che scorrono:
c'era per questa riga, e questa riga non scorre piu'. Restava solo un modo per
non vedere lo sforo di qualunque cosa avesse un `overflow: auto`.

### D86. I testimonial girano, e girano quando li guardi

Dieci secondi a scheda, barra viola che si riempie, passaggio automatico alla
successiva. Le tre schede senza testo hanno una citazione **vuota**, non
inventata: servono a far girare la rotazione finche' i testi veri non
arrivano (B13 resta aperto).

**Il conto alla rovescia parte quando la riga entra in vista**, non al
caricamento. Non l'ha chiesto nessuno: l'ha trovato `verify:motion`, che ha
misurato la barra a **0,88** appena aperta la pagina. I testimonial stanno in
fondo, e chi ci arrivava dopo venti secondi di scroll trovava la rotazione gia'
al terzo giro. Dieci secondi a scheda vogliono dire dieci secondi *di chi
guarda*. E' anche la cosa giusta comunque: niente che si muove da solo fuori
dallo schermo.

### D87. Le frecce dei testimonial esistono anche sotto i 1200

Nel file ci sono solo a lg. Sotto, il carosello dei testimonial non aveva
comandi: si poteva solo aspettare. Ora stanno nelle ultime due colonne del
contenitore, riga subito sotto, che e' la stessa regola con cui stanno le frecce
del carosello dei lavori.

### D88. Hover sulle voci del megamenu, e sul bottone di chiusura

Stesso meccanismo dei bottoni: uno strato che sale dal basso con dentro una
copia del contenuto nel colore d'arrivo, e il ritaglio che li taglia insieme.

Dentro al pannello il riempimento e' **off-white**, non viola: su pagina chiara
un blocco che si riempie diventa viola perche' il fondo e' chiaro, ma qui il
fondo e' nero, e viola su nero non e' un'inversione, e' un secondo colore scuro.

Sul bottone di chiusura l'hover era spento insieme a quello della hamburger di
pagina, che a menu aperto resta nera. Sono due bottoni diversi e due stati
diversi: ora la regola riguarda solo la hamburger.

**Il filo, dentro al pannello, e' dello stesso colore del riempimento.** Non e'
un difetto: su nero e' il riempimento stesso a fare da bordo, e quello che va
verificato e' che il suo margine cada sulla linea. `verify:edges` lo controlla
cosi', con il colore del pannello al posto di quello del filo.

### D89. I social del megamenu sono alti una cella

Erano due, per riempire il frame. Il committente li ha visti troppo alti.
Restano attaccati ad About, e il pannello si accorcia di una riga da se':
`deriveRows` conta l'ultima riga occupata. A lg passa da sette righe a sei.

**Conseguenza da guardare:** sotto ai social resta piu' nero vuoto di prima, a
tutti i tier. Non e' un errore, e' quello che succede togliendo una riga a un
pannello ancorato in alto. Vedi B22.

### D90. Il form apre la mail

Il bottone si accendeva gia' quando il form diventava valido. Mancava il
seguito: ora l'invio compone un `mailto:` con nome, azienda, email e messaggio,
in inglese come il resto del form.

Non e' un form che spedisce, e' un form che scrive la mail al posto tuo e la
lascia a te. Chi non ha un client configurato non va da nessuna parte, e nessuno
sapra' mai che ci ha provato: la risposta vera resta un endpoint che riceve il
POST (B3).

L'indirizzo e' `hello@emanuelegiovanili.com`, scelto dal committente. **Il
dominio non e' ancora registrato** (B21), e l'indirizzo sta in chiaro nel
sorgente pubblico: e' una conseguenza di `mailto:`, e se diventasse un problema
la risposta e' un backend, non offuscare la stringa.

### D91. L'hero era pieno al pixel

"Based in San Benedetto del Tronto" era attaccata al bordo basso perche' era
attaccata davvero: il blocco non aveva nessun margine sotto, oltre alle celle
riservate ai due bottoni.

Misurato prima di toccare niente: a 1440 il contenuto chiedeva **220px dentro
220px** di spazio utile. Zero avanzo. Il primo tentativo — venti pixel di
respiro in fondo — sforava di 17-30px a cinque larghezze su dieci.

I venti pixel sono quindi **presi**, non aggiunti: dieci dallo stacco fra titolo
e corpo, dieci da un `gap` che chiedeva spazio gia' assegnato da
`space-between`. A md se ne riservano dieci invece di venti: li' il blocco e'
piu' stretto in proporzione al testo, ed e' la stessa strettoia che il Figma ha
da solo sul form a quel tier (B12).

Dopo: avanzo positivo a tutte e dieci le larghezze, da 5px a 1200 a 309px a 719.

---

## 15. Fase 7-bis — "in mobile mancano i bordi ai container"

Una segnalazione di tre parole. Dietro c'erano due difetti, e il secondo era
grosso.

### D92. La finestra d'ingresso guardava il bordo sbagliato

Era legata al bordo **alto** del blocco: da `top 95%` a `top 60%`. Con un blocco
alto funziona. Con un blocco basso no: un quadrato da una cella appoggiato al
fondo dello schermo e' **tutto visibile** mentre il suo bordo alto e' ancora al
92%, cioe' con il filo appena cominciato. A schermo: un blocco intero, fermo,
senza bordo.

Su desktop si notava poco, perche' le celle sono grandi. A 390 la cella e' 39px:
nella fascia bassa ce ne stanno cinque, e restano li' senza bordo finche' non
scorri ancora. Non era un difetto di mobile, era un difetto che mobile rendeva
visibile.

Ora la finestra va da quando il blocco spunta dal fondo a quando il suo bordo
**basso** e' salito all'85%. La promessa diventa dicibile in una riga: *un
blocco che dista dal fondo piu' di un settimo di schermata ha i suoi quattro
fili interi*, alto o basso che sia. La fascia in cui si vede un filo a meta'
passa da due quinti di schermo a un settimo.

Per i blocchi piu' alti dell'85% della finestra quella posizione non esiste, e
si ripiega sul bordo alto a un quarto di schermata. `end` e' una funzione, non
una stringa, perche' dipende dall'altezza del blocco, che cambia con la
larghezza.

### D93. Quattro pagine su cinque erano vuote sotto i 1200

Cercando il primo difetto e' saltato fuori questo. `/about`, `/works`,
`/works/[slug]` e `/contact` mostravano **solo l'header** a qualunque larghezza
sotto i 1200. Da sempre.

**Il meccanismo.** Ogni pagina passa a `<Grid>` una mappa che contiene anche
header e footer, e `<Grid>` deduceva i tier della pagina guardando **tutti** i
blocchi. Header e footer un disegno ce l'hanno a tutti e tre i tier, quindi
`/about` si dichiarava `base md lg` pur essendo disegnata solo a 1440. Da li',
tre conseguenze:

1. `.grid[data-tiers~='base'] .block:not([data-tiers~='base'])` spegne i blocchi
   che in quel tier non esistono. E' la regola giusta per un blocco tolto di
   proposito — il "Let's work together" del footer a base — e su quelle pagine
   spegneva tutto il contenuto.
2. `--rows` prendeva `--rows-base`, che li' vale **2**: l'altezza del solo
   header.
3. Le linee verticali venivano disegnate **dieci**, quante ne ha il tier base,
   su una griglia che di colonne ne tiene dodici.

**Perche' nessuna sonda l'ha visto.** `verify:grid` scarta i blocchi a
`display: none`, e lo fa per un motivo giusto: un blocco spento non ha misure da
confrontare. Quindi misurava l'header, lo trovava perfetto, e diceva ok.
Nessuno chiedeva **quanti** blocchi fossero rimasti accesi.

**La correzione.** Una pagina puo' dichiarare i tier in cui e' disegnata
(`<Grid tiers={['lg']}>`), e righe e colonne si risolvono solo su quelli. La
deduzione resta per la home, dove e' vera. Ora quelle quattro pagine sono un
desktop rimpicciolito a ogni larghezza — dodici colonne, ventinove righe,
trentuno blocchi su trentuno — che e' esattamente quello che B2 prometteva e che
non stava succedendo.

Resta che sono **illeggibili sotto i 1200**: il testo scala con la cella e a 390
la cella e' 32px. Un desktop rimpicciolito e' meglio di una pagina bianca, non
e' un disegno per il telefono. B2 resta aperto, e adesso si vede.

### D94. Due controlli nuovi, per le due cose che nessuno guardava

**`verify:rules`** scorre ogni pagina a tre larghezze, si ferma ogni due quinti
di schermata e chiede: c'e' un blocco fermo dentro la promessa e senza i suoi
quattro fili? E' l'unica sonda che guarda una pagina **che scorre**, che e' la
cosa che l'utente guarda.

**Il conteggio dei blocchi accesi**, dentro `verify:grid`. Una route non puo'
mostrare meno del 40% dei blocchi che mostra alla sua larghezza migliore. Sarebbe
bastato questo, dal primo giorno, per non pubblicare quattro pagine vuote.

**`verify:edges` gira anche a 390 e 768.** Prima guardava i pixel dipinti solo a
1440, cioe' diceva qualcosa su un tier su tre.

### D95. "Solo desktop" e' una regola, non un elenco

`verify:grid` teneva l'elenco delle pagine disegnate solo a 1440, e l'elenco
dimenticava due case study su tre: `verify:build` li misura tutti e li faceva
fallire, mentre `/works/seezy` — identico per struttura — passava perche' era
scritto nella lista. La regola vera e' che **la home e' l'unica pagina con tre
tier**.

Cosi' e' venuto fuori uno sforo reale: sulle card dei lavori correlati la riga
di titolo e categorie chiede 381px dentro una card da 318 a 768. A 1440 ne
chiede 597 dentro 598, cioe' e' disegnata per riempire esattamente cinque
colonne: a qualunque scala minore l'arrotondamento del testo la fa sbordare, e
il ritaglio della card la taglia. E' B6: il layout dei case study e' su misura
per Seezy a 1440.

---

## 16. Fase 8 — i filtri di /works, e i bordi che su Safari non c'erano

### D96. Filtrare e' un layout diverso, non un `display: none`

I quattro elementi sopra ai progetti erano dipinti: contatori giusti, stato
attivo giusto, nessun effetto. Ora filtrano.

**Il punto e' che filtrare sposta i blocchi.** Con meno card, tutto quello che
sta sotto — form di contatto, CTA, bottone, footer — sale di quattro righe per
card nascosta, e la pagina si accorcia di altrettanto. Nascondere le card e
basta avrebbe lasciato buchi da otto righe in mezzo alla pagina.

**Dove stanno i numeri.** Le righe di ogni stato si calcolano al **build**
(`worksFilterStates`) e finiscono in pagina come custom property. Il JavaScript
sceglie quale stato e' attivo: non calcola posizioni, non sa quanto e' alta una
card, non puo' inventarsi un numero che non cade su una linea. E' la regola di
sempre — la posizione viene dalla mappa — applicata a quattro mappe invece che
a una.

Due dettagli tecnici che meritano una riga:

- Le regole toccano `--row` e `--rows`, non `--row-lg` e `--rows-lg`: quelli
  stanno nell'attributo `style` dei blocchi, e uno stile inline vince su
  qualunque selettore. `--row` invece lo assegna `grid.css` con la specificita'
  di una classe.
- Sotto le card lo scostamento e' lo stesso per tutti, quindi basta un numero
  per stato e un `calc` sulla riga che il blocco ha gia'. Misurato che
  `grid-row-start: calc(20 - 8)` risolve a 12: un `calc` e' accettato dove sta
  un numero di linea.

Le linee orizzontali oltre il nuovo fondo pagina le spegne il JavaScript: una
linea alla riga 29 dentro una griglia da 21 creerebbe otto righe implicite e la
pagina tornerebbe lunga come prima, vuota nella meta' inferiore.

Senza JavaScript la pagina resta su "All", che e' quello che il markup dichiara:
il filtro e' un comodo, non un prerequisito per vedere i progetti.

**E i tre stati filtrati sono misurati** come se fossero pagine a se':
`verify:grid` passa da 286 a 325 misure. Un layout diverso va misurato.

### D97. L'hover di un filtro e' nero, non viola

Su tutto il resto del sito il riempimento di hover e' viola e vuol dire "questo
si preme". Qui il viola e' gia' occupato: vuol dire "questo e' selezionato".
Con l'hover viola se ne vedevano due viola e non si capiva piu' quale fosse
attivo — visibile nel primo screenshot che ho fatto, e corretto prima di
consegnare. Il nero e' lo stesso che prende la hamburger a menu aperto: non e'
un colore nuovo, e' l'altro modo che questo sito ha di dire "stai premendo qui".

### D98. Su Safari non c'era **nessun** bordo

Segnalazione del committente, browser confermato: Safari, nessun bordo su
nessun blocco della home.

**Non ho potuto riprodurlo.** Qui c'e' solo Chromium, e il motore di Safari non
e' scaricabile: il CDN di Playwright e' fuori dalla policy di uscita
dell'ambiente. Quella che segue e' quindi una deduzione dichiarata, non una
misura.

Il layout da lui e' giusto, quindi `@property` c'e': senza, la registrazione di
`--cell` fallirebbe e la griglia collasserebbe. Quello che cambia non e' il
supporto, e' l'**aggiornamento**. I quattro valori del filo si riscrivono a ogni
fotogramma sul blocco, e a usarli e' uno pseudo-elemento. WebKit ha una storia
nota di pseudo-elementi che non si ridisegnano quando cambia una custom property
**registrata** ereditata. Il primo valore scritto e' zero (`clearRules`), e zero
e' esattamente quello che lui vedeva.

**La correzione.** Le quattro variabili diventano percentuali **non
registrate**, usate senza `calc`:

    background-size:
      var(--rule-t, 100%) var(--line),
      var(--line) var(--rule-r, 100%),
      ...

Le custom property non registrate hanno il percorso di invalidazione di sempre,
quello che regge `::after { content: var(--x) }` da dieci anni. Niente
`@property` e niente `calc` nel punto in cui il difetto si manifestava.

**Il guadagno che vale a prescindere dalla diagnosi** e' il fallback `100%`.
Prima l'unico stato scritto era lo zero iniziale, e qualunque inciampo dopo di
quello lasciava i blocchi senza bordo, per sempre, su qualunque browser. Ora un
blocco senza dichiarazione ha il filo **intero**.

### D99. Ogni fase del movimento ha una rete

Stesso ragionamento, generalizzato. `revealRules` e `revealMedia` cominciano
**togliendo** qualcosa — i fili a zero, le immagini ritagliate a niente — e lo
rimettono animandolo. Se una di loro inciampa a meta', quel che ha tolto resta
tolto: una pagina senza bordi, o con i riquadri delle immagini vuoti.

Ora ognuna gira dentro a un `safely(nome, esegui, ripristina)`: un errore costa
l'animazione, non il contenuto, e finisce in console invece di somigliare a un
difetto di disegno.

### D100. A base i social chiudono il menu

Su richiesta del committente, e solo per il menu mobile: i due social tornano
alti due celle e scendono **sotto** al "Let's work together", che sale di una
riga a prendere il loro posto. La sequenza a base diventa Work, About, CTA,
social, e il pannello finisce con loro invece che con il bottone viola.

A md e lg non cambia niente: li' il CTA sta nella riga di testa e i social sono
gia' l'ultima cosa del pannello.

Il pannello passa da 12 a 13 righe. **Il nero sotto resta** (B22): a 390 tredici
righe da 39px fanno 507 pixel su una finestra da 844, e le righe non si possono
allungare perche' la cella e' un quadrato legato alla larghezza. L'unica leva e'
avere piu' contenuto, non righe piu' alte.

---

## 17. Fase 9 — perche' su Safari non c'era nessun bordo

Tre giri di ipotesi, due sbagliate, e la terza misurata. Vale la pena scrivere
anche le due sbagliate: il modo in cui hanno fallito e' quello che ha portato
alla terza.

### D101. La caccia

**Prima ipotesi: `@property`.** I quattro valori del filo erano numeri
registrati, moltiplicati per `100%` dentro `background-size`, e a usarli era uno
pseudo-elemento. WebKit ha una storia di pseudo-elementi che non si ridisegnano
quando cambia una custom property registrata ereditata. Plausibile, e sbagliata:
diventate percentuali non registrate, su Safari non e' cambiato niente.

**Seconda ipotesi: `max()` dentro `calc()`.** `--edge-x` e' un `max()` con un
`calc()` dentro, e finisce dentro a un altro `calc()` che decide `right` e
`bottom` dello pseudo. Se quella catena non risolvesse, le due distanze
diventerebbero `auto` e lo pseudo collasserebbe a zero: nessun bordo, con il
resto della pagina intatto. Plausibile, e sbagliata.

A smentirla e' stata una pagina di prova (`/diagnostica`) aperta sul dispositivo
del committente: sei prove, dalla piu' semplice alla regola vera, **tutte
passate**. `@property` registra, `max()` dentro `calc()` risolve, lo pseudo e'
122x58 con le distanze giuste.

**Ed e' li' che la caccia ha girato.** Se il CSS e' giusto e il disegno non si
vede, il disegno viene buttato via *dopo*. Un pannello sulla pagina vera
(`?diag`) l'ha confermato: valori al 100%, pseudo della misura giusta,
`background-size` corretto, zero errori, e nessun bordo sullo schermo.

### D102. `overflow-clip-margin` non esiste su Safari

Il filo sta **un pixel oltre** il border box, perche' e' li' che cade la linea
di griglia che chiude il blocco (D61). Il ritaglio di `overflow: clip` si misura
invece dal **padding box**. I due pixel di `overflow-clip-margin` erano quello
che glielo concedeva.

Safari non implementa `overflow-clip-margin`, e `clip` senza margine si comporta
come se il margine fosse zero: si mangia tutti e quattro i fili di tutti i
blocchi che dichiarano `clip`, che sul sito sono quasi tutti.

**Misurato**, simulando l'assenza della proprieta' su Chromium. Il pixel sulla
linea del bordo alto di `hero-text`:

    con il margine      80,77,92      il filo
    senza il margine    232,230,235   la linea scoperta

La correzione e' `clip-path: inset(-2px)`, che fa la stessa cosa e la fanno
tutti: ritaglia il contenuto che sfora lasciando due pixel di franchigia, e quei
due pixel sono quelli in cui vive il filo.

### D103. I punti erano tre, non uno

La correzione sui blocchi ne ha scoperti altri due.

**La card progetto** aveva un `overflow: clip` suo, senza margine. Non si vedeva
perche' la franchigia gliela passava la regola del blocco: tolta quella, i suoi
quattro fili sparivano anche su Chromium. L'ha trovato `verify:webkit` al primo
giro.

**Il marquee** e' andato al contrario. Sostituire li' `overflow: clip` con
`clip-path` ha fatto sparire due fili a 390, e il motivo non c'entra con il
ritaglio: dentro al marquee c'e' un nastro di testo largo molte volte lo
schermo, e `overflow: clip` non lo nasconde soltanto, lo **contiene**. Con un
`clip-path`, che e' solo visivo, quella larghezza tornava nell'area scorribile
del documento, la pagina si allargava, e le finestre d'ingresso dei fili — che
si misurano in frazioni di schermata — cadevano altrove.

Li' `overflow: clip` serve davvero. Il filo basso e' passato **fuori** dal
contenitore che ritaglia: sta sul blocco, che non ritaglia niente, e lo sbordo a
tutta larghezza se lo rifa da se'. Trovato da `verify:rules`, che e' la sonda
nata due fasi fa per un difetto completamente diverso.

### D104. `verify:webkit`

Rigira i 128 controlli a livello di pixel **fingendo un browser che non
implementa `overflow-clip-margin`**. E' il modo piu' vicino a misurare Safari
che questa sessione abbia, visto che il motore non e' scaricabile (B23).

Non copre le altre differenze di WebKit, e non va spacciato per una verifica su
Safari. Copre pero' esattamente la classe di difetto che e' costata tre giri:
un disegno calcolato bene e ritagliato via, che nessuna sonda vedeva perche'
tutte guardavano il motore in cui il ritaglio funziona.

### D105. Gli strumenti di diagnosi sono stati tolti

`/diagnostica`, il pannello `?diag` e il quaderno di bordo su `window` erano
temporanei e sono spariti con la causa. Restano nella storia di git per chi un
giorno dovesse rifarli.

Quello che resta e' `verify:webkit`, che e' la versione permanente della stessa
domanda: **quello che disegno sopravvive a un browser che ritaglia diversamente?**

La rete di `safely()` resta anche lei, e non era una correzione al difetto:
serve perche' le fasi del movimento cominciano togliendo qualcosa e lo rimettono
animandolo, quindi un errore a meta' costa il contenuto e non solo
l'animazione. Con la rete costa solo l'animazione.

---

## 18. Fase 10 — il disco gira

### D106. Gira tutto il disco, e gira dentro all'SVG

Richiesta del committente. `data-spin` era gia' nel markup dalla Fase 4: era
un'intenzione che nessuno leggeva.

**Gira tutto il disegno, non una sua parte.** Il primo tentativo faceva girare i
soli due archi off-white, sul ragionamento che il resto fosse sfondo. Lo
screenshot dice altro: la copertina e' un vinile con un morso tolto in alto a
sinistra, e il morso e' proprio quello che rende leggibile la rotazione. Un
disco fermo con i solchi che girano dentro sembra rotto.

**E gira un gruppo dentro all'SVG, non l'elemento `<svg>`.** Girando l'`<svg>`,
che e' una scatola di layout, la scatola si allarga agli angoli: un quadrato
ruotato di 45 gradi sporge di un quinto del proprio lato. A schermo non si
vedeva niente — il disco e' un cerchio e i suoi angoli sono vuoti — ma
`verify:grid` l'ha misurato: **46 pixel fuori dal blocco a 1440**. Un pezzo
fuori dalla griglia resta fuori dalla griglia anche quando e' trasparente.

La trasformazione di un gruppo SVG non tocca il layout: misurato, la scatola
resta 238x238 a qualunque angolo e lo sforo torna ai due pixel del decoro.

Il perno e' `50% 50%`: il centro del disegno (162,29 su 325) coincide con il
centro del viewBox (162,5) a meno di due decimi di unita', cioe' un settimo di
pixel a schermo. Cade giusto comunque il browser risolva `transform-origin`
dentro a un SVG, e non dipendere da quella risoluzione e' il punto.

Sei secondi a giro e' una scelta: un 33 giri ne farebbe uno ogni 1,8, e a quella
velocita' un elemento decorativo in un angolo diventa un disturbo. Sotto
`prefers-reduced-motion: reduce` sta fermo.

**La copertina e' inline.** Era un `<img src>`, e a un indirizzo esterno non si
arriva dal CSS della pagina. E' la stessa ragione per cui le icone di questo
sito sono inline.

### D107. Altri due blocchi si ritagliavano i fili da soli

Cercando dove mettere la rotazione e' saltato fuori che `.spotify-cover` e
`.media-block` avevano un `overflow: clip` proprio, come ce l'aveva la card
progetto (D103): taglia al padding box e si mangia i quattro fili. Il ritaglio
glielo fa gia' il blocco con `clip-path`, quindi il loro e' sparito.

Non lo vedeva nessuno perche' nessuna sonda li guardava. Ora `verify:edges` e
`verify:webkit` li guardano: le prove passano da 128 a 152.

Nello stesso passaggio, la finestra delle sonde a pixel e' salita da 900 a 1200
di altezza. La copertina di un case study e' alta 720px a 1440 e non ci stava:
veniva **saltata**, e un blocco saltato in silenzio e' un blocco non verificato.

### D108. Il testimonial di TAMA caffe'

Testo fornito dal committente, riprodotto come sta. **Manca la firma**: chi
l'ha scritta e con che ruolo. Finche' non arriva, quella scheda mostra la
citazione senza attribuzione. B13 scende da tre schede vuote a due.

### D109. Le misure dei testimonial, e la riga che ne e' seguita

Il committente ha fissato la citazione e il nome a **20 a desktop e 14 sotto**
(nel Figma erano 24 e 16).

**Due conseguenze che non aveva chiesto, e che ho corretto.** Il ruolo era 20 a
lg e 14 a md: con il nome sceso a quelle stesse misure, nome e ruolo finivano
identici e la gerarchia fra chi parla e cosa fa spariva. Il ruolo scende con
lui, 16 a lg e 12 a md, che e' lo stesso scarto del Figma.

**E la citazione di TAMA non ci stava piu'.** E' piu' lunga del quaranta per
cento di quella di Seezy, e il contenitore era dimensionato sulla prima: a 390
sforava di 26px, che il blocco tagliava via. A 390 si sommano due penalita',
la colonna piu' stretta — quindi piu' righe — e il blocco piu' corto.

Il contenitore a base passa da dieci righe a undici, e tutto quello che sta
sotto scende di una. Misurato scheda per scheda a cinque larghezze: l'avanzo
piu' magro e' 10px a 320.

**Il contenitore e' ora dimensionato sulla citazione piu' lunga, non sulla
prima.** Se ne arriva una piu' lunga ancora, il conto va rifatto: nessuna sonda
lo fa da sola, perche' il pannello carica il testo solo quando si clicca la
scheda.

Con la firma di Michael Angelini, CEO, B13 scende a due schede vuote su quattro.

## 19. Fase 11 — due testimonial, un piede cliccabile, e il mix che porta da qualche parte

### D110. La riga dei testimonial non sa piu' quante schede ha

Il committente ha chiesto di togliere dalla home Noranutrizione e Aggrego, che
sono le due schede senza citazione. La home riceve `COMPLETE_TESTIMONIALS` al
posto di `TESTIMONIALS`, e i due clienti restano nel file: il giorno che arriva
un testo, lo si scrive nella citazione vuota e la scheda torna in pagina.

**Il problema non era togliere due schede, era che il CSS ne contava quattro.**
`grid-template-columns: repeat(2, calc(var(--cell) * 4))` a base e
`repeat(4, calc(var(--cell) * 2))` da md: due numeri scritti a mano che con due
schede lasciavano meta' riga vuota, e che il prossimo cambio di lista avrebbe
sbagliato di nuovo.

Ora la riga non sa quante schede ha. Le tracce sono **otto da una cella** — lo
stesso numero con cui la pagina disegna le sue linee, non una divisione che gli
assomiglia — e quante colonne prenda ciascuna scheda lo conta il componente e lo
passa inline: `--tab-col-md` e `--tab-span-md` per scheda, `--tab-cols` e
`--tab-rows` sulla riga. A base resta una scheda per riga, larga tutte e otto le
colonne.

**Due guardie di build**, perche' la liberta' si paga: se le schede non dividono
le otto colonne (cinque, per dire) i loro lati smettono di cadere sulle linee, e
se a base non sono tante quante le righe del blocco la riga resta mezza vuota o
sborda. In tutti e due i casi la build si ferma e dice quale numero rivedere,
invece di consegnare una riga storta.

### D111. Il nome a fondo pagina porta a casa

Richiesta del committente. Stessa ragione, e stessa soluzione, del logo del
megamenu (D50): un nome grande che non fa niente e' un vicolo cieco. Il blocco
diventa un `<a href="/">`, e non serve altro — `:where(a)` azzera gia' colore e
sottolineatura in tutto il sito.

### D112. Sopra una fotografia, il 50% non tiene

Il fondo dei blocchi e' al 50% su tutto il sito per decisione del committente
(D1). Funziona perche' sotto c'e' il colore della pagina, che e' lo stesso: il
50% di off-white su off-white **e' off-white**, e la differenza non si vede da
nessuna parte.

Tranne dove sotto c'e' un'immagine. In /about il titolo "In the kitchen"
(`300:354`) e la riga della playlist (`300:440`) cadono sulla foto della
scrivania, e li' il 50% si vede tutto: si legge la scrivania attraverso
"Now playing". Su richiesta del committente quei blocchi vanno al 100%.

Una classe sola, `.is-opaque`, che ridefinisce `--block-bg` sul blocco invece di
scrivergli un `background`: il meccanismo resta quello di `grid.css`, cambia solo
il valore. L'ho messa anche sul disco, che la foto non la tocca: li' il colore e'
identico — e' lo stesso `--page-bg` — quindi non cambia niente a schermo, e la
riga non ha una giuntura a meta' il giorno che la foto si allarga.

**E il titolo andava anche sollevato.** Nel documento viene *prima* della foto, e
fra due blocchi con lo stesso `z-index` vince l'ultimo: era la foto a coprirlo, e
di quel titolo si leggeva "In the" e mezza "k". `.is-over` lo porta a `z-index: 2`,
lo stesso valore con cui i blocchi viola stanno sopra ai vicini, e i due casi in
pagina non si incontrano mai.

Il blocco porta un `data-known-overflow` che parla di 438px chiesti dentro tre
colonne. E' la misura del **text node Figma**, non di quello che il browser
disegna: misurato ora che si vede, "In the kitchen" sta dentro i 360px del
blocco e non viene tagliato da niente. La nota resta perche' descrive il file.

### D113. Le card del "mix" portano a /works filtrata

Richiesta del committente. Erano tre riquadri che dicevano cosa faccio e
finivano li'; ora ognuno e' un link a `/works?filter=<ambito>`.

**L'etichetta e il tag non sono la stessa parola.** La card dice "Product
Design", il filtro dice "Product". Il tag sta sulla card e passa da
`WORK_TAGS`, quindi una card che puntasse a un ambito inesistente non
compilerebbe; una seconda guardia a runtime regge anche se qualcuno allenta i
tipi.

Lo slug viene da `tagSlug()`, che adesso e' una funzione sola usata dai due lati:
prima la riga `tag.toLowerCase().replace(...)` stava solo dentro
`worksFilterStates`, e una seconda copia in home sarebbe divergente al primo tag
con un carattere fuori dall'alfabeto.

**Perche' la querystring e non una pagina per ambito.** Il filtro e' gia' tutto
nel client (D99): gli stati li scrive il build come custom property, il modulo
sceglie quale e' attivo. Prerenderizzare `/works/filter/branding` vorrebbe dire
quattro copie della stessa pagina e quattro indirizzi che nel Figma non esistono.
Con la querystring la pagina e' una, e uno slug sconosciuto viene ignorato:
si resta su "All" invece di mostrare zero progetti a chi ha sbagliato a copiare
un link.

**Il prezzo e' un lampo.** La pagina arriva su "All" e il filtro si applica
quando il modulo parte, quindi per un fotogramma si vedono tutte le card. Senza
JavaScript si vedono tutte e basta, che e' il comportamento gia' scelto per i
filtri.

### D114. La playlist si legge in build, non nel browser

Il committente ha dato l'indirizzo della playlist e creera' l'app su Spotify.

**"Now playing" e' il titolo della sezione, non il brano in ascolto.** E' la
distinzione che decide tutto il resto: leggere il nome e il conteggio di una
playlist pubblica e' una chiamata senza utente (`client_credentials`), sapere
cosa sto ascoltando adesso vuole un token utente, un refresh token da custodire,
e quindi una rotta Worker. La seconda strada fa smettere il sito di essere un
sito di soli file, e per la maggior parte del tempo mostrerebbe un vuoto, perche'
per la maggior parte del tempo non sto ascoltando niente.

Quindi: **una lettura sola, mentre la pagina si costruisce.** Il dato e' fermo fra
un deploy e l'altro, ed e' il compromesso giusto — "32 songs" scritto a mano era
sbagliato dal giorno dopo, letto in build e' sbagliato al massimo fino al
prossimo deploy.

**Non fallisce mai.** Senza credenziali — cioe' in locale, sempre — e a ogni
errore di rete si torna ai valori del Figma. Nessuna pubblicazione si ferma per
una playlist: il peggio che possa capitare e' la pagina di ieri. Il log della
build dice sempre quale delle due strade ha preso, cosi' un ripiego silenzioso
non esiste.

**E "Play now on Spotify" adesso ci porta davvero.** Era `href: '#'`: un invito
che non faceva niente, in un blocco che prometteva un'azione.

Dall'indirizzo e' stato tolto il parametro `si`: e' il codice di condivisione
legato all'account di chi copia il link, e questo repository e' pubblico.

**Non era mai stato provato contro Spotify da qui**, perche' la policy di uscita
risponde 403 al CONNECT verso `accounts.spotify.com`, come verso Cloudflare (B1).

### D116. Il primo giro vero: 403 sulla playlist

Credenziali in Actions, primo deploy: `[spotify] lettura fallita (playlist:
HTTP 403): resto sui valori scritti a mano.`

**Il token e' stato ottenuto.** L'errore dice `playlist:`, non `token:`, quindi
`client_credentials` ha funzionato e l'app e' valida: e' la lettura della
playlist a essere rifiutata. Il ripiego ha retto e la pagina e' rimasta quella
di prima, che e' esattamente il comportamento per cui era stato scritto.

**E da un 403 nudo non si capisce niente.** Ci sono almeno tre modi di essere
rifiutati — app ancora in sviluppo, playlist non pubblica, endpoint chiuso alle
app nuove — e il numero e' lo stesso per tutti e tre. Spotify il motivo lo
scrive nel corpo della risposta, in `error.message`, e io leggevo solo lo stato.

Ora l'errore riporta il messaggio (troncato a 300 caratteri: se non e' il JSON
atteso e' una pagina d'errore di un proxy, e mezzo megabyte di HTML in un log di
build non aiuta nessuno).

E' la terza volta in questa fase che il difetto non era nel meccanismo ma in
quanto poco si vedeva di lui: il `}` invisibile, il log della build ingoiato, e
adesso un codice di errore senza il suo motivo.

### D117. Il motivo era nessuno dei tre: il Web API vuole Premium

Un deploy dopo, con il messaggio in chiaro:

    403 — Active premium subscription required for the owner of the app.
    When the subscription status changes, it can take a few hours before
    requests are allowed again.

**Nessuna delle tre ipotesi.** Non l'app in sviluppo, non la playlist non
pubblica, non l'endpoint chiuso alle app nuove: Spotify pretende che l'account
**proprietario dell'app** abbia un abbonamento Premium attivo per usare il Web
API. Quello del committente e' Free.

Vale la pena notare quanto le tre ipotesi fossero inutili. Erano plausibili,
ordinate per probabilita', e tutte e tre sbagliate; il messaggio d'errore le ha
risolte in un deploy. **Un'ora di ragionamento su cosa possa essere vale meno di
una riga che lo dice**, ed e' il motivo per cui il commit precedente e' stato
quello e non un tentativo alla cieca.

**La decisione del committente e' di non prendere Premium per questo**, quindi in
pagina restano i valori scritti a mano e il link alla playlist, che funziona.
Rispetto a ieri si guadagna comunque il link: `href` era `'#'`.

C'era una mezza strada e l'ho sconsigliata: `open.spotify.com/oembed` e' pubblico,
non chiede autenticazione ne' Premium, e da' il **titolo** della playlist. Non da'
il conteggio dei brani, che e' esattamente il valore che invecchia: risolve la
meta' che non e' il problema, e aggiunge una dipendenza di rete per un nome che
non cambia quasi mai.

**Il codice resta**, perche' e' finito e senza i due secret non fa nemmeno una
chiamata. Non e' un'intenzione che nessuno legge, come lo era `data-spin` prima
di D106: e' un meccanismo completo, provato fino al punto esatto in cui si ferma,
con il motivo scritto in tre posti. Il giorno che quell'account diventa Premium
si rimettono i secret e riparte, senza toccare una riga.

**I due secret vanno tolti da GitHub.** Restando li', ogni deploy fa due chiamate
che falliscono e scrive una riga di errore nel log: un allarme che suona sempre
smette di essere un allarme. Senza, il log dice `nessuna credenziale`, che e' la
verita'.

### D115. Un `}` di troppo, e le sei sonde che non potevano vederlo

Cercando altro e' saltato fuori un `}` in piu' in `pages.css`, entrato con il
commit del disco e rimasto per due commit. I browser lo ignorano, quindi a
schermo non si vedeva niente; esbuild scriveva una riga di avviso, e quella riga
finiva nello stdout che `verify:build` buttava via.

Nessuna delle sei sonde poteva trovarlo: misurano pixel e posizioni, e un `}`
orfano in quel punto non ne spostava nessuno. E' la stessa forma di tutti i
difetti di questo progetto — non e' che la misura fosse sbagliata, e' che
nessuna misura guardava li'.

Ora `verify:build` legge lo stdout della build e si ferma su qualunque
`css-syntax-error`. Provato all'incontrario: rimesso il `}`, la pubblicazione si
blocca prima delle sonde.

**E catturare quello stdout aveva un effetto che non avevo previsto: lo rendeva
invisibile.** In Actions l'unico passo che costruisce e' `verify:build`, quindi
da quel momento nessuno avrebbe piu' letto `[spotify] letta` o `[spotify]
nessuna credenziale` — l'unica riga che dice se la playlist in pagina viene da
Spotify o dal ripiego. Trovato leggendo il log del primo deploy, dove quella
riga non c'era piu'. Adesso le righe che vanno dette (`[spotify]`, `[WARN]`,
`WARNING`) si ristampano anche quando la build passa; il resto del log, che e'
l'elenco dei file scritti, resta fuori.

Lo stesso errore di forma del `}`: un avviso che nessuno vede e' un avviso che
non esiste.

## 20. Fase 12 — hover che mancavano, e un vincolo mai misurato

### D118. Il segnaposto usciva dal riquadro, e l'SVG lo tagliava

Segnalato dal committente: all'hover l'icona della location si taglia.

`icons.ts` dichiarava in testa, come vincolo numero tre, che «l'animazione resta
dentro il riquadro 24x24 e non tocca mai il blocco che la contiene». La seconda
meta' e' vera e conta — protegge la griglia. La prima **non era mai stata
misurata**, ed era falsa: il segnaposto ruota attorno alla base del viewBox e
ne esce di **7,08 unita' a sinistra, 1,45 a destra e 0,48 sotto**.

Due strade: ridurre il gesto, o smettere di tagliarlo. La seconda, perche' il
gesto e' un porting con valori letti dal sorgente e ridurlo vuol dire
riprogettarlo a occhio. `overflow: visible` cambia cosa viene dipinto, non la
scatola: l'icona resta 24x24 per il layout, e sette pixel cadono dentro una
cella da 120 con il segno al centro.

**Per icona, mai globale.** `send` vola fuori dal riquadro e rientra dall'altro
lato: e' il viewBox a fargli da quinta, e senza ritaglio quel gesto non avrebbe
piu' senso. Il vincolo in testa al file ora dice cosa e' vero davvero.

### D119. La settima icona, e la guardia che valeva per una sola

Richiesta del committente, con in mano `<AudioLines animateOnHover />` di Animate
UI: stessa libreria delle altre sei, stesso trattamento — si porta il gesto in
GSAP, non si installa React per sei barre da 24 pixel.

**Si scala solo verso il basso.** La barra centrale e' `M10 3v18`, cioe' da 3 a
21 dentro un viewBox alto 24: ingrandirla la spinge fuori. Il ciclo va da 1 a
0,45 e torna, e l'icona resta dentro il proprio riquadro senza deroghe — al
contrario del segnaposto qui sopra.

Lo sfasamento e' **negativo**: ogni barra parte gia' a meta' del proprio giro.
Con ritardi positivi l'ultima resterebbe ferma mezzo secondo dopo l'arrivo del
puntatore, e un'onda che parte da sinistra si legge come un caricamento.

**E scrivendola e' saltato fuori che `prefers-reduced-motion` non valeva per le
animazioni di hover.** La guardia c'era solo per il morph della hamburger: le
sei icone si muovevano comunque. Non l'avrei vista se non avessi dovuto
chiedermi cosa succede a un ciclo infinito sotto quella preferenza — il caso
peggiore delle sette, che e' il motivo per cui la domanda e' venuta.

Ora si legge a ogni `mouseenter` e non una volta all'avvio: la preferenza si
cambia a pagina aperta.

### D120. Una dichiarazione che perdeva in silenzio

Il committente ha chiesto il fondo pieno per la cover della playlist. Il CSS ce
l'aveva gia': `.spotify-cover { background: var(--off-white) }`.

Non ha mai dipinto niente. `.block[data-surface='line']` dichiara
`background-color: var(--block-bg)` con **una classe piu' un attributo**, cioe'
piu' specificita' di una classe sola: vinceva lui, e la cover restava al 50%
come tutti gli altri blocchi. Misurato prima di toccare qualunque cosa:
`rgba(247, 246, 249, 0.5)`.

Il fondo ora lo da' `is-opaque` (D112), che agisce su `--block-bg` invece di
provare a scavalcare quella regola. **Una dichiarazione che perde in silenzio e'
peggio di una che manca**: leggendo il file sembra fatta, e nessuno la cerca.

### D121. Due hover mancanti, e la sonda che guardava solo la prima schermata

Le tre card del mix erano diventate link (D113) senza nessuna risposta al
puntatore, e le voci del footer non ne avevano mai avuta una. Prendono il
riempimento viola del sito, lo stesso dei bottoni.

**Lo strato eredita la scatola invece di ripeterla.** Questi tre cambiano forma
per tier: la card ha due padding, la voce di footer passa da colonna a riga a
1200 e cambia corpo due volte, il nome ha tre misure. `flex-direction: inherit`
e compagnia prendono il valore calcolato del genitore, qualunque media query
l'abbia deciso — invece di una seconda serie di regole da tenere allineata per
sempre. `.work-filter` conserva le proprie: ha anche uno spaziatore `::before`,
quindi non e' una copia pura, e nessuna sonda lo guarda. Si potra' unire, ma non
in un passaggio in cui non lo si misura.

**E la sonda a pixel caricava una rotta sola e non scorreva mai.** Le sei
superfici coperte finora stanno tutte nella prima schermata: non era mai
emerso. E' morta appena le ho chiesto una voce di footer, leggendo un pixel
fuori dalla finestra.

Il primo fallimento dopo averla sistemata e' stato istruttivo due volte. Diceva
che il filo destro del nome a fondo pagina era viola invece che grigio, e le due
spiegazioni erano entrambe sbagliate finche' non le ho misurate:

1. **Misurava a meta' animazione.** Centrando il blocco nella finestra lo si
   lascia al 50%, ma la finestra d'ingresso si chiude quando il bordo alto
   arriva al 25%: il filo era ancora corto. Ora la sonda porta il blocco a un
   settimo dall'alto **e verifica di averlo aspettato**, invece di fidarsi di un
   numero di millisecondi.
2. **E anche dopo, quel pixel era viola.** Non per un difetto: a destra del nome
   c'e' il bottone viola del footer, che parte esattamente li' e copre la linea
   come fa ogni blocco accent (D2). Misurato: e' viola **anche a riposo**, con
   il riempimento ancora arrotolato. Il caso di prova era scelto male, e ora lo
   dichiara.

Le prove a pixel passano da 152 a 164.

**E non bastavano.** Segnalato dal committente: all'hover, i testi delle tre
card del mix scattavano al centro. `.hover-fill` nasce con `text-align: center`
perche' i bottoni sono centrati, e la regola che eredita la scatola si era persa
proprio quello: scatola giusta, contenuto no.

La sonda diceva ok perche' guardava i **quattro lati**, cioe' la geometria, e
mai cio' che ci sta dentro. Ora confronta anche `text-align`, `flex-direction`,
`justify-content` e `align-items` fra strato e originale: e' la stessa forma
degli altri difetti di questa fase — il meccanismo funzionava, la misura non
guardava dalla parte giusta.

### D122. "Discover more" portava in vista la sezione senza muovere la pagina

Segnalato dal committente. Il markup era **gia' giusto** da sempre:
`href="#about"` verso `id="about"`. A romperlo era quello che c'e' sotto.

**Misurato:** con lo scroll morbido attivo, il click porta la sezione in vista
scrollando `#smooth-wrapper` — che e' `position: fixed` — invece della pagina.
Il wrapper finisce a `scrollTop: 1080` e `window.scrollY` resta **0**.

A schermo sembra funzionare, ed e' questo il punto. La pagina pero' si crede in
cima: le finestre d'ingresso dei blocchi scavalcati non si aprono e quei blocchi
restano **senza fili**, cioe' senza bordi, che su questa griglia e' il difetto
peggiore che ci sia. E lo scostamento del wrapper non si riassorbe: da li' in
poi ogni rotellata somma due posizioni diverse. Sotto reduced motion, dove lo
smoother non esiste, l'ancora nativa era gia' corretta.

**La prima sonda che ho scritto diceva ok.** Controllava che la sezione fosse in
vista — la sola cosa che funzionava anche da rotta. Ho dovuto guardare
`window.scrollY` accanto a `getBoundingClientRect` per vedere i due numeri
divergere. Una misura che conferma il sintomo che il committente **non** ha
segnalato non e' una misura.

**Due inciampi nel correggerlo, tutti e due utili.**

`smoother.scrollTo(elemento)` allinea a modo suo: porta a 870 invece di 1080,
cioe' lascia la sezione 210px sotto il bordo, e `'top top'` non lo sposta di un
pixel. Si passa quindi la quota, non l'elemento — misurata contro
`#smooth-content` e non contro la finestra, perche' le due coincidono solo da
fermi e un click a meta' corsa calcolerebbe male.

E i 210px **non erano suoi**: erano del fuoco. `preventScroll: true` dentro un
wrapper fisso non viene rispettato, il browser aggiusta comunque, e lasciava
posizione nativa e trasformazione del contenuto disallineate finche' non si
toccava la rotella. Spostare il fuoco prima non bastava, riallinearlo a mano
peggiorava. La soluzione e' stata smettere di combatterlo: **quell'aggiustamento
e' grande perche' l'elemento e' lontano**, quindi si chiede il fuoco a corsa
finita, quando la sezione e' gia' in cima e non c'e' piu' niente da portare in
vista. Misurato: fuoco sulla sezione, posizione esatta, nessun disallineamento.

Il fuoco si sposta perche' lo fa l'ancora nativa: senza, chi naviga da tastiera
resterebbe sul bottone e il tab ripartirebbe da sopra la sezione raggiunta.

`verify:motion` ora guarda tutte e tre le cose, e la piu' debole — "la sezione e'
in vista" — e' segnata come tale.

### D123. La barra fissa: due comandi identici, e una deroga dichiarata

Richiesta del committente, scelta fra tre strade dopo averne misurate due.

**Perche' non si poteva fare sui blocchi dell'header.** `position: sticky` su
quei blocchi non ha un millimetro di corsa: il blocco contenitore di un grid
item e' la **sua area di griglia**, alta quanto lui. Misurato: il blocco se ne
va con la pagina, `top = -scroll`, a ogni altezza. E `position: fixed` non
salva, perche' quei blocchi stanno in `#smooth-content`, che ScrollSmoother
trasforma: un antenato trasformato diventa il riferimento dei discendenti
fissi. Misurato anche quello: identico, `top = -scroll`.

Perche' restino fermi devono stare **fuori** da `#smooth-content` — dove sta
gia' il megamenu, per la stessa ragione, e dove Base.astro aveva gia' uno slot
che lo diceva a parole.

**Il costo e' di disegno, ed e' dichiarato.** La regola zero vuole i bordi dei
blocchi sulle linee **in ogni fotogramma**. Una barra fissa sopra una griglia
che scorre non puo' rispettarla tutta: i lati sinistro e destro si', perche' la
griglia non scorre di lato e la barra usa la stessa `--cell` della pagina, ma i
bordi alto e basso attraversano le celle mentre si scorre. E' l'unico punto del
sito che deroga, ed e' una decisione del committente presa sapendolo.

La scelta di farla comparire **dopo** l'header serve a contenerla: in cima alla
pagina non c'e' niente di nuovo, i due comandi sono quelli veri, e la barra si
legge come uno strato che arriva dopo invece che come due blocchi fuori posto.

**"Identici" e' una parola che si verifica.** La mappa della barra deriva da
`headerMap` invece di ricopiarne i numeri: due liste uguali oggi sono due liste
diverse fra sei mesi. Misurato a 390, 768, 1200, 1440 e 1920 — stessa colonna e
stessa misura dei bottoni veri, scarto **0,00px**.

**Compare in dissolvenza.** Un blocco bordato non si muove e non si
ridimensiona mai: una barra che scivola giu' sarebbero due bordi in movimento
sopra una griglia ferma.

**Due hamburger che non possono discordare.** Il megamenu si aggancia a
`[data-menu-toggle]` invece che a un `id`, tiene le due su un solo
`aria-expanded`, e restituisce il fuoco a **quella che ha aperto**: chi preme
quella della barra si ritroverebbe altrimenti il fuoco in cima al documento.
Il morph dell'icona non e' stato toccato — legge lo stato del bottone di pagina
e si applica a ogni `[data-icon="menu"]`, quindi la terza icona si trasforma da
sola.

**Due cose che sarebbero passate inosservate.**

A pannello aperto la barra restava raggiungibile col tab: l'`inert` che copre la
pagina dietro al modale si scrive su `#smooth-wrapper`, e la barra sta fuori per
necessita'. Ora la copre esplicitamente.

E da nascosta usa `visibility`, non `inert`: nascosta esce comunque dall'albero
di accessibilita' e dall'ordine di tabulazione, e `inert` resta di chi lo scrive
davvero. Due padroni per lo stesso attributo sono un difetto che aspetta.

### D124. E la barra non la guardava nessuna sonda

`verify:grid` misura le griglie **di pagina**. La barra sta fuori da
`#smooth-content`: prima della sua sonda, 325 misure; dopo averla aggiunta al
sito, ancora 325. Era l'unica cosa del sito senza misura, e nessuno se ne
sarebbe accorto finche' un giorno l'header non si fosse spostato di una colonna
e la barra no — due quadrati quasi allineati, che e' il modo peggiore di
sbagliare.

`verify:sticky` e' la settima sonda: venticinque controlli su cinque larghezze,
piu' il comportamento del bottone doppio. Gira anche dentro `verify:build`,
quindi la misura vale sulla build pubblicata e non solo sul sorgente.

### D125. "Tutte tranne quella" ha retto finche' le griglie erano due

Aggiunta la barra, `verify:rules` ha detto che **quindici pagine mostrano un
blocco fermo senza i suoi fili**, e `verify:motion` che il lato piu' corto era
al `NaN%`. Sul sito, il difetto peggiore che esista: un blocco senza bordo.

Non c'era. Le due sonde dicevano "la griglia di pagina" con
`.grid:not(.megamenu__grid)`, cioe' **per esclusione**: ha funzionato finche' le
griglie erano due, e si e' rotto appena ne e' arrivata una terza. Il selettore
ne prendeva due, e sui blocchi della barra le quattro variabili dei fili sono
vuote — nessuno gliele scrive, e senza variabile vale il `var(..., 100%)` del
CSS. La sonda leggeva stringa vuota e la contava zero.

Misurato sui pixel prima di toccare qualunque cosa: i quattro lati del bottone
della barra sono dipinti a `80,77,92`, che e' esattamente il grigio del filo. Il
sito era giusto, le sonde no. **Il `NaN%` e' stato l'indizio**: uno zero vero e
uno zero che viene da una stringa vuota si somigliano, un NaN no.

Ora la griglia di pagina e' definita per dov'e' — `#smooth-content .grid` — e
non per dove non e'. Vale anche quando le griglie saranno quattro. Lo stesso
selettore per esclusione stava anche in `revealRules`, dove funzionava per
ordine nel documento, cioe' per fortuna: corretto anche li'.

**E correggendolo la barra e' uscita da tutt'e due le sonde**, che e' il modo in
cui un difetto si sposta invece di chiudersi. Il controllo dei suoi fili se lo
prende ora `verify:sticky`, sui **pixel dipinti** invece che sulle variabili:
quel che conta e' che il bordo si veda, non come e' scritto.

## 21. Fase 13 — le descrizioni dei progetti, e il pulsante che porta al sito

### D126. Il testo dei progetti, preso dal documento e non ricopiato

Il committente ha fornito un `.md` con le descrizioni dei tre progetti e, per
due di loro, l'indirizzo del sito online.

I paragrafi sono stati **estratti dal file**, non ritrascritti. La regola del
progetto e' riprodurre il testo del committente, e una copia fatta a mano e'
esattamente il punto in cui una parola cambia senza che nessuno se ne accorga.

**`body` diventa un elenco di paragrafi.** Era una stringa sola, perche' nel
Figma il testo e' un nodo unico (310:1795). Il testo fornito ne ha tre o quattro
a progetto: un `<p>` con dentro tutto avrebbe perso gli stacchi che l'autore ha
scritto. Lo stacco fra paragrafi il file non lo dichiara — non ne ha — quindi e'
`var(--pad)`, lo stesso della prosa di /about: un numero gia' in uso, non uno
nuovo.

**E `blocks` ora ha un valore predefinito vuoto.** Due progetti su tre hanno il
testo e non la galleria, e prima di questo lo schema li costringeva a non avere
nemmeno il testo: `caseStudy` richiedeva entrambi.

### D127. Il blocco del testo passa da cinque righe a sei

Con i paragrafi separati, il testo di Seezy avanzava **2px**.

Non e' "ci sta": e' "ci sta su questa macchina". In CI le metriche dei font sono
diverse, e si vede nei log — lo stesso blocco `prose` di /about misura `+384h`
qui e `+405h` in Actions, venti pixel di scarto su un blocco solo. Due pixel di
margine sono un difetto che aspetta la prima build.

La riga in piu' non sposta niente: sotto, nelle colonne 8-11, le righe 15 e 16
sono libere, perche' la galleria sta nelle colonne 2-6. E' la stessa decisione
di D109 per la citazione di TAMA, e qui costa anche meno.

Misurato dopo: avanzano 122px su Seezy, 214 su TAMA, 262 su Nora.

**La misura giusta non era la prima che ho scritto.** Avevo confrontato
`scrollHeight` con `clientHeight`, e su un blocco ritagliato quei due pareggiano
sempre: diceva "600 su 600" e passava. Il fondo dell'ultimo paragrafo contro il
fondo utile del blocco e' la domanda vera.

### D128. "Visit" sulla copertina, solo dove c'e' un sito

Dal frame aggiornato (dentro 310:1735): angolo in basso a destra della
copertina, due colonne per una riga, etichetta e freccia centrate insieme su
fondo pieno.

Il fondo e' pieno e non al 50% per la stessa ragione di D112 e D120: sotto c'e'
una fotografia, e li' il mezzo off-white del sito si vede tutto. Stessa classe,
`is-opaque`.

**Solo dove c'e' un indirizzo.** Seezy non ha un sito pubblico e non ha il
pulsante. Un comando che non porta da nessuna parte e' l'errore gia' fatto con
"Play now on Spotify" e il suo `href: '#'`, rimasto in pagina per settimane
(D114).

Che compaia solo con un `liveUrl` **non ha una sonda**, ed e' voluto: il
componente e' montato dentro `work.data.liveUrl &&`, quindi senza indirizzo non
esiste proprio. Misurarlo proverebbe il linguaggio, non il sito.

Quello che una sonda serviva invece a coprire e' l'errore di Spotify: da oggi
`verify:build` fallisce su qualunque link esterno con `href` vuoto o `#`, e su
qualunque `target="_blank"` senza `rel` che protegga la scheda che apre.
Provato all'incontrario su tutti e due i casi.

**Il metadata di Figma non lo vedeva.** `get_metadata` su 310:1735 restituisce
un frame senza figli; il pulsante c'e' solo nel render. Confermato che e' suo e
non un nodo che gli galleggia sopra chiedendo lo scatto con `contentsOnly`. Le
misure vengono quindi dal render e non dal file — cadono sulle linee al pixel,
il che e' anche l'unico modo in cui potevano essere giuste.

**Il campo "Campi" del documento resta fuori, per decisione del committente.**
Il `.md` elenca tre o quattro discipline per progetto (`UX / Product Design /
Mobile App / MVP`); il Figma disegna due sole celle di tag 1x1 alle colonne 8 e
9, che sono i tag del filtro gia' nel JSON. Quattro voci in due celle non ci
stanno, e un disegno per una lista piu' lunga non esiste: non l'ho inventato, e
alla domanda la risposta e' stata di tenere i campi definiti finora. Quella
parte del documento e' contesto, non contenuto di pagina.

### D129. La "e" accentata non era codifica: il font display non ha il glifo

Segnalato dal committente: un errore sulla "e" di "TAMA caffe'".

**La codifica e' stata la prima cosa esclusa, misurandola.** Il JSON e'
`c3a8`, cioe' `e` accentata in UTF-8 corretto; l'HTML costruito lo stesso; le
intestazioni dichiarano `charset=utf-8`; zero sequenze di doppia codifica in
tutto il file. Tre misure, nessuna delle quali ha trovato niente — ed e' cosi'
che si e' scoperto che il difetto era altrove.

**E' il file del font.** `DT Getai Grotesk Display Black` non ha i glifi
accentati: misurati uno per uno, mancano `e' e' a' i' o' u'`. Poppins li ha
tutti. Il titolo e' in display, quindi quella lettera cadeva su `Getai
Fallback`, che e' un font di sistema **con gli override metrici di Getai
addosso**: forma sbagliata e per giunta deformata, in mezzo a una parola.

Compare in cinque pagine, non una: home, /works e le tre pagine progetto, perche'
il titolo della card torna anche nei "Related work".

**Perche' nessuna sonda l'aveva visto.** `verify:type` misurava le **altezze**
dei titoli, e quelle restano giuste anche quando a disegnare una lettera e' un
altro font: la geometria non si accorge di un cambio di carattere. E' la stessa
forma di tutti i difetti di questa sessione — il meccanismo misurato non era
quello rotto.

Ora la sonda chiede, carattere per carattere e su sette rotte, se il font
display ha davvero il glifo. Si misura per carattere e non per famiglia perche'
`document.fonts.check` risponde sulla famiglia: stessa larghezza con e senza il
font vuol dire che a disegnarlo e' stato il ripiego.

**Il ripiego, che resta un ripiego.** `Getai Fallback` ora dichiara
`unicode-range: U+0000-007F`, cioe' solo i caratteri che Getai ha davvero: serve
a tenere il posto mentre Getai carica, e non deve sostituirsi per lettere che
Getai non avra' comunque. Cosi' gli accenti scendono al prossimo della lista, e
in `--font-display` il prossimo ora e' `Poppins`. La "e" accentata esce in
Poppins Bold: stesso peso, accento al posto giusto, e soprattutto un carattere
del sito invece che uno del sistema operativo.

Misurato dopo: il ripiego metrico regge (45,48px contro 47,36, scarto 1,88 su 3
di tolleranza) e le quattro altezze dei titoli non si sono mosse.

**Non e' la soluzione.** La lettera resta in un carattere diverso da quelle
accanto: si nota meno, si nota ancora. La soluzione e' un file di Getai col
latino esteso, e la licenza e' del committente. Vedi B26.

I glifi mancanti si **dichiarano**, come gli sfori del Figma: la sonda serve a
fermare il prossimo carattere che entra in un titolo senza avere un glifo, non a
restare rossa su un difetto di cui si e' gia' deciso cosa fare.

## 22. Fase 14 — i tre punti riscritti, e /about su mobile

### D130. Quindici secondi invece di dieci

Richiesta del committente. Con due citazioni lunghe, dieci secondi non bastavano
a leggerle prima che la scheda cambiasse.

### D131. I tre punti cambiano testo **e** struttura

Il committente ha riscritto le tre schede nel file. Non e' solo copy: prima
erano un numero grande, un titolo e un paragrafo; ora sono un titolo, una
**riga forte** e un corpo. Il numero nel frame aggiornato non c'e' piu'. E
"Blend of skills" diventa "Blend".

Le **posizioni** invece non cambiano: le tre schede restano sfalsate dov'erano.

**Ma il testo nuovo non ci sta.** Misurato a 1440, dove il file le disegna:
chiedono 13px in piu'; a 1200 fino a 63, cioe' due righe e mezzo di corpo
tagliate. Nel file il problema c'e' lo stesso — la scheda ha `overflow-clip` e
il testo e' ad altezza automatica — solo che li' non si vede.

Una riga in piu' e non un corpo piu' piccolo: il testo e' del committente e non
si tocca. E' la terza volta (D109 per la citazione TAMA, D127 per il case
study), e qui non sposta niente: il frullino resta alla riga 13, dove la seconda
scheda non arriva, e il form comincia dove la seconda finisce. Dopo: 107px di
avanzo a 1440, 37 nel caso peggiore a 1200.

### D132. /about prende la sezione di contatto, e il gruppo in fondo torna sulla linea

Il frame aggiornato porta su /about la CTA, il form e il Send che prima stavano
solo su home, works e contact. Stesso componente: non e' un secondo form da
mantenere.

**E tutto quello che sta sotto scende di sette righe.** Nel file quei quattro
blocchi — cucina, foto, playlist, disco — stanno **26 pixel sopra la linea**:
2974 invece di 3000, 3094 invece di 3120, 3574 invece di 3600, 3694 invece di
3720. Ventisei identici su tutti e quattro, cioe' un gruppo trascinato a mano e
non quattro posizioni scelte.

Qui si torna sulla linea, perche' la regola zero non ammette scostamenti. La
prova che sette righe e' il numero giusto: tutti e quattro tornano esatti con lo
stesso spostamento, e le loro distanze reciproche restano quelle di prima.

### D133. /about ha un tier base, e md se lo prende in prestito

Il frame mobile (356:589) e' la prima pagina interna disegnata sotto i 1200.
Novantacinque righe, cella 39, e i numeri tornano: 3705 / 39 = 95 esatte.

**A md serve una dichiarazione, non un fallback.** Fra 720 e 1199 il file non
disegna niente. La catena dei fallback avrebbe comunque usato le posizioni di
base — le colonne sono dieci in tutti e due i tier — ma la regola che **nasconde**
un blocco fuori dal proprio tier vale solo se la pagina dichiara quel tier
(grid.css). Senza dichiarare md, a quelle larghezze si sarebbero viste insieme
la riga di schede di base e le tre schede di desktop, sovrapposte. `mdComeBase`
lo dice invece di lasciarlo al caso.

**Otto blocchi sforavano alla larghezza di disegno**, e non era estetica: era
testo tagliato. Le misure stanno in `.about-grid` e non nelle classi comuni,
perche' `t-display--page`, `t-display--section`, `.cta-section` e `.playlist` li
usano anche il megamenu e la home, che a base hanno gia' il loro disegno e le
loro altezze verificate da `verify:type`. Cambiare il valore comune per far
stare un titolo avrebbe rotto altre due pagine in silenzio.

Anche le spaziature: il frame a base stringe. La biografia ha `p-[20px]` e
stacchi da 16, non i 40 di padding verticale del desktop. "Working remotely" e'
il caso piu' stretto — il testo e' largo 62 in una cella da 78, cioe' otto pixel
di respiro per lato e non venti; con venti "remotely" sbordava di otto.

Dopo: a 390 e a 719, **zero sfori**.

### D134. Le schede a base scorrono, ed e' uno scostamento dichiarato

Nel frame le tre schede stanno in una riga larga 818 dentro 390: la prima
intera, la seconda tagliata a meta'. Non e' un ritaglio, e' l'invito a
trascinare.

Un filo deve cadere su una linea, e dentro un contenitore che scorre non ci cade
— e' esattamente la ragione per cui la riga dei testimonial **non** scorre
(home.css). `scroll-snap` limita il danno: da ferme le schede sono sulle linee,
e lo scostamento dura quanto il gesto.

Lo scorrimento sta sul **binario dentro** al blocco e non sul blocco: `overflow`
su un `.block` gli ritaglia i quattro fili al padding box, ed e' il difetto che
e' costato D103 e poi D107.

**Superato da D136**: su richiesta del committente la riga e' diventata un
carosello a una scheda per volta, e con quello anche lo scostamento e' sparito.

### D136. Da riga che scorre a carosello, e lo scostamento si chiude

Tre richieste del committente in una: scorrimento morbido, una scheda per
gesto, e nessuna scheda tagliata. Le tre insieme cambiano la natura del
componente.

**La scheda ora e' larga quanto la finestra.** Era la mezza scheda tagliata a
fare da invito; togliendo il taglio l'invito diventa il gesto. Misurato a 390,
768 e 1024: larghezza scheda uguale alla finestra, una sola visibile, corsa
lunga esattamente tre schede.

**`scroll-snap-stop: always` e' la riga che fa il lavoro.** Senza, l'aggancio
obbliga a fermarsi su *un* punto ma non impedisce di saltarne quanti se ne
vuole, e una spinta decisa arriva in fondo. Misurato: spinta da 200px, avanza di
una scheda; spinta da 2000px, avanza di una sola lo stesso. E' la promessa che
si rompe piu' facilmente, perche' rotta somiglia a uno scorrimento normale e non
a un difetto: ora `verify:motion` la guarda.

**Due guadagni non richiesti.** I fili li disegna ora il **blocco**, perche' la
scheda visibile lo riempie esattamente: prima ognuna doveva disegnarsi i quattro
fili con lo pseudo-elemento, come le schede dei testimonial. Un meccanismo in
meno, e per giunta sostituito da quello che le sonde a pixel gia' verificano. E
le schede, piu' larghe, hanno piu' respiro: il testo avanza fra 31 e 94px invece
di stare al limite.

**E lo scostamento di D134 si chiude.** Non perche' il problema sia stato
risolto, ma perche' non si pone piu': con una scheda per finestra, i suoi fili
coincidono con quelli del blocco, e il blocco e' fermo sulla griglia. Restava il
secondo scostamento del sito dopo la barra fissa; ora la barra e' l'unico.

`100%` e non `calc(var(--cell) * 8)` per la traccia: il blocco ha un bordo
trasparente da un pixel per lato, quindi il suo box interno e' due pixel piu'
stretto di otto celle. Con le celle la scheda sarebbe due pixel piu' larga della
finestra e se ne vedrebbe una scheggia — cioe' esattamente il taglio che si
stava togliendo.

**Resta aperto l'invito.** Quella mezza scheda era l'unico segnale che ce ne
fossero altre due, e ora non c'e'. Su telefono lo si scopre trascinando; fra 720
e 1199, dove il dito non c'e', si puo' non scoprirlo affatto.

**Chiuso da D138**: su richiesta del committente lo sbordo e' tornato, largo una
cella. Questa decisione e' durata un giorno, ed e' giusto che si veda.

### D135. Due sfori che erano miei, non del sito

Il probe che ho scritto per questa fase ne segnalava altri due: la CTA di 5px e
la copertina della playlist di 9.

Nessuno dei due esisteva. La CTA: le scatole ci stanno (191,7 dentro 193), e i
5px erano l'**inchiostro** del display a interlinea 1, che sporge oltre la riga
di testo e resta comunque quindici pixel dentro il bordo — misuravo contro il
padding box invece che contro il ritaglio. La copertina: il disegno esce dal
viewBox di 40 unita' per lato, ma l'SVG lo taglia, e `getBBox` riporta la
geometria anche quando non e' dipinta.

Vale la pena scriverlo perche' e' la stessa forma degli errori veri di questa
sessione, a parti invertite: **la misura guardava la cosa sbagliata**, e stavolta
ha inventato un difetto invece di nasconderne uno.

### D137. I bordi che non si vedevano su mobile, e la rassegna che non li vedeva nemmeno

Il committente: "controlla anche i bordi perche' non li vedo su mobile". Due
difetti veri, tutti e due in blocchi che nessuna sonda guardava.

**Il primo e' mio, ed e' la trappola di D103 rimessa in piedi con le mie mani.**
Il blocco delle tre schede di /about aveva `overflow: hidden`. I quattro fili di
un blocco vivono su uno pseudo-elemento che sporge di un pixel oltre il border
box, perche' e' li' che cade la linea di griglia, e `overflow` ritaglia dal
padding box: se li mangiava tutti e quattro. Il ritaglio giusto e' `clip` sul
blocco, che usa `clip-path: inset(-2px)` e lascia proprio quei due pixel. Lo
avevo scritto in `grid.css` in venti righe di commento, e tre giorni dopo ho
scritto `overflow: hidden` due file piu' in la'.

**Il secondo e' D112 di nuovo**: a base il ritratto comincia sulla riga dove
finisce il titolo di pagina, viene dopo nel documento, e a parita' di z-index
vince l'ultimo. La fotografia copriva il filo basso del titolo. Rimedio gia' in
casa: `is-over`.

**Ma la parte che vale e' la terza.** Ho scritto una rassegna che guarda tutti i
blocchi bordati di tutte le rotte a 390, e prima di funzionare ha sbagliato in
tutti e tre i modi possibili.

*Ha misurato niente.* Il megamenu chiuso resta un rettangolo grande quanto la
finestra, e l'esclusione dei blocchi viola lo prendeva per una copertura: ogni
punto di ogni blocco cancellato, zero lati guardati, cinque "ok" di fila. Da qui
il conto dei lati e il conto dei blocchi mai misurati, stampati sempre: **una
rassegna vuota e una rassegna pulita si scrivono uguale.**

*Si e' inventata difetti.* I fili si disegnano sullo scroll e chiudono il giro
quando il bordo alto arriva al 25% della finestra. Misurando ogni blocco intero
nella finestra si misurano lati a meta': diciassette "lati senza filo" in una
passata, tutti inesistenti. Poi, corretto quello, altri sessantatre: misuravo il
rettangolo in un fotogramma e prendevo lo scatto nel successivo, con
ScrollSmoother ancora in frenata. Ora si aspetta che **quel** blocco abbia
chiuso il giro e che la pagina sia ferma per due letture di fila.

*Ha dichiarato pulito un difetto vero.* Il test del pixel chiedeva "e' scuro?".
La fotografia del ritratto, li', e' scura. Passava. Il filo e' opaco e ha un
colore solo: ora si pretende `#504D5C` con la tolleranza di sempre, ed e' cosi'
che il difetto del ritratto si fa prendere.

Ogni correzione e' stata verificata rimettendo il difetto: con `overflow` la
rassegna segnala quattro lati su quattro, con il ritratto scoperto segnala
`page-title · basso = 75,65,55`. Senza quella prova sarebbe una sonda che dice
"ok" e non vuol dire niente, che e' peggio di nessuna sonda.

Stato finale: 104 blocchi, 384 lati, cinque rotte, a 390. Cinquanta secondi.

### D138. Lo sbordo torna, e una promessa di ieri era piu' grande del vero

Il committente: "facciamo andare le card in overflow, cosi' da dare un nudge a
scrollarle". E' il contrario della richiesta di ieri (D136), e la ragione e'
quella scritta in D136: senza taglio non c'e' nessun segnale che ci siano altre
due schede. Lo sbordo e' una cella esatta, `calc(100% - var(--cell))`.

L'ultima scheda si ancora **a destra** e non a sinistra. Tre schede piu' strette
del blocco non fanno tre schermate: il terzo aggancio ancorato a sinistra non e'
raggiungibile, e con `mandatory` il browser rimbalza sulla seconda. Ancorata a
destra l'aggancio cade a fine corsa, e lo sbordo si vede dall'altra parte.

**E una correzione.** Ieri ho scritto che `scroll-snap-stop: always` da' una
scheda per gesto. Non e' vero, e non lo era nemmeno ieri. Una spinta di rotellina
lunga il doppio di una scheda salta la seconda e arriva in fondo, con lo sbordo e
senza. La sonda di ieri passava solo perche' partiva gia' dalla seconda scheda,
dove la fine era a un passo: non stava mettendo alla prova niente.

Il percorso del dito e' un altro, ed e' quello per cui la proprieta' esiste, ma
da qui non si misura: i gesti sintetizzati via CDP su questa pagina non arrivano
al documento, provato anche in verticale con la pagina che non si muove. Quindi
non lo so, e non lo scrivo come se lo sapessi. Le sonde provano `mandatory` —
ogni sosta cade su un aggancio, mai a meta' scheda — e che la proprieta' sia
dichiarata. **Resta possibile che su telefono una sberla molto decisa salti la
seconda scheda, e nessuna sonda se ne accorgerebbe.**

### D139. Il bordo fra le schede, e perche' sette celle non sono 271 pixel

Il committente: "sulla versione online non vedo il separatore tra le card".

Non era un separatore da inventare. `get_design_context` su 356:623 dice
`border border-[var(--dark-grey,#504d5c)] border-solid`: **ogni scheda nel file
ha il suo bordo su tutti e quattro i lati**, e quella che si vede in mezzo sono
due bordi affiancati. Lo avevo tolto in D136 con una motivazione che suonava
bene — "la scheda riempie il blocco, il contorno lo disegna il blocco, un
meccanismo in meno" — e che era vera solo finche' le schede erano larghe quanto
la finestra. Rimesso lo sbordo, il file torna ad avere ragione.

Qui il contorno resta del blocco e alle schede va il **solo bordo destro**, uno
per confine. Il sinistro della prima cadrebbe sul pixel 40, accanto al filo
sinistro del blocco che sta sul 39: e' il bordo doppio di D61, di nuovo.

**E la scheda passa da 271 a 273.** Il file le fa larghe 273 a 0, 273 e 546:
sette celle esatte. Io avevo scritto `100% - una cella`, che dentro un blocco
col bordo trasparente da un pixel per lato fa 271. Due pixel invisibili, e
cambiano tutto:

- a 273 il bordo fra prima e seconda cade sul pixel **312**, che e' una linea di
  griglia. A 271 cade sul 310, accanto alla linea: due righe appaiate, una
  scura e una chiara.
- scorrendo di una scheda, quel bordo arriva sul pixel **39** — cioe'
  esattamente **sopra** al filo sinistro del blocco, non di fianco. A 271
  arrivava sul 38 e la riga diventava spessa due.

La sonda guarda tutte e tre le cose insieme, in due posizioni: il pixel dipinge
il colore del filo, cade su una linea di griglia, e **quello accanto non e'
filo**. L'ultimo controllo e' quello che serve: due righe scure appaiate e una
sola si distinguono solo guardando il vicino.

Restava uno scostamento: nella sosta di fine corsa il bordo fra seconda e terza
cadeva sul pixel 76 invece che sul 78. **Chiuso da D141**, e non perche' l'abbia
corretto: la struttura giusta — contorno alle schede, contenitore nudo, margini
sul binario — non lo produce.

### D140. Chi taglia la scheda successiva: il blocco o lo schermo

Il committente: "la card successiva viene tagliata, mentre io vorrei che
continuino a vedersi anche se escono dallo schermo, venendo tagliate da esso".

Aveva ragione, e il file glielo dava. `get_design_context` su 356:622 dice che
il contenitore "Steps" **non ha ne' bordo ne' fondo**: e' una riga nuda, larga
818, che parte da x=40 e la taglia il frame a 390. La seconda scheda nel file si
vede per settantasette pixel. Da noi se ne vedevano trentasette, perche' il
blocco che le contiene si fermava a otto colonne — a 351 — e a tagliare era il
suo bordo destro, non lo schermo.

Il blocco passa a **nove colonne**, cioe' fino al bordo destro della griglia.
E' l'unico blocco della pagina che non lascia l'ultima colonna di margine, ed e'
voluto: il resto della pagina sta in otto, questa riga no perche' nel file
sborda. Lo sbordo diventa settantasei pixel, due celle, e il taglio cade dove il
committente lo vuole.

`--edge-x` fa il resto da solo: sul bordo della griglia il filo destro rientra
di un pixel invece di cadere fuori dal contenitore. La sonda no — campionava a
`right` e leggeva un pixel che non c'e', esattamente l'errore che la rassegna di
D137 aveva gia' imparato a non fare. Ora `verify:motion` ha la stessa logica di
bordo di `verify-edges`.

**Uno scostamento dichiarato.** Nel file la riga e' tagliata dal frame e basta,
senza filo; da noi il blocco disegna il suo filo destro sull'ultimo pixel utile,
il 389. E' un pixel scuro a filo di schermo, dove la griglia ha comunque la sua
ultima linea, ed e' quello che fa ogni altro blocco che tocca il bordo. Toglierlo
vorrebbe dire dare a questo blocco un contorno diverso da tutti gli altri.

**E una cosa che il file ha e noi no**, scritta perche' non venga scoperta due
volte: la terza scheda nel file e' alta 312 e non 351 (382:3809). Le nostre sono
tutte uguali da D136 e il committente non l'ha mai segnalato, quindi resta cosi';
ma e' uno scostamento, non una svista del file.

### D141. Il contorno passa alle schede, ed e' l'unico modo perche' a tagliare sia lo schermo

Il committente, dopo D140: "le card non devono tagliarsi neanche a sinistra".

Aveva ragione, e la correzione di D140 era una pezza. Finche' il contorno e' del
**blocco**, il blocco deve stare da qualche parte, e dove sta lui taglia. A nove
colonne il taglio a destra cadeva sul bordo dello schermo e quello a sinistra
restava alla seconda colonna, a 39. Allargare anche a sinistra non si poteva: un
blocco che parte da zero non puo' avere il filo sinistro sulla prima scheda, che
parte da 39. Non e' una questione di misure, e' che la struttura era sbagliata.

Il file lo diceva da due giorni. `get_design_context` su 356:622: il contenitore
"Steps" non ha ne' bordo ne' fondo, e ognuna delle tre schede ha
`border border-[var(--dark-grey,#504d5c)]` su tutti e quattro i lati. Io in D136
avevo tolto il contorno alle schede per darlo al blocco, con una motivazione che
suonava bene — "la scheda riempie il blocco, un meccanismo in meno" — e che era
vera solo finche' la scheda riempiva il blocco. Rimesso lo sbordo in D138, era
gia' falsa, e ci sono voluti altri due giri per accorgersene.

Ora: il blocco e' `bare` e largo quanto la griglia (colonna 1, dieci colonne),
non disegna niente; le schede disegnano i loro quattro fili con la stessa
geometria dei blocchi — alto e sinistro dentro, destro e basso un pixel oltre
(D61) — e due schede vicine finiscono a dipingere lo stesso pixel invece di
affiancarne due. Il margine di pagina lo da' il `padding-inline` del binario,
una cella per lato, con `scroll-padding-inline` a spostare di altrettanto i
punti d'aggancio.

**Tutti i fili cadono su una linea di griglia, in tutte e tre le soste.** A
riposo 39 e 312; scorsa di una scheda 39 e 312; a fine corsa 78 e 351. Sparisce
anche lo scostamento di due pixel annotato in D139: non l'ho corretto, e'
sparito perche' la struttura giusta non lo produce.

**E una trappola nuova, che e' la vecchia.** Il filo basso di una scheda cade un
pixel sotto la sua scatola, e `overflow-x: auto` sul binario ritaglia anche in
verticale: alla prima stesura i fili bassi di tutte e tre erano spariti. E'
D103 in una veste nuova — la terza volta che un ritaglio si mangia dei fili in
questo progetto. Il binario e' alto `100% + 1` e la riga `100% - 1`, cosi' quel
pixel resta libero. La sonda lo guarda, e con il pixel tolto segnala sei fili
bassi mancanti su tre posizioni.

Resta lo scostamento gia' annotato in D140: la terza scheda nel file e' alta 312
e non 351 (382:3809). Le nostre restano uguali.

### D142. Il sipario fra le pagine, e il transform che GSAP legge in pixel

Il committente: "vorrei una transizione tra le pagine, come se uno sfondo bianco
salisse dal basso per poi rivelare la pagina che si carica".

**Non con il router di Astro.** `<ClientRouter />` darebbe la transizione senza
ricaricare, ma vorrebbe dire rifare a ogni cambio pagina ScrollSmoother,
ScrollTrigger, il giro dei fili, la barra fissa, il carosello e i testimonial —
cioe' rimettere in gioco tutto il sistema di movimento, che oggi e' verificato.
Il guadagno e' una transizione un po' piu' liscia; il rischio e' l'intero
impianto. Qui la navigazione resta quella del browser, ogni pagina si
inizializza una volta sola come sempre, e il sipario non sa niente di routing:
copre e scopre.

Il movimento e' **uno solo e sempre nella stessa direzione**: sale a coprire
quando si lascia la pagina, esce dall'alto quando la successiva e' arrivata.
Non e' una tendina che va e torna, e' un foglio che passa. Il colore e'
`--page-bg` e non il bianco pieno: il sito non ha bianco puro da nessuna parte,
e quello che si vede e' la pagina che si svuota.

Tre cose che non sono dettagli, e che stanno scritte nel codice:

- **Lo stato di copertura lo mette uno script inline in `<head>`**, non il
  modulo. Se la pagina nuova aspettasse `transition.ts` per sapere di dover
  essere coperta, si vedrebbe per un istante prima che il sipario arrivi: cioe'
  esattamente il lampo che il sipario serve a togliere.
- **Lo stesso script alza il sipario dopo un secondo e mezzo, comunque.** E' il
  rischio vero di questo meccanismo: un modulo che non arriva lascerebbe una
  schermata piena che non se ne va piu'. La sonda lo prova staccando il
  JavaScript.
- **`pageshow` lo rimette giu'.** Tornando indietro la pagina arriva dalla
  cache **com'era**, cioe' col sipario calato sopra.

**E il difetto che ha reso utile la sonda.**

Il riposo del pannello e' `transform: translateY(100%)` scritto nel CSS. GSAP
quel 100% non lo legge come percentuale: lo converte in **novecento pixel** e se
lo tiene, poi ci somma la percentuale che anima. L'inline diventava
`translate(0%, 98.126%) translate3d(0px, 900px, 0px)`, cioe' il sipario scendeva
da 200% a 100% e non copriva mai niente. A schermo: un click che aspetta mezzo
secondo e poi cambia pagina di colpo. Si risolve azzerando `y` in tutti e due
gli estremi del tween.

**La prima stesura della sonda diceva che funzionava.** Fotografava la finestra
dopo il click, la trovava tutta del colore di pagina, e dichiarava ok — ma
quella era la pagina **nuova**, che arriva coperta di suo. Fra il click e la
navigazione passano quattro decimi di secondo e una schermata da 1440x900 piu'
la sua analisi ne costa quasi uno: dall'esterno quel fotogramma non si prende.
Ora la copertura si misura **da dentro la pagina che se ne va** — un giro su
`requestAnimationFrame` tiene il massimo raggiunto e `pagehide` lo deposita in
`sessionStorage` — e il rettangolo misurato e' quello vero, non uno stato
dichiarato dal modulo che stiamo verificando.

E' la stessa forma di D137: una sonda che guarda il posto sbagliato e una che
guarda il momento sbagliato si scrivono uguale, e tutte e due stampano ok.

Un secondo errore della sonda, piu' piccolo e vale scriverlo: su un'ancora
interna `preventDefault` c'e', e il primo controllo lo prendeva per il sipario.
Non lo chiama il sipario, lo chiama lo scroll morbido, che porta al bersaglio
passando per lo smoother (D122). La domanda giusta non era "chi ha fermato il
click" ma "il sipario e' sceso?".

### D143. /about rivista: gli ambiti entrano, la cucina esce

Frame 274:1855 e 356:589 aggiornati. Tre cose insieme.

**"What I actually do"**, fra la biografia e la ricetta: tre schede che portano
a /works gia' filtrata sul proprio ambito. A desktop sono 3x3 sfalsate, a
mobile in colonna e **non alte uguali** — sette, otto e sette righe — perche' la
seconda ha un testo piu' lungo e il file fa crescere il blocco invece di
stringere il corpo. L'hover e' quello delle card del mix, non uno nuovo: il
riempimento e' una copia di quello che sta sotto e sale dal basso. La freccia
in alto a destra e' solo mobile (400:996, e a desktop niente): dove l'hover non
esiste, senza freccia niente direbbe che la scheda porta da qualche parte.

**La cucina esce**: ne' la fotografia della scrivania ne' la riga della playlist
sono piu' nel frame, a nessuna delle due larghezze. La pagina non chiama piu'
`src/lib/spotify.ts`, quindi il deploy smette anche di loggare l'errore di B4.
Il dato resta in `about.ts` con scritto come riaccendere la sezione.

**La ricetta** cambia copy: "Blend" e "Proof" diventano "Mix" e "Bake".

**Il titolo che usciva piccolo.** `.about-grid .section-title h2` vale (0,2,1) e
vinceva su `.about-grid .what-title`, che vale (0,2,0): il titolo di sezione
usciva a 20px invece di 32 e a 40 invece di 64. Lo stesso difetto ce l'aveva il
titolo della cucina **da quando esiste**, e nessuno l'ha mai misurato perche'
guardarlo non bastava: quaranta e sessantaquattro in un blocco stretto si
somigliano. E' la stessa forma di D110 — una dichiarazione che perde e non lo
dice a nessuno.

**Due scostamenti dichiarati.** Il frame mobile della ricetta e' rimasto
indietro: 356:627 dice ancora "Blend" col testo di prima, mentre il desktop dice
"Mix". La sorgente e' una sola e alimenta tutti e due i tier, quindi vale il
desktop, che e' il frame rivisto. E le schede della ricetta a 1440 ci stanno per
**tre pixel**: fra 1200 e 1279 la cella si stringe ma il corpo tocca il minimo
di 14px e smette di scalare, quindi la prima chiede 28px in piu' e la terza 7.
E' B14, misurato e dichiarato con `data-known-overflow`.

### D144. /works prende il tier mobile, e tre cose si rompono in silenzio

Frame 397:55. Settantasei righe, tre card 8x12 impilate, i tag che tornano sulla
card, e i filtri in una riga larga 627 dentro 390 — cioe' dentro un contenitore
che scorre, con la costruzione di D141.

I filtri esistono **due volte** nel markup, uno per tier, come la ricetta di
/about: a desktop sono blocchi della griglia, dentro a un binario non possono
esserlo. Il JavaScript li trova tutti e due i gruppi perche' interroga per
classe.

Poi tre difetti, e nessuno dei tre tocca la griglia — che infatti restava a
zero virgola zero.

**Il filtro nascondeva tutte le card.** `shownIn` chiedeva se il build avesse
dato alla card una riga per quello stato, cercando `--row-<stato>`. Le righe
adesso hanno il tier in coda, perche' a mobile una card ne vale dodici e a
desktop quattro: la risposta era sempre "no". Griglia impeccabile, pagina vuota.

**Le linee di bordo sono una per tier, e il filtro ne spostava una sola.**
`lines.find(...)`, scritto quando /works aveva il solo disegno desktop e di
linee di bordo ce n'era una. A md quella di md restava alla riga 72 dentro una
griglia che il filtro aveva accorciato a 60: mancava la linea che chiude la
pagina, e con lei il confine su cui il bordo basso del footer doveva cadere.
Questa l'ha presa `verify:grid`, ed e' l'unica delle tre.

**I tag andavano a capo solo per certi progetti.** Col `flex-wrap`, due tag da
due celle piu' il titolo da sei sforano le otto della card e vanno a capo; un
tag solo fa otto esatte e resta appaiato al titolo. Seezy in un modo e TAMA in
un altro, e a deciderlo era quanti tag ha il progetto. Ora le due righe sono
esplicite.

E il titolo di pagina usciva col corpo di desktop: la regola era scoped a
`.about-grid`, che fino a ieri era l'unica pagina con un tier mobile.

### D145. La pagina progetto a mobile, e il comando che il file non finisce

Frame 397:462. Ottantaquattro righe: copertina 8x12, titolo, due tag, il testo,
cinque riquadri di galleria 8x8 uno ogni nove righe, footer. A base le forme
`wide` e `half` non ci sono — su una colonna sola non vogliono dire niente.

**Due cose il file non le dice, e stanno scritte come scostamenti.**

Il bottone "Visit" a mobile non c'e' nel frame, ma quel frame e' di Seezy, che
un sito online non ce l'ha: il file non dice ne' si' ne' no. Sta nell'angolo in
basso a destra della copertina, che e' la regola di desktop applicata alla
copertina di mobile, e misura 2x2 invece di 2x1 perche' sotto i 1200 tutti i
comandi quadrati del sito sono 2x2. L'alternativa era togliere a chi sta sul
telefono l'unico link al sito del progetto.

**E "Keep reading".** Il file lo disegna — 397:747 troncato coi puntini, 397:762
viola sotto — ma disegna solo lo stato chiuso. Farlo crescere sarebbe il gesto
naturale, e rompe tutto: un blocco che cresce trascina giu' la galleria e il
footer, allunga la pagina e chiede linee di griglia che nel markup non esistono,
quindi la regola zero salterebbe in ogni fotogramma dell'apertura. Qui aperto il
testo **si scorre dentro al blocco**: la pagina resta ferma, non si inventa
nessun layout, e non e' un gesto estraneo — il carosello della ricetta e la
barra dei filtri fanno gia' cosi'. Resta una decisione mia, da confermare.

Il comando e' un `<details>`, non un bottone con del JavaScript: aprire e
chiudere un testo e' quello che quell'elemento fa, e lo fa anche se lo script
non arriva.

**Una regressione presa per un pelo.** Annidando i paragrafi dentro al riassunto
si e' perso lo stacco fra l'uno e l'altro, che stava sul blocco: a desktop il
testo si e' accorciato di sessanta pixel senza che niente segnalasse niente.
Lo stacco e' passato sul contenitore del testo.

### D146. Tre deploy falliti che non ho guardato, e due difetti che solo la CI vede

Il committente: "non vedo le modifiche online, github mi ha comunicato che ha
fallito il deploy". Erano falliti **tutti e tre**, compreso il primo, e io avevo
riferito tre volte "pushato" senza aprire nemmeno un run. La catena passava sulla
mia macchina e questo mi e' bastato: non lo era.

Due difetti, tutti e due invisibili in locale.

**Il bordo dell'agente utente sui tab dei filtri.** A base i tab stanno dentro a
un binario che scorre, quindi non sono `.block` e non prendono il bordo
trasparente da un pixel che i blocchi hanno: si tengono quello del `<button>`,
`2px outset`. `appearance: none` non lo toglie. Un `outset` nero Chromium lo
dipinge schiarito sui lati alto e sinistro, e quel grigio cade **sopra** al filo
basso dei blocchi della riga sopra, che e' la stessa linea su cui il tab poggia.
In CI la rassegna leggeva `168,168,168` dove doveva esserci `80,77,92`; qui no,
perche' lo stesso `outset` due versioni di Chromium lo schiariscono in modo
diverso. La riga che lo risolve e' la stessa gia' scritta per il bottone di
chiusura del megamenu, in grid.css: `border: 0`.

**Le schede degli ambiti a 1200.** Qui avanzano dieci pixel, in CI ne mancano
dodici: ventidue di differenza, e sono le metriche dei font del runner. E' lo
stesso B14 delle schede della ricetta e si dichiara allo stesso modo, con la
misura di tutte e due le macchine scritta dentro.

**La lezione non e' sui due difetti.** E' che "la catena passa" senza dire su
quale macchina non vuol dire niente, e che un push non e' un deploy. Da qui in
avanti il run si guarda, sempre, prima di dire che una cosa e' online.

### D147. La ricetta perde i titoli brevi, e un settore cambia una frase

Frame 274:1855 rivisto di nuovo. Due modifiche di copy, di peso diverso.

**Le tre schede della ricetta cambiano struttura, non solo testo.** Prima erano
titolo breve, riga forte, corpo: Research / Mix / Bake, poi la promessa, poi la
spiegazione. Ora il titolo breve non c'e' piu' e la scheda si apre direttamente
con la frase, in Poppins Bold 24 su 1.5 (415:2939, 301:1075, 301:1077), col
corpo in Medium 16 sotto. Quindi la riga forte e il titolo sono diventati la
stessa cosa: `.recipe-card__lead` sparisce dal CSS e `heading` nei dati e' una
frase, non un'etichetta. Il contenitore non si muove — `gap` 20, padding 20 in
alto e ai lati, 40 in basso — quindi la geometria non cambia e le tre schede
restano dove erano.

La terza scheda perde anche la frase finale sul numero concordato all'inizio, e
la prima e' riscritta da capo.

**Un settore su tre.** 397:936 (Branding) e 397:930 (Product design) sono
identici parola per parola; 397:942 (Web Design) cambia una frase: *"I build in
Webflow, no-code, when the project fits"* diventa *"I build in Webflow through
no-code when the project fits"*. Il confronto l'ho fatto a macchina, parola per
parola, non a occhio: a occhio quei tre testi si somigliano abbastanza da
lasciar passare la differenza.

**Il frame mobile e' rimasto indietro un'altra volta.** 356:622 ha ancora
"Step title" con la struttura di prima, come in D143 aveva ancora "Blend". La
sorgente e' una sola e alimenta tutti e due i tier, quindi vale il desktop, che
e' il frame rivisto. A base la frase prende le misure che il frame mobile dava
al titolo breve, 18, e il corpo resta a 14: non sono misure nuove inventate, sono
le sue applicate alla scheda nuova.

**Lo sforo delle schede e' sparito, e la dichiarazione va via con lui.** Col
testo precedente le tre schede sforavano fra 1200 e 1279 (la prima di 28px, la
terza di 7) ed erano dichiarate con `data-known-overflow`. Il testo nuovo e'
piu' corto e perde una riga di titolo: misurato, il titolo sta su due righe
(44,1px a 1200 col `text-box`, non 2x l'interlinea), il corpo su sette, e
avanzano **+42,2px a 1200** — la larghezza peggiore di lg — e +59,1px a 1440,
cioe' due righe di corpo. `verify:grid` conferma: le schede non compaiono piu'
nell'elenco degli sfori. I tre attributi sono stati rimossi, non riscritti:
lasciarli direbbe il falso, e toltili e' la sonda a urlare se un domani il
testo cresce di nuovo.

La sonda che ha dato quel numero ha sbagliato due volte prima di darlo, nello
stesso modo di D38: il corpo ha `flex: 1 0 0`, quindi sommare i rettangoli dei
figli faceva inseguire "chiesto" a "utile" e l'avanzo usciva +2px a ogni
larghezza; passare a `scrollHeight` non e' andato meglio, perche' `scrollHeight`
non scende sotto la scatola e l'avanzo diventava +0. L'altezza naturale si legge
sganciando il flex (`flex: none`) e rimettendolo. Due letture plausibili e tutte
e due senza senso, prima di una vera.

### D148. Il multilingua, e tre difetti che non c'entravano con le lingue

Inglese alla radice, italiano sotto `/it/`, come chiesto dal committente. Un
corpo di pagina per volta in `src/pagine/`, montato da rotte statiche in
`src/pages/` e `src/pages/it/`.

**Geometria identica.** I cinque frame italiani mettono i blocchi alle stesse
celle dell'inglese: zero span da cambiare. La copy e' stata **adattata**, non
tradotta alla lettera, ed e' la ragione per cui ci sta.

**Il parametro di rotta goloso.** La prima forma era `src/pages/[...lang]/`.
Un parametro rest cattura piu' segmenti: `/it/works` combacia sia con
`[...lang]/works/index.astro` (lang = "it") sia con `[...lang]/index.astro`
(lang = "it/works"). La build risolveva l'ambiguita' dagli `getStaticPaths` e
usciva giusta, ma il dev risolve al volo e sceglieva a caso — misurato,
`/it/works` 200 alla prima richiesta e 404 alla seconda, `/about` e `/works`
404. Siccome ogni sonda gira contro il dev, l'intera verifica era
inutilizzabile, **con la build verde**. Dieci file sottili costano dieci righe;
un'ambiguita' di routing costa una catena che non si puo' far girare.

**Le pagine inglesi servivano italiano**, in tre punti che non si vedono
guardando la pagina: le `description`, le etichette dei comandi quadrati, e
tutti i testi alternativi delle immagini. Per chi usa un lettore di schermo,
la versione inglese era in italiano.

**Il titolo del CTA sta in tre pezzi.** In inglese la parola viola e' in mezzo
("Let's **bake** something together"), in italiano in testa ("**Costruiamo**
qualcosa insieme"). Con due pezzi l'inglese avrebbe perso il viola su "bake".

**Il font display non ha gli accenti.** Misurato con fontTools:
`getai-black.woff2` ha 124 glifi e gli mancano `a' e' e' i' o' u' A' E'`.
"Cosa c'e' dentro?" a 64px e "Scopri di piu'" sul bottone cadono in Poppins per
quella lettera. E' B26, che in inglese riguardava un titolo solo e in italiano
diventa strutturale. Serve un export dal fornitore.

### D149. Una sonda che passa non vuol dire un lavoro giusto

`verify:i18n` passava **99 controlli** mentre /it/about e /it/works servivano
form e CTA tutti in inglese, e "Add some details" col suo segnaposto era
inglese su ogni pagina. Li ha trovati il committente, a occhio, dopo che avevo
dichiarato il lavoro online.

Controllava **spie scelte a mano**: una frase per pagina. Nessuna nominava il
form. Una sonda a elenco trova solo cio' che a chi la scrive e' venuto in mente
di elencare, e quello che dimentica **lo dichiara verde** — peggio che non
averla, perche' smette di far guardare.

Ora legge il **dizionario intero**: le stringhe in cui inglese e italiano
differiscono, e per ognuna pretende che l'inglese non compaia in nessuna pagina
italiana e che l'italiano compaia in almeno una. Il secondo controllo prende il
caso che il primo non vede — una chiave tradotta e mai usata, che e' esattamente
com'era `form.dettagli`. Il pagliaio e' il testo visibile piu' gli attributi che
portano copy, perche' un segnaposto inglese in pagina italiana e' un difetto
quanto un titolo.

Scrivendola sono usciti **tre difetti della sonda stessa**: decodificava
`&amp;` ma non `&#38;`; faceva combaciare "Product Design" dentro "Product
Designer"; pretendeva un confine di parola anche dove la frase comincia per
virgola. Un falso allarme costa quanto un difetto taciuto, perche' insegna a
non fidarsi delle righe rosse.

E un numero che resta inspiegato: sulle schede settore di /about la sonda della
griglia riporta per l'italiano sfori piu' alti che per l'inglese (45 contro 9 a
320px, 33 contro 0 a 1200). Tre misure a pagina ferma danno zero a 390 e a 1200,
e lo scatto a 1200 mostra il testo tutto dentro. Nessun difetto visibile, sforo
comunque dichiarato — ma la differenza fra i due numeri non e' spiegata.

### D150. "Raccontami la tua idea", che nel Figma non c'e'

Il frame 416:3284 dice "Raccontami il progetto". Il committente l'ha cambiata a
voce, e qui vince la richiesta. Ma le due cose ora divergono: il Figma andrebbe
allineato, o la prossima lettura del file rimettera' la versione vecchia
credendo di correggere.

### D151. Le immagini di TAMA cambiano, e le alt con loro

Il committente ha rifatto il sito di TAMA e ha caricato cinque schermate nuove.
Stessa dimensione, 1920x1080, stesso rapporto 1,778: niente da ritagliare e
niente da rimisurare, il blocco non se ne accorge.

Le **alt** se ne accorgono eccome. Citavano il sito vecchio parola per parola:
"We make ordinary extraordinary" dove ora c'e' "Rendiamo straordinario
l'ordinario", "El Rancho Red Bourbon" dove ora c'e' "Kirinyaga - Kenya", "I
nostri specialty coffee" dove ora c'e' una sezione che non esiste piu'. Un'alt
non e' copy da riprodurre: e' la descrizione di cio' che si vede, e se descrive
un'altra immagine e' falsa. Chi usa un lettore di schermo e' l'unico a non
poterlo verificare. Riscritte tutte e cinque, nelle due lingue, guardando ogni
file.

Le citazioni **restano in italiano anche nelle alt inglesi**: e' il testo che
sta sullo schermo, e tradurlo descriverebbe una schermata che non esiste.

Quello che **non** ho toccato e' il corpo del caso studio: parla ancora del
sito precedente ("il suo vecchio e-commerce", "quattro famiglie di prodotto,
dagli specialty monorigine alle capsule compatibili"). E' copy del committente
e si cambia solo con la sua parola. Vedi B29.

### D152. La pagina progetto sul telefono: tre difetti e una sonda che diceva ok

Il committente l'ha guardata sul telefono. Tre cose, tutte e tre vere.

**1. "Visit" era rotto.** Il blocco era 2x2, cioe' 78x78 con 40 di padding:
38px di spazio utile per un contenuto che ne misura 80 (etichetta 36,5 +
stacco 20 + freccia 24). Misurato: l'etichetta partiva a **-1,3px**, cioe' la
"V" stava fuori dal blocco, e la freccia toccava il bordo destro. Ora e' 4x2,
156x78, 116px utili per 80 — ed e' anche il rapporto del disegno, perche' a lg
il pulsante e' 2x1 su celle da 120, cioe' 2:1 come 4x2 su celle da 39.

**2. Le immagini erano tagliate a meta'.** I riquadri della galleria erano
quadrati (8x8) e la copertina era 8x12, cioe' un ritratto 2:3; le immagini dei
progetti sono tutte 16:9. Con `object-fit: cover` il conto e' questo:

| blocco | prima | immagine resa | perso |
|---|---|---|---|
| copertina | 312x468 | 832x468 | **62% della larghezza** |
| galleria | 312x312 | 554x312 | **44% della larghezza** |

Su una fotografia si direbbe una inquadratura. Su **schermate di un sito** e'
testo tagliato a meta': nella prima immagine di TAMA si leggeva "IAMO LE
PERSONE" e "UELLO CHE SUCCEDE".

Otto colonne a base fanno 312px e 312/1,778 fa 175,5: **nessun numero intero
di righe da' il 16:9**. Quattro righe (156px) tagliano l'11% in altezza,
cinque (195px) l'11% in larghezza. Il committente ha deciso: "da mobile meglio
occupare una riga in piu' per le immagini piuttosto che una in meno". Cinque,
per la copertina e per la galleria. Dal 44-62% all'11%, e nelle schermate il
testo si legge tutto.

Tutta la mappa base e md della pagina scende con la copertina, mantenendo gli
stacchi del frame: titolo 11, tag 13, testo 15, galleria 26-32-38-44-50.

**3. "Continua a leggere" non apriva il blocco.** Apriva il testo dentro al
blocco, che si metteva a scorrere. L'avevo deciso io in D145, l'avevo
dichiarato come decisione mia e l'avevo scritto nel CSS: "un blocco che cresce
trascina giu' la galleria e il footer... la regola zero salterebbe in tutti i
fotogrammi dell'apertura". **Era una scusa.** La regola zero non chiede che la
pagina non cambi altezza: chiede che i bordi cadano sulle linee in ogni
fotogramma. Un blocco che cresce di un numero **intero** di celle, con la
griglia che ne guadagna altrettante e le linee che si aggiungono, rispetta
l'invariante in tutti e due gli stati e non ha fotogrammi in mezzo, perche'
non c'e' transizione.

Di quante celle lo misura `src/scripts/work-body.ts`: e' un numero che esiste
solo dopo l'impaginazione (da 17 a 26 righe a seconda di progetto e lingua, a
390). Lo scrive come `--espansione-aperta` e il resto lo fa un `calc` in
`pages.css` sulla riga che ogni blocco ha gia', con `.work-body ~ .block` per
dire "tutto quello che viene dopo". E' lo stesso meccanismo del filtro di
/works. Senza JavaScript la variabile non c'e', il ripiego vale zero e il
testo torna a scorrere dentro al blocco: il comportamento di prima, che
leggibile lo era.

Misurato a 390: griglia da 56 a 66 righe, pagina da 2184 a 2574px, blocco da
390 a 780, scarto dalle linee **0,0000px** in tutti e due gli stati.

**Il footer non sta piu' a riga fissa.** Sotto la galleria, a base, non c'e'
nient'altro: la tabella degli slot ne prevede cinque, i progetti ne hanno
quattro, e il numero fisso lasciava otto righe vuote — 312px di griglia nuda —
prima del footer. Ora `workFooterRows(n)` lo calcola.

#### E la sonda? Diceva ok

Tre difetti visibili a occhio su una pagina che `verify:grid` misura a tredici
larghezze. Due ragioni, tutte e due mie.

La prima: **l'unico progetto misurato era Seezy, l'unico senza sito online**,
cioe' l'unico senza il pulsante "Visit". Il pulsante non era mai stato
misurato da nessuna parte. Ora nella lista c'e' anche TAMA, nelle due lingue.

La seconda e' peggio. `isDesktopOnly` diceva "tutto tranne la home", e serviva
a non far fallire lo sforo del contenuto dove un disegno mobile non c'era.
Solo che /about ha preso il suo tier base con D133, /works con D144 e la
pagina progetto con D145: **tre pagine disegnate per il telefono in cui
qualunque sforo veniva perdonato in silenzio**. Con TAMA nella lista e il
vecchio pulsante 2x2, la sonda stampa `sfora 1` e accanto scrive "ok". Lo ha
misurato e lo ha archiviato. Ora la lista contiene solo /contact, che un frame
mobile non ce l'ha davvero (B2), e i due sfori da **un pixel** che la regola
piu' stretta ha fatto emergere — il binario dei filtri e quello della ricetta,
un pixel in piu' apposta perche' `overflow-x` ritaglia anche in verticale
(D103, D141) — sono dichiarati con `data-known-overflow`, che e' il posto in
cui vanno le cose vere.

In piu' la sonda apre il testo e misura anche quello stato, come fa gia' con i
quattro stati del filtro di /works, e **fallisce se non ha aperto niente**:
una sonda che non ha aperto niente non ha verificato niente, e senza quel
controllo il giorno che lo script non parte piu' restano tutte righe verdi.

Ultima cosa, piccola: la colonna "righe" del report diceva `NaN` su quella
pagina, perche' ora `--rows` vale `calc(56 + 0)` e `parseInt` su quella
stringa non da' un numero. Adesso le righe si contano dalle tracce risolte,
che e' comunque il dato migliore: quello che il browser ha davvero costruito.

### D153. I dati strutturati, e gli indirizzi che non ho scritto a mano

Il committente ha mandato un JSON-LD gia' scritto — Person, ProfessionalService,
WebSite — chiedendo di inserirlo e di mettere l'indirizzo della sua foto
profilo al posto del segnaposto. Il contenuto e' suo e sta come l'ha scritto:
la descrizione, i servizi, le competenze sono parole sue, non mie.

**La foto.** L'unica foto del committente che il sito abbia e' il ritratto di
/about, nel suo originale 1440x1800. L'indirizzo esce dall'import
dell'immagine (`ritratto.src`), quindi porta l'impronta che la build calcola
sul contenuto: cambia la foto, cambia l'indirizzo, e non resta nessuna copia
vecchia da aggiornare. L'alternativa — copiarla in `public/` con un nome fisso
— voleva dire due copie della stessa faccia in due posti, cioe' due cose che
possono divergere. E' la ragione per cui `CONTACT_EMAIL` sta in un posto solo.

**Gli indirizzi.** Nel file del committente `https://emanuelegiovanili.com/`
compariva otto volte. Qui discende da `Astro.site`, come canonical e hreflang,
e i due profili social da `SOCIAL` in `site.ts`, come i link del footer. Il
dominio e' gia' cambiato una volta, da `.it` a `.com`: con otto copie a mano,
il giorno del prossimo cambio meta' sito starebbe su un dominio e meta'
sull'altro, e un `@id` che non combacia con il canonical non collega niente.
Nessuna pagina si romperebbe, e nessuno se ne accorgerebbe guardando.

**Su ogni pagina indicizzabile, non solo in home.** Il grafo descrive il sito
e la persona, non la pagina, e chi arriva da una ricerca atterra dove capita.
Le route di debug non ce l'hanno, per la stessa ragione per cui hanno
`noindex`.

#### Una cosa che nessuna sonda poteva vedere

I dati strutturati non spostano un pixel. Se il blocco sparisce, se smette di
essere JSON valido, se punta a una foto che non esiste piu' o se resta su un
dominio vecchio, **tutte le sonde del progetto restano verdi**: misurano
posizioni, e qui non c'e' niente da posizionare.

`verify:build` ora li legge dall'HTML servito — statico, senza browser — e per
ogni rotta controlla che ci sia un blocco solo, che sia JSON valido, che ci
siano i tre nodi, che i riferimenti incrociati (`founder`, `publisher`) cadano
dentro il grafo, che la foto risponda 200 **in questa build**, e che la radice
dichiarata dalla persona combaci con il canonical della pagina.

Provata al contrario, iniettando quattro difetti in `dist/` e rilanciandola:
foto a 404 in home, blocco tolto da /about, `founder` che punta a un `@id`
inesistente su /contact, dominio `.it` su /it. Quattro righe FALLITO, una per
difetto, ognuna con la rotta e il motivo; le altre dodici rotte verdi.

Ultimo dettaglio, piccolo e dello stesso stampo di D152: la riga di riepilogo
si stampa solo se quella rotta non ha fallito. Una sonda che scrive "foto ok"
sotto il proprio FALLITO e' lo stesso difetto, in miniatura.

### D154. Copy nuova, un `h1` che si stacca dal titolo grande, e i tool dei progetti

Quattro richieste in un giro solo. Le prime tre sono testo, l'ultima e' un
pezzo di pagina che prima non c'era.

**La home cambia mestiere.** Titolo, frase d'apertura e `description` italiane
dicono "Web e Product Designer" dove dicevano "UX/UI". Il committente ha
chiesto esplicitamente di **non toccare l'inglese**: da oggi le due lingue
dichiarano due mestieri diversi, in home e nei dati strutturati, ed e' una sua
decisione, non una traduzione mancata (B33).

Il titolo che ha mandato ha un trattino semplice — "Emanuele Giovanili - Web &
Product Designer" — mentre ogni altro titolo del sito usa la lineetta lunga
("About — Emanuele Giovanili"). Riprodotto com'e': e' copy sua, e lui le
lineette lunghe le evita apposta.

**L'`h1` non e' piu' il testo grande.** Era "Baking Ideas"; ora e' la frase che
dice il mestiere, e "Baking Ideas" e' un `<p>` con le stesse classi. **Non
cambia un pixel**: le due classi avevano gia' `margin: 0`, misurato prima e
dopo. Cambia solo cosa un motore di ricerca legge come titolo della pagina.

E' un cambio che si rompe in silenzio — zero `h1`, due `h1`, un `h1` vuoto — e
che nessuna sonda di pixel puo' vedere, quindi `verify:build` ora conta gli
`h1` di ogni rotta e ne stampa il testo. Le quattordici righe del report sono
anche il modo piu' rapido per vedere la struttura dei titoli di tutto il sito.

**La bio italiana** e' quella nuova, due paragrafi invece di tre: lo stacco lo
decide chi scrive, e nel testo che ha mandato ce n'e' uno solo. La frase
cominciava con "avoro dove si incontrano": una L caduta. Qui c'e' "Lavoro",
segnalato al committente — una lettera persa a inizio parola non e' una scelta
di stile come il punto isolato di §3.5, e' un refuso di trascrizione.

**La card Branding** prende le tre frasi nuove e **tiene l'ultima di prima**
("Per me branding significa questo: ..."), come ha confermato lui: il suo
messaggio finiva con "[...]".

Il Figma non e' allineato su nessuno di questi testi: 416:3413 ha ancora il
branding vecchio, 416:3405 la bio vecchia. Come per D150, il file e il sito
divergono, e la prossima lettura del frame rimettera' la versione vecchia
credendo di correggere (B34).

#### I tool di ogni progetto

Nel frame 310:1614 sono comparse tre celle sotto la descrizione, 473:152,
473:224 e 473:249, con i loghi di Shopify, WordPress e Figma alti 32. Il
committente: "in figma li ho riportati tutti per dimostrazione" — quindi
l'elenco vero sta nel JSON di ogni progetto, non nel frame. Seezy: Figma.
Noranutrizione: WordPress e Figma. TAMA: Shopify e Figma.

**Riga 16 e non 15.** Nel frame le celle stanno attaccate sotto il testo, che
li' e' alto cinque righe; qui il testo ne occupa sei (la riga in piu' di
`workBody`, presa quando il committente ha mandato testi piu' lunghi). Resta
il rapporto — attaccate sotto la descrizione — e cambia il numero.

A base un frame non c'e': le celle diventano 2x2 come ogni comando quadrato del
sito sotto i 1200, sulle due righe subito dopo il testo chiuso, e il logo e'
alto 24 come ha chiesto lui. La galleria scende di due righe, e il footer
dietro di lei da se' (`workFooterRows`).

**`strumenti` e' obbligatorio** nello schema della collection, da uno a
quattro. Non e' pedanteria: la riga sta a righe fisse della mappa, e un
progetto che non li dichiarasse lascerebbe due righe di griglia vuote in mezzo
alla pagina — lo stesso buco chiuso sotto la galleria in D152. Quattro e' quanti
ne entrano in una riga: il quinto fermerebbe la build invece di uscire dalla
griglia.

#### I loghi: inline, dal file, non ridisegnati

Sono gli SVG esportati dal committente dal suo file. Non li ho ridisegnati e
non ne ho preso i tracciati da un pacchetto di icone: i marchi altrui si
riproducono come li da' chi li possiede, e le versioni di `simple-icons` sono
a tinta unita mentre il Figma li vuole a colori.

Non ho potuto scaricarli io: `www.figma.com` e' fuori dalla policy di uscita e
il proxy risponde 403 al CONNECT (B1). Ho creato l'ambiente
`portfolio-emanuelegiovanili`, che quell'host ce l'ha, ma **una sessione in
corso non ci si puo' spostare**: da oggi gli asset del Figma sono raggiungibili
dalla prossima sessione che parte su quell'ambiente, non da questa.

Tre dettagli di resa, tutti misurati:

- **`import.meta.glob` e non `readFileSync`.** Letto dal disco a runtime, il
  percorso si risolve rispetto al modulo **costruito**, che finisce in
  `dist/chunks/`: in sviluppo funzionava e la build si fermava con "manca
  src/assets/loghi/wordpress.svg" su un file che c'era.
- **Gli `id` interni diventano unici per logo** (`figma-clip0_474_322`). Gli
  export del Figma portano `clip0_...` e due loghi con lo stesso id sulla
  stessa pagina si ruberebbero il ritaglio a vicenda. Oggi non succede; domani
  basta un export nuovo.
- **`width: auto`, altezza in `--u`.** I tre marchi hanno proporzioni diverse —
  22x32, 29x32, 32x32 — e fissare anche la larghezza ne schiaccerebbe almeno
  uno. Misurato in pagina: a 1440 Figma esce 22x32 e WordPress 32x32, a 390
  16,5x24 e 24x24.

`role="img"` piu' `<title>` con il nome: il logo e' l'unico contenuto della
cella, e senza nome accessibile per chi non vede lo schermo quella cella e'
vuota.

### D155. "Web design" nel marquee, e i tooltip sui tool

**Il marquee prende una sesta parola.** Nel frame (250:196) ne ha cinque; il
committente ha chiesto di aggiungere "Web design", scritto cosi', con la d
minuscola, mentre il sito altrove scrive "Web Design" — nel mix della home,
nel titolo dell'ambito in /about e nel tag di /works. Riprodotto come l'ha
scritto: e' copy sua, e la minuscola e' coerente con "No-coder" che gia' c'e'.
In coda all'elenco, che in un nastro che gira vuol dire "fra 'Teacher' e di
nuovo 'UX/UI'": e' una riga da spostare se la vuole altrove.

**E ha fatto saltare fuori un difetto che c'era gia'.** Da fermo — reduced
motion, o JavaScript che non arriva — sopra i 720 le parole stavano su una
riga con `justify-content: space-between` e `gap: 0`. Misurato: a 768 la
sequenza inglese con sei parole misura 893px dentro 728 di spazio utile, e
senza spazio da distribuire `space-between` non distribuisce niente. Le cinque
parole visibili si incollavano una all'altra e la sesta finiva oltre il bordo:
una riga che sembra rotta.

Con cinque parole il conto tornava **al pixel** — 728 dentro 728 — cioe' la
composizione del Figma stava in piedi perche' non avanzava niente, non perche'
ci fosse margine.

Ora il `gap` di quel tier e' lo stesso del base, 48, e fa da **minimo**: dove
lo spazio avanza `space-between` lo distribuisce e non si vede (a 1440 i
passi sono da 101px, misurati), dove non avanza le parole tengono il loro
passo e la riga continua oltre lo schermo. Che e' quello che un marquee e' a
riposo, e quello che il tier base gia' faceva.

#### I tooltip, e lo pseudo-elemento che era gia' occupato

Al passaggio del puntatore sulle celle dei tool compare il nome del tool, in
un rettangolo nero sopra la cella.

La prima versione era un `::after` con `content: attr(data-nome)`. **Su un
blocco bordato quello pseudo-elemento e' gia' preso**: e' il filo che gira
intorno al blocco, disegnato da `.block[data-surface='line']::after` con
quattro gradienti e un `content: ''`. Dichiararne un altro non lo affianca, lo
sovrascrive a meta': il `content` del filo vince per specificita' — e il
tooltip resta senza testo — mentre il fondo nero passa. Risultato in pagina:
il filo diventava un rettangolo nero sopra la cella. Si vede nello scatto, ed
e' il motivo per cui ora il tooltip e' un `<span>` vero.

Tre scelte dentro, tutte misurate:

- **`display: none` a riposo**, non `visibility: hidden`. Nascosto con
  `visibility` il tooltip occupa comunque spazio e resta nell'albero di
  accessibilita': chi usa un lettore di schermo sentirebbe il nome due volte,
  una dal `<title>` dell'SVG e una dal tooltip. Con `display: none` a riposo
  non c'e' niente, ne' da vedere ne' da leggere ne' da misurare.
- **La comparsa e' un'animazione, non una transizione**: da `display: none`
  una transizione non parte. Sotto `prefers-reduced-motion` il tooltip c'e' lo
  stesso, compare e basta.
- **`@media (hover: hover)`**: su un telefono il passaggio del puntatore non
  esiste, e un tooltip agganciato al tocco resterebbe appeso li' dopo che il
  dito se n'e' andato. Chi non ha un puntatore il nome del tool non lo vede —
  ma il logo e' un marchio, e il nome resta nel `<title>` per chi usa un
  lettore di schermo.

Il `clip` sulle celle dei tool e' andato via: ritaglia il contenuto lasciando
due pixel di franchigia al filo (D103), e un tooltip che sta **sopra** la
cella, da ritagliato, non si vedrebbe mai. Non proteggeva niente — dentro c'e'
un logo alto 24 o 32 in una cella da 78 o 120.

#### Una nota su `.astro/data-store.json`

Durante questo giro il server di sviluppo ha risposto "Cannot read properties
of undefined (reading 'map')" su `strumenti`, con il campo regolarmente nei
tre JSON e la build che lo stampava. La cache della collection era vecchia:
`liveUrl` c'era, `strumenti` no. Si chiude con `rm -rf .astro`. Non e' un
difetto del sito — in CI la cache non esiste — ma e' un'ora buttata se uno
cerca il bug nel codice.

### D156. Anteprima social, firma dei titoli, e tre difetti che non c'erano

Il committente ha mandato una lista di difetti osservati **dall'esterno**, su
una conversione in markdown dell'HTML pubblico, chiedendo di verificarli nel
repository prima di toccare qualunque cosa. Tre su quattro non esistevano.

#### Quello che c'era gia'

- **hreflang**: `en`, `it` e `x-default` assoluti su ogni pagina, reciproci,
  da D148. La corrispondenza fra le due rotte e' gia' nei dati — slug unico
  per progetto, prefisso `/it` — quindi non serviva introdurre niente.
- **JSON-LD**: c'era da D153, con Person, ProfessionalService e WebSite.
- **`color-scheme: light`** come proprieta' CSS su `:root`, da sempre
  (tokens.css). Mancava solo il `<meta>`.
- **Il suffisso `- Baking Ideas` sui titoli interni non esiste.** La
  conversione mostrava `Works — Emanuele Giovanili - Baking Ideas`; il sito
  serve `Works — Emanuele Giovanili`. "Baking Ideas" stava nel titolo della
  **sola** home inglese.
- **"Visit Visit"**: il secondo e' dentro `<span class="hover-fill"
  aria-hidden="true">`, cioe' lo strato che si riempie di viola al passaggio
  del puntatore, ritagliato a zero da fermo. E il link ha
  `aria-label="Visit TAMA caffè, opens in a new tab"`, che per un lettore di
  schermo **sostituisce** il contenuto. Un convertitore in markdown ignora
  `aria-hidden` e stampa due volte.
- **Il link a /contact "senza testo"**: e' il comando quadrato della barra
  fissa, icona piu' `aria-label="Write to me"`. Un nome accessibile ce l'ha;
  non e' testo visibile, e in markdown sparisce.
- **`Web DesignBranding`**: due `<span class="works-card__tag">` distinti, con
  bordo proprio e `margin-inline-end: -1px` perche' due tag adiacenti
  dipingano lo stesso pixel (D61). In markdown i due testi si toccano.

Tre difetti su quattro erano la conversione, non il sito. Vale la pena
scriverlo: una lista di difetti osservata su un'estrazione di testo **non e'
una lista di difetti del sito**, e il costo di non verificarla sarebbe stato
riscrivere tre cose che funzionano.

#### Quello che mancava davvero

**Open Graph e Twitter Card.** Non c'era niente: chi incollava un link del
sito altrove non vedeva ne' titolo ne' descrizione. Ora stanno nel layout, in
un posto solo, e **non riscrivono niente**: `og:title` e' il `title` che la
pagina gia' passa, `og:description` la sua `description`, `og:url` il suo
canonico. Un `og:title` copiato a mano e' un titolo che un giorno dira' una
cosa diversa dal `<head>`, e nessuno se ne accorge, perche' l'anteprima la
vede solo chi incolla il link da un'altra parte.

`og:locale` e' `en_US` o `it_IT`, con l'altra lingua in
`og:locale:alternate`. Non e' il valore di `hreflang`: sono due formati di due
specifiche diverse, e stanno in due tabelle.

**L'immagine non c'e'.** Serve un 1200x630: le copertine sono 1920x1080 e la
foto della scrivania 961x601. `OG_IMAGE` in `site.ts` e' `null` e i tag
dell'immagine non si stampano, perche' un `og:image` che punta a un file
inesistente e' peggio di nessun `og:image`. E' una decisione di disegno del
committente (B36).

**La firma dei titoli.** Non c'era nessun suffisso: c'erano **sette copie**
della firma — sei stringhe nei dizionari e una dentro `Progetto.astro`. Ora
c'e' `MARCHIO` in `site.ts` e `titoloConMarchio(nome)`, e `verify:build`
controlla che ogni titolo del sito finisca con quella costante: una pagina
nuova che se la dimentica non arriva in produzione.

**Il `<title>` si legge dentro `<head>`.** Nel corpo ce ne sono altri: i loghi
dei tool sono SVG e ogni SVG ha il suo `<title>` (D154).

**E la sonda ha fatto subito il suo mestiere**, fallendo su tutte e quattordici
le rotte: `og:title` diceva `Web &#38; Product` e il `<title>` `Web &amp;
Product`. Due serializzazioni legittime della stessa `&`. Si confrontano i
valori decodificati.

#### Il copy, e cosa ne resta di "Baking Ideas"

Titolo, `h1` e `description` della home nelle due lingue sono quelli della
tabella del committente, copiati alla lettera. L'unico scostamento e'
l'apostrofo: la tabella ha quello dritto, qui c'e' quello tipografico come in
ogni altra stringa inglese del sito.

L'inglese torna ad allinearsi all'italiano: B33 si chiude, tre settimane dopo
essersi aperta.

Dopo questo giro **"Baking Ideas" e' rimasto in un posto solo in pagina**: il
testo grande della hero, nelle due lingue, dove sta da sempre. Non e' piu' in
nessun titolo. Se resta li', se scende nel footer o se esce dal sito e' una
decisione del committente (B37).

### D157. L'anteprima social, e i due numeri che mentono

Il committente ha mandato l'immagine: 1200x630 esatti, il mockup di TAMA su un
tavolo di legno. B36 si chiude.

Sta in `src/assets/og/anteprima.jpg` e passa dalla pipeline delle immagini,
quindi l'indirizzo porta l'impronta del contenuto: cambia il file, cambia
l'indirizzo, e le piattaforme che tengono in cache l'anteprima vedono un URL
nuovo invece di servire per sempre quella vecchia.

**Larghezza e altezza non sono scritte a mano.** Le porta l'import
dell'immagine, cioe' il file. E' il difetto classico di `og:image`: i due
numeri restano quelli vecchi quando il file cambia, le piattaforme ritagliano
su quelli, e l'anteprima esce tagliata — e lo scopri quando qualcun altro
incolla il tuo link da qualche parte.

E siccome e' un difetto che nessuno vede dal sito, `verify:build` ora
**scarica l'immagine dalla build e la misura**, leggendo l'intestazione del
JPEG, invece di fidarsi dei numeri che la pagina scrive di se'.

Provata al contrario, con due difetti iniettati in `dist/`: larghezza
dichiarata 1600 su un file da 1200, e un `og:title` riscritto a mano diverso
dal `<title>`. Due FALLITO, uno per difetto, ognuno con la rotta e i due
valori a confronto.

Il **testo alternativo sta nei dizionari** e quindi ha una lingua: inglese
sulla root, italiano sotto `/it`. E' copy mia, segnata come tale: il Figma
un'anteprima social non la disegna.

Aggiunto anche `twitter:image:alt`, che costa una riga e dice la stessa cosa a
chi legge la scheda con un lettore di schermo.

**La descrizione del nodo Person** dice "Freelance UX/UI & web designer" dove
diceva "UX/UI and product designer": allineata dal committente al
posizionamento nuovo. La frase resta la sua, cambiano due parole.

---

## 5. Blocchi aperti

| # | Cosa manca | Conseguenza |
|---|---|---|
| B1 | **Accesso di rete a `figma.com`** da questa sessione | La policy di egress risponde 403 al CONNECT: nessun asset immagine scaricabile (vedi `README.md`). Dalla Fase 5 il server MCP di Figma legge il file — nodi, misure, variabili, anteprime — quindi le misure si verificano alla fonte; restano fuori portata solo gli URL degli asset |
| B2 | **Frame mobile per `/contact`** | Restava una route sola: `/works` e `/works/[slug]` hanno preso il loro tier base con D144 e D145, `/about` con D133. Sotto 1200px `/contact` e' ancora un desktop rimpicciolito |
| B3 | Backend del form, stati di errore / invio / conferma, privacy policy | Il form non è inviabile |
| B4 | Blocco Spotify: **chiuso, con il dato a mano** | Il meccanismo c'e' ed e' provato (D114, D116), ma il Web API vuole un account **Premium** come proprietario dell'app e quello del committente e' Free (D117). Decisione sua: non si prende Premium per questo. In pagina restano nome e conteggio scritti in `src/data/about.ts`, piu' il link alla playlist che ora funziona. Resta da fare una cosa sola, e non e' codice: **togliere i due secret Spotify da GitHub**, o ogni deploy continuera' a loggare un errore che sappiamo gia'. Il conteggio invecchia: quando cambia, si aggiorna li' |
| B5 | Stati hover e focus per **tutto il resto** | I due bottoni ora sono disegnati (D63). Restano senza hover le voci del footer, quelle del megamenu, le card progetto e i filtri. Il focus da tastiera e' visibile solo dentro il megamenu |
| B6 | Insieme chiuso di blocchi per i case study | Il layout di `/works/[slug]` è su misura per Seezy |
| B7 | Incoerenza menu (2 voci) / footer (3 voci), e `/contact` orfana | Vedi D12 |
| B9 | Immagini di progetto tutte 16:9 e sotto il 2x sui blocchi larghi, `about/desk.jpg` a 1x | Vedi `src/assets/README.md` |
| B14 | **`/about` si stringe fra 1200 e 1365** | Restano la biografia (274:2063, 12px a 1200) e le schede degli ambiti (9px), dichiarate con `data-known-overflow`. Le tre schede della ricetta ne sono uscite con D147: col testo nuovo avanzano 42px. Si risolve allargando qualche span o alzando il confine lg: e' una decisione di disegno |
| B13 | **Due testimonial su quattro non hanno un testo** | Noranutrizione e Aggrego: su richiesta del committente da oggi **non compaiono affatto** in pagina (D110). Restano in `src/data/testimonials.ts`: scrivere la citazione li' e la scheda torna nel giro da sola. Seezy e TAMA caffe' sono complete | Il Figma mostra quattro nomi nella riga (`266:1148`) ma una sola citazione, quella attiva. Non ne ho inventata nessuna |
| B12 | **Il form di contatto a md non sta nel proprio span, nemmeno nel Figma** | `321:2861` e' alto 633 contro i 616 di otto righe, e il contenuto ne chiede 606 piu' 40 di padding contro i 613 disponibili. Non e' un errore di trascrizione: e' il file. Serve decidere se il blocco diventa 9 righe o se cambiano spaziature e altezza della textarea |
| B15 | **Megamenu a base e md: proposta in attesa di conferma** | Composizione derivata dalle regole del file, non disegnata (D66). Se il committente la conferma, B15 si chiude; se preferisce altro, cambia una tabella in `chrome.ts` |
| B16 | **Nessuna pagina 404** | Non e' disegnata e non l'ho inventata. Oggi risponde quella essenziale di Workers. `not_found_handling: "404-page"` e' gia' pronto: il giorno che il disegno c'e', basta una route `404.astro` |
| ~~B17~~ | ~~Il deploy non parte da questa sessione~~ | **Aggirato.** `api.cloudflare.com` resta bloccato da qui (403 al CONNECT, provato anche con un token valido: `fetch failed`), ma il deploy lo fa GitHub Actions, che a Cloudflare ci arriva |
| ~~B18~~ | ~~Il ramo di produzione non esiste~~ | **Chiuso.** `main` creato. Resta da renderlo il ramo predefinito del repository, che e' un'impostazione e non cambia il funzionamento del deploy |
| ~~B19~~ | ~~I secret Cloudflare non sono impostati~~ | **Chiuso.** Entrambi nei secret del repository. Il token passato in chat durante la messa a punto va revocato |
| B20 | **Il sottodominio `workers.dev` e' quello generato da Cloudflare** | `emanuelegiovanili.emanuele-giovanili-ap.workers.dev` ripete il nome. Si cambia dal pannello (Workers & Pages, scheda Domains) o si mette un dominio proprio |
| B21 | **Il dominio di `hello@emanuelegiovanili.com` va verificato** | Il committente ha chiesto il passaggio da `.it` a `.com`. L'indirizzo e' sia quello mostrato su /contact sia quello a cui il form apre il `mailto:` (D90), e sta scritto in un posto solo (`src/lib/site.ts`). **Resta da confermare che `.com` sia registrato e che la casella esista**: se non lo e', quelle mail non arrivano da nessuna parte e adesso l'indirizzo e' pure stampato in pagina |
| B22 | **Il megamenu lascia piu' nero vuoto in fondo** | Conseguenza dei social alti una cella (D89): il pannello e' ancorato in alto e si e' accorciato di una riga. A base finisce a meta' schermo. Se non piace, si redistribuisce, ma quella e' una decisione di disegno |
| B26 | **Il font display non ha i glifi accentati** | `getai-black.woff2` e' un sottoinsieme senza `U+00C0-U+00FF`: "TAMA caffe'" e' l'unico titolo che ne abbia bisogno oggi, e la sua "e" esce in Poppins Bold per il ripiego di D129. Serve al committente un export dal fornitore che includa almeno il latino esteso; poi si sostituisce il `.woff2`, si toglie `Poppins` da `--font-display`, si rimette il `unicode-range` del fallback a tutto e si svuota `GLIFI_NOTI` in `verify-type.mjs`. Tre righe |
| B28 | **Una sberla molto decisa puo' saltare la seconda scheda di /about** | `scroll-snap-stop: always` e' dichiarato, ma sul percorso della rotellina Chromium non lo applica e da qui il percorso del dito non si misura (D138). Le schede sono tre e il salto possibile e' uno solo, quindi il danno massimo e' leggere il terzo passaggio senza il secondo. Si chiude con un test su un telefono vero, o rinunciando al nativo e scrivendo lo scorrimento a mano, che e' peggio |
| B23 | **Safari resta un punto cieco** | Il motore WebKit non e' scaricabile (CDN di Playwright fuori dalla policy di uscita), quindi ogni sonda parla di Chromium. `verify:webkit` (D104) copre **una** differenza, quella costata la caccia di D101-D103, e non va spacciato per una verifica su Safari. Il difetto dei bordi e' chiuso e confermato dal committente sul suo dispositivo |
| B29 | **Il caso studio di TAMA racconta il sito vecchio** | Le cinque immagini sono quelle del sito rifatto (D151), ma il corpo parla ancora di "il suo vecchio e-commerce", di "quattro famiglie di prodotto" e delle "capsule compatibili". Anche `liveUrl` e' `tamacaffe.com` mentre il pie' di pagina nuovo scrive `info@torrefazionetama.it`: il dominio va confermato. E' copy del committente: va riscritto da lui, non da me |
| B30 | **Il testo aperto non ha un comando per richiudersi** | Aperto, "Continua a leggere" sparisce — il frame non ne disegna un secondo — e per richiudere si clicca sul testo, senza che niente lo dica. Scrivere "Mostra meno" vorrebbe dire inventare copy, e la copy non la scrivo io. Serve la parola del committente, o un frame |
| B31 | **Il titolo della pagina progetto e' il nome del progetto, e a base lo spazio e' quello che e'** | A 31px il nome piu' lungo di oggi, "Noranutrizione", chiede 264px dentro 270 (D152). Da una quindicina di lettere in su non ci sta piu', e limare un altro punto non e' la risposta: il blocco e' largo otto colonne, cioe' tutta la pagina, e il frame base e' disegnato su "Seezy". Serve una decisione — titolo su due righe con un blocco piu' alto, o un nome breve per i progetti lunghi |
| B32 | **Il JSON-LD dice cose che in pagina non ci sono** | Tre punti, tutti del testo fornito dal committente (D153). La `description` della persona non compare da nessuna parte sul sito. Il catalogo dei servizi ne elenca quattro — UX/UI, siti, e-commerce, design system — mentre /about ne racconta tre, e fra questi c'e' **Branding**, che nel catalogo non c'e'. `ProfessionalService` e' un sottotipo di attivita' locale e non dichiara ne' telefono ne' email, che pero' sono gia' pubblici su /contact. Nessuna delle tre e' un errore che rompe qualcosa: sono scostamenti fra quello che il sito mostra e quello che dichiara ai motori, e li decide lui |
| B33 | **Le due lingue dichiarano due mestieri diversi** | L'italiano dice "Web e Product Designer" in home e nella description, l'inglese dice ancora "UX/UI & Product Designer" li' e nei dati strutturati (`jobTitle`, e la descrizione del nodo Person). E' una decisione del committente — "inglese lasciamo invariato" — non una traduzione mancata. Il giorno che cambia idea sono quattro stringhe: `en.ts` (titoloPagina, descrizione, heroCorpo) e `schema.ts` |
| B34 | **Il Figma non ha i testi nuovi** | 416:3413 ha ancora la card Branding vecchia, 416:3405 la bio vecchia, e il frame della home il titolo vecchio (D154). Come per D150: il file e il sito divergono, e la prossima lettura del frame rimettera' la versione vecchia credendo di correggere |
| B35 | **Gli asset del Figma restano fuori portata da questa sessione** | `www.figma.com` non e' nella policy di uscita del Default. L'ambiente `portfolio-emanuelegiovanili` ce l'ha, ma una sessione in corso non ci si puo' spostare: va scelto dal menu degli ambienti **all'avvio** di una sessione. Finche' non succede, i loghi e le immagini del file li esporta il committente (D154) |
| ~~B36~~ | ~~Manca l'immagine di anteprima social~~ **Chiusa con D157: 1200x630 fornita dal committente.** Testo barrato sotto per memoria — | Serve un 1200x630: nel repository non ce n'e' uno (copertine 1920x1080, scrivania 961x601). `OG_IMAGE` in `site.ts` e' `null` e i tag `og:image`/`twitter:image` non si stampano. Da decidere se ritagliare la copertina di un progetto o farne una dedicata, e con che testo sopra — che dipende da che fine fa il payoff (B37). Due righe di codice quando il file c'e' |
| B37 | **Che fine fa "Baking Ideas"** | Dopo D156 e' rimasto in un posto solo: il testo grande della hero, nelle due lingue. Non e' piu' in nessun `<title>` e non e' piu' l'`h1` (D154). Resta li', scende nel footer o nell'About, o esce dal sito: decisione del committente. In `verify-type.mjs` c'e' una misura tarata su quel testo (nodo 266:1101), che va aggiornata se cambia |
| ~~B33~~ | ~~Le due lingue dichiarano due mestieri diversi~~ | **Chiuso** con D156: l'inglese e' allineato all'italiano in home — titolo, `h1` e `description` — e il `jobTitle` dei dati strutturati ora e' un array di tre. Resta in inglese la `description` del nodo Person, che non e' nella tabella del committente e non ho toccato |
