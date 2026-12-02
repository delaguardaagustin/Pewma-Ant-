/* ============================================
   Festival Pewma Antü — Lógica principal
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initMobileMenu();
  initDropdowns();
  initSmoothScroll();
  initHeroCarousel();
  initCountdown();
  initScrollReveal();
  initBackToTop();
  initParticipantsMap();
  initChileRouteMap();
  initReviewForm();
  initBackgroundMusic();
  initNewsModal();
  initCounters();
  initVisitCounter();
  initI18n();
});

/* ---------- Contador real de visitas ----------
   Sitio estático (GitHub Pages) sin backend: usamos Abacus (gratuito, sin
   registro) para llevar un conteo global real. Cada carga suma 1 al total y
   muestra el número actualizado, así que refleja las visitas reales de todo
   el mundo y sube en vivo. Si el servicio falla, se conserva el último valor
   conocido guardado en el navegador.
   Ojo: antes se usaba CounterAPI v1, que el proveedor dio de baja (HTTP 410)
   y dejó el contador congelado. */
function initVisitCounter() {
  const cont = document.getElementById("visitCounter");
  if (!cont) return;
  const digitos = cont.querySelectorAll("span");
  if (!digitos.length) return;

  const API = "https://abacus.jasoncameron.dev/hit/festivalpewmaantu.cl/visitas";
  const N = digitos.length;

  const pintar = (n) => {
    const s = String(n).padStart(N, "0").slice(-N);
    digitos.forEach((d, i) => { d.textContent = s[i]; });
  };

  // Mostrar de inmediato el último valor conocido para que nunca se vea "raro".
  const guardado = localStorage.getItem("pewmaVisitas");
  if (guardado) pintar(guardado);

  fetch(API)
    .then((r) => r.json())
    .then((d) => {
      const n = d && (d.count != null ? d.count : d.value);
      if (n == null) return;
      localStorage.setItem("pewmaVisitas", n);
      pintar(n);
    })
    .catch(() => { /* si falla, se conserva el valor ya mostrado */ });
}

/* ---------- Contadores animados de estadísticas ---------- */
function initCounters() {
  const nums = document.querySelectorAll(".stat__num[data-count]");
  if (!nums.length) return;

  const animar = (el) => {
    const objetivo = Number(el.dataset.count);
    const prefijo = el.dataset.prefix || "";
    const pasos = 45;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      const p = i / pasos;
      const val = Math.floor((1 - Math.pow(1 - p, 3)) * objetivo); // easing out
      el.textContent = prefijo + val.toLocaleString("es-CL");
      if (i >= pasos) {
        clearInterval(timer);
        el.textContent = prefijo + objetivo.toLocaleString("es-CL");
      }
    }, 1400 / pasos);
  };

  if (!("IntersectionObserver" in window)) { nums.forEach(animar); return; }

  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { animar(e.target); o.unobserve(e.target); }
    });
  }, { threshold: 0.4 });

  nums.forEach((n) => obs.observe(n));
}

