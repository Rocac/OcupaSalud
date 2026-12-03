// Número oficial de OCUPASALUD (Perú, código 51, sin el símbolo +).
const WHATSAPP_NUMBER = '51921689864';

const services = [
  {
    title: 'Exámenes médicos ocupacionales', image: 'assets/service-exams.jpg',
    description: 'Evaluaciones médicas según las necesidades y riesgos de cada actividad laboral.',
    benefits: ['Conocer el estado de salud de cada trabajador', 'Evaluaciones acordes al puesto y sus riesgos', 'Resultados explicados con claridad']
  },
  {
    title: 'Vigilancia médica ocupacional', image: 'assets/service-watch.jpg',
    description: 'Seguimiento de la salud de los trabajadores para la detección oportuna de riesgos.',
    benefits: ['Seguimiento preventivo de la salud', 'Identificación oportuna de riesgos', 'Orientación para el cuidado de cada trabajador']
  },
  {
    title: 'Seguridad y Salud en el Trabajo (SST)', image: 'assets/service-sst.jpg',
    description: 'Acompañamiento para promover entornos de trabajo más seguros y prevenir riesgos laborales.',
    benefits: ['Enfoque en la prevención de riesgos', 'Promoción de prácticas más seguras', 'Orientación a las necesidades de la empresa']
  },
  {
    title: 'Programas de prevención y promoción de la salud', image: 'assets/service-programs.jpg',
    description: 'Actividades de educación y sensibilización para fomentar el bienestar de tu equipo.',
    benefits: ['Promoción de hábitos saludables', 'Actividades de sensibilización', 'Cultura de prevención en el trabajo']
  }
];

const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('section[data-track]')];
const mobileToggle = document.getElementById('mobile-toggle');
const nav = document.querySelector('.main-nav');
const assistant = document.getElementById('assistant');
const assistantPanel = document.getElementById('assistant-panel');
const assistantLauncher = document.getElementById('assistant-launcher');
const assistantMessage = document.getElementById('assistant-message');
const backdrop = document.getElementById('modal-backdrop');
const modalContent = document.getElementById('modal-content');
const modalWindow = document.getElementById('modal-window');
const toast = document.getElementById('toast');
let previousFocus = null;
let toastTimeout;

// El video principal se activa automáticamente cuando se agrega el archivo
// assets/video-inicio.mp4. Mientras no exista, se muestra una portada cuidada.
const heroPlayer = document.getElementById('hero-player');
const heroVideoFrame = document.getElementById('hero-video-frame');
if (heroPlayer && heroVideoFrame) {
  const showHeroPlayer = () => {
    if (heroPlayer.readyState >= 1 && heroPlayer.videoWidth > 0) {
      heroVideoFrame.classList.add('has-video');
    }
  };
  heroPlayer.addEventListener('loadedmetadata', showHeroPlayer);
  heroPlayer.addEventListener('canplay', showHeroPlayer);
  showHeroPlayer();
}

// El video de presentación del doctor usa un archivo diferente al de Inicio.
// La portada se oculta cuando assets/video-doctor.mp4 está disponible.
const doctorPlayer = document.getElementById('doctor-player');
const doctorVideoFrame = document.getElementById('doctor-video-frame');
if (doctorPlayer && doctorVideoFrame) {
  const showDoctorPlayer = () => {
    if (doctorPlayer.readyState >= 1 && doctorPlayer.videoWidth > 0) {
      doctorVideoFrame.classList.add('has-video');
    }
  };
  doctorPlayer.addEventListener('loadedmetadata', showDoctorPlayer);
  doctorPlayer.addEventListener('canplay', showDoctorPlayer);
  showDoctorPlayer();
}

// La banda se duplica para que el recorrido de los logotipos sea continuo,
// sin espacios vacíos ni saltos al regresar al principio.
const companySet = document.querySelector('.company-set');
if (companySet) {
  const repeatedSet = companySet.cloneNode(true);
  repeatedSet.setAttribute('aria-hidden', 'true');
  repeatedSet.querySelectorAll('img').forEach(image => image.alt = '');
  companySet.parentElement.appendChild(repeatedSet);
}

