/**
 * Verifica quello che va davvero online.
 *
 * Tutto il resto misura `astro dev`. Ma in produzione il CSS e' minificato, i
 * nomi dei file hanno l'impronta, `/grid` non esiste piu' e davanti c'e'
 * Workers con le sue regole su barre finali e pagine mancanti. Sono quattro
 * differenze fra la cosa misurata e la cosa pubblicata, e ognuna e' un posto
 * dove un errore puo' nascondersi.
 *
 * Qui si costruisce, si serve la build con lo stesso runtime di Cloudflare, e
 * si rimisura:
 *
 *   - ogni indirizzo scritto nel markup risponde 200 al primo colpo, senza
 *     rimbalzi (un 307 su ogni navigazione e' un viaggio buttato);
 *   - nessuna richiesta della pagina finisce in 404 o in errore;
 *   - l'invariante della griglia regge, con la stessa sonda di sempre;
 *   - i fili dei bordi sono ancora dipinti dove devono.
 *
 * Uso: node scripts/verify-build.mjs [--skip-build]
 */

import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';
import { chromium } from 'playwright';
import { waitForServer, CHROMIUM } from './dev-server.mjs';
/* La firma dei titoli dalla sua costante: scriverla di nuovo qui vorrebbe dire
   che la sonda passa anche quando le due copie divergono. */
import { MARCHIO } from '../src/lib/site.ts';

/** Le route pubbliche: le stesse che la build produce, meno quelle di debug. */
/*
 * Le rotte misurate, **nelle due lingue**.
 *
 * Per un giro c'erano solo le sette inglesi, e in CI meta' sito non veniva
 * misurato affatto: la griglia, i fili, la barra fissa e il sipario li vedeva
 * solo chi apriva /about, mai /it/about. Che l'italiano abbia la stessa
 * geometria e' il disegno, non un fatto — i blocchi stanno alle stesse celle,
 * ma il testo dentro e' piu' lungo e lo spazio utile e' quello di prima.
 *
 * Raddoppia il tempo della catena, e vale: una verifica che copre meta' delle
 * pagine dichiara verde l'altra meta' senza averla guardata.
 */
const ROUTES = [
  '/',
  '/about',
  '/works',
  '/works/seezy',
  '/works/noranutrizione',
  '/works/tama-caffe',
  '/contact',
  '/it',
  '/it/about',
  '/it/works',
  '/it/works/seezy',
  '/it/works/noranutrizione',
  '/it/works/tama-caffe',
  '/it/contact',
];
/** Deve rispondere 404: se un giorno risponde 200, la route di debug e' finita online. */
const MUST_404 = ['/grid', '/grid/components'];

/**
 * File serviti alla radice, con una stringa che deve starci dentro.
 *
 * - `robots.txt` senza la riga della sitemap e' un robots.txt che non dice
 *   dove sono le pagine;
 * - `sitemap-index.xml` lo genera l'integrazione: se un giorno non lo
 *   generasse piu', la build resterebbe verde;
 * - `BingSiteAuth.xml` e' il file con cui Bing verifica che il dominio sia
 *   del committente. Se sparisce, la verifica decade e nessuno se ne accorge
 *   da questa parte: il segnale arriva da Bing, settimane dopo.
 */
const FILE_PUBBLICI = [
  ['/robots.txt', 'Sitemap: https://emanuelegiovanili.com/sitemap-index.xml'],
  ['/sitemap-index.xml', 'sitemap-0.xml'],
  ['/BingSiteAuth.xml', '<user>'],
];
const WIDTHS = [390, 768, 1440];