/* ---------- Traducción español / inglés ---------- */
function initI18n() {
  const botones = document.querySelectorAll(".lang-switch__btn");
  if (!botones.length) return;

  // Diccionario español -> inglés del contenido principal.
  const EN = {
    // Navegación
    "Inicio": "Home",
    "El Festival": "The Festival",
    "Sobre el festival": "About the festival",
    "Palabras del director": "Director's Words",
    "Nuestro equipo": "Our Team",
    "Países participantes": "Participating Countries",
    "El himno": "The Anthem",
    "Programación": "Schedule",
    "Próxima programación": "Upcoming Schedule",
    "Calendario completo": "Full calendar",
    "Agrupaciones": "Groups",
    "Galería": "Gallery",
    "Fotos": "Photos",
    "Videos": "Videos",
    "Noticias": "News",
    "Transmisión en vivo": "Live stream",
    "Contacto": "Contact",
    // Hero
    "Festival Nacional e Internacional de Folklore": "National and International Folklore Festival",
    "Un espacio de encuentro, intercambio cultural y celebración de nuestras raíces a través de la música, la danza y la tradición de los pueblos.": "A place for gathering, cultural exchange and celebration of our roots through the music, dance and traditions of our peoples.",
    "Conoce más": "Learn more",
    "Ver video": "Watch video",
    // Tarjeta de edición
    "Próxima edición": "Next edition",
    "14 al 26 de enero": "January 14 to 26",
    "Regiones Metropolitana, O'Higgins, Maule y Valparaíso": "Metropolitana, O'Higgins, Maule and Valparaíso regions",
    "Días": "Days", "Horas": "Hours", "Min": "Min", "Seg": "Sec",
    // Accesos rápidos
    "Postula tu agrupación y sé parte del festival": "Apply with your group and be part of the festival",
    "Revisa fechas, horarios y actividades del festival": "Check the festival's dates, times and activities",
    "Disfruta del festival desde cualquier lugar": "Enjoy the festival from anywhere",
    "Fotos y videos de versiones anteriores": "Photos and videos from previous editions",
    // Sobre el festival
    "Encuentro de las Estrellas": "Gathering of the Stars",
    "El Festival Pewma Antü nació en Chile con el propósito de ser un puente vivo entre las culturas del mundo a través de la música y la danza tradicional. Diseñado como una experiencia itinerante, este encuentro lleva color, ritmo y espectáculos de primer nivel directo al corazón de las comunidades locales, transformando plazas y teatros en escenarios de hermandad.": "The Pewma Antü Festival was born in Chile with the purpose of being a living bridge between the world's cultures through traditional music and dance. Designed as a traveling experience, this gathering brings color, rhythm and top-level shows straight to the heart of local communities, turning squares and theaters into stages of fellowship.",
    "Con los años, el festival se convirtió en un verdadero hogar anual. Inspirados por el espíritu de nuestro himno de Jeremy Armijo, cada edición abrimos las puertas para decir: ¡Bienvenidos, viajeros de corazón! Aquí no hay fronteras ni competencias, solo una gran familia global que se reúne para compartir las risas tras bambalinas, la magia de las raíces y el brillo de cada tradición.": "Over the years, the festival became a true annual home. Inspired by the spirit of our anthem by Jeremy Armijo, each edition we open our doors to say: Welcome, travelers of the heart! Here there are no borders or competitions, only one big global family that gathers to share the laughter backstage, the magic of our roots and the shine of every tradition.",
    // Himno
    "Nuestro himno": "Our anthem",
    "Himno Pewma Antü": "Pewma Antü Anthem",
    "Compuesto por Jeremy Armijo": "Composed by Jeremy Armijo",
    "🎧 Escúchanos en Spotify": "🎧 Listen to us on Spotify",
    // Palabras del director
    "Para Jeremy Armijo, fundador y director del Festival Pewma Antü — Encuentro de las Estrellas, la cultura es un puente que une a las personas más allá de las fronteras. Su visión nace del profundo convencimiento de que el folclore es una herramienta para fortalecer la identidad, promover el respeto por la diversidad y crear espacios de encuentro entre los pueblos.": "For Jeremy Armijo, founder and director of the Pewma Antü Festival — Gathering of the Stars, culture is a bridge that unites people beyond borders. His vision is born from the deep conviction that folklore is a tool to strengthen identity, promote respect for diversity and create spaces of encounter between peoples.",
    "Bajo este propósito, el Festival Pewma Antü se ha consolidado como un escenario de intercambio cultural donde artistas, delegaciones y comunidades de Chile y el mundo comparten sus tradiciones, historias y expresiones artísticas. Más que un evento, representa un movimiento que impulsa la formación, la integración y el desarrollo cultural, acercando el arte a todos los territorios y fomentando el diálogo intercultural.": "With this purpose, the Pewma Antü Festival has established itself as a stage for cultural exchange where artists, delegations and communities from Chile and the world share their traditions, stories and artistic expressions. More than an event, it represents a movement that drives training, integration and cultural development, bringing art to every territory and fostering intercultural dialogue.",
    "Nuestro sueño es que Pewma Antü continúe creciendo como un referente nacional e internacional, llevando el mensaje de que la cultura, cuando se comparte con respeto y pasión, tiene el poder de transformar comunidades y construir un futuro donde las tradiciones sigan vivas para las nuevas generaciones.": "Our dream is for Pewma Antü to keep growing as a national and international reference, carrying the message that culture, when shared with respect and passion, has the power to transform communities and build a future where traditions stay alive for new generations.",
    // Banda
    "Un encuentro de estrellas que une al mundo en Chile.": "A gathering of stars that unites the world in Chile.",
    "Vive una experiencia transformadora hecha de alegría, vivencias inolvidables y tradiciones vivas. Transformamos los territorios en escenarios de hermandad, donde la música y la danza tejen amistades sin fronteras y conectan el corazón de nuestras comunas con el patrimonio cultural del mundo.": "Live a transformative experience made of joy, unforgettable moments and living traditions. We turn territories into stages of fellowship, where music and dance weave friendships without borders and connect the heart of our towns with the world's cultural heritage.",
    // Video
    "Míranos en video": "Watch us",
    "Revive la energía, el color y la hermandad del Festival Pewma Antü.": "Relive the energy, color and fellowship of the Pewma Antü Festival.",
    "Ver más videos en nuestro canal de YouTube →": "See more videos on our YouTube channel →",
    // Mapas
    "Pasa el cursor —o toca en el móvil— sobre cada país para ver la agrupación y el año en que participó.": "Hover —or tap on mobile— over each country to see its group and the year it took part.",
    "La ruta del festival · Enero 2027": "The festival route · January 2027",
    "Diez fechas recorriendo las comunas de Chile. Pincha una parada para ver a su agrupación en Instagram.": "Ten dates across the communes of Chile. Tap a stop to see its group on Instagram.",
    // Galería
    "Momentos que reflejan la magia, el color y la hermandad del Festival Pewma Antü. Haz clic en una foto para verla en grande.": "Moments that reflect the magic, color and fellowship of the Pewma Antü Festival. Click a photo to view it larger.",
    // Campeones
    "🏆 Nuestros campeones": "🏆 Our champions",
    "Campeón Infantil": "Children's Champion",
    "Campeón Juvenil": "Youth Champion",
    "Campeón Adulto": "Adult Champion",
    "Campeón Senior": "Senior Champion",
    "1er Campeonato Abierto de Cueca Pewma Antü 2026": "1st Pewma Antü Open Cueca Championship 2026",
    "Un espacio para celebrar a los ganadores de nuestro primer campeonato de cueca, que serán parte de esta gran fiesta cultural.": "A space to celebrate the winners of our first cueca championship, who will be part of this great cultural celebration.",
    "Muy pronto publicaremos aquí las fotos de los campeones.": "We'll soon publish the champions' photos here.",
    // Noticias
    "Noticias destacadas": "Featured News",
    "Ver todas →": "See all →",
    "4º Encuentro Folklórico \"Encuentro de las Estrellas\"": "4th Folklore Gathering \"Gathering of the Stars\"",
    "3 de octubre": "October 3",
    "Este 3 de octubre celebraremos nuestro 4º encuentro folklórico en la comuna de La Cisterna.": "On October 3 we will hold our 4th folklore gathering in the commune of La Cisterna.",
    "1er Campeonato Abierto de Cueca Pewma Antü": "1st Pewma Antü Open Cueca Championship",
    "Abril": "April",
    "Realizamos el 1er campeonato abierto de cueca. Sus ganadores serán parte de esta fiesta cultural, junto a las agrupaciones nacionales e internacionales.": "We held our 1st open cueca championship. Its winners will be part of this cultural celebration, alongside the national and international groups.",
    "Nuevas comunas se suman al circuito 2027": "New towns join the 2027 circuit",
    "Con alegría damos la bienvenida a Rancagua, Romeral y Padre Hurtado, que se suman al circuito cultural del festival 2027.": "We happily welcome Rancagua, Romeral and Padre Hurtado, joining the festival's 2027 cultural circuit.",
    "Convocatoria abierta para agrupaciones 2028": "Applications open for 2028 groups",
    "Postulaciones abiertas": "Applications open",
    "Ya están abiertas las postulaciones para las agrupaciones de la edición 2028 del Festival Pewma Antü.": "Applications are now open for the groups of the 2028 edition of the Pewma Antü Festival.",
    "Postular →": "Apply →",
    "Ver programación completa": "See full schedule",
    "Ver calendario →": "See calendar →",
    "ENE": "JAN",
    // Instagram
    "Seguir en Instagram →": "Follow on Instagram →",
    "Ver más en Instagram": "See more on Instagram",
    // Reseñas
    "Comparte tu experiencia": "Share your experience",
    "¿Viviste el Festival Pewma Antü? Cuéntanos qué significó para ti. Tu reseña nos ayuda a seguir creciendo.": "Did you experience the Pewma Antü Festival? Tell us what it meant to you. Your review helps us keep growing.",
    "Enviar reseña": "Send review",
    // Colaboradores
    "Quienes hacen posible el festival": "Those who make the festival possible",
    "Nuestros colaboradores": "Our Collaborators",
    "Gracias por apoyar la cultura y el folklore, y hacer posible cada edición del Festival Pewma Antü.": "Thank you for supporting culture and folklore, and making every edition of the Pewma Antü Festival possible.",
    // Equipo
    "Las personas que hacen posible el Festival Pewma Antü.": "The people who make the Pewma Antü Festival possible.",
    // Footer
    "— Encuentro de las Estrellas —": "— Gathering of the Stars —",
    "© 2026 Festival Pewma Antü. Todos los derechos reservados.": "© 2026 Pewma Antü Festival. All rights reserved.",
    "Términos y Condiciones": "Terms and Conditions",
    "Política de Privacidad": "Privacy Policy",
    "Síguenos": "Follow us",
    "Contador de visitas": "Visitor counter",
    // Estadísticas
    "El festival en cifras": "The festival in numbers",
    "Pewma Antü en números": "Pewma Antü in numbers",
    "Regiones": "Regions",
    "Comunas": "Towns",
    "Agrupaciones": "Groups",
    "Asistentes": "Attendees",
    "🌎 Artistas Nacionales e Internacionales": "🌎 National and International Artists",
    "🎟️ Actividades gratuitas": "🎟️ Free activities",
    "🎓 Talleres educativos culturales": "🎓 Cultural educational workshops",
    "¿Quieres sumarte como colaborador y ser parte de esta fiesta cultural?": "Would you like to join as a collaborator and be part of this cultural celebration?",
    "Quiero ser colaborador": "I want to collaborate",
    // Modal de noticias
    "📣 Noticias destacadas": "📣 Featured news",
    "3 de octubre · La Cisterna": "October 3 · La Cisterna",
    "Sus ganadores serán parte de esta fiesta cultural, junto a las agrupaciones nacionales e internacionales.": "Its winners will be part of this cultural celebration, alongside the national and international groups.",
    "Convocatoria para agrupaciones 2028": "Applications for 2028 groups",
    "Ya están abiertas las postulaciones para la edición 2028 del Festival Pewma Antü.": "Applications are now open for the 2028 edition of the Pewma Antü Festival.",
    "Postular ahora": "Apply now",
  };

  // Recolecta los nodos de texto traducibles (funciona aunque el botón tenga íconos)
  const raices = document.querySelectorAll("nav, main, footer, .news-modal");
  const nodos = [];
  raices.forEach((raiz) => {
    const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = n.parentNode;
        const tag = p && p.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
        // No tocar números que se actualizan solos (contadores)
        if (p && p.closest && p.closest(".stat__num, .countdown__number, .footer__counter-digits"))
          return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = walker.nextNode())) { n.__es = n.nodeValue; nodos.push(n); }
  });

  function traducir(lang) {
    nodos.forEach((n) => {
      if (lang === "en") { const t = EN[n.__es.trim()]; if (t) n.nodeValue = t; }
      else n.nodeValue = n.__es;
    });
    document.documentElement.lang = lang;
    botones.forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    try { localStorage.setItem("idioma", lang); } catch (e) {}
  }

  botones.forEach((b) => b.addEventListener("click", () => traducir(b.dataset.lang)));

  // Recuerda el idioma elegido
  let inicial = "es";
  try { inicial = localStorage.getItem("idioma") || "es"; } catch (e) {}
  if (inicial === "en") traducir("en");
}

/* ---------- Ventana de noticias al abrir la página ---------- */
function initNewsModal() {
  const modal = document.getElementById("newsModal");
  if (!modal) return;
  const closeBtn = document.getElementById("newsModalClose");

  const abrir = () => {
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));
    document.body.style.overflow = "hidden"; // evita scroll de fondo mientras está abierta
  };
  const cerrar = () => {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => { modal.hidden = true; }, 300);
  };

  closeBtn?.addEventListener("click", cerrar);
  // Cierra al tocar el fondo oscuro o con la tecla Escape
  modal.addEventListener("click", (e) => { if (e.target.dataset.close) cerrar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) cerrar(); });

  // Aparece al abrir la página, una vez por visita
  if (!sessionStorage.getItem("newsModalVisto")) {
    setTimeout(abrir, 800);
    sessionStorage.setItem("newsModalVisto", "1");
  }
}

/* ---------- Himno al iniciar la página ----------
   Los navegadores bloquean el audio automático con sonido, así que:
   1) se intenta reproducir al cargar;
   2) si el navegador lo bloquea, arranca en la primera interacción del visitante.
   El botón flotante permite pausar/reanudar en cualquier momento. */
function initBackgroundMusic() {
  const audio = document.querySelector("#himno audio");
  const btn = document.getElementById("musicToggle");
  if (!audio) return;

  audio.volume = 0.55;

  function syncBtn() {
    if (!btn) return;
    btn.classList.toggle("is-playing", !audio.paused);
    btn.setAttribute("aria-pressed", String(!audio.paused));
    btn.setAttribute("aria-label", audio.paused ? "Reproducir el himno" : "Pausar el himno");
  }

  function tryPlay() {
    const p = audio.play();
    return p && p.catch ? p : Promise.resolve();
  }

  audio.addEventListener("play", syncBtn);
  audio.addEventListener("pause", syncBtn);

  // 1) Intento al cargar (la mayoría de los navegadores lo bloquean)
  tryPlay().catch(() => {});

  // 2) Respaldo: arranca en la primera interacción real del visitante.
  //    Los listeners solo se retiran cuando la reproducción realmente comenzó,
  //    porque eventos como el scroll no habilitan el audio en los navegadores.
  const eventos = ["pointerdown", "keydown", "touchstart", "click"];
  const limpiar = () => eventos.forEach((e) => window.removeEventListener(e, alInteractuar));
  function alInteractuar() {
    if (audio.dataset.detenidoPorUsuario) { limpiar(); return; }
    if (!audio.paused) { limpiar(); return; }
    tryPlay().then(limpiar).catch(() => {}); // si falla, seguimos esperando
  }
  eventos.forEach((e) => window.addEventListener(e, alInteractuar, { passive: true }));

  // Botón flotante
  if (btn) {
    btn.addEventListener("click", () => {
      if (audio.paused) {
        delete audio.dataset.detenidoPorUsuario;
        audio.play();
      } else {
        audio.dataset.detenidoPorUsuario = "1"; // no reanudar automáticamente
        audio.pause();
      }
    });
  }

  syncBtn();
}