// Las fotos avanzan de derecha a izquierda sobre una curva de media luna.
// Al llegar al borde izquierdo reaparecen por el derecho, sin saltos visibles.
const careArc = document.getElementById('care-arc');
if (careArc) {
  const photos = [...careArc.querySelectorAll('.care-arc-card')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let arcWidth = careArc.clientWidth;
  let photoWidth = photos[0]?.offsetWidth || 150;
  let distance = 0;
  let previousFrame = 0;
  let hovered = false;

  const measureArc = () => {
    arcWidth = careArc.clientWidth;
    photoWidth = photos[0]?.offsetWidth || 150;
  };
  window.addEventListener('resize', measureArc, { passive: true });
  careArc.parentElement.addEventListener('pointerenter', () => { hovered = true; });
  careArc.parentElement.addEventListener('pointerleave', () => { hovered = false; });

  const animateArc = time => {
    if (previousFrame && !reducedMotion.matches && !hovered && document.visibilityState === 'visible') {
      distance += Math.min(0.05, (time - previousFrame) / 1000) * 50;
    }
    previousFrame = time;
    const gap = Math.max(arcWidth < 650 ? 112 : 154, Math.min(222, arcWidth / 6));
    const circuit = gap * photos.length;
    const advance = distance % circuit;
    const arcHeight = Math.min(260, arcWidth * 0.25);

    photos.forEach((photo, index) => {
      let x = -photoWidth / 2 + (((index * gap - advance) % circuit) + circuit) % circuit;
      if (x > arcWidth + photoWidth / 2) x -= circuit;
      const fromCenter = (x + photoWidth / 2 - arcWidth / 2) / (arcWidth / 2 || 1);
      const position = Math.max(-1.45, Math.min(1.45, fromCenter));
      const y = 15 + Math.pow(Math.abs(position), 1.8) * arcHeight;
      const angle = Math.max(-34, Math.min(34, position * 25));
      photo.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${angle.toFixed(1)}deg)`;
    });

    window.requestAnimationFrame(animateArc);
  };
  window.requestAnimationFrame(animateArc);
}

// El brillo recorre la línea de «Nosotros» conforme avanza el scroll.
// Los círculos se encienden al alcanzar la altura de lectura del visitante.
const aboutTimeline = document.getElementById('about-timeline');
const timelineDots = aboutTimeline ? [...aboutTimeline.querySelectorAll('.timeline-dot')] : [];
function updateTimelineProgress() {
  if (!aboutTimeline) return;
  const timelineRect = aboutTimeline.getBoundingClientRect();
  const readingLine = window.innerHeight * 0.52;
  const traveled = Math.min(timelineRect.height, Math.max(0, readingLine - timelineRect.top));
  aboutTimeline.style.setProperty('--timeline-progress', `${traveled.toFixed(1)}px`);
  aboutTimeline.classList.toggle('timeline-in-progress', traveled > 8 && traveled < timelineRect.height - 8);

  let latestReached = -1;
  timelineDots.forEach((dot, index) => {
    const bounds = dot.getBoundingClientRect();
    const reached = bounds.top + bounds.height / 2 <= readingLine;
    dot.classList.toggle('is-reached', reached);
    if (reached) latestReached = index;
  });
  timelineDots.forEach((dot, index) => dot.classList.toggle('is-active', index === latestReached));
}

function updateScrollUI() {
  const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  progress.style.width = Math.min(100, Math.max(0, scrollY / distance * 100)) + '%';
  const marker = scrollY + header.offsetHeight + Math.min(230, innerHeight * .36);
  let active = sections[0]?.id || 'inicio';
  for (const section of sections) if (section.offsetTop <= marker) active = section.id;
  navLinks.forEach(link => {
    const selected = link.dataset.section === active;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  updateTimelineProgress();
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

mobileToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', String(opened));
});

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', e => {
  const destination = document.querySelector(link.getAttribute('href'));
  if (!destination) return;
  e.preventDefault();
  destination.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto':'smooth',block:'start'});
  history.replaceState(null, '', '#' + destination.id);
  nav.classList.remove('open');
  mobileToggle.setAttribute('aria-expanded','false');
  if (link.closest('.assistant-panel')) closeAssistant();
  setTimeout(updateScrollUI,300);
}));


function serviceMarkup(number) {
  const service = services[number];

  const imagen = document.querySelector(
    `#servicio-${number + 1} .service-image img`
  )?.getAttribute('src') || service.image;

  return `<img class="modal-photo" src="${imagen}" alt="${service.title}" style="object-position: center ${[25, 25, 65, 50][number]}% !important;">
    <div class="modal-body">
      <div class="modal-kicker">${String(number+1).padStart(2,'0')} — Servicio</div>
      <h2>${service.title}</h2>
      <p class="modal-description">${service.description}</p>
      <h3 class="modal-benefit-title">BENEFICIOS</h3>
      <div class="modal-benefits">
        ${service.benefits.map(benefit=>`<div><svg class="ico"><use href="#i-check"/></svg><span>${benefit}</span></div>`).join('')}
      </div>
      <p class="modal-note">Evaluaciones y actividades incluidas: información detallada pendiente de confirmación por OCUPASALUD.</p>
      <div class="modal-actions">
        <button class="btn btn-whatsapp" data-modal-whatsapp><svg class="ico"><use href="#i-message"/></svg> WhatsApp</button>
      </div>
    </div>`;
}


function videoMarkup(label) {
  return `<div class="modal-video-placeholder"><span class="circle-icon"><svg class="ico"><use href="#i-stethoscope"/></svg></span><h2>${label}</h2><p>El video estará disponible próximamente. Mientras tanto, puedes conocer los servicios de OCUPASALUD en esta página.</p><button class="btn btn-primary" data-modal-services>Conocer servicios <svg class="ico"><use href="#i-arrow"/></svg></button></div>`;
}

function openModal(html) {
  previousFocus = document.activeElement;
  modalContent.innerHTML = html;
  modalWindow.scrollTop = 0;
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  document.getElementById('modal-close').focus();
}

function closeModal() {
  if (!backdrop.classList.contains('open')) return;
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
}

document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => openModal(serviceMarkup(Number(button.dataset.service)))));
document.querySelectorAll('[data-video]').forEach(button => button.addEventListener('click', e => { e.stopPropagation(); openModal(videoMarkup(button.dataset.video)); }));
document.getElementById('modal-close').addEventListener('click', closeModal);
backdrop.addEventListener('click', event => { if (event.target === backdrop) closeModal(); });

