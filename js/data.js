/**
 * Soulstice - Data Configuration
 * Swiss International Design / Dekmantel style
 */

// Biglietteria TicketSMS Maka Loft (O.BEE, HIVER, FERRARI b2b SARAH)
const MAKA_TICKETS_URL = "https://www.ticketsms.it/event/Obee-Hiver-Ferrari-B2b-Sarah-Milano-Maka-Loft-X-Bar-Studios-11-12-2026";

// Biglietteria Xceed Gate Milano (Ryan Elliott & Saoirse)
const GATE_TICKETS_URL = "https://xceed.me/en/milano/event/soulstice-ryan-elliot-saoirse/246847/channel/gate-milano";

// Canale SoundCloud ufficiale Soulstice
const SOUNDCLOUD_URL = "https://soundcloud.com/soulstice-247506189";

// Playlist Spotify ufficiale Soulstice
const SPOTIFY_URL = "https://open.spotify.com/playlist/43ShQEjmuaYXQjMpZoBzZC?si=997d97c9ac7548d3";

// Profilo Instagram Soulstice
const INSTAGRAM_URL = "https://www.instagram.com/soul_stice_?utm_source=ig_web_button_share_sheet&rpxt=ZDNlZDc0MzIxNw==";

// Email ufficiale Soulstice
const CONTACT_EMAIL = "info@soulstice.it";

/**
 * ==========================================================================
 * MASTER EVENTS DATA
 * ==========================================================================
 * Lista completa e unificata di tutti gli eventi Soulstice.
 * Il sistema calcola e separa AUTOMATICAMENTE in tempo reale:
 *  - Eventi con data >= oggi -> Sezione NEXT EVENTS (dal più imminente)
 *  - Eventi con data < oggi  -> Sezione EVENTS ARCHIVE (dal più recente)
 *
 * Campi:
 *  - date: Data ISO "YYYY-MM-DD" per il calcolo automatico
 *  - d: Etichetta breve data per Next Events (es. "20 NOV")
 *  - s: Etichetta estesa data per Archivio (es. "20 NOV 2026")
 *  - t: Titolo ufficiale evento
 *  - v: Location / Venue
 *  - on: true se biglietti in vendita, false se concluso o sold out
 *  - img: Percorso immagine copertina flyer (4:5)
 *  - url: Link biglietteria ufficiale (DICE / Xceed)
 */