/* ---------- Formulario de reseñas ---------- */
const WHATSAPP_NUMERO = "56992940843"; // número del festival (formato internacional sin +)

function initReviewForm() {
  const form = document.getElementById("reviewForm");
  if (!form) return;

  const stars = Array.from(document.querySelectorAll(".review-stars__star"));
  const ratingInput = document.getElementById("rvRating");
  const errorEl = document.getElementById("reviewError");
  let rating = 0;

  function paint(v) {
    stars.forEach((s) => s.classList.toggle("is-active", Number(s.dataset.value) <= v));
  }

  stars.forEach((star) => {
    star.addEventListener("click", () => {
      rating = Number(star.dataset.value);
      ratingInput.value = rating;
      paint(rating);
    });
    star.addEventListener("mouseenter", () => paint(Number(star.dataset.value)));
  });
  document.getElementById("reviewStars")?.addEventListener("mouseleave", () => paint(rating));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("rvNombre").value.trim();
    const lugar = document.getElementById("rvLugar").value.trim();
    const mensaje = document.getElementById("rvMensaje").value.trim();

    if (!nombre || !mensaje) {
      errorEl.textContent = "Por favor completa tu nombre y tu experiencia.";
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    const estrellas = rating ? "⭐".repeat(rating) + " (" + rating + "/5)" : "Sin calificación";
    let texto = "¡Hola! Quiero dejar mi reseña del Festival Pewma Antü:\n\n";
    texto += "Nombre: " + nombre + "\n";
    if (lugar) texto += "Lugar: " + lugar + "\n";
    texto += "Calificación: " + estrellas + "\n";
    texto += "Experiencia: " + mensaje;

    const url = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(texto);
    window.open(url, "_blank", "noopener");
  });
}

/* ---------- Navbar: sólida al hacer scroll ---------- */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const toggleScrolled = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  toggleScrolled();
  window.addEventListener("scroll", toggleScrolled, { passive: true });
}

/* ---------- Menú hamburguesa (móvil) ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  });

  // Cierra el menú al elegir un link simple (no los toggles de submenú)
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Menús desplegables (El Festival, Programación, Galería) ---------- */
function initDropdowns() {
  const dropdowns = document.querySelectorAll(".navbar__item--dropdown");

  dropdowns.forEach((item) => {
    const btn = item.querySelector(".navbar__dropdown-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));

      // Cierra los demás desplegables abiertos
      dropdowns.forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open");
          other.querySelector(".navbar__dropdown-toggle")?.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  // Cierra los desplegables al hacer clic fuera de la navbar
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar__item--dropdown")) {
      dropdowns.forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector(".navbar__dropdown-toggle")?.setAttribute("aria-expanded", "false");
      });
    }
  });
}

/* ---------- Scroll suave para anclas internas ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* ---------- Carrusel del hero ---------- */
function initHeroCarousel() {
  const carousel = document.getElementById("heroCarousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero__slide"));
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  // Genera un punto indicador por cada foto (soporta cualquier cantidad)
  const indicators = document.getElementById("heroIndicators");
  const dots = [];
  if (indicators) {
    indicators.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "hero__dot" + (i === 0 ? " hero__dot--active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
      dot.setAttribute("aria-label", "Ir a la foto " + (i + 1));
      dot.dataset.index = i;
      dot.addEventListener("click", () => { goToSlide(i); startAutoplay(); });
      indicators.appendChild(dot);
      dots.push(dot);
    });
  }

  let current = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 6000;

  function goToSlide(index) {
    slides[current].classList.remove("hero__slide--active");
    dots[current].classList.remove("hero__dot--active");
    dots[current].setAttribute("aria-selected", "false");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("hero__slide--active");
    dots[current].classList.add("hero__dot--active");
    dots[current].setAttribute("aria-selected", "true");
  }

  function next() { goToSlide(current + 1); }
  function prev() { goToSlide(current - 1); }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  prevBtn?.addEventListener("click", () => { prev(); startAutoplay(); });
  nextBtn?.addEventListener("click", () => { next(); startAutoplay(); });

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);

  // Swipe táctil en móvil
  let touchStartX = 0;
  carousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  carousel.addEventListener("touchend", (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const delta = touchEndX - touchStartX;
    const SWIPE_THRESHOLD = 50;

    if (delta > SWIPE_THRESHOLD) prev();
    else if (delta < -SWIPE_THRESHOLD) next();

    startAutoplay();
  }, { passive: true });

  startAutoplay();
}

