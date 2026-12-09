/* Centro Veterinario La Sabana — interacciones */
(function () {
  "use strict";

  var WHATSAPP = "573203342468";

  // ---------- Servicios (edita aquí nombres y descripciones) ----------
  var SERVICIOS = [
    ["Consulta general", "Valoración completa de tu mascota: revisión física, diagnóstico y plan de tratamiento. Es el primer paso para mantenerla sana o descubrir a tiempo cualquier problema."],
    ["Vacunación", "Planes de vacunación y desparasitación según la especie, la edad y el estilo de vida de tu mascota, con carné al día para viajes y guarderías."],
    ["Cirugía", "Procedimientos quirúrgicos generales y esterilizaciones con protocolos de anestesia, monitoreo y recuperación pensados para su seguridad."],
    ["Laboratorio especializado", "Hemogramas, química sanguínea, parcial de orina, coprológicos y más, procesados en el centro para obtener resultados rápidos y confiables."],
    ["Ecografías", "Diagnóstico por imagen no invasivo para evaluar órganos abdominales, controlar gestaciones y apoyar decisiones médicas precisas."],
    ["Hospitalización", "Cuidado y vigilancia durante la recuperación: medicación, líquidos y seguimiento del equipo veterinario hasta que tu mascota vuelva a casa."],
    ["Dermatología", "Tratamiento de alergias, hongos, sarna, caída de pelo y otros problemas de piel y oídos que afectan el bienestar de tu mascota."],
    ["Profilaxis", "Limpieza dental profesional para retirar sarro, prevenir infecciones de encías y acabar con el mal aliento. La salud oral también es salud general."],
    ["Peluquería profesional", "Baño, corte de raza o higiénico, limpieza de oídos, corte de uñas y glándulas, con productos de calidad y mucha paciencia."],
    ["Medicamentos", "Farmacia veterinaria con los tratamientos que formula tu médico, para que salgas de la consulta con todo lo que necesitas."],
    ["Pet shop", "Accesorios, juguetes, camas, collares, arneses, arena y todo lo que tu mascota necesita en su día a día."],
    ["Alimentos concentrados", "Las mejores marcas de concentrado para perros y gatos en cada etapa de su vida, incluidas dietas especiales y medicadas."]
  ];

  function pad(n) { return String(n).padStart(2, "0"); }
  function waLink(text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }

  // Acordeón
  var acc = document.getElementById("acc");
  if (acc) {
    acc.innerHTML = SERVICIOS.map(function (s, i) {
      return (
        '<details class="acc__item reveal" name="servicios"' + (i === 0 ? " open" : "") + ">" +
          "<summary>" +
            '<span class="acc__num">' + pad(i + 1) + "</span>" +
            '<span class="acc__title">' + s[0] + "</span>" +
            '<span class="acc__btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>' +
          "</summary>" +
          '<div class="acc__body"><p>' + s[1] + '</p>' +
          '<a class="pill" href="' + waLink("Hola, quiero información sobre el servicio de " + s[0].toLowerCase() + ".") + '" target="_blank" rel="noopener">Consultar</a></div>' +
        "</details>"
      );
    }).join("");
    // Solo un elemento abierto a la vez (para navegadores sin soporte de "name")
    acc.addEventListener("toggle", function (e) {
      if (!e.target.open) return;
      acc.querySelectorAll("details[open]").forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }

  // Lista de servicios en el formulario
  var sel = document.getElementById("servicioSelect");
  if (sel) {
    SERVICIOS.forEach(function (s) {
      var o = document.createElement("option"); o.value = s[0]; o.textContent = s[0]; sel.appendChild(o);
    });
  }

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
      a.addEventListener("click", function () { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); });
    });
  }

  // ---------- Encabezado con fondo al hacer scroll ----------
  var header = document.getElementById("header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Horario (hora de Colombia) ----------
  // Festivos de Colombia 2026 y 2027. Agrega los de cada año nuevo.
  var FESTIVOS = [
    "2026-01-01","2026-01-12","2026-03-23","2026-04-02","2026-04-03","2026-05-01","2026-05-18","2026-06-08",
    "2026-06-15","2026-06-29","2026-07-20","2026-08-07","2026-08-17","2026-10-12","2026-11-02","2026-11-16",
    "2026-12-08","2026-12-25",
    "2027-01-01","2027-01-11","2027-03-22","2027-03-25","2027-03-26","2027-05-01","2027-05-10","2027-05-31",
    "2027-06-07","2027-07-05","2027-07-20","2027-08-07","2027-08-16","2027-10-18","2027-11-01","2027-11-15",
    "2027-12-08","2027-12-25"
  ];
  // [abre, cierra] en minutos desde medianoche; 0 = domingo
  var HORARIO = { 0: [450, 840], 1: [450, 1080], 2: [450, 1080], 3: [450, 1080], 4: [450, 1080], 5: [450, 1080], 6: [450, 1020], festivo: [450, 720] };
  var DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  var DIAS_LARGOS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

  function hoyColombia() {
    var o = {};
    new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    return { y: +o.year, m: +o.month, d: +o.day, min: +o.hour * 60 + +o.minute };
  }
  function infoDia(y, m, d) {
    var dt = new Date(Date.UTC(y, m - 1, d));
    var iso = dt.getUTCFullYear() + "-" + pad(dt.getUTCMonth() + 1) + "-" + pad(dt.getUTCDate());
    var wd = dt.getUTCDay();
    var fest = FESTIVOS.indexOf(iso) !== -1;
    return { iso: iso, wd: wd, fest: fest, rango: fest ? HORARIO.festivo : HORARIO[wd], d: dt.getUTCDate(), m: dt.getUTCMonth() };
  }
  function fmt(min) {
    var h = Math.floor(min / 60), mm = min % 60;
    if (h === 12 && mm === 0) return "12:00 m.";
    return (h % 12 || 12) + ":" + pad(mm) + (h < 12 ? " a.m." : " p.m.");
  }

  var now;
  try { now = hoyColombia(); } catch (e) { var t = new Date(); now = { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate(), min: t.getHours() * 60 + t.getMinutes() }; }
  var hoy = infoDia(now.y, now.m, now.d);

  // Estado abierto/cerrado + tarjeta de hoy
  var estado = document.getElementById("estado");
  if (estado) {
    var abierto = now.min >= hoy.rango[0] && now.min < hoy.rango[1];
    var txt = estado.querySelector(".status__text");
    estado.classList.add(abierto ? "is-open" : "is-closed");
    if (abierto) txt.textContent = "Abierto ahora · hasta las " + fmt(hoy.rango[1]);
    else if (now.min < hoy.rango[0]) txt.textContent = "Cerrado · abrimos hoy a las " + fmt(hoy.rango[0]);
    else txt.textContent = "Cerrado · abrimos mañana a las 7:30 a.m.";
  }
  var clave = hoy.fest ? "festivo" : String(hoy.wd);
  document.querySelectorAll(".hcard").forEach(function (c) {
    if (c.getAttribute("data-days").split(",").indexOf(clave) !== -1) c.classList.add("is-today");
  });

  // ---------- Formulario de cita ----------
  var datesEl = document.getElementById("dates");
  var timesEl = document.getElementById("times");
  var form = document.getElementById("form");
  var errorEl = document.getElementById("formError");
  var dias = [], diaSel = null, horaSel = null;

  function slots(info, esHoy) {
    var out = [];
    for (var m = info.rango[0]; m <= info.rango[1] - 30; m += 30) {
      out.push({ min: m, off: esHoy && m <= now.min + 30 });
    }
    return out;
  }

  if (datesEl && timesEl) {
    for (var i = 0; dias.length < 7 && i < 10; i++) {
      var info = infoDia(now.y, now.m, now.d + i);
      var lista = slots(info, i === 0);
      if (i === 0 && !lista.some(function (s) { return !s.off; })) continue; // hoy ya no hay horas
      info.esHoy = i === 0; info.slots = lista; dias.push(info);
    }

    function pintarHoras() {
      horaSel = null;
      timesEl.innerHTML = "";
      diaSel.slots.forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "chip"; b.textContent = fmt(s.min).replace(":00 m.", ":00 m."); b.disabled = s.off;
        b.addEventListener("click", function () {
          timesEl.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-on"); });
          b.classList.add("is-on"); horaSel = s.min;
        });
        timesEl.appendChild(b);
      });
    }

    dias.forEach(function (info, idx) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (idx === 0 ? " is-on" : "");
      b.innerHTML = (info.esHoy ? "Hoy" : DIAS[info.wd]) + " " + info.d + "<small>" + MESES[info.m] + (info.fest ? " · festivo" : "") + "</small>";
      b.addEventListener("click", function () {
        datesEl.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-on"); });
        b.classList.add("is-on"); diaSel = info; pintarHoras();
      });
      datesEl.appendChild(b);
    });
    diaSel = dias[0];
    pintarHoras();
  }

  // Tarjetas de mascota → preseleccionan la especie y bajan al formulario
  document.querySelectorAll(".pet").forEach(function (p) {
    p.addEventListener("click", function () {
      var v = p.getAttribute("data-pet");
      var r = document.querySelector('input[name="especie"][value="' + v + '"]');
      if (r) r.checked = true;
      document.getElementById("cita").scrollIntoView({ behavior: "smooth" });
    });
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var nombre = f.nombre.value.trim();
      var tel = f.telefono.value.trim();
      var esp = form.querySelector('input[name="especie"]:checked');
      var falta = [];
      if (!nombre) falta.push("tu nombre");
      if (tel.replace(/\D/g, "").length < 7) falta.push("un teléfono válido");
      if (horaSel === null) falta.push("la hora");
      if (!esp) falta.push("el tipo de mascota");
      if (falta.length) { errorEl.textContent = "Por favor indica " + falta.join(", ") + "."; return; }
      errorEl.textContent = "";

      var fecha = DIAS_LARGOS[diaSel.wd] + " " + diaSel.d + " de " + MESES[diaSel.m] + (diaSel.fest ? " (festivo)" : "");
      var msg = "Hola, quiero agendar una cita en el Centro Veterinario La Sabana.\n\n" +
        "• Nombre: " + nombre + "\n" +
        "• Teléfono: " + tel + "\n" +
        "• Mascota: " + esp.value + (f.mascotaNombre.value.trim() ? " (" + f.mascotaNombre.value.trim() + ")" : "") + "\n" +
        (f.servicio.value ? "• Servicio: " + f.servicio.value + "\n" : "") +
        "• Fecha: " + fecha + "\n" +
        "• Hora: " + fmt(horaSel);
      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  // ---------- Año del pie de página ----------
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Animaciones al aparecer ----------
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