modalContent.addEventListener('click', event => {
  if (event.target.closest('[data-modal-quote]')) { closeModal(); openAssistant('quote'); }
  if (event.target.closest('[data-modal-whatsapp]')) { openWhatsApp(); }
  if (event.target.closest('[data-modal-services]')) {
    closeModal(); document.getElementById('servicios').scrollIntoView({ behavior: 'smooth' });
  }
});

function openAssistant(action) {
  assistant.classList.add('open');
  assistantPanel.setAttribute('aria-hidden','false');
  assistantLauncher.setAttribute('aria-expanded','true');
  if (action === 'quote') {
    assistantMessage.textContent = '¿Quieres solicitar una cotización? Te orientamos para continuar por WhatsApp.';
    selectAssistantButton('quote');
  } else {
    assistantMessage.textContent = '¿Qué te gustaría hacer? Te llevo directo.';
    selectAssistantButton(null);
  }
}

function closeAssistant() {
  assistant.classList.remove('open');
  assistantPanel.setAttribute('aria-hidden','true');
  assistantLauncher.setAttribute('aria-expanded','false');
}

function selectAssistantButton(action) {
  document.querySelectorAll('[data-assistant]').forEach(button => button.classList.toggle('selected',button.dataset.assistant===action));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 4300);
}

function openWhatsApp() {
  const message = encodeURIComponent('Hola, quisiera información sobre los servicios de Ocupasalud.');
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('[data-contact-whatsapp]').forEach(button => button.addEventListener('click', openWhatsApp));

assistantLauncher.addEventListener('click', () => {
  if (assistant.classList.contains('open')) closeAssistant(); else openAssistant();
});
document.getElementById('assistant-minimize').addEventListener('click', closeAssistant);
document.getElementById('assistant-close').addEventListener('click', closeAssistant);
document.querySelectorAll('[data-chat-action]').forEach(button => button.addEventListener('click', () => openAssistant(button.dataset.chatAction)));
document.querySelectorAll('[data-assistant]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.assistant;
  selectAssistantButton(action);
  if (action === 'services') { closeAssistant(); document.getElementById('servicios').scrollIntoView({behavior:'smooth'}); }
  if (action === 'doctor') { closeAssistant(); document.getElementById('doctor').scrollIntoView({behavior:'smooth'}); }
  if (action === 'quote') assistantMessage.textContent = 'Te ayudamos a solicitar una cotización. Selecciona “Hablar por WhatsApp” para continuar.';
  if (action === 'whatsapp') { assistantMessage.textContent = 'Continuemos por WhatsApp.'; openWhatsApp(); }
  if (action === 'location') {
    assistantMessage.textContent = 'Nuestra ubicación: Calle Pisac 113, Ate, Lima.';
    window.open('https://www.google.com/maps/search/?api=1&query=Calle+Pisac+113%2C+Ate%2C+Lima', '_blank', 'noopener,noreferrer');
  }
}));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeModal(); closeAssistant(); nav.classList.remove('open'); }
  if (event.key === 'Tab' && backdrop.classList.contains('open')) {
    const focusable = [...modalWindow.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled);
    if (!focusable.length) return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if (event.shiftKey && document.activeElement === first) {event.preventDefault();last.focus();}
    else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
  }
});

/* ======================================
   CARRUSEL DE TESTIMONIOS
====================================== */