const args = process.argv.slice(2);

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.on('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

let failures = 0;
const fallito = (msg) => {
  failures += 1;
  console.error('  FALLITO ' + msg);
};

if (!args.includes('--skip-build')) {
  console.log('Costruisco…');
  const build = spawnSync('npm', ['run', 'build'], {
    stdio: ['ignore', 'pipe', 'pipe'],
    encoding: 'utf8',
  });
  const log = `${build.stdout ?? ''}${build.stderr ?? ''}`;
  if (build.status !== 0) {
    console.error(log);
    console.error('la build non passa');
    process.exit(1);
  }

  /*
   * Un avviso del minificatore CSS conta come errore.
   *
   * Un `}` di troppo in un foglio di stile non ferma niente: i browser lo
   * ignorano e tirano dritto, esbuild scrive una riga di avviso, e quella riga
   * finiva in uno stdout che questo script buttava via. Ne e' rimasto uno in
   * pages.css per due commit, e nessuna delle sei sonde poteva vederlo: misurano
   * pixel e posizioni, e il CSS rotto in quel punto non ne spostava nessuno.
   *
   * La prossima volta la pubblicazione si ferma qui.
   */
  const sintassi = log.split('\n').filter((r) => r.includes('css-syntax-error'));
  if (sintassi.length > 0) {
    console.error(log);
    console.error(`\nCSS che il minificatore non sa leggere: ${sintassi.length} avvisi.`);
    process.exit(1);
  }

  /*
   * Quel che la build ha da dire, anche quando e' andata bene.
   *
   * Catturare lo stdout per leggerlo aveva un effetto che non avevo previsto: lo
   * rendeva invisibile. In Actions l'unico passo che costruisce e' questo, quindi
   * da qui in poi nessuno avrebbe piu' letto "[spotify] letta" o "[spotify]
   * nessuna credenziale" — cioe' l'unica riga che dice se la playlist in pagina
   * viene da Spotify o dal ripiego. Un avviso che nessuno vede e' un avviso che
   * non esiste: e' esattamente il difetto che il controllo qui sopra chiude.
   *
   * Si ristampano le righe che vanno dette, non tutto il log: il resto e' la
   * lista dei file scritti, che in una verifica non serve a niente.
   */
  const daDire = log.split('\n').filter((r) => /\[spotify\]|\[WARN\]|WARNING/.test(r));
  if (daDire.length > 0) console.log(daDire.join('\n'));
}

const port = await freePort();
const worker = spawn('npx', ['wrangler', 'dev', '--port', String(port), '--ip', '127.0.0.1'], {
  stdio: 'ignore',
  detached: true,
});
worker.unref();
const base = `http://127.0.0.1:${port}`;
const stop = () => {
  try {
    process.kill(-worker.pid, 'SIGTERM');
  } catch {
    // gia' morto
  }
};

try {
  await waitForServer(base + '/', 90_000);
} catch (e) {
  stop();
  console.error(String(e.message));
  process.exit(1);
}

console.log(`\nWorkers su ${base}\n`);

try {
  /*
   * 1. Gli indirizzi.
   *
   * `redirect: 'manual'` perche' un 307 seguito in silenzio e' esattamente il
   * difetto che si sta cercando: la pagina arriva lo stesso, e nessuno si
   * accorge del viaggio in piu'.
   */
  console.log('Indirizzi');
  for (const route of ROUTES) {
    const res = await fetch(base + route, { redirect: 'manual' });
    const ok = res.status === 200;
    console.log(`  ${route.padEnd(26)} ${res.status}${ok ? '' : ' -> ' + (res.headers.get('location') ?? '-')}`);
    if (!ok) fallito(`${route} risponde ${res.status}, non 200`);
  }
  for (const route of MUST_404) {
    const res = await fetch(base + route, { redirect: 'manual' });
    console.log(`  ${route.padEnd(26)} ${res.status} (atteso 404)`);
    if (res.status !== 404) fallito(`${route} risponde: la route di debug sta ancora nella build`);
  }

  /*
   * I file alla radice che non sono pagine.
   *
   * Nessuno li guarda mai: li leggono robot, e se spariscono dalla build non
   * se ne accorge nessuno finche' un servizio non smette di funzionare — la
   * sitemap che non si aggiorna piu', la verifica di Bing che decade. Il
   * controllo e' banale e vale il suo costo: devono esserci, e devono dire
   * la cosa che li rende utili.
   */
  for (const [file, dentro] of FILE_PUBBLICI) {
    const res = await fetch(base + file, { redirect: 'manual' });
    const corpo = res.status === 200 ? await res.text() : '';
    const ok = res.status === 200 && corpo.includes(dentro);
    console.log(`  ${file.padEnd(26)} ${res.status}${ok ? '' : ' — manca "' + dentro + '"'}`);
    if (res.status !== 200) fallito(`${file} risponde ${res.status}`);
    else if (!corpo.includes(dentro)) fallito(`${file} non contiene "${dentro}"`);
  }

  /*
   * 2. Quello che ogni pagina si porta dietro.
   *
   * Un font o un foglio di stile che risponde 404 in produzione non si vede da
   * uno screenshot: la pagina c'e', e' solo sbagliata.
   */
  console.log('\nRichieste e console');
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  try {
    for (const width of WIDTHS) {
      const mobile = width < 720;
      const context = await browser.newContext({
        viewport: { width, height: mobile ? 844 : 900 },
        deviceScaleFactor: mobile ? 3 : 2,
        isMobile: mobile,
        hasTouch: mobile,
      });
      for (const route of ROUTES) {
        const page = await context.newPage();
        const problemi = [];
        page.on('console', (m) => m.type() === 'error' && problemi.push('console: ' + m.text()));
        page.on('pageerror', (e) => problemi.push('errore: ' + String(e)));
        page.on('requestfailed', (r) => problemi.push('richiesta fallita: ' + r.url()));
        page.on('response', (r) => {
          if (r.status() >= 400) problemi.push(`${r.status()} su ${r.url()}`);
        });

        await page.goto(base + route, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);

        /*
         * Nessun comando che promette e non porta.
         *
         * E' l'errore gia' fatto una volta: "Play now on Spotify" e' stato in
         * pagina per settimane con `href: '#'`, cioe' un invito che non faceva
         * niente (D114). Un link esterno vuoto, `#`, o senza `rel` che protegga
         * la scheda che apre, vale come rotto.
         *
         * Che il "Visit" compaia **solo** dove c'e' un indirizzo non si
         * controlla qui: il componente e' montato dentro `work.data.liveUrl &&`,
         * quindi senza indirizzo non esiste proprio. Una sonda su quello
         * proverebbe il linguaggio, non il sito.
         */
        const linkRotti = await page.evaluate(() =>
          [...document.querySelectorAll('a[target="_blank"], .visit-button')]
            .map((a) => {
              const href = a.getAttribute('href') ?? '';
              if (href === '' || href === '#') return `${a.className}: href "${href}"`;
              if (a.getAttribute('target') === '_blank' && !(a.getAttribute('rel') ?? '').includes('noopener')) {
                return `${a.className}: target _blank senza rel noopener`;
              }
              return null;
            })
            .filter(Boolean),
        );
        for (const rotto of linkRotti) problemi.push(`link: ${rotto}`);

        await page.close();

        console.log(`  ${String(width + 'px').padEnd(8)}${route.padEnd(26)}${problemi.length === 0 ? 'pulita' : ''}`);
        for (const p of problemi.slice(0, 5)) fallito(`${route} a ${width}px · ${p}`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }

  /*
   * 3. I dati strutturati.
   *
   * Non si vedono in pagina: nessuna delle altre sonde puo' accorgersi se
   * spariscono, se smettono di essere JSON valido, o se puntano a una foto che
   * non esiste piu'. Sono anche l'unica cosa del sito che parla di indirizzi
   * assoluti **senza** che il browser li risolva: un `@id` rimasto su un
   * dominio vecchio non rompe niente, collega soltanto la persona sbagliata.
   *
   * Si legge l'HTML servito, non il DOM: il blocco e' statico, e passare da un
   * browser aggiungerebbe solo modi di sbagliare.
   */
  console.log('\nDati strutturati, titolo, anteprima social');
  for (const route of ROUTES) {
    /* Quante ne erano fallite prima di questa rotta: la riga di riepilogo si
       stampa solo se non ne sono arrivate altre. Una sonda che scrive "foto
       ok" sotto il proprio FALLITO e' il difetto di D152, in piccolo. */
    const primaDiQui = failures;
    const html = await (await fetch(base + route)).text();
    const blocchi = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (blocchi.length !== 1) {
      fallito(`${route} ha ${blocchi.length} blocchi ld+json invece di uno`);
      continue;
    }

    let dati;
    try {
      dati = JSON.parse(blocchi[0][1]);
    } catch (e) {
      fallito(`${route} · il blocco ld+json non e' JSON valido: ${e.message}`);
      continue;
    }

    /*
     * Un `h1` per pagina, e con del testo dentro.
     *
     * In home il titolo visivo e il titolo semantico sono **due elementi
     * diversi** da quando il committente ha chiesto di distinguerli (D154):
     * "Baking Ideas" e' un paragrafo e l'`h1` e' la frase che dice il
     * mestiere. E' esattamente il tipo di cambio che si rompe in silenzio —
     * zero `h1`, o due — e che nessuna sonda di pixel puo' vedere.
     */
    const titoli = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
    if (titoli.length !== 1) {
      fallito(`${route} ha ${titoli.length} h1 invece di uno`);
    } else if (titoli[0][1].replace(/<[^>]*>/g, '').trim() === '') {
      fallito(`${route} ha un h1 vuoto`);
    }

    /*
     * Il titolo finisce con la firma, e l'anteprima social dice le stesse
     * cose del `<head>`.
     *
     * Sono due invarianti che nessuno vede guardando la pagina: un titolo che
     * dimentica la firma si nota solo nei risultati di ricerca, e un
     * `og:title` che diverge dal `<title>` si nota solo quando qualcun altro
     * incolla il tuo link da qualche parte. Il `<title>` si legge **dentro**
     * `<head>`, perche' nel corpo ce ne sono altri: i loghi dei tool sono SVG,
     * e ogni SVG ha il suo `<title>`.
     */
    const testa = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
    const titolo = testa.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
    const decodifica = (t) =>
      t.replace(/&#38;|&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
    if (!decodifica(titolo).endsWith(MARCHIO)) {
      fallito(`${route} · il titolo non finisce con "${MARCHIO}": "${decodifica(titolo)}"`);
    }

    const meta = (attr, nome) =>
      testa.match(new RegExp(`<meta ${attr}="${nome}" content="([^"]*)"`))?.[1];
    const descrizione = meta('name', 'description');
    const coppie = [
      ['og:title', meta('property', 'og:title'), titolo],
      ['og:description', meta('property', 'og:description'), descrizione],
      ['og:url', meta('property', 'og:url'), testa.match(/<link rel="canonical" href="([^"]*)"/)?.[1]],
    ];
    /*
     * Si confrontano i valori **decodificati**.
     *
     * La stessa `&` esce `&amp;` dentro `<title>` e `&#38;` dentro un
     * attributo `content`: sono due serializzazioni legittime dello stesso
     * carattere, e confrontando le stringhe grezze la sonda falliva su tutte
     * e quattordici le rotte con un titolo che era giusto.
     */
    for (const [nome, valore, atteso] of coppie) {
      if (valore === undefined) fallito(`${route} · manca ${nome}`);
      else if (decodifica(valore) !== decodifica(atteso ?? '')) {
        fallito(`${route} · ${nome} dice "${valore}", il <head> dice "${atteso}"`);
      }
    }
    /*
     * L'immagine dell'anteprima esiste davvero, e **misura quello che
     * dichiara**.
     *
     * E' il difetto classico di `og:image`: i due numeri restano quelli
     * vecchi quando il file cambia, le piattaforme ritagliano su quelli e
     * l'anteprima esce tagliata. Qui si scarica il file dalla build e si
     * legge la misura dall'intestazione del JPEG, invece di fidarsi dei
     * numeri che la pagina dichiara.
     */
    const immagine = meta('property', 'og:image');
    if (!immagine) fallito(`${route} · manca og:image`);
    else {
      const dichiarate = [meta('property', 'og:image:width'), meta('property', 'og:image:height')];
      if (dichiarate.some((v) => !v)) fallito(`${route} · og:image senza larghezza o altezza`);
      if (!meta('property', 'og:image:alt')) fallito(`${route} · og:image senza testo alternativo`);
      const res = await fetch(base + new URL(immagine).pathname, { redirect: 'manual' });
      if (res.status !== 200) fallito(`${route} · og:image risponde ${res.status}`);
      else {
        const b = Buffer.from(await res.arrayBuffer());
        let i = 2;
        let misura = null;
        while (i < b.length - 9) {
          if (b[i] !== 0xff) { i += 1; continue; }
          const marcatore = b[i + 1];
          if (marcatore >= 0xc0 && marcatore <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcatore)) {
            misura = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
            break;
          }
          i += 2 + b.readUInt16BE(i + 2);
        }
        if (!misura) fallito(`${route} · og:image non e' un JPEG leggibile`);
        else if (String(misura[0]) !== dichiarate[0] || String(misura[1]) !== dichiarate[1]) {
          fallito(
            `${route} · og:image dichiara ${dichiarate.join('x')} ma il file e' ${misura.join('x')}`,
          );
        }
      }
    }

    if (meta('name', 'twitter:card') !== 'summary_large_image') {
      fallito(`${route} · twitter:card non e' summary_large_image`);
    }
    if (!meta('property', 'og:locale')) fallito(`${route} · manca og:locale`);
    if (!meta('name', 'color-scheme')) fallito(`${route} · manca il meta color-scheme`);

    const grafo = dati['@graph'] ?? [];
    const idAttesi = ['#person', '#service', '#website'];
    const id = grafo.map((n) => n['@id'] ?? '');
    const mancanti = idAttesi.filter((coda) => !id.some((x) => x.endsWith(coda)));
    if (mancanti.length > 0) fallito(`${route} · nodi mancanti nel grafo: ${mancanti.join(', ')}`);

    const persona = grafo.find((n) => n['@type'] === 'Person');
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical && persona) {
      const atteso = new URL('/', canonical).href;
      if (persona.url !== atteso) {
        fallito(`${route} · la persona dice "${persona.url}", il canonical dice "${atteso}"`);
      }
    }

    /*
     * I riferimenti incrociati devono cadere **dentro** il grafo: un
     * `founder` che punta a un `@id` che non c'e' non e' un errore per
     * nessuno, e non collega niente.
     */
    for (const nodo of grafo) {
      for (const [chiave, valore] of Object.entries(nodo)) {
        const puntato = valore && typeof valore === 'object' && !Array.isArray(valore) && valore['@id'];
        if (puntato && !id.includes(puntato)) {
          fallito(`${route} · ${nodo['@type']}.${chiave} punta a "${puntato}", che nel grafo non c'e'`);
        }
      }
    }

    /*
     * La foto deve esistere **in questa build**, non in generale. L'indirizzo
     * e' quello di produzione: si rimappa su questo server, che e' la stessa
     * cartella appena costruita.
     */
    if (persona?.image) {
      let dove;
      try {
        dove = new URL(persona.image);
      } catch {
        fallito(`${route} · la foto non e' un indirizzo assoluto: "${persona.image}"`);
      }
      if (dove) {
        const res = await fetch(base + dove.pathname, { redirect: 'manual' });
        if (res.status !== 200) fallito(`${route} · la foto risponde ${res.status}: ${dove.pathname}`);
      }
    }

    const social = persona?.sameAs ?? [];
    for (const profilo of social) {
      if (!/^https:\/\//.test(profilo)) fallito(`${route} · sameAs non assoluto: "${profilo}"`);
    }

    if (failures === primaDiQui) {
      const testoH1 = titoli[0][1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      const breve = testoH1.length > 34 ? `${testoH1.slice(0, 33)}…` : testoH1;
      console.log(
        `  ${route.padEnd(26)} ${grafo.length} nodi · ${social.length} profili · og ok · h1 "${breve}"`,
      );
    }
  }

  /*
   * 4. La griglia e i fili, sulla build.
   *
   * Si riusano le sonde di sempre puntate su questo server: se la misura qui
   * divergesse da quella su `astro dev`, la differenza sarebbe nella build, che
   * e' l'unica cosa che questo file vuole scoprire.
   */
  for (const [nome, script, extra] of [
    ['griglia', 'scripts/verify-grid.mjs', ['--paths', ROUTES.join(',')]],
    ['fili', 'scripts/verify-edges.mjs', []],
    // La barra fissa sta fuori dalle griglie di pagina, quindi la sonda della
    // griglia non la vede: ha la sua (NOTES.md D123).
    ['barra fissa', 'scripts/verify-sticky.mjs', []],
    // Il sipario dipende da uno script inline in `<head>` e da un modulo
    // impacchettato: due cose che la build tratta diversamente da `astro dev`,
    // quindi qui conta piu' che altrove (NOTES.md D142).
    ['sipario', 'scripts/verify-transition.mjs', []],
  ]) {
    console.log(`\nSonda: ${nome}`);
    const res = spawnSync('node', [script, '--url', base, ...extra], { stdio: 'inherit' });
    if (res.status !== 0) fallito(`la sonda "${nome}" non passa sulla build`);
  }
} finally {
  stop();
}

if (failures > 0) {
  console.error(`\n${failures} controlli falliti sulla build.`);
  process.exit(1);
}
console.log("\nLa build regge: si puo\u2019 pubblicare.");