const EVENTS_DATA = [
  {
    date: "2026-12-11",
    d: "11 DEC",
    s: "11 DEC 2026",
    t: "SOULSTICE — O.BEE, HIVER, FERRARI b2b SARAH",
    v: "MAKA LOFT, MILANO",
    on: true,
    img: "assets/img/events/soulstice-maka.png",
    url: MAKA_TICKETS_URL
  },
  {
    date: "2026-11-20",
    d: "20 NOV",
    s: "20 NOV 2026",
    t: "SOULSTICE — RYAN ELLIOTT & SAOIRSE",
    v: "GATE, MILANO",
    on: false,
    img: "assets/img/events/639281115475728058.jpeg",
    url: GATE_TICKETS_URL
  },
  {
    date: "2026-11-13",
    d: "13 NOV",
    s: "13 NOV 2026",
    t: "SOULSTICE — ROI PEREZ, LEMME, NIIO",
    v: "OFFICINA, MILANO",
    on: false,
    img: "assets/img/events/flyer-13-11.jpg",
    url: "https://xceed.me/en/milano/event/soulstice-at-officina-milano-1/250657/channel/soulstice-1"
  },
  {
    date: "2026-11-05",
    d: "05 NOV",
    s: "05 NOV 2026",
    t: "SOULSTICE x J’ADORE NAPOLI",
    v: "THE SANCTUARY, MILANO",
    on: false,
    img: "assets/img/events/jadore-souls.png",
    url: "https://link.dice.fm/IepiVZ5eP7b?sharer_id=6377b3087119360001148573"
  },
  {
    date: "2026-10-31",
    s: "31 OCT 2026",
    t: "SOULSTICE — ISAAC CARTER & MATTIAS CLAY",
    v: "OFFICINA, MILANO",
    img: "assets/img/events/639281113973369169.jpeg"
  },
  {
    date: "2026-04-11",
    s: "11 APR 2026",
    t: "SOULSTICE & DANCECORE — FOLAMOUR",
    v: "ARENA FLEGREA, NAPOLI",
    img: "assets/img/events/639113332916296297.jpeg"
  },
  {
    date: "2026-03-21",
    s: "21 MAR 2026",
    t: "SOULSTICE — DENNIS FERRER",
    v: "OFFICINA, MILANO",
    img: "assets/img/events/639113260635789888.jpeg"
  },
  {
    date: "2026-02-25",
    s: "25 FEB 2026",
    t: "MILAN FASHION WEEK — YOUNG MARCO",
    v: "VOLT CLUB, MILANO",
    img: "assets/img/events/639064295444193317.jpeg"
  },
  {
    date: "2026-02-06",
    s: "06 FEB 2026",
    t: "SOULSTICE — SAOIRSE",
    v: "ARCA CLUB, MILANO",
    img: "assets/img/events/639113260411031949.jpeg"
  },
  {
    date: "2025-12-27",
    s: "27 DEC 2025",
    t: "SOULSTICE & CORE — SIMONE DE KUNOVICH",
    v: "MUSEO MADRE, NAPOLI",
    img: "assets/img/events/639113260202942626.jpeg"
  },
  {
    date: "2025-12-13",
    s: "13 DEC 2025",
    t: "SOULSTICE — BUGSY, DUSTIN PHIL, NIIO",
    v: "SPAZIO DIAZ, MILANO",
    img: "assets/img/events/639113260060135594.jpeg"
  },
  {
    date: "2025-12-07",
    s: "07 DEC 2025",
    t: "B MUSIC & SOULSTICE — APRÈS SKI",
    v: "PIANI DI BOBBIO, LECCO",
    img: "assets/img/events/639113259889263311.jpeg"
  },
  {
    date: "2025-11-13",
    s: "13 NOV 2025",
    t: "SOULSTICE SHOWCASE LONDON",
    v: "GALLERY CLUB, LONDON",
    img: "assets/img/events/639113259753897621.jpeg"
  },
  {
    date: "2025-11-08",
    s: "08 NOV 2025",
    t: "SOULSTICE — JAMIIE & SOUND SHAPES",
    v: "SPAZIO DIAZ, MILANO",
    img: "assets/img/events/639113259592009326.jpeg"
  },
  {
    date: "2025-10-31",
    s: "31 OCT 2025",
    t: "SOULSTICE — DEETRON",
    v: "ARCA CLUB, MILANO",
    img: "assets/img/events/638970778715839741.jpg"
  },
  {
    date: "2025-10-09",
    s: "09 OCT 2025",
    t: "SOULSTICE — MANO LE TOUGH",
    v: "THE SANCTUARY, ROMA",
    img: "assets/img/events/639113259152797010.jpeg"
  },
  {
    date: "2025-09-19",
    s: "19 SEP 2025",
    t: "SOULSTICE PRESENTS — BRADLEY ZERO",
    v: "CHIOSTRI DI SAN BARNABA, MILANO",
    img: "assets/img/events/639113259312158354.jpeg"
  }
];

/**
 * Funzione di parsing robusta per qualsiasi formato data (ISO o testuale)
 */
function parseEventDate(item) {
  if (item.date) {
    const [y, m, d] = item.date.split('-').map(Number);
    // Considera l'evento attivo fino alle 23:59:59 del giorno stesso
    return new Date(y, m - 1, d, 23, 59, 59);
  }
  const str = item.s || item.d || '';
  const months = {
    JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
    JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11, DIC: 11
  };
  const parts = str.trim().split(/\s+/);
  if (parts.length >= 2) {
    const day = parseInt(parts[0], 10);
    const mon = months[parts[1].toUpperCase()];
    const year = parts[2] ? parseInt(parts[2], 10) : new Date().getFullYear();
    if (!isNaN(day) && mon !== undefined) {
      return new Date(year, mon, day, 23, 59, 59);
    }
  }
  return new Date(0);
}