/* ---------- Contador regresivo ---------- */
function initCountdown() {
  // Fecha objetivo: 14 de enero de 2027, 00:00 hora de Chile (inicio del festival)
  // Editar esta constante para cambiar la fecha del próximo festival.
  const TARGET_DATE = new Date("2027-01-14T00:00:00-03:00");

  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function pad(n) { return String(n).padStart(2, "0"); }

  function update() {
    const now = new Date();
    let diff = TARGET_DATE.getTime() - now.getTime();

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);

    const seconds = Math.floor(diff / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  update();
  const timer = setInterval(update, 1000);
}

/* ---------- Animaciones al hacer scroll ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".fade-in");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  // Umbral mínimo: basta con que asome un poco del bloque. Con un umbral alto
  // (ej. 0.15) los bloques muy altos —como la galería apilada en 1 columna en
  // el celular— nunca lo alcanzan, porque ese 15% supera el alto de la
  // pantalla, y se quedaban invisibles para siempre.
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));

  // Red de seguridad: si por cualquier motivo (navegador interno de una app,
  // scroll raro) algún bloque no se reveló, mostrarlo igual pasados 3 s.
  // Vale más ver el contenido sin animación que no verlo.
  setTimeout(() => {
    elements.forEach((el) => el.classList.add("is-visible"));
  }, 3000);
}

/* ---------- Botón volver arriba ---------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const toggleVisibility = () => {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  };

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Contornos geográficos reales (Natural Earth, proyección Mercator).
   viewBox 0 0 1000 1100 · generado desde GeoJSON público. */
const GEO_PAISES = {
  MEX: "M271.0,84.9 L266.8,95.4 L264.9,104.0 L264.1,119.7 L263.0,125.5 L264.9,131.8 L268.3,137.5 L270.4,146.5 L277.6,155.0 L280.1,161.6 L284.3,167.2 L295.8,170.2 L300.3,175.0 L309.7,171.8 L318.0,170.7 L326.1,168.6 L332.9,166.6 L339.7,162.0 L342.3,155.3 L343.2,145.6 L345.0,142.2 L352.4,139.2 L363.8,136.5 L373.3,136.9 L379.9,135.9 L382.5,138.4 L382.1,144.0 L376.3,150.8 L373.7,157.8 L375.7,159.8 L374.1,164.8 L371.4,173.7 L368.7,170.7 L366.4,170.9 L364.4,171.1 L360.5,177.9 L358.5,176.6 L357.2,177.1 L357.3,178.8 L347.3,178.7 L337.2,178.7 L337.2,185.1 L332.4,185.1 L336.4,188.9 L340.4,191.5 L341.6,193.9 L343.3,194.6 L343.0,198.4 L329.2,198.5 L324.0,207.6 L325.5,209.7 L324.3,212.3 L324.0,215.6 L311.8,203.5 L306.2,199.9 L297.4,196.9 L291.4,197.8 L282.7,202.0 L277.2,203.1 L269.6,200.1 L261.5,198.0 L251.4,192.8 L243.3,191.3 L231.1,186.0 L222.1,180.6 L219.4,177.6 L213.3,176.9 L202.3,173.3 L197.8,168.1 L186.2,161.6 L180.8,154.4 L178.2,148.8 L181.8,147.7 L180.7,144.4 L183.2,141.4 L183.2,137.4 L179.6,132.1 L178.6,127.5 L175.0,121.6 L165.5,109.9 L154.6,100.7 L149.3,93.3 L140.1,88.4 L138.1,85.5 L139.7,78.0 L134.2,75.2 L127.9,69.3 L125.2,60.8 L119.4,59.8 L113.1,53.4 L108.0,47.4 L107.6,43.5 L101.7,34.1 L97.9,24.6 L98.1,19.7 L90.3,14.7 L86.7,15.3 L80.5,11.8 L78.8,16.9 L80.6,23.0 L81.6,32.4 L85.3,37.5 L93.3,46.1 L95.1,49.0 L96.8,49.8 L98.2,54.1 L100.1,53.9 L102.3,61.8 L105.5,64.9 L107.8,69.2 L114.6,75.4 L118.2,86.6 L121.4,91.8 L124.4,97.4 L125.0,103.6 L130.2,104.0 L134.6,109.4 L138.5,114.7 L138.2,116.8 L133.7,121.1 L131.7,121.0 L128.9,113.9 L121.8,107.2 L114.0,101.4 L108.5,98.4 L108.9,89.7 L107.2,83.2 L102.1,79.5 L94.7,74.1 L93.2,75.6 L90.5,72.5 L83.9,69.6 L77.5,62.5 L78.3,61.6 L82.7,62.3 L86.7,57.7 L87.1,52.2 L78.8,43.4 L72.5,39.9 L68.5,32.2 L64.5,23.9 L59.5,13.8 L55.1,2.4 L67.4,1.4 L81.1,0.0 L80.1,2.5 L96.4,8.7 L121.0,17.7 L142.5,17.6 L151.1,17.6 L151.1,12.3 L169.8,12.3 L173.7,16.8 L179.3,20.8 L185.7,26.4 L189.3,32.9 L191.9,39.7 L197.5,43.5 L206.5,47.2 L213.3,37.4 L222.1,37.2 L229.7,42.1 L235.1,50.6 L238.9,57.8 L245.3,64.7 L247.6,73.2 L250.7,78.9 L259.1,82.6 L266.7,85.3 L271.0,84.9Z",
  HND: "M377.0,232.8 L375.2,229.4 L371.9,228.4 L372.6,224.0 L371.2,222.8 L368.9,222.0 L364.2,223.3 L363.8,221.8 L360.5,220.0 L358.2,217.8 L355.0,216.8 L357.3,214.0 L356.4,211.8 L357.2,209.7 L362.3,206.5 L367.2,202.3 L368.3,202.7 L370.7,200.7 L373.8,200.6 L374.8,201.5 L376.5,200.9 L381.5,201.9 L386.5,201.6 L390.0,200.4 L391.2,199.1 L394.7,199.7 L397.3,200.5 L400.1,200.2 L402.2,199.3 L407.2,200.8 L408.9,201.1 L412.2,203.2 L415.3,205.7 L419.2,207.4 L422.1,210.5 L418.4,210.2 L416.9,211.8 L413.1,213.2 L410.4,213.2 L408.0,214.6 L405.8,214.1 L404.0,212.4 L402.9,212.8 L401.5,215.4 L400.4,215.3 L400.3,217.6 L396.5,220.7 L394.5,222.0 L393.4,223.4 L390.2,221.1 L387.9,224.1 L385.6,224.0 L383.1,224.3 L383.3,229.8 L381.7,229.9 L380.4,232.4 L377.0,232.8Z",
  CRI: "M424.0,285.1 L418.2,282.7 L416.0,280.4 L417.2,278.5 L416.8,276.1 L413.8,273.5 L409.6,271.3 L405.9,269.9 L405.1,266.7 L402.3,264.8 L403.0,268.0 L400.8,270.6 L398.4,267.5 L394.9,266.5 L393.4,264.3 L393.5,260.9 L394.9,257.5 L391.9,255.9 L394.4,253.8 L396.0,252.4 L403.1,255.3 L405.6,253.8 L409.0,254.8 L410.8,257.0 L414.0,257.8 L416.6,255.4 L419.3,261.4 L423.5,265.8 L428.5,270.5 L424.4,271.5 L424.4,275.9 L426.7,277.5 L425.1,278.8 L425.5,280.8 L424.6,283.0 L424.0,285.1Z",
  PAN: "M478.9,296.1 L475.3,292.9 L473.0,287.0 L475.7,284.1 L472.9,283.4 L470.9,279.8 L465.5,276.7 L460.8,277.4 L458.6,281.2 L454.3,284.0 L451.9,284.3 L450.8,286.6 L456.0,292.5 L453.1,293.9 L451.5,295.5 L446.5,296.1 L444.6,289.6 L443.2,291.4 L439.6,290.8 L437.5,286.4 L433.0,285.7 L430.2,284.4 L425.6,284.4 L425.3,286.8 L424.0,285.1 L424.6,283.0 L425.5,280.8 L425.1,278.8 L426.7,277.5 L424.4,275.9 L424.4,271.5 L428.5,270.5 L432.4,274.4 L432.2,276.7 L436.5,277.2 L437.5,276.3 L440.5,279.0 L445.8,278.2 L450.4,275.5 L457.0,273.3 L460.6,270.0 L466.6,270.6 L466.2,271.7 L472.2,272.1 L477.0,274.0 L480.6,277.3 L484.6,280.3 L483.3,281.9 L485.8,288.3 L483.8,291.5 L480.3,290.8 L478.9,296.1Z",
  COL: "M506.0,375.9 L501.4,373.4 L496.1,369.8 L493.0,371.5 L483.8,370.0 L481.2,365.3 L479.2,365.5 L468.4,359.4 L466.9,356.0 L471.0,355.2 L470.5,349.8 L473.0,345.9 L478.4,345.1 L482.9,338.3 L487.1,332.7 L483.1,330.1 L485.1,323.8 L482.7,313.9 L485.0,311.0 L483.3,301.9 L478.9,296.1 L480.3,290.8 L483.8,291.5 L485.8,288.3 L483.3,281.9 L484.6,280.3 L490.2,280.6 L498.3,273.0 L502.7,271.8 L502.9,268.2 L504.8,258.9 L511.0,253.8 L517.8,253.6 L518.7,251.3 L527.1,252.3 L535.6,246.7 L539.9,244.2 L545.1,238.9 L548.9,239.6 L551.7,242.5 L549.6,246.2 L542.7,248.0 L540.0,253.6 L535.8,256.7 L532.6,260.8 L531.3,268.6 L528.3,275.0 L533.9,275.8 L535.3,280.8 L537.7,283.2 L538.5,287.6 L537.2,291.6 L537.6,293.9 L540.3,294.8 L542.9,298.6 L556.7,297.5 L563.0,298.9 L570.6,308.3 L575.0,307.1 L582.8,307.7 L588.9,306.5 L592.7,308.3 L590.8,314.2 L588.4,317.8 L587.5,325.6 L589.7,332.8 L592.8,336.0 L593.1,338.4 L587.7,343.8 L591.6,346.2 L594.5,350.0 L597.8,360.7 L595.7,362.1 L593.6,355.7 L590.6,352.3 L587.0,356.0 L566.0,355.7 L566.1,362.5 L572.5,363.6 L572.1,367.8 L569.9,366.6 L563.9,368.4 L563.8,376.3 L568.6,380.2 L570.3,386.4 L570.0,391.1 L565.2,420.7 L559.8,415.0 L556.5,414.7 L563.5,403.7 L555.2,398.6 L548.8,399.6 L544.9,397.7 L538.9,400.6 L530.9,399.2 L524.5,387.9 L519.5,385.1 L516.1,380.0 L508.9,374.9 L506.0,375.9Z",
  ECU: "M452.8,411.1 L458.5,403.0 L456.2,398.3 L452.1,403.3 L445.6,398.5 L447.8,395.5 L446.0,385.7 L449.7,384.1 L451.7,377.3 L455.8,370.4 L455.1,366.0 L461.0,363.7 L468.4,359.4 L479.2,365.5 L481.2,365.3 L483.8,370.0 L493.0,371.5 L496.1,369.8 L501.4,373.4 L506.0,375.9 L507.5,384.1 L504.1,391.1 L492.4,402.4 L479.4,406.7 L472.8,416.1 L470.7,423.4 L464.6,427.9 L460.1,422.4 L455.7,421.2 L451.3,422.1 L451.0,418.1 L454.1,415.6 L452.8,411.1Z",
  PER: "M568.4,567.2 L565.6,573.0 L560.0,575.9 L549.2,569.4 L548.2,564.7 L526.8,553.4 L507.5,541.1 L499.1,534.2 L494.7,525.0 L496.4,521.8 L487.3,507.3 L476.6,486.9 L466.4,465.2 L462.0,460.2 L458.6,452.2 L450.2,445.1 L442.5,440.7 L446.0,435.8 L440.8,425.5 L444.2,417.9 L452.8,411.1 L454.1,415.6 L451.0,418.1 L451.3,422.1 L455.7,421.2 L460.1,422.4 L464.6,427.9 L470.7,423.4 L472.8,416.1 L479.4,406.7 L492.4,402.4 L504.1,391.1 L507.5,384.1 L506.0,375.9 L508.9,374.9 L516.1,380.0 L519.5,385.1 L524.5,387.9 L530.9,399.2 L538.9,400.6 L544.9,397.7 L548.8,399.6 L555.2,398.6 L563.5,403.7 L556.5,414.7 L559.8,415.0 L565.2,420.7 L555.4,420.2 L554.0,421.8 L545.1,423.9 L532.8,431.3 L532.0,436.4 L529.3,440.1 L530.3,446.0 L523.8,449.2 L523.8,453.8 L521.0,455.7 L525.5,465.6 L531.5,472.2 L529.2,476.9 L536.3,477.5 L540.4,483.4 L550.0,483.7 L558.8,477.2 L558.1,493.9 L563.0,495.2 L569.1,493.3 L578.4,511.0 L576.1,514.8 L575.6,522.6 L575.4,532.0 L571.2,537.6 L573.1,541.8 L570.6,545.5 L575.3,555.0 L568.4,567.2Z",
  BOL: "M641.3,618.3 L629.0,617.8 L624.7,627.2 L618.4,618.8 L604.3,615.9 L595.3,626.5 L587.5,628.1 L583.2,612.0 L577.4,599.0 L580.8,587.9 L575.2,583.1 L573.7,574.9 L568.4,567.2 L575.3,555.0 L570.6,545.5 L573.1,541.8 L571.2,537.6 L575.4,532.0 L575.6,522.6 L576.1,514.8 L578.4,511.0 L569.1,493.3 L577.1,494.2 L582.7,493.9 L585.1,490.6 L594.5,486.2 L600.2,482.1 L614.4,480.2 L613.2,488.4 L614.5,492.6 L613.7,500.0 L625.4,509.9 L637.5,511.7 L641.7,515.9 L649.0,518.1 L653.5,521.3 L660.3,521.2 L666.6,524.5 L667.0,530.9 L669.2,534.2 L669.3,539.0 L666.1,539.2 L670.3,552.2 L691.0,552.7 L689.4,559.2 L690.6,563.7 L696.5,566.8 L699.0,573.9 L697.1,582.9 L694.1,587.9 L695.2,594.4 L691.8,596.8 L691.6,593.2 L681.6,587.4 L671.5,587.2 L652.7,590.6 L647.5,600.7 L647.3,606.9 L643.0,620.8 L641.3,618.3Z",
  BRA: "M697.7,716.8 L712.1,699.9 L724.2,688.0 L731.5,683.0 L740.6,676.3 L740.8,666.7 L735.4,659.8 L730.0,662.1 L732.2,655.2 L733.6,648.1 L733.6,641.6 L729.7,639.5 L725.7,641.4 L721.7,640.8 L720.4,636.3 L719.4,625.5 L717.4,622.1 L710.1,618.9 L705.7,621.2 L694.3,618.9 L695.0,603.2 L691.8,596.8 L695.2,594.4 L694.1,587.9 L697.1,582.9 L699.0,573.9 L696.5,566.8 L690.6,563.7 L689.4,559.2 L691.0,552.7 L670.3,552.2 L666.1,539.2 L669.3,539.0 L669.2,534.2 L667.0,530.9 L666.6,524.5 L660.3,521.2 L653.5,521.3 L649.0,518.1 L641.7,515.9 L637.5,511.7 L625.4,509.9 L613.7,500.0 L614.5,492.6 L613.2,488.4 L614.4,480.2 L600.2,482.1 L594.5,486.2 L585.1,490.6 L582.7,493.9 L577.1,494.2 L569.1,493.3 L563.0,495.2 L558.1,493.9 L558.8,477.2 L550.0,483.7 L540.4,483.4 L536.3,477.5 L529.2,476.9 L531.5,472.2 L525.5,465.6 L521.0,455.7 L523.8,453.8 L523.8,449.2 L530.3,446.0 L529.3,440.1 L532.0,436.4 L532.8,431.3 L545.1,423.9 L554.0,421.8 L555.4,420.2 L565.2,420.7 L570.0,391.1 L570.3,386.4 L568.6,380.2 L563.8,376.3 L563.9,368.4 L569.9,366.6 L572.1,367.8 L572.5,363.6 L566.1,362.5 L566.0,355.7 L587.0,356.0 L590.6,352.3 L593.6,355.7 L595.7,362.1 L597.8,360.7 L603.7,366.4 L612.1,365.7 L614.2,362.4 L622.2,359.9 L626.7,358.1 L627.9,353.6 L635.6,350.5 L635.0,348.2 L625.9,347.3 L624.4,340.5 L624.8,333.2 L620.0,330.4 L622.0,329.4 L630.0,330.8 L638.6,333.5 L641.7,331.0 L649.5,329.3 L661.6,325.2 L665.5,321.1 L664.1,318.0 L669.7,317.6 L672.2,320.1 L670.8,324.8 L674.5,326.5 L677.0,331.5 L674.0,335.3 L672.3,344.5 L675.0,350.0 L675.8,355.0 L682.5,360.0 L687.8,360.6 L689.0,358.5 L692.4,358.0 L697.3,356.1 L700.8,353.2 L706.7,354.1 L709.4,353.8 L715.2,354.6 L716.2,352.4 L714.4,350.3 L715.5,347.2 L719.8,348.1 L724.9,347.0 L731.1,349.3 L735.8,351.5 L739.2,348.6 L741.6,349.0 L743.1,352.1 L748.2,351.3 L752.4,347.2 L755.7,339.3 L762.1,329.3 L765.8,328.8 L768.4,334.8 L774.5,353.7 L780.3,355.5 L780.6,363.0 L772.4,371.9 L775.8,375.1 L794.9,376.8 L795.3,387.6 L803.5,380.5 L817.1,384.4 L835.0,391.0 L840.3,397.4 L838.5,403.3 L851.1,400.0 L872.1,405.7 L888.2,405.3 L904.2,414.3 L918.0,426.4 L926.3,429.5 L935.5,429.9 L939.4,433.4 L943.1,447.2 L944.9,453.8 L940.6,471.8 L935.1,479.0 L919.9,494.2 L913.0,506.7 L905.0,516.3 L902.3,516.5 L899.3,524.7 L900.0,545.6 L897.0,562.9 L895.9,570.4 L892.5,574.9 L890.6,590.2 L879.6,605.2 L877.8,617.2 L869.0,622.2 L866.5,629.2 L854.8,629.2 L837.8,633.7 L830.2,639.0 L818.1,642.4 L805.4,651.9 L796.2,663.7 L794.7,672.7 L796.5,679.4 L794.4,691.7 L792.0,697.7 L784.4,704.5 L772.5,726.5 L763.0,736.5 L755.6,742.4 L750.7,754.7 L743.6,762.1 L740.6,754.7 L745.3,748.6 L739.1,739.9 L730.6,732.9 L719.5,724.8 L715.5,725.2 L704.7,715.5 L697.7,716.8Z",
  PRY: "M643.0,620.8 L647.3,606.9 L647.5,600.7 L652.7,590.6 L671.5,587.2 L681.6,587.4 L691.6,593.2 L691.8,596.8 L695.0,603.2 L694.3,618.9 L705.7,621.2 L710.1,618.9 L717.4,622.1 L719.4,625.5 L720.4,636.3 L721.7,640.8 L725.7,641.4 L729.7,639.5 L733.6,641.6 L733.6,648.1 L732.2,655.2 L730.0,662.1 L728.3,672.7 L718.5,682.0 L709.9,683.9 L697.8,682.1 L686.9,678.8 L697.6,660.4 L696.0,655.2 L684.9,650.5 L671.7,641.7 L662.9,639.9 L643.0,620.8Z",
  URY: "M697.7,716.8 L704.7,715.5 L715.5,725.2 L719.5,724.8 L730.6,732.9 L739.1,739.9 L745.3,748.6 L740.6,754.7 L743.6,762.1 L738.9,770.3 L726.7,777.6 L718.7,774.9 L712.9,776.3 L702.9,770.7 L695.6,771.1 L689.0,763.9 L689.8,755.5 L692.2,752.6 L692.1,739.9 L695.0,726.9 L697.7,716.8Z",
  ARG: "M612.6,1092.2 L602.4,1093.1 L596.8,1086.5 L590.3,1085.9 L578.8,1085.9 L578.8,1045.1 L582.9,1053.4 L588.3,1067.0 L602.4,1078.1 L617.5,1082.8 L612.6,1092.2Z M618.4,618.8 L624.7,627.2 L629.0,617.8 L641.3,618.3 L643.0,620.8 L662.9,639.9 L671.7,641.7 L684.9,650.5 L696.0,655.2 L697.6,660.4 L686.9,678.8 L697.8,682.1 L709.9,683.9 L718.5,682.0 L728.3,672.7 L730.0,662.1 L735.4,659.8 L740.8,666.7 L740.6,676.3 L731.5,683.0 L724.2,688.0 L712.1,699.9 L697.7,716.8 L695.0,726.9 L692.1,739.9 L692.2,752.6 L689.8,755.5 L689.0,763.9 L688.3,770.7 L702.0,782.0 L700.5,791.1 L707.2,797.0 L706.7,803.5 L696.3,821.0 L680.3,828.4 L658.6,831.3 L646.8,829.9 L649.1,838.2 L646.8,848.7 L648.8,855.9 L642.4,860.9 L631.3,862.9 L620.9,857.7 L616.7,861.4 L618.2,875.7 L625.5,880.1 L631.4,875.5 L634.7,883.1 L624.7,887.7 L616.1,896.9 L614.5,912.0 L611.9,920.1 L601.7,920.2 L593.2,928.0 L590.1,939.7 L600.8,951.2 L611.1,954.4 L607.4,968.8 L594.6,978.0 L587.6,997.4 L577.7,1004.0 L573.3,1012.0 L576.8,1029.9 L584.0,1040.1 L579.4,1039.2 L569.4,1036.4 L543.3,1034.1 L538.9,1023.9 L539.1,1011.0 L531.9,1012.1 L528.1,1006.0 L527.1,988.2 L535.4,981.0 L538.8,970.6 L537.6,962.4 L543.3,948.8 L547.3,928.2 L546.1,919.2 L550.8,916.3 L549.7,910.6 L544.7,907.5 L548.2,901.3 L543.3,895.6 L540.8,878.6 L545.2,875.6 L543.3,858.1 L545.9,843.6 L548.8,831.1 L555.2,826.1 L551.9,812.7 L551.9,800.3 L560.1,791.5 L559.8,780.4 L566.0,767.6 L566.0,755.7 L563.2,753.3 L558.2,731.3 L564.9,718.3 L563.9,706.3 L567.7,695.1 L574.8,683.6 L582.4,676.0 L579.2,671.3 L581.5,667.4 L581.1,647.5 L592.9,641.7 L596.6,629.4 L595.3,626.5 L604.3,615.9 L618.4,618.8Z",
  CHL: "M578.8,1045.1 L578.8,1085.9 L590.3,1085.9 L596.8,1086.5 L593.3,1094.1 L584.0,1100.0 L578.7,1099.4 L572.3,1097.8 L564.5,1092.1 L553.2,1089.4 L539.6,1078.9 L528.5,1069.0 L513.7,1048.7 L522.6,1052.5 L537.7,1064.6 L552.1,1071.2 L557.6,1062.8 L561.1,1050.4 L571.1,1043.0 L578.8,1045.1Z M583.2,612.0 L587.5,628.1 L595.3,626.5 L596.6,629.4 L592.9,641.7 L581.1,647.5 L581.5,667.4 L579.2,671.3 L582.4,676.0 L574.8,683.6 L567.7,695.1 L563.9,706.3 L564.9,718.3 L558.2,731.3 L563.2,753.3 L566.0,755.7 L566.0,767.6 L559.8,780.4 L560.1,791.5 L551.9,800.3 L551.9,812.7 L555.2,826.1 L548.8,831.1 L545.9,843.6 L543.3,858.1 L545.2,875.6 L540.8,878.6 L543.3,895.6 L548.2,901.3 L544.7,907.5 L549.7,910.6 L550.8,916.3 L546.1,919.2 L547.3,928.2 L543.3,948.8 L537.6,962.4 L538.8,970.6 L535.4,981.0 L527.1,988.2 L528.1,1006.0 L531.9,1012.1 L539.1,1011.0 L538.9,1023.9 L543.3,1034.1 L569.4,1036.4 L579.4,1039.2 L569.8,1039.0 L564.6,1043.4 L554.9,1049.8 L553.2,1066.7 L548.6,1067.2 L536.4,1061.2 L524.0,1048.7 L510.6,1038.5 L507.2,1027.4 L510.3,1017.3 L504.8,1006.0 L503.5,977.6 L508.1,962.0 L519.5,949.7 L503.1,945.1 L513.4,931.3 L517.0,906.0 L529.0,911.3 L534.7,880.5 L527.4,876.6 L524.1,895.0 L517.2,892.9 L520.6,871.9 L524.3,845.5 L529.3,835.9 L526.2,822.4 L525.3,807.0 L529.8,806.6 L536.5,784.9 L543.9,763.9 L548.5,744.7 L546.0,725.7 L549.2,715.3 L547.9,700.0 L554.2,685.0 L556.2,661.7 L559.7,637.0 L563.0,610.8 L562.2,592.0 L560.0,575.9 L565.6,573.0 L568.4,567.2 L573.7,574.9 L575.2,583.1 L580.8,587.9 L577.4,599.0 L583.2,612.0Z",
};

/* Centroide de cada país en % sobre el mapa (para ubicar los pines) */
const GEO_CENTROS = {
  MEX: { x: 20.75, y: 9.81 },
  HND: { x: 38.71, y: 19.42 },
  CRI: { x: 41.1, y: 24.37 },
  PAN: { x: 45.25, y: 25.68 },
  COL: { x: 53.45, y: 29.61 },
  ECU: { x: 46.84, y: 35.73 },
  PER: { x: 52.0, y: 41.87 },
  BOL: { x: 62.86, y: 50.52 },
  BRA: { x: 70.5, y: 43.78 },
  PRY: { x: 69.68, y: 57.65 },
  URY: { x: 71.37, y: 68.04 },
  ARG: { x: 61.64, y: 73.83 },
  CHL: { x: 54.85, y: 75.65 },
};

/* ---------- Mapa de países participantes ---------- */
/* Datos extraídos del Excel de participantes. Editar aquí para actualizar.
   x / y son porcentajes (0–100) sobre el mapa, según la posición geográfica aproximada. */
const COLORES_ANIO = {
  2025: "#4FD1C5", // teal
  2026: "#FFD84D", // dorado
  2027: "#B473C0", // violeta
};

/* Las posiciones (x, y) salen del centroide geográfico real de cada país (GEO_CENTROS) */
const PARTICIPANTES = [
  { pais: "México",    iso: "MEX", flag: "🇲🇽", anio: 2026, grupo: "BAFODAVI",                          ig: "https://www.instagram.com/bafodavi/" },
  { pais: "Honduras",  iso: "HND", flag: "🇭🇳", anio: 2027, grupo: "Grupo Folklórico Pasión UNAH VOAE", ig: "https://www.instagram.com/pasionunah/" },
  { pais: "Costa Rica",iso: "CRI", flag: "🇨🇷", anio: 2025, grupo: "Corteza Amarilla",                  ig: "https://www.instagram.com/corteza_amarillaa/" },
  { pais: "Panamá",    iso: "PAN", flag: "🇵🇦", anio: 2027, grupo: "Academia Panamá y lo Nuestro",      ig: "https://www.instagram.com/panama_y_lonuestro/" },
  { pais: "Colombia",  iso: "COL", flag: "🇨🇴", anio: 2025, grupo: "Andares Colombianos",               ig: "https://www.instagram.com/andares_colombianos/" },
  { pais: "Ecuador",   iso: "ECU", flag: "🇪🇨", anio: 2026, grupo: "Kiamaru",                           ig: "https://www.instagram.com/kiamaru_ec/" },
  { pais: "Perú",      iso: "PER", flag: "🇵🇪", anio: 2025, tambien: [2027], grupo: "Acuarelas del Perú", ig: "https://www.instagram.com/acuarelasdelperu/" },
  { pais: "Bolivia",   iso: "BOL", flag: "🇧🇴", anio: 2026, grupo: "Estudio de Danza Pacha",            ig: "https://www.instagram.com/esdanz_pacha/" },
  { pais: "Paraguay",  iso: "PRY", flag: "🇵🇾", anio: 2025, grupo: "Tajy Poty",                         ig: "https://www.instagram.com/tajy.poty024/" },
  { pais: "Argentina", iso: "ARG", flag: "🇦🇷", anio: 2026, grupo: "Agrupación Folklórica De Raíz",     ig: "https://www.instagram.com/de.raiz.arg_/" },
  { pais: "Uruguay",   iso: "URY", flag: "🇺🇾", anio: 2027, grupo: "Ballet Folklórico Ypykuéra",        ig: "https://www.instagram.com/ypykuera.uy/" },
].map((p) => ({ ...p, x: GEO_CENTROS[p.iso].x, y: GEO_CENTROS[p.iso].y }));

const CHILE = { pais: "Chile", iso: "CHL", flag: "🇨🇱", x: GEO_CENTROS.CHL.x, y: GEO_CENTROS.CHL.y };

const NACIONALES = [
  { grupo: "BAFONAN",                              comuna: "Nancagua",       ig: "https://www.instagram.com/bafonanoficial/" },
  { grupo: "Grupo de Danza Folklórica Maulikan",   comuna: "Rancagua",       ig: "https://www.instagram.com/maulikan.oficial/" },
  { grupo: "Las Acacias Ballet Folklórico",        comuna: "Curicó",         ig: "https://www.instagram.com/lasacacias.bfm/" },
  { grupo: "Corporación Cultural Romeral",         comuna: "Romeral",        ig: "https://www.instagram.com/culturaromeral/" },
  { grupo: "Walmapu Compañía Folklórica",          comuna: "Macul",          ig: "https://www.instagram.com/walmapu.cl/" },
  { grupo: "Ballet Folklórico de Llay Llay",       comuna: "Llay Llay",      ig: "https://www.instagram.com/ballet.llay_llay/" },
  { grupo: "DANFORES",                             comuna: "Renca",          ig: "https://www.instagram.com/danfore_renca/" },
  { grupo: "Agrupación Folklórica Alborada",       comuna: "Padre Hurtado",  ig: "https://www.instagram.com/agrupacion.alborada/" },
];

function initParticipantsMap() {
  const map = document.getElementById("worldMap");
  const linesSvg = document.getElementById("mapLines");
  const tooltip = document.getElementById("mapTooltip");
  const legend = document.getElementById("mapLegend");
  const nationalsGrid = document.getElementById("nationalsGrid");
  if (!map || !tooltip) return;

  let activePin = null;

  // --- Contornos geográficos reales de cada país ---
  const geoSvg = document.getElementById("mapGeo");
  if (geoSvg) {
    const participantesPorIso = {};
    PARTICIPANTES.forEach((p) => (participantesPorIso[p.iso] = p));

    Object.keys(GEO_PAISES).forEach((iso) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", GEO_PAISES[iso]);
      path.setAttribute("class", "worldmap__country");
      path.dataset.iso = iso;

      const p = participantesPorIso[iso];
      if (iso === "CHL") {
        path.classList.add("worldmap__country--host");
      } else if (p) {
        path.classList.add("worldmap__country--active");
        path.style.setProperty("--pais-color", COLORES_ANIO[p.anio]);
        path.dataset.anio = p.anio;
      }
      geoSvg.appendChild(path);
    });
  }

  // --- Anillos tipo radar alrededor de Chile (sede) ---
  [3, 6, 9].forEach((r, i) => {
    const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    ring.setAttribute("cx", CHILE.x);
    ring.setAttribute("cy", CHILE.y);
    ring.setAttribute("r", r);
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", "#FFD84D");
    ring.setAttribute("stroke-opacity", 0.18 - i * 0.05);
    ring.setAttribute("stroke-width", "0.3");
    ring.setAttribute("vector-effect", "non-scaling-stroke");
    linesSvg.appendChild(ring);
  });

  // --- Líneas desde Chile (sede) hacia cada país ---
  PARTICIPANTES.forEach((p) => {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", CHILE.x);
    line.setAttribute("y1", CHILE.y);
    line.setAttribute("x2", p.x);
    line.setAttribute("y2", p.y);
    line.setAttribute("stroke", COLORES_ANIO[p.anio]);
    line.setAttribute("stroke-width", "0.4");
    line.setAttribute("stroke-opacity", "0.35");
    line.setAttribute("stroke-dasharray", "1.5 1.5");
    line.setAttribute("vector-effect", "non-scaling-stroke");
    line.setAttribute("class", "worldmap__line");
    line.dataset.anio = p.anio;
    line.dataset.anios = [p.anio].concat(p.tambien || []).join(" ");
    linesSvg.appendChild(line);
  });

  // Banderas como imagen: en Windows los emojis de bandera se ven como letras.
  const banderaImg = (iso) =>
    '<img class="flag-img" src="img/banderas/' + iso.toLowerCase() + '.svg" alt="" width="30" height="20" />';

  // --- Pin de Chile (sede) ---
  const chilePin = document.createElement("button");
  chilePin.className = "map-pin map-pin--host";
  chilePin.style.left = CHILE.x + "%";
  chilePin.style.top = CHILE.y + "%";
  chilePin.innerHTML = '<span class="map-pin__star" aria-hidden="true">★</span>';
  chilePin.setAttribute("aria-label", "Chile, país anfitrión del festival");
  map.appendChild(chilePin);

  const hostHtml =
    '<span class="map-tooltip__flag">' + banderaImg("CHL") + "</span>" +
    '<div class="map-tooltip__body">' +
    '<strong class="map-tooltip__country">Chile</strong>' +
    '<span class="map-tooltip__badge map-tooltip__badge--host">País anfitrión · Sede</span>' +
    '<span class="map-tooltip__group">' + NACIONALES.length + " agrupaciones nacionales</span>" +
    "</div>";
  bindTooltip(chilePin, hostHtml, null);

  // --- Pines de cada país (el pin completo es enlace a su Instagram) ---
  PARTICIPANTES.forEach((p) => {
    const pin = document.createElement("a");
    pin.className = "map-pin";
    pin.href = p.ig;
    pin.target = "_blank";
    pin.rel = "noopener";
    pin.style.left = p.x + "%";
    pin.style.top = p.y + "%";
    pin.style.setProperty("--pin-color", COLORES_ANIO[p.anio]);
    pin.dataset.anio = p.anio;
    pin.dataset.anios = [p.anio].concat(p.tambien || []).join(" ");
    pin.innerHTML = '<span class="map-pin__flag">' + banderaImg(p.iso) + "</span>";
    const anios = [p.anio].concat(p.tambien || []);
    const aniosTxt = anios.length > 1 ? anios.slice(0, -1).join(", ") + " y " + anios[anios.length - 1] : String(p.anio);
    pin.setAttribute("aria-label", p.pais + ", ediciones " + aniosTxt + ", con " + p.grupo + ". Abre su Instagram");

    const html =
      '<span class="map-tooltip__flag">' + banderaImg(p.iso) + "</span>" +
      '<div class="map-tooltip__body">' +
      '<strong class="map-tooltip__country">' + p.pais + "</strong>" +
      anios.map((a) => '<span class="map-tooltip__badge" style="background:' + COLORES_ANIO[a] + '">Edición ' + a + "</span>").join(" ") +
      '<span class="map-tooltip__group">' + p.grupo + "</span>" +
      '<span class="map-tooltip__link">Ver en Instagram →</span>' +
      "</div>";
    bindTooltip(pin, html, p.anio);
    map.appendChild(pin);
  });

  // --- Leyenda por año (clic para resaltar) ---
  let filtroActivo = null;
  Object.keys(COLORES_ANIO).forEach((anio) => {
    const chip = document.createElement("button");
    chip.className = "map-legend__chip";
    chip.style.setProperty("--chip-color", COLORES_ANIO[anio]);
    chip.innerHTML = '<span class="map-legend__dot"></span>' + anio;
    chip.addEventListener("click", () => {
      filtroActivo = filtroActivo === anio ? null : anio;
      aplicarFiltro(filtroActivo);
      legend.querySelectorAll(".map-legend__chip").forEach((c) => c.classList.remove("is-active"));
      if (filtroActivo) chip.classList.add("is-active");
    });
    legend.appendChild(chip);
  });

  function aplicarFiltro(anio) {
    map.querySelectorAll(".map-pin[data-anio]").forEach((pin) => {
      const lista = (pin.dataset.anios || pin.dataset.anio).split(" ");
      pin.classList.toggle("is-dimmed", !!anio && !lista.includes(anio));
      pin.style.setProperty("--pin-color", COLORES_ANIO[anio && lista.includes(anio) ? anio : pin.dataset.anio]);
    });
    linesSvg.querySelectorAll("line").forEach((line) => {
      const lista = (line.dataset.anios || line.dataset.anio).split(" ");
      line.setAttribute("stroke-opacity", anio ? (lista.includes(anio) ? "0.6" : "0.06") : "0.35");
      line.setAttribute("stroke", COLORES_ANIO[anio && lista.includes(anio) ? anio : line.dataset.anio]);
    });
  }

  // --- Tooltip: hover en escritorio, toque en móvil ---
  function bindTooltip(pin, html, anio) {
    const show = () => {
      tooltip.innerHTML = html;
      tooltip.classList.add("is-visible");
      positionTooltip(pin);
      pin.classList.add("is-hover");
      activePin = pin;
    };
    const hide = () => {
      tooltip.classList.remove("is-visible");
      pin.classList.remove("is-hover");
      if (activePin === pin) activePin = null;
    };
    pin.addEventListener("mouseenter", show);
    pin.addEventListener("mouseleave", hide);
    pin.addEventListener("focus", show);
    pin.addEventListener("blur", hide);
    // Los pines-país son enlaces: el clic navega a Instagram (no se intercepta).
    // El pin de Chile es un botón: el clic solo muestra/oculta su globo.
    if (pin.tagName !== "A") {
      pin.addEventListener("click", (e) => {
        e.preventDefault();
        if (activePin === pin && tooltip.classList.contains("is-visible")) hide();
        else show();
      });
    }
  }

  function positionTooltip(pin) {
    const stage = map.parentElement; // .worldmap__stage
    const stageRect = stage.getBoundingClientRect();
    const pinRect = pin.getBoundingClientRect();
    const left = pinRect.left - stageRect.left + pinRect.width / 2;
    const top = pinRect.top - stageRect.top;
    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
  }

  // Cerrar tooltip al tocar fuera (móvil)
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".map-pin") && !e.target.closest(".map-tooltip")) {
      tooltip.classList.remove("is-visible");
      if (activePin) { activePin.classList.remove("is-hover"); activePin = null; }
    }
  });

}

