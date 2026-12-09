/* Motor de la web: navegación por rutas, interacciones y panel "Pero ¿y…?".
   Todo el texto está en contenido.js (generado desde la carpeta guion/). */
(function () {
  "use strict";

  var C = window.CONTENIDO;
  var P = C.pantallas;
  var CLAVE = "conversacion-honesta-v1";

  /* ---------- Rutas ---------- */
  var COMUN = ["J0", "J1", "J2", "J3", "J4", "J5", "J5b", "J6", "J6b", "J6c", "J7", "J8", "S0"];
  var COMUN_SIN_J0 = COMUN.slice(1);          // A9, V8, Y8, L8 y X5 ya hacen de entrada al bloque común
  var CREYENTES = ["K0", "V0", "Y0", "R0", "D0"];   // ya creen en Dios: sus salidas son S1k y S2k
  var PLAN_JUAN = ["E0"].concat(CREYENTES);  // rutas cuyo plan de 7 días usa el Evangelio de Juan
  function serie(prefijo, desde, hasta) {
    var out = [];
    for (var n = desde; n <= hasta; n++) out.push(prefijo + n);
    return out;
  }
  var FLUJOS = {
    INICIO: ["INICIO"],
    INICIO2: ["INICIO2"],
    A0: ["A0", "A0b", "A1", "A2a", "A2b", "A2c", "A3", "A4", "A4b", "A5", "A5b", "A7", "A8", "A8b", "A9"].concat(COMUN_SIN_J0),
    H0: ["H0", "H1", "H2", "H2b", "H@1", "H@2", "H5", "H6", "H6b", "H7", "H8"].concat(COMUN.filter(function (c) { return c !== "J5b"; })),
    B1: ["B1", "B1b", "B2", "B3a", "B3b", "B3c", "B3d", "B3e", "B3f", "B4a", "B4b", "B4c", "B5"].concat(COMUN),
    R0: serie("R", 0, 2).concat(["R2b"], serie("R", 3, 7), COMUN),
    E0: ["E0", "E1", "E2", "E3a", "E3b", "E3c", "E4@", "E5a", "E5b", "E6"].concat(COMUN),
    D0: ["D0"],
    I1: serie("I", 1, 6).concat(COMUN),
    T1: serie("T", 1, 6).concat(COMUN),
    O1: serie("O", 1, 5).concat(COMUN),
    R3: ["R3", "R4", "R5"].concat(COMUN),
    K0: serie("K", 0, 8).concat(["K8b", "K9", "K9b", "K10"], COMUN),
    V0: ["V0", "V1", "V2@", "V3", "V4a", "V4b", "V4c", "V5", "V6", "V7", "V8"].concat(COMUN_SIN_J0),
    Y0: ["Y0", "Y1", "Y2", "Y3a", "Y3b", "Y3c", "Y4", "Y5", "Y6", "Y7", "Y7b", "Y8"].concat(COMUN_SIN_J0),
    L0: ["L0", "L1", "L2", "L3", "X1", "X2", "X3", "X4", "L4", "L5", "L6", "L7", "L8"].concat(COMUN_SIN_J0),
    X0: serie("X", 0, 5).concat(COMUN_SIN_J0),
    F0: serie("F", 0, 8),
    J0: COMUN,
    S3: ["S3", "S3b", "S3c"]
  };
  var RESUMENES = {
    B3f: { claves: ["B2", "B3a", "B3b", "B3d", "B3e"], exige: ["B3a", "B3b"] },
    A7: {
      // cada pista cuenta solo si aceptó todos sus pasos
      claves: [
        function () {
          var a = respuesta("A2a"), b = respuesta("A2b");
          return a === "Sí" && b === "Sí" ? "Sí" : a === "No" || b === "No" ? "No" : "?";
        },
        function () { var r = respuesta("A3"); return r === 3 ? "Sí" : typeof r === "number" ? "No" : "?"; },
        "A4b", "A5b"
      ],
      variante: function (si) { return si >= 3 ? 0 : si >= 1 ? 1 : 2; }
    },
    V5: { claves: ["V4a", "V4b", "V4c"], minimo: 2 },
    Y4: { claves: ["Y3a", "Y3b", "Y3c"], minimo: 2 },
    L5: { claves: ["L2", "L3", "L4"], minimo: 2 }
  };

  /* ---------- Estado ---------- */
  var estado = { flujo: "INICIO", i: 0, desvio: null, ruta: null, resp: {}, hist: [] };
  var privadas = {};   // respuestas de preguntas privadas: solo en memoria, nunca se guardan

  function guardar() {
    try {
      var copia = { flujo: estado.flujo, i: estado.i, desvio: estado.desvio, ruta: estado.ruta, resp: estado.resp, hist: estado.hist.slice(-40) };
      localStorage.setItem(CLAVE, JSON.stringify(copia));
    } catch (e) { /* almacenamiento no disponible: se sigue sin guardar */ }
  }
  function cargar() {
    try {
      var s = JSON.parse(localStorage.getItem(CLAVE) || "null");
      if (s && FLUJOS[s.flujo]) { estado = s; estado.hist = estado.hist || []; estado.resp = estado.resp || {}; }
    } catch (e) { /* se empieza de cero */ }
  }
  function respuesta(codigo) {
    return codigo in privadas ? privadas[codigo] : estado.resp[codigo];
  }

  /* ---------- Resolución de códigos ---------- */
  function resolver(c) {
    if (c === "H@1" || c === "H@2") {
      var h0 = respuesta("H0");
      var religionPrimero = h0 === 1 || h0 === 2;
      var orden = religionPrimero ? ["H3", "H4"] : ["H4", "H3"];
      return c === "H@1" ? orden[0] : orden[1];
    }
    if (c === "E4@") {
      var e1 = respuesta("E1");
      return ["E4a", "E4b", "E4c", "E4d"][typeof e1 === "number" ? e1 : 3];
    }
    if (c === "V2@") {
      var v1 = respuesta("V1");
      return ["V2a", "V2b", "V2c", "V2d"][typeof v1 === "number" ? v1 : 3];
    }
    return c;
  }
  function flujoActual() { return FLUJOS[estado.flujo] || FLUJOS.INICIO; }
  function codigoActual() { return estado.desvio || resolver(flujoActual()[estado.i]); }
  function siguienteCodigo() {
    if (estado.desvio) return null;
    var f = flujoActual();
    return estado.i + 1 < f.length ? resolver(f[estado.i + 1]) : null;
  }
  function indiceEnFlujo(codigo) {
    var f = flujoActual();
    for (var k = 0; k < f.length; k++) if (resolver(f[k]) === codigo) return k;
    return -1;
  }
  function esDestinoValido(d) {
    return !!(P[d] || FLUJOS[d] || d === "inicio" || d === "panel" || P[d.replace(/^leer /, "").split("+")[0]]);
  }

  /* ---------- Navegación ---------- */
  function apilar() {
    estado.hist.push({ flujo: estado.flujo, i: estado.i, desvio: estado.desvio });
  }
  function ir(destino) {
    if (CREYENTES.indexOf(estado.ruta) >= 0 && (destino === "S1" || destino === "S2")) destino += "k";
    if (destino === "panel") { abrirPanel(); return; }
    if (destino.indexOf("leer ") === 0) { abrirLectura(destino.slice(5)); return; }   // lectura en ventana, sin salir de la ruta
    if (destino === "inicio") { apilar(); estado.flujo = "INICIO"; estado.i = 0; estado.desvio = null; pintar(); return; }
    apilar();
    var k = indiceEnFlujo(destino);
    if (k >= 0) { estado.i = k; estado.desvio = null; }
    else if (FLUJOS[destino]) {
      if (estado.flujo === "INICIO" || estado.flujo === "INICIO2" || estado.flujo === "D0") {
        estado.ruta = estado.flujo === "D0" ? "D0" : (destino === "INICIO2" ? null : destino);
      } else if (destino === "V0" || destino === "Y0") {
        estado.ruta = destino;                  // cambio entre las rutas de devotos y de orishas
      }
      estado.flujo = destino; estado.i = 0; estado.desvio = null;
    }
    else if (P[destino]) { estado.desvio = destino; }
    pintar();
  }
  function siguiente() {
    var s = siguienteCodigo();
    if (!s) return;
    apilar(); estado.i += 1; pintar();
  }
  function atras() {
    var h = estado.hist.pop();
    if (!h) return;
    estado.flujo = h.flujo; estado.i = h.i; estado.desvio = h.desvio;
    pintar();
  }

  /* ---------- Markdown mínimo ---------- */
  var LIBROS = "Génesis|Éxodo|Levítico|Números|Deuteronomio|Josué|Jueces|Rut|Samuel|Reyes|Crónicas|Esdras|Nehemías|Ester|Job|Salmos?|Proverbios|Eclesiastés|Cantares|Isaías|Jeremías|Lamentaciones|Ezequiel|Daniel|Oseas|Joel|Amós|Abdías|Jonás|Miqueas|Nahúm|Habacuc|Sofonías|Hageo|Zacarías|Malaquías|Mateo|Marcos|Lucas|Juan|Hechos|Romanos|Corintios|Gálatas|Efesios|Filipenses|Colosenses|Tesalonicenses|Timoteo|Tito|Filemón|Hebreos|Santiago|Pedro|Judas|Apocalipsis";
  var RE_REF = new RegExp("\\(((?:[1-3] )?(?:" + LIBROS + ") \\d+(?::\\d+(?:[-–]\\d+)?(?:, ?\\d+)*)?)", "g");
  var LETRAS = { "🅰": "A", "🅱": "B", "🅲": "C", "🅳": "D" };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function enlaceBiblia(ref) {
    var url = "https://www.biblegateway.com/passage/?search=" + encodeURIComponent(ref.replace("–", "-")) + "&version=RVR1960";
    return '<a href="' + url + '" target="_blank" rel="noopener" title="Leer en contexto (Reina-Valera 1960)">' + ref + "</a>";
  }
  function inl(s) {
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(RE_REF, function (m, ref) { return "(" + enlaceBiblia(ref); });
    s = s.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*(?=\S)([^*]+?)\*/g, "<em>$1</em>");
    Object.keys(LETRAS).forEach(function (k) {
      s = s.split(k).join("<span class='letra'>" + LETRAS[k] + "</span>");
    });
    s = s.replace(/✖/g, "<span class='tacha'>✖</span>");
    return s;
  }
  // Imagen en una línea propia: ![texto alternativo](img/foto.jpg) pie   o   ![](dibujo:nombre)
  function figura(alt, ruta, pie) {
    var dentro;
    if (ruta.indexOf("dibujo:") === 0) dentro = (C.dibujos || {})[ruta.slice(7)];
    else {
      var t = (C.fotos || {})[ruta];
      if (t) dentro = '<img src="' + esc(ruta) + '" alt="' + esc(alt).replace(/"/g, "&quot;") + '" width="' + t[0] + '" height="' + t[1] + '" loading="lazy" decoding="async">';
    }
    return dentro ? "<figure>" + dentro + (pie ? "<figcaption>" + inl(pie) + "</figcaption>" : "") + "</figure>" : "";
  }
  function md(src) {
    if (!src) return "";
    var L = src.split("\n"), out = [], i = 0, b;
    var inicioBloque = /^(!\[|#{2,4} |\s*>|\s*[-*] |\d+\. |\|)/;
    while (i < L.length) {
      var l = L[i], m;
      if (!l.trim()) { i++; continue; }
      if ((m = l.match(/^#{2,4} (.*)/))) { out.push("<h3>" + inl(m[1]) + "</h3>"); i++; continue; }
      if ((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*(.*)$/))) { out.push(figura(m[1], m[2], m[3])); i++; continue; }
      if (l.indexOf("![") === 0) { i++; continue; }     // imagen mal escrita: no se muestra
      if (/^\s*>/.test(l)) {
        b = [];
        while (i < L.length && /^\s*>/.test(L[i])) { b.push(L[i].replace(/^\s*>\s?/, "")); i++; }
        out.push("<blockquote>" + b.map(inl).join("<br>") + "</blockquote>");
        continue;
      }
      if (/^\s*[-*] /.test(l)) {
        b = [];
        while (i < L.length && /^\s*[-*] /.test(L[i])) { b.push(L[i].replace(/^\s*[-*] /, "")); i++; }
        out.push("<ul>" + b.map(function (x) { return "<li>" + inl(x) + "</li>"; }).join("") + "</ul>");
        continue;
      }
      if (/^\d+\. /.test(l)) {
        b = [];
        while (i < L.length && /^\d+\. /.test(L[i])) { b.push(L[i].replace(/^\d+\. /, "")); i++; }
        out.push("<ol start='" + parseInt(l, 10) + "'>" + b.map(function (x) { return "<li>" + inl(x) + "</li>"; }).join("") + "</ol>");
        continue;
      }
      if (l.charAt(0) === "|") {
        b = [];
        while (i < L.length && L[i].charAt(0) === "|") { b.push(L[i]); i++; }
        var filas = b.filter(function (f) { return !/^\|[\s|:-]+\|$/.test(f); }).map(function (f) {
          return f.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); });
        });
        var html = "<div class='tabla'><table>";
        filas.forEach(function (f, k) {
          var t = k === 0 ? "th" : "td";
          html += "<tr>" + f.map(function (c) { return "<" + t + ">" + inl(c) + "</" + t + ">"; }).join("") + "</tr>";
        });
        out.push(html + "</table></div>");
        continue;
      }
      b = [];
      while (i < L.length && L[i].trim() && !inicioBloque.test(L[i])) { b.push(L[i].trim()); i++; }
      out.push("<p>" + inl(b.join(" ")) + "</p>");
    }
    return out.join("");
  }

  /* ---------- Utilidades DOM ---------- */
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function boton(texto, fn, clase) {
    return el("button", { class: "btn " + (clase || ""), type: "button", onclick: fn }, inl(texto));
  }
  function desplegable(titulo, cuerpo, clase) {
    var d = el("details", clase ? { class: clase } : null);
    d.appendChild(el("summary", null, inl(titulo)));
    d.appendChild(el("div", null, md(cuerpo)));
    return d;
  }
  function limpiarComillas(t) { return t.replace(/^\*?"|"\*?$/g, ""); }

  /* ---------- Pintar una pantalla ---------- */
  function pintarPantalla(codigo, contenedor, soloLectura) {
    var p = P[codigo];
    if (!p) { contenedor.appendChild(el("p", null, "Pantalla no encontrada: " + esc(codigo))); return; }
    var tipo = (p.tipo || "").toLowerCase();
    var esPrivada = tipo.indexOf("privado") >= 0;
    var tarjeta = el("article", { class: "tarjeta" });
    tarjeta.appendChild(el("h1", { tabindex: "-1" }, inl(p.titulo)));
    var cuerpo = p.cuerpo;
    var variantes = p.variantes || [];
    var antes = [], propias = [], despuesRespuesta = null, letraPequena = [];

    // Variantes condicionadas
    if (codigo === "B1b" || codigo === "H1") {
      var origen = codigo === "B1b" ? "B1" : "H0";
      var idx = respuesta(origen);
      var v = variantes[typeof idx === "number" ? idx : variantes.length - 1];
      if (v) antes.push(v.texto);
    } else if (RESUMENES[codigo]) {
      var claves = RESUMENES[codigo].claves, si = 0;
      var n = 0;
      cuerpo = cuerpo.replace(/^- (✔\/✖\/\?|\(opción[^)]*\)) ?(.*)$/gm, function (m, marca, resto) {
        var k = claves[n++], r = typeof k === "function" ? k() : respuesta(k);
        if (marca.charAt(0) === "(") {
          var op = P[k] && P[k].opciones[r];
          var txt = op ? op.etiqueta.replace(/\*\*/g, "").replace(/:$/, "") : "sin responder";
          return "- 🔹 " + resto + " **" + txt + "**";
        }
        if (r === "Sí") si++;
        var s = r === "Sí" ? "✔" : r === "No" ? "✖" : "?";
        return "- " + s + " " + resto;
      });
      var R = RESUMENES[codigo];
      var fuerte = si >= (R.minimo || 3) && (R.exige || []).every(function (c) { return respuesta(c) === "Sí"; });
      var v2 = variantes[R.variante ? R.variante(si) : fuerte ? 0 : 1];
      if (v2) letraPequena.push({ texto: v2.texto, clase: "aviso" });
    } else {
      variantes.forEach(function (v) {
        var c = v.cond;
        if (/^Si (dice|respondes)/.test(c)) despuesRespuesta = v.texto;
        else if (/^Si en B3a/.test(c)) {
          if (respuesta("B3a") === "No" || respuesta("B3b") === "No") antes.push(v.texto);
        } else if (/^Si en A2/.test(c)) {
          if (respuesta("A2a") !== "Sí" || respuesta("A2b") !== "Sí") propias.push(v.texto);
        } else if (/^Ruta [A-Z]\d(, \w+ \d)?$/.test(c)) {
          // "Ruta K0" o "Ruta A0, A0b 2": texto propio de una ruta y, si se indica, de una respuesta (0 = la primera)
          var q = c.slice(5).split(/, | /);
          if (estado.ruta === q[0] && (!q[1] || respuesta(q[1]) === +q[2])) propias.push(v.texto);
        } else if (/^Aclaración/.test(c)) letraPequena.push({ texto: v.texto, clase: "pequeno" });
      });
    }
    antes.forEach(function (t) { tarjeta.appendChild(el("div", null, md(t))); });
    if (!soloLectura) propias.forEach(function (t) { tarjeta.appendChild(el("div", { class: "aviso" }, md(t))); });

    // Interactivos especiales (antes del cuerpo)
    if (codigo === "J7" && !soloLectura) tarjeta.appendChild(balanza());

    cuerpo = cuerpo.replace("[enlace]", location.origin + location.pathname);
    if (p.hechos && p.hechos.length) detective(p, cuerpo, tarjeta);
    else tarjeta.appendChild(el("div", { class: "cuerpo" }, md(cuerpo)));
    letraPequena.forEach(function (x) { tarjeta.appendChild(el("p", { class: x.clase }, inl(x.texto))); });

    // Casillas
    if (p.casillas && p.casillas.length) {
      var cas = el("div", { class: "casillas" });
      p.casillas.forEach(function (t) {
        var lab = el("label", { class: "casilla" });
        lab.appendChild(el("input", { type: "checkbox" }));
        lab.appendChild(el("span", null, inl(t)));
        cas.appendChild(lab);
      });
      tarjeta.appendChild(cas);
    }

    var acciones = el("div", { class: "acciones" });
    var hayEspera = false;
    var siguienteBtn = null;

    // Acuerdo: Sí / No / No estoy seguro
    if (tipo.indexOf("acuerdo") >= 0 && !soloLectura) {
      hayEspera = true;
      var grupo = el("div", { class: "acuerdo", role: "group", "aria-label": "Tu respuesta" });
      var extra = el("div");
      ["Sí", "No", "No estoy seguro"].forEach(function (op) {
        var b = boton(op, function () {
          if (esPrivada) privadas[codigo] = op; else estado.resp[codigo] = op;
          guardar();
          Array.prototype.forEach.call(grupo.children, function (x) { x.classList.remove("elegido"); });
          b.classList.add("elegido");
          extra.innerHTML = "";
          if (despuesRespuesta && op !== "Sí") extra.appendChild(el("div", { class: "respuesta" }, md(despuesRespuesta)));
          if (siguienteBtn) siguienteBtn.hidden = false;
        });
        if (respuesta(codigo) === op) b.classList.add("elegido");
        grupo.appendChild(b);
      });
      tarjeta.appendChild(grupo);
      tarjeta.appendChild(extra);
    }

    // Opciones (selector)
    if (p.opciones && p.opciones.length) {
      if (esPrivada) tarjeta.appendChild(el("p", { class: "privado" }, "🔒 Tu respuesta no se guarda ni se envía."));
      var lista = el("div", { class: "acciones" });
      var zona = el("div");
      var conDestino = p.opciones.some(function (o) { return o.destino; });
      if (!conDestino && !soloLectura) hayEspera = true;
      p.opciones.forEach(function (o, k) {
        var b = boton(o.etiqueta, function () {
          if (soloLectura) return;
          if (o.destino) { ir(o.destino); return; }
          if (esPrivada) privadas[codigo] = k; else estado.resp[codigo] = k;
          guardar();
          Array.prototype.forEach.call(lista.children, function (x) { x.classList.remove("elegido"); });
          b.classList.add("elegido");
          zona.innerHTML = "";
          var r = o.respuesta || p.comun;
          if (r) zona.appendChild(el("div", { class: "respuesta" }, md(limpiarComillas(r))));
          if (siguienteBtn) siguienteBtn.hidden = false;
        });
        if (respuesta(codigo) === k) b.classList.add("elegido");
        lista.appendChild(b);
        if (soloLectura && o.respuesta) lista.appendChild(el("div", { class: "respuesta" }, md(limpiarComillas(o.respuesta))));
      });
      tarjeta.appendChild(lista);
      tarjeta.appendChild(zona);
      var previa = respuesta(codigo);
      if (typeof previa === "number" && p.opciones[previa]) {
        var rr = p.opciones[previa].respuesta || p.comun;
        if (rr) zona.appendChild(el("div", { class: "respuesta" }, md(limpiarComillas(rr))));
      }
    }

    // Desplegables
    (p.desplegables || []).forEach(function (d) { tarjeta.appendChild(desplegable(d.titulo, d.cuerpo)); });

    // Pie de despedida en las salidas
    if (["S1", "S1k", "S2", "S2k", "S3c"].indexOf(codigo) >= 0 && P.SF) tarjeta.appendChild(el("div", { class: "aviso" }, md(P.SF.cuerpo)));
    if (codigo === "S2" && PLAN_JUAN.indexOf(estado.ruta) >= 0) {
      tarjeta.appendChild(el("p", { class: "aviso" }, inl("**En tu caso te sugerimos el Evangelio de Juan:** capítulos 1-3, 4-5, 6-7, 8-9, 10-11, 12-17 y 18-21, uno por día.")));
    }

    // Fuentes
    if (p.fuentes && p.fuentes.length) {
      var f = p.fuentes.map(function (x) { return x.replace(/^\*\*Fuentes?:?\*\*:?\s*/, ""); }).join("\n\n");
      tarjeta.appendChild(desplegable("📚 Fuentes", f, "fuentes"));
    }

    if (soloLectura) { contenedor.appendChild(tarjeta); return; }

    // Botones de navegación
    var sig = siguienteCodigo();
    if (codigo === "X0") sig = null;                // el menú de descubrimientos ya tiene sus opciones
    var explicitos = [];
    (p.botones || []).forEach(function (b) {
      var d = b.destino;
      var esContinuar = /^(Continuar|Siguiente|Seguir|Vamos|Empezar|Ya está)/i.test(b.etiqueta);
      if (/Biblia/i.test(d)) {
        var libro = PLAN_JUAN.indexOf(estado.ruta) >= 0 ? "Juan 1" : "Marcos 1";
        explicitos.push(el("a", { class: "btn", href: "https://www.biblegateway.com/passage/?search=" + encodeURIComponent(libro) + "&version=RVR1960", target: "_blank", rel: "noopener" },
          inl("Empezar hoy: leer " + libro + " ↗")));
        return;
      }
      if (!esDestinoValido(d)) return;
      if (esContinuar && !estado.desvio) return;
      explicitos.push(boton(b.etiqueta, function () { ir(d); }, d === sig ? "primario" : ""));
      if (d === sig) sig = null;
    });
    if (codigo === "S0" && estado.ruta === "B1" && explicitos.length === 3) {
      var inv = explicitos.splice(1, 1)[0];
      inv.insertAdjacentHTML("afterbegin", "<span class='etiqueta-extra'>Recomendado si aún tienes dudas</span>");
      explicitos.unshift(inv);
    }
    if (codigo === "F0") {
      serie("F", 1, 8).forEach(function (c) {
        if (P[c]) explicitos.push(boton(P[c].titulo, function () { ir(c); }));
      });
    }
    if (/^F[1-8]$/.test(codigo)) explicitos.push(boton("Volver al menú", function () { ir("F0"); }));
    if (sig) {
      siguienteBtn = boton("Continuar →", siguiente, "primario");
      if (hayEspera && respuesta(codigo) === undefined) siguienteBtn.hidden = true;
      acciones.appendChild(siguienteBtn);
    }
    explicitos.forEach(function (b) { acciones.appendChild(b); });
    if (["S2", "S2k", "S3c"].indexOf(codigo) >= 0) acciones.appendChild(boton("Volver al inicio", function () { ir("inicio"); }));
    if (hayEspera && sig) acciones.appendChild(el("button", { class: "enlace", type: "button", onclick: siguiente }, "Prefiero no responder y seguir"));
    tarjeta.appendChild(acciones);
    contenedor.appendChild(tarjeta);
  }

  /* ---------- El detective (J4) ---------- */
  function detective(p, cuerpo, tarjeta) {
    var trozos = cuerpo.split(/@@HECHOS@@|@@TEORIAS@@/);   // texto · hechos · texto · teorías · cierre
    var dicho = estado.resp.J4h = estado.resp.J4h || {};
    var repintar = [], probadas = 0, ultima = null;
    function aceptados() { return p.hechos.filter(function (h) { return dicho[h.letra] === "Sí"; }); }

    tarjeta.appendChild(el("div", { class: "cuerpo" }, md(trozos[0])));
    p.hechos.forEach(function (h) {
      var caja = el("div", { class: "hecho" }, md(h.letra + " " + h.texto));
      var grupo = el("div", { class: "acuerdo", role: "group", "aria-label": "¿Aceptas este hecho?" });
      [["Sí", "Lo acepto"], ["No", "No"], ["?", "No sé"]].forEach(function (op) {
        var b = boton(op[1], function () {
          dicho[h.letra] = op[0];
          guardar();
          marcar();
          repintar.forEach(function (f) { f(); });
        });
        b.setAttribute("data-valor", op[0]);
        grupo.appendChild(b);
      });
      function marcar() {
        Array.prototype.forEach.call(grupo.children, function (x) {
          var si = x.getAttribute("data-valor") === dicho[h.letra];
          x.classList.toggle("elegido", si);
          x.setAttribute("aria-pressed", String(si));
        });
      }
      marcar();
      caja.appendChild(grupo);
      tarjeta.appendChild(caja);
    });

    tarjeta.appendChild(el("div", { class: "cuerpo cierre" }, md(trozos[1])));
    var pista = el("p", { class: "pequeno" }, "Prueba al menos dos teorías para ver la última.");
    var cierre = el("div", { class: "cierre", hidden: "" });
    p.teorias.forEach(function (t) {
      var esFinal = t.titulo.indexOf("✅") === 0;
      var falla = esFinal ? [] : p.hechos.filter(function (h) { return t.marcas.indexOf(h.letra) >= 0; });
      var caja = el("div", { class: "teoria" + (esFinal ? " final" : "") });
      var resp = el("div", { class: "respuesta", hidden: "" });
      var vista = false;
      function pintarTeoria() {
        var mios = aceptados();
        var base = mios.length ? mios : p.hechos;          // sin respuestas: se muestran los cuatro
        var mal = base.filter(function (h) { return falla.indexOf(h) >= 0; });
        var fichas = base.map(function (h) {
          var no = mal.indexOf(h) >= 0;
          return "<span class='prueba " + (no ? "no" : "si") + "'>" + inl(h.letra) + (no ? " no lo explica" : " lo explica") + "</span>";
        }).join("");
        var n = base.length, quien = mios.length ? (n === 1 ? "Del hecho que aceptas" : "De los " + n + " hechos que aceptas") : "De los 4 hechos";
        var frase = mal.length ? quien + ", deja sin explicar " + (mal.length === n ? (n === 1 ? "ese mismo" : "todos") : mal.length) + "."
          : mios.length ? "Explica " + (n === 1 ? "el hecho que aceptas" : "los " + n + " hechos que aceptas") + "." : "Explica los 4 hechos.";
        resp.innerHTML = "<p class='pruebas'>" + fichas + "</p><p><strong>" + frase + "</strong></p>" + md(t.cuerpo);
      }
      caja.appendChild(boton(t.titulo, function () {
        resp.hidden = !resp.hidden;
        if (vista) return;
        vista = true;
        if (esFinal) { cierre.hidden = false; return; }
        probadas++;
        if (probadas === 2) { ultima.hidden = false; pista.hidden = true; }
      }));
      caja.appendChild(resp);
      pintarTeoria();
      repintar.push(pintarTeoria);
      if (esFinal) { caja.hidden = true; ultima = caja; tarjeta.appendChild(pista); }
      tarjeta.appendChild(caja);
    });
    function pintarCierre() {
      var mios = aceptados().map(function (h) { return h.letra; });
      var k = mios.length === 4 ? 0 : mios.length === 3 && mios.indexOf("🅱") < 0 ? 1 : mios.length ? 2 : 3;
      var respondio = Object.keys(dicho).length > 0;
      var v = p.variantes[k];
      cierre.innerHTML = (respondio && v ? "<div class='aviso'>" + md(v.texto) + "</div>" : "") + md(trozos[2] || "");
    }
    pintarCierre();
    repintar.push(pintarCierre);
    tarjeta.appendChild(cierre);
  }

  /* ---------- La balanza (J7) ----------
     Cada palabra se pone y se quita, tocándola abajo o en el propio platillo.
     Con la cruz puesta la balanza queda en equilibrio, haya obras o no. */
  function balanza() {
    var OBRAS = ["Ayudé a alguien", "Fui a la iglesia", "Doné dinero", "Me esforcé mucho", "Pedí perdón"];
    var puestas = [], conCruz = false, vioCruz = false;
    var caja = el("div", { class: "balanza" });
    caja.appendChild(el("p", { class: "pequeno" }, "¿Consigues equilibrarla con buenas obras? Toca una palabra para ponerla en la balanza y tócala otra vez para quitarla."));

    var escena = el("div", { class: "escena" });
    var viga = el("div", { class: "viga" });
    var izq = el("div", { class: "colgante izq" }, "<div class='plato'>Lo que se rompió</div>");
    var der = el("div", { class: "colgante der" });
    var plato = el("div", { class: "plato" });
    der.appendChild(plato);
    viga.appendChild(izq); viga.appendChild(der);
    escena.appendChild(el("div", { class: "soporte" }));
    escena.appendChild(viga);
    caja.appendChild(escena);

    var botones = {}, fichas = {};
    var obras = el("div", { class: "obras", role: "group", "aria-label": "Buenas obras" });
    var mensaje = el("p", { class: "pequeno mensaje" });
    var resultado = el("div");

    function ficha(texto, clase, nombre, quitar) {
      return el("button", { class: "ficha " + clase, type: "button", "aria-label": "Quitar de la balanza: " + nombre, onclick: quitar }, texto);
    }
    function alternar(t) {
      var k = puestas.indexOf(t);
      if (k < 0) {
        puestas.push(t);
        fichas[t] = ficha(esc(t) + " <span aria-hidden='true'>✕</span>", "", t, function () { alternar(t); botones[t].focus({ preventScroll: true }); });
        plato.appendChild(fichas[t]);
      } else {
        puestas.splice(k, 1);
        plato.removeChild(fichas[t]);
      }
      actualizar();
    }
    function alternarCruz() {
      conCruz = !conCruz;
      if (conCruz) {
        vioCruz = true;
        fichas.cruz = ficha("✝", "cruz", "la cruz", function () { alternarCruz(); bCruz.focus({ preventScroll: true }); });
        plato.insertBefore(fichas.cruz, plato.firstChild);
      } else plato.removeChild(fichas.cruz);
      resultado.innerHTML = conCruz
        ? "<div class='respuesta'>" + md("**\"Consumado es\"** *(Juan 19:30)*: **pagado del todo**. Lo que tus obras no podían equilibrar, lo equilibró Jesús en la cruz.") + "</div>" : "";
      actualizar();
    }
    function actualizar() {
      var n = puestas.length;
      escena.style.setProperty("--giro", (conCruz ? 0 : -14 + n * 1.2) + "deg");
      OBRAS.forEach(function (t) { botones[t].setAttribute("aria-pressed", puestas.indexOf(t) >= 0 ? "true" : "false"); });
      bCruz.textContent = conCruz ? "Quitar la cruz" : vioCruz ? "Volver a poner la cruz" : "¿Y entonces?";
      mensaje.textContent = conCruz
        ? (n ? "Ahora quita tus obras, una por una. ¿Se mueve?" : "No hay ni una obra tuya, y sigue en equilibrio. Es un regalo. Las buenas obras vienen después, como agradecimiento.")
        : vioCruz ? "Sin la cruz, vuelve a caer."
        : n === 0 ? "El platillo derecho está vacío."
        : n < 3 ? "Se mueve un poco. Prueba con otra."
        : n < OBRAS.length ? "No basta. ¿Y si pones más?"
        : "Las pusiste todas, y la balanza sigue sin equilibrarse.";
    }
    OBRAS.forEach(function (t) {
      botones[t] = boton(t, function () { alternar(t); });
      obras.appendChild(botones[t]);
    });
    var bCruz = boton("¿Y entonces?", alternarCruz, "primario");
    caja.appendChild(mensaje);
    caja.appendChild(obras);
    caja.appendChild(el("div", { class: "obras" })).appendChild(bCruz);
    caja.appendChild(resultado);
    actualizar();
    return caja;
  }

  /* ---------- Pintar ---------- */
  var app = document.getElementById("app");
  function pintar() {
    app.innerHTML = "";
    var codigo = codigoActual();
    pintarPantalla(codigo, app, false);
    var f = flujoActual();
    var pct = estado.desvio || f.length < 3 ? 0 : Math.round(((estado.i + 1) / f.length) * 100);
    document.getElementById("progreso").style.width = pct + "%";
    document.getElementById("btn-atras").disabled = estado.hist.length === 0;
    guardar();
    window.scrollTo(0, 0);
    var h = app.querySelector("h1");
    if (h) h.focus({ preventScroll: true });
  }

  /* ---------- Panel "Pero ¿y…?" ---------- */
  var panel = document.getElementById("panel");
  var lectura = document.getElementById("lectura");
  var ultimoFoco = null;
  function normalizar(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  function pintarPanel(filtro) {
    var lista = document.getElementById("panel-lista");
    lista.innerHTML = "";
    var q = normalizar(filtro || "").trim();
    var total = 0;
    C.panel.categorias.forEach(function (cat) {
      var items = cat.items.filter(function (it) {
        return !q || normalizar(it.titulo + " " + it.etiquetas + " " + it.cuerpo).indexOf(q) >= 0;
      });
      if (!items.length) return;
      lista.appendChild(el("h3", { class: "panel-cat" }, esc(cat.titulo)));
      items.forEach(function (it) {
        total++;
        var d = el("details");
        d.appendChild(el("summary", null, inl(it.titulo)));
        var div = el("div", null, md(it.cuerpo));
        if (it.ver && it.ver.length) {
          var vm = el("div", { class: "ver-mas" });
          it.ver.forEach(function (c) {
            c = (C.alias || {})[c] || c;
            if (!P[c]) return;
            vm.appendChild(el("button", { class: "chip", type: "button", onclick: function () { abrirLectura(c); } }, "Ver más: " + inl(P[c].titulo)));
          });
          div.appendChild(vm);
        }
        if (it.fuentes && it.fuentes.length) div.appendChild(el("p", { class: "pequeno" }, inl(it.fuentes.join(" "))));
        d.appendChild(div);
        lista.appendChild(d);
      });
    });
    if (!total) lista.appendChild(el("p", { class: "vacio" }, "No encontramos esa pregunta. Prueba con otra palabra."));
  }
  function abrirCapa(capa) {
    ultimoFoco = document.activeElement;
    capa.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function cerrarCapa(capa) {
    capa.hidden = true;
    if (panel.hidden && lectura.hidden) document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  function abrirPanel() {
    pintarPanel(document.getElementById("panel-buscar").value);
    abrirCapa(panel);
    document.getElementById("panel-buscar").focus();
  }
  function abrirLectura(codigo) {
    var cuerpo = document.getElementById("lectura-cuerpo");
    cuerpo.innerHTML = "";
    codigo.split("+").forEach(function (c) { pintarPantalla(c, cuerpo, true); });
    abrirCapa(lectura);
    lectura.querySelector("[data-cerrar]").focus();
  }

  /* ---------- Arranque ---------- */
  document.getElementById("panel-pie").innerHTML = inl(C.panel.pie || "");
  document.getElementById("panel-buscar").addEventListener("input", function (e) { pintarPanel(e.target.value); });
  document.getElementById("btn-panel").addEventListener("click", abrirPanel);
  document.getElementById("btn-atras").addEventListener("click", atras);
  document.getElementById("btn-inicio").addEventListener("click", function () { ir("inicio"); });
  var reiniciar = document.getElementById("btn-reiniciar");
  var textoReiniciar = reiniciar.textContent;
  var esperaReinicio = null;
  reiniciar.addEventListener("click", function () {
    if (!esperaReinicio) {
      reiniciar.textContent = "¿Seguro? Pulsa otra vez para borrar tus respuestas";
      esperaReinicio = setTimeout(function () { reiniciar.textContent = textoReiniciar; esperaReinicio = null; }, 5000);
      return;
    }
    clearTimeout(esperaReinicio); esperaReinicio = null;
    reiniciar.textContent = textoReiniciar;
    try { localStorage.removeItem(CLAVE); } catch (e) { /* nada */ }
    estado = { flujo: "INICIO", i: 0, desvio: null, ruta: null, resp: {}, hist: [] };
    privadas = {};
    pintar();
  });
  [panel, lectura].forEach(function (capa) {
    capa.addEventListener("click", function (e) {
      if (e.target === capa || e.target.closest("[data-cerrar]")) cerrarCapa(capa);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!lectura.hidden) cerrarCapa(lectura);
    else if (!panel.hidden) cerrarCapa(panel);
  });

  cargar();
  pintar();
})();