/**
 * Partizionamento automatico in tempo reale tra NEXT EVENTS e PAST EVENTS
 */
function partitionEvents(eventsList = EVENTS_DATA, refDate = new Date()) {
  const nextList = [];
  const pastList = [];

  eventsList.forEach(item => {
    const itemDate = parseEventDate(item);
    if (itemDate >= refDate) {
      nextList.push({
        ...item,
        d: item.d || item.s
      });
    } else {
      pastList.push({
        ...item,
        s: item.s || item.d || ''
      });
    }
  });

  // Ordina NEXT in ordine cronologico crescente (dal più imminente)
  nextList.sort((a, b) => parseEventDate(a) - parseEventDate(b));

  // Ordina PAST in ordine cronologico decrescente (dal più recente)
  pastList.sort((a, b) => parseEventDate(b) - parseEventDate(a));

  return { next: nextList, past: pastList };
}

// Esecuzione immediata del partizionamento dinamico
const { next: NEXT, past: EVENTS } = partitionEvents(EVENTS_DATA);

// Biglietteria principale automatica (punta al primo evento futuro con biglietti attivi)
const primaryUpcoming = NEXT.find(e => e.on !== false && e.url);
const TICKETS_URL = primaryUpcoming ? primaryUpcoming.url : GATE_TICKETS_URL;

/**
 * PODCAST EPISODES (SoulCast su SoundCloud)
 * Tracce e copertine ufficiali SoundCloud
 */
const EPS = [
  {
    n: "010",
    t: "SOULCAST #010 — CARLOALBERTO",
    a: "CARLOALBERTO",
    l: "55:08",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-010-carloalberto",
    img: "assets/img/podcast/soulcast10.png"
  },
  {
    n: "009",
    t: "SOULCAST #009 — DIRTY CHANNELS",
    a: "DIRTY CHANNELS",
    l: "62:15",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-009-dirty-channels",
    img: "https://i1.sndcdn.com/artworks-skXKoUyEmbjV10Ut-TXvUwg-t500x500.jpg"
  },
  {
    n: "008",
    t: "SOULCAST #008 — OLIVIERO",
    a: "OLIVIERO",
    l: "58:40",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-008-oliviero",
    img: "https://i1.sndcdn.com/artworks-04TL51FyuSV5IOFi-GuXqaw-t500x500.jpg"
  },
  {
    n: "007",
    t: "SOULCAST #007 — WE.AMPS",
    a: "WE.AMPS",
    l: "60:10",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-007-we-amps",
    img: "https://i1.sndcdn.com/artworks-uLgQ92ECESbbXqZW-OKfoQg-t500x500.jpg"
  },
  {
    n: "006",
    t: "SOULCAST #006 — MUSUMECI",
    a: "MUSUMECI",
    l: "64:25",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-006-musumeci",
    img: "https://i1.sndcdn.com/artworks-CZqT8Y0TaTVnsyAh-Y5q28g-t500x500.jpg"
  },
  {
    n: "005",
    t: "SOULCAST #005 — RE.YOU",
    a: "RE.YOU",
    l: "59:30",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-005-re-you",
    img: "https://i1.sndcdn.com/artworks-gR6S5KAUjPdR9PET-Poh3YA-t500x500.jpg"
  },
  {
    n: "004",
    t: "SOULCAST #004 — NIIO",
    a: "NIIO",
    l: "55:18",
    u: "https://soundcloud.com/soulstice-247506189/soulcast-004-niio",
    img: "https://i1.sndcdn.com/artworks-cRu753OeEj4IsJ9V-Cqcaig-t500x500.jpg"
  }
];

/**
 * SOUL ARTISTS
 * Formato card 4:5, solo nome senza generi musicali.
 * Campi:
 *  - n: Nome artista
 *  - b: Breve biografia
 *  - v: URL video (opzionale, es. mp4). Se presente, la card riproduce l'anteprima muta in loop.
 *  - p: URL foto di dettaglio (opzionale, portrait max 300px).
 *  - ev: Ultima esibizione ("LATEST PERFORMANCE: ...")
 */
