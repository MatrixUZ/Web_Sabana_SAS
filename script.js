/* Centro Veterinario La Sabana — interacciones */
(function () {
  "use strict";

  var WHATSAPP = "573203342468";

  // ---------- Servicios (edita aquí textos y categorías) ----------
  // cat: salud | especialidad | bienestar
  var ICONOS = {
    consulta: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
    vacuna: '<path d="m18 2 4 4M17 7l3-3M19 9 9 19l-4 1 1-4L16 6l3 3ZM11 11l2 2M8 14l2 2"/>',
    cirugia: '<path d="M4 20 15 9M14 4l6 6-3 3-6-6 3-3ZM4 20h5"/>',
    laboratorio: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>',
    peluqueria: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>',
    medicamentos: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m9 9 6 6"/>',
    petshop: '<path d="M3 9h18l-1.5 11h-15L3 9Zm4 0V7a5 5 0 0 1 10 0v2"/>',
    hospital: '<path d="M3 21V8l9-5 9 5v13M9 21v-6h6v6M12 7v5M9.5 9.5h5"/>',
    profilaxis: '<path d="M12 5.5C10.5 4 8.5 3 6.5 3.5 3.5 4.3 3 8 4 11c.8 2.5 1.2 5 1.6 7.5.3 1.6 2.4 1.8 2.9.2L10 14h4l1.5 4.7c.5 1.6 2.6 1.4 2.9-.2.4-2.5.8-5 1.6-7.5 1-3 .5-6.7-2.5-7.5-2-.5-4 .5-5.5 2Z"/>',
    ecografia: '<path d="M4 4h16v12H4zM8 20h8M12 16v4"/><path d="M8 12c1-3 2-4 4-4s3 1 4 4"/>',
    dermatologia: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"/><path d="M10 14a2 2 0 0 0 2 2"/>',
    alimento: '<path d="M6 4h12l-1 4H7L6 4ZM7 8l1 12h8l1-12"/><circle cx="12" cy="14" r="2"/>'
  };

  var SERVICIOS = [
    { cat: "salud", ico: "consulta", t: "Consulta general", d: "Valoración completa, diagnóstico y tratamiento para perros y gatos." },
    { cat: "salud", ico: "vacuna", t: "Vacunación", d: "Planes de vacunación y desparasitación según la edad y el estilo de vida." },
    { cat: "especialidad", ico: "cirugia", t: "Cirugía", d: "Procedimientos quirúrgicos con protocolos de anestesia y monitoreo seguros." },
    { cat: "especialidad", ico: "laboratorio", t: "Laboratorio especializado", d: "Exámenes de sangre, orina y más, con resultados rápidos y confiables." },
    { cat: "especialidad", ico: "ecografia", t: "Ecografías", d: "Diagnóstico por imagen no invasivo para decisiones médicas precisas." },
    { cat: "especialidad", ico: "hospital", t: "Hospitalización", d: "Cuidado y vigilancia continua durante la recuperación de tu mascota." },
    { cat: "salud", ico: "dermatologia", t: "Dermatología", d: "Tratamiento de alergias, hongos, caída de pelo y problemas de piel." },
    { cat: "salud", ico: "profilaxis", t: "Profilaxis", d: "Limpieza dental profesional para prevenir infecciones y mal aliento." },
    { cat: "bienestar", ico: "peluqueria", t: "Peluquería profesional", d: "Baño, corte, limpieza de oídos y uñas con productos de calidad." },
    { cat: "bienestar", ico: "medicamentos", t: "Medicamentos", d: "Farmacia veterinaria con los tratamientos que formula tu médico." },
    { cat: "bienestar", ico: "petshop", t: "Pet shop", d: "Accesorios, juguetes, camas, collares y todo para su día a día." },
    { cat: "bienestar", ico: "alimento", t: "Alimentos concentrados", d: "Las mejores marcas de concentrado para cada etapa y necesidad." }
  ];

  var cards = document.getElementById("cards");
  if (cards) {
    cards.innerHTML = SERVICIOS.map(function (s) {
      var msg = encodeURIComponent("Hola, quiero información sobre el servicio de " + s.t.toLowerCase() + ".");
      return (
        '<a class="card reveal" data-cat="' + s.cat + '" href="https://wa.me/' + WHATSAPP + "?text=" + msg + '" target="_blank" rel="noopener">' +
          '<span class="card__ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONOS[s.ico] + "</svg></span>" +
          "<h3>" + s.t + "</h3>" +
          "<p>" + s.d + "</p>" +
          '<span class="card__link">Consultar</span>' +
        "</a>"
      );
    }).join("");
  }

  // ---------- Filtros de servicios ----------
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var f = tab.getAttribute("data-filter");
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      document.querySelectorAll(".card").forEach(function (c) {
        c.classList.toggle("is-hidden", f !== "todos" && c.getAttribute("data-cat") !== f);
      });
    });
  });

  // ---------- Menú móvil ----------
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Sombra del encabezado al hacer scroll ----------
  var header = document.getElementById("header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Abierto / cerrado (hora de Colombia) ----------
  // Festivos de Colombia 2026 y 2027 (AAAA-MM-DD). Actualiza la lista cada año.
  var FESTIVOS = [
    "2026-01-01","2026-01-12","2026-03-23","2026-04-02","2026-04-03","2026-05-01","2026-05-18","2026-06-08",
    "2026-06-15","2026-06-29","2026-07-20","2026-08-07","2026-08-17","2026-10-12","2026-11-02","2026-11-16",
    "2026-12-08","2026-12-25",
    "2027-01-01","2027-01-11","2027-03-22","2027-03-25","2027-03-26","2027-05-01","2027-05-10","2027-05-31",
    "2027-06-07","2027-07-05","2027-07-20","2027-08-07","2027-08-16","2027-10-18","2027-11-01","2027-11-15",
    "2027-12-08","2027-12-25"
  ];
  // [abre, cierra] en minutos desde medianoche; índice 0 = domingo
  var HORARIO = { 0: [450, 840], 1: [450, 1080], 2: [450, 1080], 3: [450, 1080], 4: [450, 1080], 5: [450, 1080], 6: [450, 1020], festivo: [450, 720] };

  function ahoraColombia() {
    var parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short"
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { fecha: o.year + "-" + o.month + "-" + o.day, dia: dias[o.weekday], min: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
  }

  function fmt(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (h === 12 && m === 0) return "12 m.";
    var suf = h < 12 ? "a.m." : "p.m.";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + String(m).padStart(2, "0") : "") + " " + suf;
  }

  try {
    var now = ahoraColombia();
    var esFestivo = FESTIVOS.indexOf(now.fecha) !== -1;
    var rango = esFestivo ? HORARIO.festivo : HORARIO[now.dia];
    var abierto = now.min >= rango[0] && now.min < rango[1];

    var estado = document.getElementById("estado");
    if (estado) {
      var txt = estado.querySelector(".status__text");
      estado.classList.add(abierto ? "is-open" : "is-closed");
      if (abierto) txt.textContent = "Abierto ahora · hasta las " + fmt(rango[1]);
      else if (now.min < rango[0]) txt.textContent = "Cerrado · abrimos hoy a las " + fmt(rango[0]);
      else txt.textContent = "Cerrado · abrimos mañana a las 7:30 a.m.";
    }

    var clave = esFestivo ? "festivo" : String(now.dia);
    document.querySelectorAll("#tablaHorario tr").forEach(function (tr) {
      var d = tr.getAttribute("data-days").split(",");
      if (d.indexOf(clave) !== -1) tr.classList.add("is-today");
    });
  } catch (e) { /* navegador sin soporte de Intl: se deja el texto por defecto */ }

  // ---------- Año del pie de página ----------
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Animaciones al aparecer ----------
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