/* ---------- Mapa de la ruta por Chile (enero 2027) ----------
   x / y son porcentajes sobre el mapa según la ubicación geográfica de cada comuna.
   Editar aquí para cambiar fechas, comunas o enlaces. */
const COLOR_REGION = {
  "Valparaíso": "#3a7bd5",
  "Metropolitana": "#4FD1C5",
  "O'Higgins": "#B473C0",
  "Maule": "#E0A32E",
};

/* Bandas de región (de norte a sur), en % de altura del mapa */
const BANDAS_REGION = [
  { region: "Valparaíso", desde: 0, hasta: 33 },
  { region: "Metropolitana", desde: 33, hasta: 47 },
  { region: "O'Higgins", desde: 47, hasta: 68 },
  { region: "Maule", desde: 68, hasta: 100 },
];

/* Contorno real de Chile central (GeoJSON Natural Earth, proyeccion Mercator).
   viewBox 0 0 600 1201 · encuadre lat -31.6 a -36.25, lon -72.6 a -69.8
   La proporcion del viewBox respeta la real, por eso el mapa no se deforma. */
const GEO_CHILE = "M938.6,-2425.5 L1022.5,-2106.4 L1177.1,-2138.3 L1203.2,-2080.1 L1129.6,-1837.3 L896.2,-1721.3 L903.0,-1326.1 L858.3,-1249.2 L922.4,-1155.0 L771.2,-1005.2 L630.8,-777.6 L554.2,-555.1 L574.5,-315.8 L442.5,-59.0 L541.2,378.3 L596.8,425.0 L596.3,662.0 L474.0,916.4 L479.0,1136.5 L316.7,1310.2 L317.4,1557.1 L382.6,1822.8 L254.2,1922.6 L197.0,2169.8 L146.6,2457.7 L182.8,2806.2 L96.7,2865.0 L146.7,3202.1 L243.4,3314.3 L172.8,3439.3 L272.2,3499.3 L295.1,3612.6 L201.6,3669.9 L224.6,3848.7 L146.3,4258.8 L32.7,4528.6 L57.6,4690.6 L-10.3,4896.0 L-174.7,5039.9 L-156.0,5392.3 L-80.5,5514.7 L62.1,5492.9 L58.0,5748.2 L146.8,5949.8 L664.6,5996.5 L863.2,6051.3 L672.6,6048.7 L569.4,6135.1 L376.0,6262.9 L341.5,6598.3 L250.8,6606.8 L9.0,6489.1 L-236.3,6240.1 L-502.9,6038.4 L-570.0,5818.2 L-509.3,5617.2 L-617.1,5392.2 L-644.6,4829.4 L-553.5,4520.2 L-327.1,4275.9 L-652.4,4184.6 L-448.3,3911.0 L-375.4,3408.2 L-137.2,3513.5 L-25.2,2902.2 L-169.1,2825.3 L-236.0,3189.5 L-371.1,3148.1 L-303.8,2732.3 L-230.8,2207.3 L-132.3,2017.2 L-194.0,1748.9 L-211.7,1443.7 L-121.4,1435.0 L10.0,1005.5 L158.2,588.4 L248.9,206.9 L199.6,-170.3 L263.6,-375.5 L237.9,-679.3 L363.2,-976.4 L401.8,-1440.3 L470.6,-1930.1 L537.6,-2448.7 L521.9,-2823.4 L477.3,-3142.7 L587.5,-3200.3 L644.9,-3315.7 L749.9,-3162.6 L778.5,-2999.4 L891.0,-2903.3 L823.5,-2682.8 L938.6,-2425.5Z";
const CHILE_VIEWBOX = { w: 600, h: 1201 };