const ARTISTS = [
  {
    n: "DIRTY CHANNELS",
    b: "Italian duo fusing Chicago house roots, disco sensibilities and contemporary European groove. Headliners of SoulCast #009.",
    v: "",
    p: "", // TODO: Inserire foto ritratto artista (max 300px)
    ev: "LATEST PERFORMANCE: SOULCAST #009 SESSION"
  },
  {
    n: "OLIVIERO",
    b: "Milan-based sound architect delivering deep, hypnotic selections crafted for late night warehouse dancefloors.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #008 SESSION"
  },
  {
    n: "WE.AMPS",
    b: "Electronic collective blending broken beats, dub chords and warm vinyl cuts with surgical precision.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #007 SESSION"
  },
  {
    n: "MUSUMECI",
    b: "Internationally renowned Sicilian producer exploring emotive techno, melodic synth lines and intricate percussion.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #006 SESSION"
  },
  {
    n: "RE.YOU",
    b: "Known for dynamic builds, powerful drum patterns and boundary-pushing deep tech releases worldwide.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #005 SESSION"
  },
  {
    n: "NIIO",
    b: "Fast rhythms and crate-digger selections spanning early Detroit techno, UK bass and underground white labels.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #004 SESSION"
  },
  {
    n: "MAUEZ",
    b: "Resident artist with an organic, percussive approach, building tension over extended marathon sets.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #003 SESSION"
  },
  {
    n: "DUSTIN PHIL",
    b: "Foundational presence in the Milan underground scene, shaping the distinct acoustic identity of Soulstice.",
    v: "",
    p: "",
    ev: "LATEST PERFORMANCE: SOULCAST #002 SESSION"
  }
];

/**
 * GALLERY (Archivio fotografico compresso in WebP)
 * Campi:
 *  - t: Miniatura WebP (max 720px)
 *  - f: Immagine Fullscreen WebP (max 1600px)
 *  - v: Venue / Evento
 *  - r: Aspect ratio (width / height)
 */
