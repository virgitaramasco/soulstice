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
    v: "GATE MILANO",
    on: false,
    img: "assets/img/events/639281115475728058.jpeg",
    url: GATE_TICKETS_URL
  },
  {
    date: "2026-11-13",
    d: "13 NOV",
    s: "13 NOV 2026",
    t: "SOULSTICE — ROI PEREZ, LEMME, NIIO",
    v: "OFFICINA MILANO",
    on: false,
    img: "assets/img/events/flyer-13-11.jpg",
    url: "https://xceed.me/en/milano/event/soulstice-at-officina-milano-1/250657/channel/soulstice-1"
  },
  {
    date: "2026-11-05",
    d: "05 NOV",
    s: "05 NOV 2026",
    t: "SOULSTICE x J’ADORE NAPOLI",
    v: "THE SANCTUARY MILAN",
    on: false,
    img: "assets/img/events/jadore-souls.png",
    url: "https://link.dice.fm/IepiVZ5eP7b?sharer_id=6377b3087119360001148573"
  },
  {
    date: "2026-10-31",
    s: "31 OCT 2026",
    t: "SOULSTICE — ISAAC CARTER & MATTIAS CLAY",
    v: "OFFICINA MILANO",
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
    v: "OFFICINA MILANO",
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
    v: "PIANI DI BOBBIO (LC)",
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
    v: "THE SANCTUARY, ROME",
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