/* Paradas con coordenadas geograficas reales de cada comuna (% sobre el mapa) */
const RUTA_2027 = [
  { dia: 15, comuna: "Nancagua",      grupo: "BAFONAN",                            region: "O'Higgins",     x: 49.57, y: 65.33, ig: "https://www.instagram.com/bafonanoficial/" },
  { dia: 16, comuna: "Romeral",       grupo: "Corporación Cultural Romeral",       region: "Maule",         x: 51.97, y: 71.84, ig: "https://www.instagram.com/culturaromeral/" },
  { dia: 17, comuna: "Curicó",        grupo: "Las Acacias Ballet Folklórico",      region: "Maule",         x: 48.60, y: 72.20, ig: "https://www.instagram.com/lasacacias.bfm/" },
  { dia: 18, comuna: "Rancagua",      grupo: "Grupo de Danza Folklórica Maulikan", region: "O'Higgins",     x: 66.28, y: 54.59, ig: "https://www.instagram.com/maulikan.oficial/" },
  { dia: 19, comuna: "Nancagua",      grupo: "BAFONAN",                            region: "O'Higgins",     x: 49.57, y: 65.33, ig: "https://www.instagram.com/bafonanoficial/" },
  { dia: 21, comuna: "Renca",         grupo: "DANFORES",                           region: "Metropolitana", x: 66.90, y: 38.15, ig: "https://www.instagram.com/danfore_renca/" },
  { dia: 22, comuna: "Macul",         grupo: "Walmapu Compañía Folklórica",        region: "Metropolitana", x: 71.50, y: 39.93, ig: "https://www.instagram.com/walmapu.cl/" },
  { dia: 23, comuna: "Llay Llay",     grupo: "Ballet Folklórico de Llay Llay",     region: "Valparaíso",    x: 58.43, y: 26.18, ig: "https://www.instagram.com/ballet.llay_llay/" },
  { dia: 24, comuna: "Padre Hurtado", grupo: "Agrupación Folklórica Alborada",     region: "Metropolitana", x: 63.82, y: 41.76, ig: "https://www.instagram.com/agrupacion.alborada/" },
  { dia: 26, comuna: "Providencia",   grupo: "Gala de Clausura",                   region: "Metropolitana", x: 71.07, y: 38.63, ig: null },
];