const GALLERY = [
  { t: "assets/img/gallery/thumbs/001.webp", f: "assets/img/gallery/full/001.webp", v: "OFFICINA, MILANO", r: 0.75 },
  { t: "assets/img/gallery/thumbs/002.webp", f: "assets/img/gallery/full/002.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/003.webp", f: "assets/img/gallery/full/003.webp", v: "THE SANCTUARY, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/004.webp", f: "assets/img/gallery/full/004.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/005.webp", f: "assets/img/gallery/full/005.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/006.webp", f: "assets/img/gallery/full/006.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/007.webp", f: "assets/img/gallery/full/007.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/008.webp", f: "assets/img/gallery/full/008.webp", v: "RONIN, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/009.webp", f: "assets/img/gallery/full/009.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/010.webp", f: "assets/img/gallery/full/010.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/011.webp", f: "assets/img/gallery/full/011.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/012.webp", f: "assets/img/gallery/full/012.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/013.webp", f: "assets/img/gallery/full/013.webp", v: "THE SANCTUARY, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/014.webp", f: "assets/img/gallery/full/014.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/015.webp", f: "assets/img/gallery/full/015.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/016.webp", f: "assets/img/gallery/full/016.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/017.webp", f: "assets/img/gallery/full/017.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/018.webp", f: "assets/img/gallery/full/018.webp", v: "RONIN, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/019.webp", f: "assets/img/gallery/full/019.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/020.webp", f: "assets/img/gallery/full/020.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/021.webp", f: "assets/img/gallery/full/021.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/022.webp", f: "assets/img/gallery/full/022.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/023.webp", f: "assets/img/gallery/full/023.webp", v: "THE SANCTUARY, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/024.webp", f: "assets/img/gallery/full/024.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/025.webp", f: "assets/img/gallery/full/025.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/026.webp", f: "assets/img/gallery/full/026.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/027.webp", f: "assets/img/gallery/full/027.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/028.webp", f: "assets/img/gallery/full/028.webp", v: "RONIN, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/029.webp", f: "assets/img/gallery/full/029.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/030.webp", f: "assets/img/gallery/full/030.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/031.webp", f: "assets/img/gallery/full/031.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/032.webp", f: "assets/img/gallery/full/032.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/033.webp", f: "assets/img/gallery/full/033.webp", v: "THE SANCTUARY, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/034.webp", f: "assets/img/gallery/full/034.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/035.webp", f: "assets/img/gallery/full/035.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/036.webp", f: "assets/img/gallery/full/036.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/037.webp", f: "assets/img/gallery/full/037.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/038.webp", f: "assets/img/gallery/full/038.webp", v: "RONIN, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/039.webp", f: "assets/img/gallery/full/039.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/040.webp", f: "assets/img/gallery/full/040.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/041.webp", f: "assets/img/gallery/full/041.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/042.webp", f: "assets/img/gallery/full/042.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/043.webp", f: "assets/img/gallery/full/043.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/044.webp", f: "assets/img/gallery/full/044.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/045.webp", f: "assets/img/gallery/full/045.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/046.webp", f: "assets/img/gallery/full/046.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/047.webp", f: "assets/img/gallery/full/047.webp", v: "RONIN, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/048.webp", f: "assets/img/gallery/full/048.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/049.webp", f: "assets/img/gallery/full/049.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/050.webp", f: "assets/img/gallery/full/050.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/051.webp", f: "assets/img/gallery/full/051.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/052.webp", f: "assets/img/gallery/full/052.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/053.webp", f: "assets/img/gallery/full/053.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/054.webp", f: "assets/img/gallery/full/054.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/055.webp", f: "assets/img/gallery/full/055.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/056.webp", f: "assets/img/gallery/full/056.webp", v: "RONIN, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/057.webp", f: "assets/img/gallery/full/057.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/058.webp", f: "assets/img/gallery/full/058.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/059.webp", f: "assets/img/gallery/full/059.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/060.webp", f: "assets/img/gallery/full/060.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/061.webp", f: "assets/img/gallery/full/061.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/062.webp", f: "assets/img/gallery/full/062.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/063.webp", f: "assets/img/gallery/full/063.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/064.webp", f: "assets/img/gallery/full/064.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/065.webp", f: "assets/img/gallery/full/065.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/066.webp", f: "assets/img/gallery/full/066.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/067.webp", f: "assets/img/gallery/full/067.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/068.webp", f: "assets/img/gallery/full/068.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/069.webp", f: "assets/img/gallery/full/069.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/070.webp", f: "assets/img/gallery/full/070.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/071.webp", f: "assets/img/gallery/full/071.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/072.webp", f: "assets/img/gallery/full/072.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/073.webp", f: "assets/img/gallery/full/073.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/074.webp", f: "assets/img/gallery/full/074.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/075.webp", f: "assets/img/gallery/full/075.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/076.webp", f: "assets/img/gallery/full/076.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/077.webp", f: "assets/img/gallery/full/077.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/078.webp", f: "assets/img/gallery/full/078.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/079.webp", f: "assets/img/gallery/full/079.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/080.webp", f: "assets/img/gallery/full/080.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/081.webp", f: "assets/img/gallery/full/081.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/082.webp", f: "assets/img/gallery/full/082.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/083.webp", f: "assets/img/gallery/full/083.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/084.webp", f: "assets/img/gallery/full/084.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/085.webp", f: "assets/img/gallery/full/085.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/086.webp", f: "assets/img/gallery/full/086.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/087.webp", f: "assets/img/gallery/full/087.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/088.webp", f: "assets/img/gallery/full/088.webp", v: "ARCA CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/089.webp", f: "assets/img/gallery/full/089.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/090.webp", f: "assets/img/gallery/full/090.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/091.webp", f: "assets/img/gallery/full/091.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/092.webp", f: "assets/img/gallery/full/092.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/093.webp", f: "assets/img/gallery/full/093.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/094.webp", f: "assets/img/gallery/full/094.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/095.webp", f: "assets/img/gallery/full/095.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/096.webp", f: "assets/img/gallery/full/096.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/097.webp", f: "assets/img/gallery/full/097.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/098.webp", f: "assets/img/gallery/full/098.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/099.webp", f: "assets/img/gallery/full/099.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/100.webp", f: "assets/img/gallery/full/100.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/101.webp", f: "assets/img/gallery/full/101.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/102.webp", f: "assets/img/gallery/full/102.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/103.webp", f: "assets/img/gallery/full/103.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/104.webp", f: "assets/img/gallery/full/104.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/105.webp", f: "assets/img/gallery/full/105.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/106.webp", f: "assets/img/gallery/full/106.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/107.webp", f: "assets/img/gallery/full/107.webp", v: "THE SANCTUARY, VALLE D'ITRIA", r: 0.8 },
  { t: "assets/img/gallery/thumbs/108.webp", f: "assets/img/gallery/full/108.webp", v: "OFFICINA, MILANO", r: 0.563 },
  { t: "assets/img/gallery/thumbs/109.webp", f: "assets/img/gallery/full/109.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/110.webp", f: "assets/img/gallery/full/110.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/111.webp", f: "assets/img/gallery/full/111.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/112.webp", f: "assets/img/gallery/full/112.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/113.webp", f: "assets/img/gallery/full/113.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/114.webp", f: "assets/img/gallery/full/114.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/115.webp", f: "assets/img/gallery/full/115.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/116.webp", f: "assets/img/gallery/full/116.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/117.webp", f: "assets/img/gallery/full/117.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/118.webp", f: "assets/img/gallery/full/118.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/119.webp", f: "assets/img/gallery/full/119.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/120.webp", f: "assets/img/gallery/full/120.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/121.webp", f: "assets/img/gallery/full/121.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/122.webp", f: "assets/img/gallery/full/122.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/123.webp", f: "assets/img/gallery/full/123.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/124.webp", f: "assets/img/gallery/full/124.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/125.webp", f: "assets/img/gallery/full/125.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/126.webp", f: "assets/img/gallery/full/126.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/127.webp", f: "assets/img/gallery/full/127.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/128.webp", f: "assets/img/gallery/full/128.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/129.webp", f: "assets/img/gallery/full/129.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/130.webp", f: "assets/img/gallery/full/130.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/131.webp", f: "assets/img/gallery/full/131.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/132.webp", f: "assets/img/gallery/full/132.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/133.webp", f: "assets/img/gallery/full/133.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/134.webp", f: "assets/img/gallery/full/134.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/135.webp", f: "assets/img/gallery/full/135.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/136.webp", f: "assets/img/gallery/full/136.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/137.webp", f: "assets/img/gallery/full/137.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/138.webp", f: "assets/img/gallery/full/138.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/139.webp", f: "assets/img/gallery/full/139.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/140.webp", f: "assets/img/gallery/full/140.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/141.webp", f: "assets/img/gallery/full/141.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/142.webp", f: "assets/img/gallery/full/142.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/143.webp", f: "assets/img/gallery/full/143.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/144.webp", f: "assets/img/gallery/full/144.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/145.webp", f: "assets/img/gallery/full/145.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/146.webp", f: "assets/img/gallery/full/146.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/147.webp", f: "assets/img/gallery/full/147.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/148.webp", f: "assets/img/gallery/full/148.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/149.webp", f: "assets/img/gallery/full/149.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/150.webp", f: "assets/img/gallery/full/150.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/151.webp", f: "assets/img/gallery/full/151.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/152.webp", f: "assets/img/gallery/full/152.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/153.webp", f: "assets/img/gallery/full/153.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/154.webp", f: "assets/img/gallery/full/154.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/155.webp", f: "assets/img/gallery/full/155.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/156.webp", f: "assets/img/gallery/full/156.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/157.webp", f: "assets/img/gallery/full/157.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/158.webp", f: "assets/img/gallery/full/158.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/159.webp", f: "assets/img/gallery/full/159.webp", v: "VOLT CLUB, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/160.webp", f: "assets/img/gallery/full/160.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/161.webp", f: "assets/img/gallery/full/161.webp", v: "PARCO LA SPEZIA, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/162.webp", f: "assets/img/gallery/full/162.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/163.webp", f: "assets/img/gallery/full/163.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/164.webp", f: "assets/img/gallery/full/164.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/165.webp", f: "assets/img/gallery/full/165.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/166.webp", f: "assets/img/gallery/full/166.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/167.webp", f: "assets/img/gallery/full/167.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/168.webp", f: "assets/img/gallery/full/168.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/169.webp", f: "assets/img/gallery/full/169.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/170.webp", f: "assets/img/gallery/full/170.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/171.webp", f: "assets/img/gallery/full/171.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/172.webp", f: "assets/img/gallery/full/172.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/173.webp", f: "assets/img/gallery/full/173.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/174.webp", f: "assets/img/gallery/full/174.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/175.webp", f: "assets/img/gallery/full/175.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/176.webp", f: "assets/img/gallery/full/176.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/177.webp", f: "assets/img/gallery/full/177.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/178.webp", f: "assets/img/gallery/full/178.webp", v: "ARENA FLEGREA, NAPOLI", r: 0.8 },
  { t: "assets/img/gallery/thumbs/179.webp", f: "assets/img/gallery/full/179.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/180.webp", f: "assets/img/gallery/full/180.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/181.webp", f: "assets/img/gallery/full/181.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/182.webp", f: "assets/img/gallery/full/182.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/183.webp", f: "assets/img/gallery/full/183.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/184.webp", f: "assets/img/gallery/full/184.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/185.webp", f: "assets/img/gallery/full/185.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/186.webp", f: "assets/img/gallery/full/186.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/187.webp", f: "assets/img/gallery/full/187.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/188.webp", f: "assets/img/gallery/full/188.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/189.webp", f: "assets/img/gallery/full/189.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/190.webp", f: "assets/img/gallery/full/190.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/191.webp", f: "assets/img/gallery/full/191.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/192.webp", f: "assets/img/gallery/full/192.webp", v: "OFFICINA, MILANO", r: 1.5 },
  { t: "assets/img/gallery/thumbs/193.webp", f: "assets/img/gallery/full/193.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/194.webp", f: "assets/img/gallery/full/194.webp", v: "OFFICINA, MILANO", r: 0.667 },
  { t: "assets/img/gallery/thumbs/195.webp", f: "assets/img/gallery/full/195.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/196.webp", f: "assets/img/gallery/full/196.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/197.webp", f: "assets/img/gallery/full/197.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/198.webp", f: "assets/img/gallery/full/198.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/199.webp", f: "assets/img/gallery/full/199.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/200.webp", f: "assets/img/gallery/full/200.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 },
  { t: "assets/img/gallery/thumbs/201.webp", f: "assets/img/gallery/full/201.webp", v: "PARCO DELLE MEMORIE INDUSTRIALI, MILANO", r: 0.8 }
];

// Esportazione per browser globale (funziona nativamente sia su http:// che su file:///)
const SOULSTICE_DATA = {
  TICKETS_URL,
  GATE_TICKETS_URL,
  MAKA_TICKETS_URL,
  SOUNDCLOUD_URL,
  SPOTIFY_URL,
  INSTAGRAM_URL,
  CONTACT_EMAIL,
  EVENTS_DATA,
  NEXT,
  EVENTS,
  EPS,
  ARTISTS,
  GALLERY,
  parseEventDate,
  partitionEvents
};

if (typeof window !== 'undefined') {
  window.SOULSTICE_DATA = SOULSTICE_DATA;
  window.EVENTS_DATA = EVENTS_DATA;
  window.NEXT = NEXT;
  window.EVENTS = EVENTS;
  window.EPS = EPS;
  window.ARTISTS = ARTISTS;
  window.GALLERY = GALLERY;
  window.TICKETS_URL = TICKETS_URL;
  window.GATE_TICKETS_URL = GATE_TICKETS_URL;
  window.MAKA_TICKETS_URL = MAKA_TICKETS_URL;
  window.SOUNDCLOUD_URL = SOUNDCLOUD_URL;
  window.SPOTIFY_URL = SPOTIFY_URL;
  window.parseEventDate = parseEventDate;
  window.partitionEvents = partitionEvents;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SOULSTICE_DATA;
}