(function () {

    function iniciarTestimonios() {

        const section = document.querySelector("#testimonios");
        if (!section || section.dataset.ready) return;

        section.dataset.ready = "true";

        const track = section.querySelector(".testimonios-track");
        const prev = section.querySelector(".test-prev");
        const next = section.querySelector(".test-next");
        const dots = section.querySelector(".testimonios-dots");
        const auto = section.querySelector(".test-auto");

        const originales = Array.from(track.children);
        const total = originales.length;

        if (!total) return;

        // Duplicar tarjetas para crear un carrusel infinito.
        const antes = document.createDocumentFragment();
        const despues = document.createDocumentFragment();

        originales.forEach(card => {
            antes.appendChild(card.cloneNode(true));
            despues.appendChild(card.cloneNode(true));
        });

        track.prepend(antes);
        track.append(despues);

        const videos = Array.from(track.querySelectorAll("video"));

        let activo = 0;
        let hover = false;
        let tocando = false;
        let pausado = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let temporizador;

        function paso() {
            return track.children[1].offsetLeft
                - track.children[0].offsetLeft;
        }

        function ciclo() {
            return paso() * total;
        }

        function reproduciendo() {
            return videos.some(video => !video.paused && !video.ended);
        }

        // Crear indicadores inferiores.

        originales.forEach((card, i) => {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.setAttribute("aria-label", "Ir al video " + (i + 1));

            dot.addEventListener("click", () => {
                videos.forEach(video => video.pause());

                track.scrollTo({
                    left: ciclo() + paso() * i,
                    behavior: "smooth"
                });
            });

            dots.appendChild(dot);
        });

        function actualizarDots() {
            if (!paso()) return;

            const posicion = Math.round(track.scrollLeft / paso());

            activo = ((posicion % total) + total) % total;

            Array.from(dots.children).forEach((dot, i) => {
                dot.classList.toggle("active", i === activo);
                dot.setAttribute("aria-current",
                    i === activo ? "true" : "false");
            });
        }

        // Reiniciar el recorrido sin cortes visibles.

        function normalizar() {
            if (reproduciendo() || tocando) return;

            const ancho = ciclo();

            if (!ancho) return;

            if (track.scrollLeft < ancho - 1) {
                track.scrollLeft += ancho;
            } else if (track.scrollLeft >= ancho * 2 - 1) {
                track.scrollLeft -= ancho;
            }

            actualizarDots();
        }

        function mover(direccion) {
            track.scrollBy({
                left: paso() * direccion,
                behavior: "smooth"
            });
        }

        prev.addEventListener("click", () => {
            videos.forEach(video => video.pause());
            mover(-1);
        });

        next.addEventListener("click", () => {
            videos.forEach(video => video.pause());
            mover(1);
        });

        track.addEventListener("scroll", () => {
            actualizarDots();
            clearTimeout(temporizador);
            temporizador = setTimeout(normalizar, 180);
        });

        // Pausar el movimiento al interactuar.

        section.addEventListener("pointerenter", e => {
            if (e.pointerType === "mouse") hover = true;
        });

        section.addEventListener("pointerleave", () => {
            hover = false;
        });

        track.addEventListener("touchstart", () => {
            tocando = true;
        }, { passive: true });

        track.addEventListener("touchend", () => {
            tocando = false;
        });

        track.addEventListener("touchcancel", () => {
            tocando = false;
        });

        // Reproducción de cada video.

        videos.forEach(video => {

            const contenedor = video.closest(".testimonio-video");
            const boton = contenedor.querySelector(".test-play");

            video.controls = false;

            boton.addEventListener("click", async () => {

                videos.forEach(otro => {
                    if (otro !== video) otro.pause();
                });

                video.controls = true;

                try {
                    await video.play();
                    contenedor.classList.add("is-started");
                } catch (error) {
                    video.controls = false;
                    boton.title = "Comprueba el archivo MP4 en assets";
                }
            });

            video.addEventListener("play", () => {
                contenedor.classList.add("is-started");

                videos.forEach(otro => {
                    if (otro !== video) otro.pause();
                });
            });

            video.addEventListener("ended", () => {
                contenedor.classList.remove("is-started");
                video.controls = false;
                normalizar();
            });
        });

        // Botón para pausar el carrusel manualmente.

        function actualizarAuto() {
            auto.textContent = pausado ? "▶" : "Ⅱ";

            auto.setAttribute("aria-label",
                pausado
                    ? "Activar movimiento automático"
                    : "Pausar movimiento automático"
            );
        }

        auto.addEventListener("click", () => {
            pausado = !pausado;
            actualizarAuto();
        });

        // Movimiento de izquierda a derecha.

        setInterval(() => {
            if (!pausado && !hover && !tocando
                && !reproduciendo() && !document.hidden
                && !section.contains(document.activeElement)) {

                mover(-1);

            }
        }, 4000);

        section.classList.add("js-ready");

        // Posición inicial del carrusel.

        requestAnimationFrame(() => {
            track.scrollLeft = ciclo();
            actualizarDots();
            actualizarAuto();
        });

        window.addEventListener("resize", () => {
            track.scrollLeft = ciclo() + activo * paso();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarTestimonios);
    } else {
        iniciarTestimonios();
    }

})();