function initChileRouteMap() {
  const map = document.getElementById("chileMap");
  const svg = document.getElementById("chileGeo");
  const lista = document.getElementById("routeList");
  if (!map || !svg) return;

  const W = CHILE_VIEWBOX.w, H = CHILE_VIEWBOX.h;
  const NS = "http://www.w3.org/2000/svg";
  const el = (t, attrs) => {
    const n = document.createElementNS(NS, t);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  /* ---------- Definiciones: degradados, recorte y brillo ---------- */
  const defs = el("defs", {});

  const oceano = el("linearGradient", { id: "gradOceano", x1: "0", y1: "0", x2: "1", y2: "1" });
  oceano.appendChild(el("stop", { offset: "0%", "stop-color": "#0d1830" }));
  oceano.appendChild(el("stop", { offset: "100%", "stop-color": "#080c18" }));
  defs.appendChild(oceano);

  const tierra = el("linearGradient", { id: "gradTierra", x1: "0", y1: "0", x2: "0", y2: "1" });
  tierra.appendChild(el("stop", { offset: "0%", "stop-color": "#233156" }));
  tierra.appendChild(el("stop", { offset: "100%", "stop-color": "#1a2340" }));
  defs.appendChild(tierra);

  // Recorte con la silueta del país: los tintes de región solo se ven dentro
  const clip = el("clipPath", { id: "clipChile" });
  clip.appendChild(el("path", { d: GEO_CHILE }));
  defs.appendChild(clip);

  // Brillo dorado del contorno
  const filtro = el("filter", { id: "brilloPais", x: "-30%", y: "-10%", width: "160%", height: "120%" });
  filtro.appendChild(el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "6", result: "b" }));
  const merge = el("feMerge", {});
  merge.appendChild(el("feMergeNode", { in: "b" }));
  merge.appendChild(el("feMergeNode", { in: "SourceGraphic" }));
  filtro.appendChild(merge);
  defs.appendChild(filtro);

  svg.appendChild(defs);

  /* ---------- Océano y retícula ---------- */
  svg.appendChild(el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#gradOceano)" }));

  const grid = el("g", { class: "chilemap__grid" });
  for (let i = 1; i < 10; i++) {
    grid.appendChild(el("line", { x1: 0, y1: (H / 10) * i, x2: W, y2: (H / 10) * i }));
  }
  for (let i = 1; i < 5; i++) {
    grid.appendChild(el("line", { x1: (W / 5) * i, y1: 0, x2: (W / 5) * i, y2: H }));
  }
  svg.appendChild(grid);

  /* ---------- País: relleno, tintes de región y contorno ---------- */
  svg.appendChild(el("path", { d: GEO_CHILE, fill: "url(#gradTierra)" }));

  const tintes = el("g", { "clip-path": "url(#clipChile)" });
  BANDAS_REGION.forEach((b) => {
    tintes.appendChild(el("rect", {
      x: 0, y: (b.desde / 100) * H, width: W, height: ((b.hasta - b.desde) / 100) * H,
      fill: COLOR_REGION[b.region], opacity: 0.22,
    }));
  });
  svg.appendChild(tintes);

  svg.appendChild(el("path", { d: GEO_CHILE, class: "chilemap__country", filter: "url(#brilloPais)" }));

  /* ---------- Etiquetas de región sobre el océano ---------- */
  BANDAS_REGION.forEach((b) => {
    const y = ((b.desde + b.hasta) / 2 / 100) * H;
    svg.appendChild(el("line", {
      x1: 12, y1: (b.hasta / 100) * H, x2: W - 12, y2: (b.hasta / 100) * H,
      class: "chilemap__divider",
    }));
    const t = el("text", { x: 14, y: y, class: "chilemap__region-label", fill: COLOR_REGION[b.region] });
    t.textContent = b.region.toUpperCase();
    svg.appendChild(t);
  });

  /* ---------- Ruta que une las paradas en orden de fecha ---------- */
  const pts = RUTA_2027.map((p) => (p.x / 100) * W + "," + (p.y / 100) * H).join(" ");
  svg.appendChild(el("polyline", { points: pts, class: "chilemap__route-glow" }));
  svg.appendChild(el("polyline", { points: pts, class: "chilemap__route" }));

  /* ---------- Pines y lista sincronizados ---------- */
  const porComuna = new Map();
  RUTA_2027.forEach((p) => {
    if (porComuna.has(p.comuna)) porComuna.get(p.comuna).dias.push(p.dia);
    else porComuna.set(p.comuna, { ...p, dias: [p.dia] });
  });

  const pines = new Map();

  porComuna.forEach((p, comuna) => {
    const esEnlace = Boolean(p.ig);
    const pin = document.createElement(esEnlace ? "a" : "div");
    pin.className = "route-pin";
    pin.style.left = p.x + "%";
    pin.style.top = p.y + "%";
    pin.style.setProperty("--pin-color", COLOR_REGION[p.region]);
    pin.innerHTML =
      '<span class="route-pin__dot"></span>' +
      '<span class="route-pin__label">' + comuna + "</span>";

    const fechas = p.dias.map((d) => d + " ene").join(" · ");
    if (esEnlace) {
      pin.href = p.ig;
      pin.target = "_blank";
      pin.rel = "noopener";
      pin.setAttribute("aria-label", comuna + ", " + fechas + ", " + p.grupo + ". Abre su Instagram");
    }
    map.appendChild(pin);
    pines.set(comuna, pin);
  });

  /* Lista de fechas al costado */
  if (lista) {
    RUTA_2027.forEach((p) => {
      const li = document.createElement("li");
      li.className = "route-item";
      li.style.setProperty("--pin-color", COLOR_REGION[p.region]);
      const inner = p.ig
        ? '<a class="route-item__link" href="' + p.ig + '" target="_blank" rel="noopener">'
        : '<div class="route-item__link route-item__link--plain">';
      li.innerHTML =
        inner +
        '<span class="route-item__day"><b>' + p.dia + "</b><small>ENE</small></span>" +
        '<span class="route-item__info">' +
        '<strong>' + p.comuna + "</strong>" +
        '<span class="route-item__group">' + p.grupo + "</span>" +
        "</span>" +
        '<span class="route-item__region">' + p.region + "</span>" +
        (p.ig ? '<span class="route-item__ig" aria-hidden="true">↗</span>' : "") +
        (p.ig ? "</a>" : "</div>");

      // Al pasar por la lista se resalta el pin en el mapa, y viceversa
      const pin = pines.get(p.comuna);
      const on = () => { li.classList.add("is-active"); pin?.classList.add("is-active"); };
      const off = () => { li.classList.remove("is-active"); pin?.classList.remove("is-active"); };
      li.addEventListener("mouseenter", on);
      li.addEventListener("mouseleave", off);
      li.addEventListener("focusin", on);
      li.addEventListener("focusout", off);
      if (pin) {
        pin.addEventListener("mouseenter", on);
        pin.addEventListener("mouseleave", off);
        pin.addEventListener("focus", on);
        pin.addEventListener("blur", off);
      }
      lista.appendChild(li);
    });
  }
}
