/**
 * Soulstice - Main JavaScript Application
 * Swiss International Design / Dekmantel style
 */

(function () {
  'use strict';

  // Carica i dati da window.SOULSTICE_DATA (o variabili globali)
  const data = window.SOULSTICE_DATA || window;
  let TICKETS_URL = data.TICKETS_URL || '';
  const SOUNDCLOUD_URL = data.SOUNDCLOUD_URL || '';
  let NEXT = data.NEXT || [];
  let EVENTS = data.EVENTS || [];
  const EPS = data.EPS || [];
  const ARTISTS = data.ARTISTS || [];
  const GALLERY = data.GALLERY || [];

  // Partizionamento automatico in tempo reale (passati vs futuri)
  if (typeof data.partitionEvents === 'function' && Array.isArray(data.EVENTS_DATA)) {
    const partitioned = data.partitionEvents(data.EVENTS_DATA);
    NEXT = partitioned.next;
    EVENTS = partitioned.past;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroVideo();
    initHeaderScroll();
    initTicketsButton();
    initMobileMenu();
    renderNextEvents();
    renderPastEvents();
    renderPodcasts();
    renderGallery();
    renderArtists();
    initEventDialog();
    initGalleryLightbox();
    initArtistDialog();
    initNewsletter();
    initScrollAnimations();
    initLoader();
  });

  /* ==========================================================================
     0. HERO RESPONSIVE VIDEO
     ========================================================================== */

  function initHeroVideo() {
    const desktopVideo = document.querySelector('.hero-video-desktop');
    const mobileVideo = document.querySelector('.hero-video-mobile');
    if (!desktopVideo && !mobileVideo) return;

    function handleVideoPlayback() {
      const isMobile = window.innerWidth <= 768;
      const activeVideo = isMobile ? mobileVideo : desktopVideo;
      const inactiveVideo = isMobile ? desktopVideo : mobileVideo;

      if (inactiveVideo) {
        inactiveVideo.pause();
      }
      if (activeVideo) {
        const playPromise = activeVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            activeVideo.muted = true;
            activeVideo.play().catch(() => {});
          });
        }
      }
    }

    handleVideoPlayback();
    window.addEventListener('resize', handleVideoPlayback, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (desktopVideo) desktopVideo.pause();
        if (mobileVideo) mobileVideo.pause();
      } else {
        handleVideoPlayback();
      }
    });
  }

  /* ==========================================================================
     1. TICKETS & HEADER NAVIGATION
     ========================================================================== */

  function initTicketsButton() {
    const buyTicketsBtn = document.getElementById('buy-tickets-btn');
    if (buyTicketsBtn) {
      // Biglietteria dinamica: punta al primo evento futuro con biglietti attivi, oppure a TICKETS_URL
      const activeUpcoming = NEXT.find(e => e.on !== false && e.url);
      const targetUrl = activeUpcoming ? activeUpcoming.url : (TICKETS_URL && TICKETS_URL.startsWith('http') ? TICKETS_URL : '#next');
      if (targetUrl.startsWith('http')) {
        buyTicketsBtn.href = targetUrl;
        buyTicketsBtn.target = '_blank';
        buyTicketsBtn.rel = 'noopener noreferrer';
      } else {
        buyTicketsBtn.href = targetUrl;
      }
    }

    const scChannelLink = document.getElementById('sc-channel-link');
    if (scChannelLink) {
      scChannelLink.href = SOUNDCLOUD_URL || '#';
    }

    // Collegamento link dinamici del footer
    const igLink = document.getElementById('footer-instagram');
    if (igLink && INSTAGRAM_URL) {
      igLink.href = INSTAGRAM_URL;
    }
    const scFooterLink = document.getElementById('footer-soundcloud');
    if (scFooterLink && SOUNDCLOUD_URL) {
      scFooterLink.href = SOUNDCLOUD_URL;
    }
    const spFooterLink = document.getElementById('footer-spotify');
    if (spFooterLink && SPOTIFY_URL) {
      spFooterLink.href = SPOTIFY_URL;
    }
    const emailFooterLink = document.getElementById('footer-email');
    if (emailFooterLink && CONTACT_EMAIL) {
      emailFooterLink.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      const isScrolled = window.scrollY > 30;
      header.classList.toggle('is-scrolled', isScrolled);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('main-nav');
    const header = document.querySelector('.site-header');

    if (!burgerBtn || !navMenu) return;

    burgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      if (header) {
        header.classList.toggle('has-menu-open', isOpen);
      }
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Chiudi menu al click su un link
    navMenu.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        navMenu.classList.remove('is-open');
        if (header) header.classList.remove('has-menu-open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Chiudi menu con tasto Esc
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        if (header) header.classList.remove('has-menu-open');
        burgerBtn.setAttribute('aria-expanded', 'false');
        burgerBtn.focus();
      }
    });
  }

  /* ==========================================================================
     2. NEXT EVENTS SECTION (4:5 Card Grid)
     ========================================================================== */

  function renderNextEvents() {
    const container = document.getElementById('next-grid');
    if (!container) return;

    if (NEXT.length === 0) {
      container.innerHTML = `
        <div class="events-empty-state" style="grid-column: 1 / -1; padding: 48px 0; color: #888; font-family: var(--font-mono, monospace); font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase;">
          NEW DATES ANNOUNCING SOON — STAY TUNED
        </div>
      `;
      return;
    }

    container.innerHTML = NEXT.map((item, index) => {
      const isSoldOut = !item.on;
      const mediaHtml = item.img
        ? `<img src="${item.img}" alt="${escapeHtml(item.t)}" class="card-media" loading="lazy">`
        : `<div class="card-placeholder-box">SOULSTICE • ${escapeHtml(item.d)}</div>`;

      const soldOutBadge = isSoldOut
        ? `<span class="badge-sold-out" aria-label="Status: Sold Out">SOLD OUT</span>`
        : '';

      return `
        <button type="button" class="card" data-event-type="next" data-index="${index}" aria-label="Open event details: ${escapeHtml(item.t)}">
          ${mediaHtml}
          ${soldOutBadge}
          <div class="card-caption">
            <div class="card-date">${escapeHtml(item.d)}</div>
            <div class="card-title">${escapeHtml(item.t)}</div>
            <div class="card-location">${escapeHtml(item.v)}</div>
          </div>
        </button>
      `;
    }).join('');
  }

  /* ==========================================================================
     3. EVENTS ARCHIVE SECTION (4:5 Cards + View More)
     ========================================================================== */

  function renderPastEvents() {
    const container = document.getElementById('events-grid');
    const moreBtn = document.getElementById('events-toggle-btn');
    if (!container) return;

    container.innerHTML = EVENTS.map((item, index) => {
      const isHidden = index >= 4;
      const mediaHtml = item.img
        ? `<img src="${item.img}" alt="${escapeHtml(item.t)}" class="card-media" loading="lazy">`
        : `<div class="card-placeholder-box">ARCHIVE • ${escapeHtml(item.s)}</div>`;

      return `
        <button type="button" class="card${isHidden ? ' is-hidden' : ''}" data-event-type="past" data-index="${index}" aria-label="Open event details: ${escapeHtml(item.t)}">
          ${mediaHtml}
          <div class="card-caption">
            <div class="card-date">${escapeHtml(item.s)}</div>
            <div class="card-title">${escapeHtml(item.t)}</div>
            <div class="card-location">${escapeHtml(item.v || 'MILANO')}</div>
          </div>
        </button>
      `;
    }).join('');

    if (moreBtn) {
      if (EVENTS.length <= 4) {
        moreBtn.style.display = 'none';
      } else {
        moreBtn.addEventListener('click', () => {
          const isExpanded = container.classList.toggle('is-expanded');
          moreBtn.textContent = isExpanded ? 'VIEW LESS' : 'VIEW MORE';
          moreBtn.setAttribute('aria-expanded', String(isExpanded));
          if (isExpanded) {
            container.querySelectorAll('.card').forEach((c) => {
              c.classList.add('is-revealed');
            });
          }
        });
      }
    }
  }

  /* ==========================================================================
     4. PODCAST SECTION (List of Episodes)
     ========================================================================== */

  function renderPodcasts() {
    const container = document.getElementById('podcast-list');
    if (!container) return;

    container.innerHTML = EPS.map((ep, index) => {
      const trackUrl = ep.u || SOUNDCLOUD_URL || '#';
      const initialThumb = ep.img
        ? `<img src="${ep.img}" alt="Cover ${escapeHtml(ep.t)}" loading="lazy">`
        : `<div class="podcast-thumb-placeholder">EP ${escapeHtml(ep.n)}</div>`;

      return `
        <a class="podcast-row" href="${trackUrl}" target="_blank" rel="noopener noreferrer" data-index="${index}" aria-label="Listen to Episode ${escapeHtml(ep.n)}: ${escapeHtml(ep.t)} on SoundCloud">
          <div class="podcast-thumb" id="podcast-thumb-${index}">
            ${initialThumb}
          </div>
          <div class="podcast-info">
            <div class="podcast-title">${escapeHtml(ep.t)}</div>
            <div class="podcast-meta">EPISODE ${escapeHtml(ep.n)}, ${escapeHtml(ep.a)}</div>
          </div>
          <div class="podcast-duration">${escapeHtml(ep.l)}</div>
          <div class="podcast-play" aria-hidden="true">
            <span class="podcast-play-icon"></span>
          </div>
        </a>
      `;
    }).join('');

    // Fetch copertine da SoundCloud oEmbed se non è definita un'immagine esplicita
    EPS.forEach((ep, index) => {
      if (ep.img) return; // Immagine già presente
      if (!ep.u) return; // Nessun URL traccia

      const thumbContainer = document.getElementById(`podcast-thumb-${index}`);
      if (!thumbContainer) return;

      const oembedUrl = `https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(ep.u)}`;

      fetch(oembedUrl)
        .then((res) => {
          if (!res.ok) throw new Error('SoundCloud oEmbed request failed');
          return res.json();
        })
        .then((data) => {
          if (data && data.thumbnail_url) {
            const img = new Image();
            img.src = data.thumbnail_url;
            img.alt = `Cover ${ep.t}`;
            img.loading = 'lazy';
            img.onload = () => {
              thumbContainer.innerHTML = '';
              thumbContainer.appendChild(img);
            };
          }
        })
        .catch(() => {
          // Fallback silenzioso sul riquadro grigio segnaposto
        });
    });
  }

  /* ==========================================================================
     4B. GALLERY SECTION (Full-Bleed Horizontal Scroll + See More Grid)
     ========================================================================== */

  let galleryJustDragged = false;

  function renderGallery() {
    const section = document.getElementById('gallery');
    const track = document.getElementById('gallery-track');
    const toggleBtn = document.getElementById('gallery-toggle-btn');
    const countEl = document.getElementById('gallery-count');
    const prevBtn = document.getElementById('gallery-scroll-prev');
    const nextBtn = document.getElementById('gallery-scroll-next');

    if (!section || !track || GALLERY.length === 0) return;

    const INITIAL_STRIP_COUNT = 24;
    let extraRendered = false;

    if (countEl) {
      countEl.textContent = `${GALLERY.length} PHOTOS`;
    }

    function buildItemsMarkup(startIndex, endIndex, isExtra) {
      const slice = GALLERY.slice(startIndex, endIndex);
      return slice.map((item, offset) => {
        const index = startIndex + offset;
        const extraClass = isExtra ? ' is-gallery-extra' : '';
        const loadingAttr = index < 6 ? 'eager' : 'lazy';
        const ratio = item.r || 0.75;
        return `
          <button type="button" class="gallery-item${extraClass}" data-index="${index}" style="--ratio:${ratio}" aria-label="Open photo ${index + 1} of ${GALLERY.length}: ${escapeHtml(item.v)}">
            <img src="${item.t}" alt="Soulstice — ${escapeHtml(item.v)}" loading="${loadingAttr}" decoding="async">
          </button>
        `;
      }).join('');
    }

    // Render iniziale leggero per lo scroll orizzontale
    track.innerHTML = buildItemsMarkup(0, Math.min(INITIAL_STRIP_COUNT, GALLERY.length), false);

    // Controlli freccia desktop per scroll orizzontale
    function updateScrollButtons() {
      if (!prevBtn || !nextBtn) return;
      const isExpanded = track.classList.contains('is-expanded');
      if (isExpanded) return;
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        const step = Math.max(300, Math.round(track.clientWidth * 0.75));
        track.scrollBy({ left: -step, behavior: 'smooth' });
      });

      nextBtn.addEventListener('click', () => {
        const step = Math.max(300, Math.round(track.clientWidth * 0.75));
        track.scrollBy({ left: step, behavior: 'smooth' });
      });

      track.addEventListener('scroll', updateScrollButtons, { passive: true });
      window.addEventListener('resize', updateScrollButtons, { passive: true });
      requestAnimationFrame(updateScrollButtons);
    }

    // Drag-to-scroll fluido su desktop (senza interferire con il click per il lightbox)
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    track.addEventListener('mousedown', (e) => {
      if (track.classList.contains('is-expanded') || e.button !== 0) return;
      isPointerDown = true;
      galleryJustDragged = false;
      startX = e.pageX;
      startScrollLeft = track.scrollLeft;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isPointerDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) {
        galleryJustDragged = true;
        track.classList.add('is-dragging');
        track.scrollLeft = startScrollLeft - dx;
      }
    });

    window.addEventListener('mouseup', () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      track.classList.remove('is-dragging');
      if (galleryJustDragged) {
        setTimeout(() => {
          galleryJustDragged = false;
        }, 80);
      }
    });

    // Pulsante SEE MORE / SEE LESS per visualizzare tutte le immagini disponibili
    if (toggleBtn) {
      if (GALLERY.length <= 4) {
        toggleBtn.style.display = 'none';
      } else {
        toggleBtn.addEventListener('click', () => {
          const willExpand = !track.classList.contains('is-expanded');

          if (willExpand && !extraRendered && GALLERY.length > INITIAL_STRIP_COUNT) {
            track.insertAdjacentHTML(
              'beforeend',
              buildItemsMarkup(INITIAL_STRIP_COUNT, GALLERY.length, true)
            );
            extraRendered = true;
          }

          track.classList.toggle('is-expanded', willExpand);
          section.classList.toggle('is-expanded', willExpand);
          toggleBtn.textContent = willExpand ? 'SEE LESS' : 'SEE MORE';
          toggleBtn.setAttribute('aria-expanded', String(willExpand));

          if (!willExpand) {
            track.scrollLeft = 0;
            requestAnimationFrame(updateScrollButtons);
            const rect = section.getBoundingClientRect();
            if (rect.top < 0) {
              section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
        });
      }
    }
  }

  /* ==========================================================================
     4C. GALLERY FULLSCREEN LIGHTBOX (Navigation, Keyboard & Touch Swipe)
     ========================================================================== */

  function initGalleryLightbox() {
    const dialog = document.getElementById('gallery-lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const imgEl = document.getElementById('lightbox-img');
    const loaderEl = document.getElementById('lightbox-loader');
    const counterEl = document.getElementById('lightbox-counter');
    const venueEl = document.getElementById('lightbox-venue');
    const stageEl = document.getElementById('lightbox-stage');
    const imgWrapEl = document.getElementById('lightbox-img-wrap');
    const track = document.getElementById('gallery-track');

    if (!dialog || !closeBtn || !imgEl || GALLERY.length === 0) return;

    let currentIndex = 0;
    let loadToken = 0;

    function padIndex(n) {
      const digits = String(GALLERY.length).length;
      return String(n).padStart(digits, '0');
    }

    function preloadAdjacent(index) {
      const total = GALLERY.length;
      if (total <= 1) return;
      const nextItem = GALLERY[(index + 1) % total];
      const prevItem = GALLERY[(index - 1 + total) % total];
      if (nextItem && nextItem.f) {
        const preNext = new Image();
        preNext.src = nextItem.f;
      }
      if (prevItem && prevItem.f) {
        const prePrev = new Image();
        prePrev.src = prevItem.f;
      }
    }

    function showPhoto(index) {
      const total = GALLERY.length;
      currentIndex = ((index % total) + total) % total;
      const item = GALLERY[currentIndex];
      if (!item) return;

      if (counterEl) {
        counterEl.textContent = `${padIndex(currentIndex + 1)} / ${padIndex(total)}`;
      }
      if (venueEl) {
        venueEl.textContent = item.v || '';
      }

      const token = ++loadToken;
      imgEl.classList.add('is-loading');
      if (loaderEl) loaderEl.classList.add('is-active');

      const loaderImg = new Image();
      loaderImg.onload = () => {
        if (token !== loadToken) return;
        imgEl.src = item.f;
        imgEl.alt = `Soulstice — ${item.v || 'Gallery'} (${currentIndex + 1}/${total})`;
        imgEl.classList.remove('is-loading');
        if (loaderEl) loaderEl.classList.remove('is-active');
      };
      loaderImg.onerror = () => {
        if (token !== loadToken) return;
        imgEl.src = item.t;
        imgEl.classList.remove('is-loading');
        if (loaderEl) loaderEl.classList.remove('is-active');
      };
      loaderImg.src = item.f;

      preloadAdjacent(currentIndex);
    }

    function openLightbox(index) {
      document.body.style.overflow = 'hidden';
      if (!dialog.open) {
        dialog.showModal();
      }
      showPhoto(index);
    }

    function closeLightbox() {
      if (dialog.open) {
        dialog.close();
      }
    }

    // Click su una foto della gallery
    if (track) {
      track.addEventListener('click', (e) => {
        if (galleryJustDragged) return;
        const itemBtn = e.target.closest('.gallery-item');
        if (itemBtn && itemBtn.dataset.index !== undefined) {
          openLightbox(parseInt(itemBtn.dataset.index, 10));
        }
      });
    }

    // Navigazione con pulsanti
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPhoto(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPhoto(currentIndex + 1);
      });
    }

    closeBtn.addEventListener('click', closeLightbox);

    // Chiusura cliccando sullo sfondo nero attorno alla foto
    if (stageEl) {
      stageEl.addEventListener('click', (e) => {
        if (e.target === stageEl || e.target === imgWrapEl) {
          closeLightbox();
        }
      });
    }

    // Navigazione tastiera (Frecce + Esc nativo)
    dialog.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showPhoto(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPhoto(currentIndex - 1);
      }
    });

    // Swipe touch mobile
    let touchStartX = 0;
    let touchStartY = 0;

    if (stageEl) {
      stageEl.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      stageEl.addEventListener('touchend', (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          if (dx < 0) showPhoto(currentIndex + 1);
          else showPhoto(currentIndex - 1);
        }
      }, { passive: true });
    }

    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
    });
  }

  /* ==========================================================================
     5. SOUL ARTISTS SECTION (4:5 Cards, Solo Nome, Video Hover/Touch)
     ========================================================================== */

  function renderArtists() {
    const container = document.getElementById('artists-grid');
    if (!container) return;

    container.innerHTML = ARTISTS.map((artist, index) => {
      let mediaHtml = '';

      if (artist.v) {
        // Se l'artista ha un video, mostra il primo fotogramma e anteprima muta in loop
        mediaHtml = `
          <video muted loop playsinline preload="metadata" src="${artist.v}#t=0.001" aria-hidden="true"></video>
          <span class="artist-card-play-tag" aria-hidden="true"></span>
        `;
      } else if (artist.p) {
        mediaHtml = `<img src="${artist.p}" alt="${escapeHtml(artist.n)}" class="card-media" loading="lazy">`;
      } else {
        mediaHtml = `<div class="card-placeholder-box card-placeholder-plain"></div>`;
      }

      return `
        <button type="button" class="card-artist" data-index="${index}" aria-label="Open artist profile: ${escapeHtml(artist.n)}">
          ${mediaHtml}
          <div class="card-artist-caption">
            <h3 class="card-artist-name">${escapeHtml(artist.n)}</h3>
          </div>
        </button>
      `;
    }).join('');

    // Gestione anteprime video: Hover su Desktop, IntersectionObserver su Touch
    initArtistVideoPreviews();
  }

  function initArtistVideoPreviews() {
    const isTouch = window.matchMedia('(hover: none)').matches;
    const artistCards = document.querySelectorAll('.card-artist');

    if (!isTouch) {
      // Desktop: riproduzione muta in loop all'hover
      artistCards.forEach((card) => {
        const video = card.querySelector('video');
        if (!video) return;

        card.addEventListener('mouseenter', () => {
          video.play().catch(() => {});
        });

        card.addEventListener('mouseleave', () => {
          video.pause();
        });
      });
    } else if ('IntersectionObserver' in window) {
      // Mobile / Touch: parte quando la card è visibile per almeno il 60%
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target.querySelector('video');
            if (!video) return;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.6 }
      );

      artistCards.forEach((card) => {
        if (card.querySelector('video')) {
          observer.observe(card);
        }
      });
    }
  }

  /* ==========================================================================
     6. EVENT DIALOG (Next & Past Events)
     ========================================================================== */

  function initEventDialog() {
    const dialog = document.getElementById('event-dialog');
    const closeBtn = document.getElementById('event-dialog-close');
    const imgContainer = document.getElementById('event-dialog-img');
    const titleEl = document.getElementById('event-dialog-title');
    const metaEl = document.getElementById('event-dialog-meta');
    const actionsEl = document.getElementById('event-dialog-actions');

    if (!dialog || !closeBtn) return;

    function openModal(eventData) {
      if (!eventData) return;

      if (eventData.img) {
        imgContainer.innerHTML = `<img src="${eventData.img}" alt="${escapeHtml(eventData.t)}">`;
      } else {
        imgContainer.innerHTML = `<div class="card-placeholder-box" style="font-size:16px;">SOULSTICE • ${escapeHtml(eventData.d || eventData.s)}</div>`;
      }

      titleEl.textContent = eventData.t;

      const dateStr = eventData.s || eventData.d || '';
      const locStr = eventData.v ? `• ${eventData.v}` : '';
      metaEl.textContent = `${dateStr} ${locStr}`.trim();

      if (actionsEl) {
        if (eventData.url) {
          const actionText = eventData.on ? 'INFO & TICKETS ↗' : 'EVENT INFO ↗';
          actionsEl.innerHTML = `<a href="${escapeHtml(eventData.url)}" target="_blank" rel="noopener noreferrer" class="btn-event-link">${actionText}</a>`;
          actionsEl.style.display = 'block';
        } else {
          actionsEl.innerHTML = '';
          actionsEl.style.display = 'none';
        }
      }

      dialog.showModal();
    }

    function closeModal() {
      dialog.close();
    }

    // Listener card Next Events
    const nextGrid = document.getElementById('next-grid');
    if (nextGrid) {
      nextGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (card && card.dataset.index !== undefined) {
          openModal(NEXT[card.dataset.index]);
        }
      });
    }

    // Listener card Past Events
    const eventsGrid = document.getElementById('events-grid');
    if (eventsGrid) {
      eventsGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (card && card.dataset.index !== undefined) {
          openModal(EVENTS[card.dataset.index]);
        }
      });
    }

    // Chiusura con ×
    closeBtn.addEventListener('click', closeModal);

    // Chiusura cliccando all'esterno sul backdrop
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.bottom &&
        rect.left <= e.clientX &&
        e.clientX <= rect.right
      );
      if (!isInDialog) {
        closeModal();
      }
    });
  }

  /* ==========================================================================
     7. ARTIST RADAR DIALOG (Dekmantel Inspired)
     ========================================================================== */

  function initArtistDialog() {
    const dialog = document.getElementById('artist-dialog');
    const closeBtn = document.getElementById('artist-dialog-close');
    const nameEl = document.getElementById('artist-radar-name');
    const bioEl = document.getElementById('artist-radar-bio');
    const photoContainer = document.getElementById('artist-radar-photo');
    const videoEl = document.getElementById('artist-radar-video');
    const playBtn = document.getElementById('artist-radar-play');
    const bufferingLoader = document.getElementById('artist-video-loader');
    const noVideoNotice = document.getElementById('artist-radar-no-video');
    const latestEl = document.getElementById('artist-radar-latest');

    if (!dialog || !closeBtn) return;

    function openArtist(artist) {
      if (!artist) return;

      nameEl.textContent = artist.n;
      bioEl.textContent = artist.b || 'Information coming soon.';
      latestEl.textContent = artist.ev || 'LATEST PERFORMANCE: SOULSTICE MILANO';

      // Gestione Foto dettaglio (portrait max 300px; su mobile 50% max 200px)
      if (artist.p) {
        photoContainer.innerHTML = `<img src="${artist.p}" alt="Portrait of ${escapeHtml(artist.n)}">`;
      } else {
        photoContainer.innerHTML = `<div class="card-placeholder-box">PHOTO ARCHIVE<br>${escapeHtml(artist.n)}</div>`;
      }

      // Reset video player
      videoEl.pause();
      videoEl.controls = false;
      bufferingLoader.classList.remove('is-active');

      if (artist.v) {
        videoEl.src = artist.v;
        videoEl.style.display = 'block';
        noVideoNotice.style.display = 'none';
        playBtn.style.display = 'flex';
      } else {
        videoEl.removeAttribute('src');
        videoEl.style.display = 'none';
        noVideoNotice.style.display = 'flex';
        playBtn.style.display = 'none';
      }

      dialog.showModal();
    }

    function closeArtist() {
      videoEl.pause();
      dialog.close();
    }

    // Click su card artista
    const artistsGrid = document.getElementById('artists-grid');
    if (artistsGrid) {
      artistsGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.card-artist');
        if (card && card.dataset.index !== undefined) {
          openArtist(ARTISTS[card.dataset.index]);
        }
      });
    }

    // Primo play video: attiva controlli nativi e avvia riproduzione
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        videoEl.controls = true;
        playBtn.style.display = 'none';
        bufferingLoader.classList.add('is-active');
        videoEl.play().catch(() => {});
      });
    }

    // Eventi video per il buffering loader (stesso logo del preloader)
    if (videoEl) {
      videoEl.addEventListener('waiting', () => {
        bufferingLoader.classList.add('is-active');
      });

      ['playing', 'pause', 'canplay', 'error'].forEach((eventName) => {
        videoEl.addEventListener(eventName, () => {
          bufferingLoader.classList.remove('is-active');
        });
      });
    }

    // Chiusura con ×
    closeBtn.addEventListener('click', closeArtist);

    // Chiusura con click esterno
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        closeArtist();
      }
    });

    // Chiusura con ESC (evento close nativo)
    dialog.addEventListener('close', () => {
      videoEl.pause();
    });
  }

  /* ==========================================================================
     8. FULL SCREEN LOADER
     ========================================================================== */

  function initLoader() {
    const loader = document.getElementById('app-loader');
    if (!loader) return;

    function hideLoader() {
      loader.classList.add('is-hidden');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }

    // Scompare dopo l'evento load della pagina con dissolvenza fluida
    window.addEventListener('load', () => {
      setTimeout(hideLoader, 600);
    });

    // Fallback di sicurezza: massimo 3 secondi
    setTimeout(hideLoader, 3000);
  }

  /* ==========================================================================
     9. FOOTER NEWSLETTER
     ========================================================================== */

  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const feedback = document.getElementById('newsletter-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email || !email.includes('@') || !email.includes('.')) {
        feedback.style.color = '#ff4444';
        feedback.textContent = 'PLEASE ENTER A VALID EMAIL ADDRESS.';
        return;
      }

      feedback.style.color = '#ffffff';
      feedback.textContent = 'THANK YOU FOR SUBSCRIBING. WELCOME TO SOULSTICE.';
      form.reset();
    });
  }

  /* ==========================================================================
     10. SCROLL REVEAL ANIMATIONS
     ========================================================================== */

  function initScrollAnimations() {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selector = '.section-header, .card, .card-artist, .podcast-row, .btn-more';
    const elements = document.querySelectorAll(selector);

    if (isReduced || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    elements.forEach(el => el.classList.add('scroll-reveal'));

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px 40px 0px',
      threshold: 0.05
    });

    elements.forEach(el => observer.observe(el));
  }

  /* ==========================================================================
     UTILITIES
     ========================================================================== */

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
