(() => {
  "use strict";

  // Relative path so it works on GitHub Pages project sites (user.github.io/repo/)
  const CARDS_BASE = "cards";
  const STORAGE_KEY = "party-games-state-v2";
  const COOKIE_NAME = "party_games_state_v2";

  const GAMES = {
    amigos: {
      id: "amigos",
      name: "Amigos de mierda",
      short: "Vota quién es el más… de la mesa",
      icon: "assets/icon-amigos.webp?v=2",
      className: "amigos",
      count: 111,
      path: "amigos",
      pad: 3,
    },
    mente: {
      id: "mente",
      name: "Mente vacuna",
      short: "Adivina lo que pensará la mayoría",
      icon: "assets/icon-mente.webp",
      className: "mente",
      count: 252,
      path: "mente",
      pad: 3,
    },
    wavelength: {
      id: "wavelength",
      name: "Wavelength",
      short: "Pistas en un espectro de opuestos",
      icon: "assets/icon-wavelength.webp?v=2",
      className: "wavelength",
      count: 250,
      path: "wavelength",
      pad: 3,
    },
    fastfriends: {
      id: "fastfriends",
      name: "Fast Friends",
      short: "Coincidid en la misma palabra antes de que suene el tiempo",
      icon: "assets/icon-fastfriends.webp",
      className: "fastfriends",
      count: 360,
      path: "fastfriends",
      pad: 3,
    },
    timesup: {
      id: "timesup",
      name: "Time's Up",
      short: "Adivina personajes en 3 fases",
      icon: "assets/icon-timesup.webp",
      className: "timesup",
      count: 354,
      path: "timesup",
      pad: 3,
    },
    impostor: {
      id: "impostor",
      name: "El Impostor",
      short: "Todos conocen la palabra… menos uno",
      icon: "assets/icon-impostor.webp",
      className: "impostor",
      count: 0,
      path: "impostor",
      pad: 3,
      noCards: true,
    },
    quiensoy: {
      id: "quiensoy",
      name: "¿Quién soy?",
      short: "Cada uno en su móvil · palabra en la frente",
      icon: "assets/icon-quiensoy.webp",
      className: "quiensoy",
      count: 0,
      path: "quiensoy",
      pad: 3,
      noCards: true,
    },
    reves: {
      id: "reves",
      name: "Al Revés",
      short: "Graba, escúchalo al revés e imítalo",
      icon: "assets/icon-reves.webp",
      className: "reves",
      count: 0,
      path: "reves",
      pad: 3,
      noCards: true,
    },
  };

  const RULES = {
    amigos: `
      <p class="meta">3–22 jugadores · 20–40 min · +18</p>
      <p>En <strong>Amigos de mierda</strong> puedes decirle a tus amigos lo que siempre pensaste… y nunca te atreviste.</p>
      <h4>Cómo se juega</h4>
      <ol>
        <li>🃏 Un jugador roba una carta del mazo y la lee en voz alta.</li>
        <li>Todos piensan un momento a quién de la mesa se ajusta mejor.</li>
        <li>A la cuenta de tres, todos votan <strong>señalando con el dedo</strong> 👉 a un jugador.</li>
        <li>Quien recibe más votos “gana” la carta y se la queda.</li>
        <li>El primero en conseguir <strong>5 cartas</strong> es coronado <em>Amigo de mierda</em> 👑.</li>
      </ol>
      <h4>Variantes</h4>
      <ul>
        <li>⏱️ <strong>Duración</strong>: para partidas más <strong>largas</strong>, se gana con <strong>7 cartas</strong>; para partidas más <strong>cortas</strong>, con <strong>4 cartas</strong>.</li>
      </ul>
      <p>🎭 <strong>Amigo invisible</strong> — las mismas reglas, pero antes de empezar cada jugador escribe en un papel el nombre de una persona o personaje que <em>no esté presente</em> y lo coloca delante suyo. Al momento de votar, se vota por el personaje del papel en lugar del jugador.</p>
      <p>🍻 <strong>Drinking</strong> — las mismas reglas, pero con bebidas:</p>
      <ul>
        <li>Siempre que alguien gana una votación <strong>sin ir al desempate</strong>, esa persona bebe.</li>
        <li>Si alguien gana una votación <strong>de manera unánime</strong>, bebe doble.</li>
        <li>Si en algún momento <strong>todos menos uno</strong> tienen cartas, el que no tiene cartas bebe.</li>
        <li>En caso de <strong>empate</strong>, todos beben.</li>
        <li>Si alguien <strong>se ríe</strong> 😂 mientras se está leyendo una carta, bebe.</li>
        <li>Siempre que un jugador <strong>se queje</strong> del resultado de una votación, ese jugador bebe.</li>
      </ul>
      <h4>En el móvil</h4>
      <ul>
        <li><strong>Swipe izquierda</strong> = siguiente · <strong>derecha</strong> = anterior.</li>
        <li><strong>Swipe arriba</strong>: quitar del mazo (se guarda en Quitadas).</li>
        <li><strong>🗑</strong>: ver quitadas, seleccionar y recuperar.</li>
        <li>El progreso se guarda al recargar.</li>
      </ul>
    `,
    mente: `
      <p class="meta">4–20 jugadores · party · familia</p>
      <p>En <strong>Mente vacuna</strong> no gana quien es más original: gana quien piensa como el grupo.</p>
      <h4>Preparación</h4>
      <ul>
        <li>🃏 Cartas de pregunta en un montón accesible.</li>
        <li>Cada jugador con hoja/lápiz (o apunten en el móvil).</li>
        <li>Fichas de puntuación y la “vaca rosa” 🌸 en el centro.</li>
      </ul>
      <h4>Cómo se juega</h4>
      <ol>
        <li>Un jugador elige una carta de pregunta y la lee en voz alta.<br><em>Ej.: «¿Cuál es tu casa de Hogwarts favorita?»</em></li>
        <li>Todos anotan en secreto la respuesta que creen que dará <strong>la mayoría</strong>.</li>
        <li>Se revelan las respuestas.</li>
        <li>Si coincidiste con la mayoría, sumas <strong>1 punto</strong> ⭐.</li>
        <li>Si diste una respuesta que <strong>nadie más</strong> ha dado, te llevas la <strong>vaca rosa</strong> 🌸.</li>
      </ol>
      <h4>Objetivo y vaca rosa</h4>
      <ul>
        <li>Gana quien llega a <strong>8 puntos</strong> sin tener la vaca rosa 👑.</li>
        <li>Tener la vaca rosa te impide ganar, hasta que otro jugador se la quede.</li>
      </ul>
      <p><img class="rules-img" src="assets/mente-reglas.webp" alt="Reglas Mente vacuna" /></p>
      <h4>En el móvil</h4>
      <ul>
        <li>← siguiente · → anterior · ↑ quitar · 🗑 quitadas · 🔀 barajar.</li>
      </ul>
    `,
    wavelength: `
      <p class="meta">2 equipos · juego social de adivinar en un espectro</p>
      <p><strong>Wavelength</strong>: un “médium” 🔮 conoce la diana de la ruleta y da una pista según la carta de opuestos.</p>
      <h4>Resumen de ronda</h4>
      <ol>
        <li>Equipos se turnan. Un jugador es el <strong>Médium</strong>.</li>
        <li>Gira la ruleta (pantalla cerrada) y mira en secreto la diana 🎯.</li>
        <li>Roba una carta con dos extremos (ej. <em>Frío ← → Caliente</em>).</li>
        <li>Da <strong>una sola pista</strong> 💡 que sitúe el concepto en el punto del espectro.</li>
        <li>Su equipo mueve el marcador; el rival puede apostar izquierda/derecha.</li>
        <li>Se abre la pantalla y se puntúa.</li>
      </ol>
      <h4>En el móvil</h4>
      <ul>
        <li>Móvil <strong>de lado</strong> delante de la ruleta. Flechas ◀ ▶ marcan los extremos.</li>
        <li>Español por defecto · <strong>ES/EN</strong> · <strong>📷</strong> foto de la carta.</li>
        <li>← siguiente · → anterior · ↑ quitar · 🗑 recuperar quitadas.</li>
      </ul>
    `,
    timesup: `
      <p class="meta">Equipos de 2 · 3 fases · turnos de 30 s</p>
      <p><strong>Time's Up</strong> ⏱: adivina el mayor número de personajes en tres fases cada vez más difíciles.</p>
      <h4>Preparación</h4>
      <ul>
        <li>Formad equipos (ideal: de 2 personas). Sentad de forma que los turnos se alternen entre equipos.</li>
        <li>🃏 Sacad <strong>40 o 20 cartas</strong> (elige arriba a la derecha) + 2 por jugador y repartidlas lo más equitativo posible.</li>
        <li>Cada jugador mira sus cartas y <strong>elige 2 para devolver</strong> a la caja.</li>
        <li>Juntad todas las cartas, barajad y formad un único mazo frente al jugador inicial.</li>
      </ul>
      <h4>Las 3 fases (mismo mazo)</h4>
      <ol>
        <li><strong>Fase I · Descripción</strong>: describe al personaje sin usar derivados del nombre. Sin límite de intentos, pero no puedes cambiar de carta hasta acertar.</li>
        <li><strong>Fase II · Una palabra</strong>: una única palabra (no derivada del nombre). Puedes pasar de carta (va al fondo del mazo) y el equipo tiene <em>una sola oportunidad</em> por carta.</li>
        <li><strong>Fase III · Gestos</strong>: solo gestos y sonidos 🎭. Igual que la fase II: puedes pasar de carta y solo hay una oportunidad por carta.</li>
      </ol>
      <h4>Puntuación</h4>
      <ul>
        <li>Cada acierto es <strong>1 punto</strong>: la carta se guarda como punto de victoria.</li>
        <li>Pulsa el botón <strong>🔴 o 🔵</strong> de abajo para asignar la carta al equipo y sumarle el punto (↩ deshace si te equivocas).</li>
        <li>La fase termina cuando el mazo se vacía; se suman los aciertos de todos los jugadores del equipo.</li>
        <li>Gana el equipo con más puntos tras las 3 fases 👑. En caso de empate, se comparte la victoria.</li>
      </ul>
      <h4>En el móvil</h4>
      <ul>
        <li>🗂 <strong>Preparar mazo</strong>: reparte y elige las cartas con las que jugaréis (↻ refresca la mano, ← Volver cambia la elección) y pulsa <em>Jugar</em>.</li>
        <li>⏱ <strong>temporizador de 30 s</strong> para cada turno (pulsa para iniciar/reiniciar).</li>
        <li>← siguiente · → anterior · 🔀 barajar · ↩ deshacer.</li>
        <li>▦ botón de equipos: ver las cartas ganadas y devolverlas al mazo entre fases.</li>
      </ul>
    `,
    fastfriends: `
      <p class="meta">2+ jugadores · asociación de palabras · rondas rápidas</p>
      <p><strong>Fast Friends</strong> 💚 es un juego de sincronización mental: tú y la persona que está a tu izquierda intentáis decir <strong>la misma palabra al mismo tiempo</strong>.</p>

      <h4>🎯 Objetivo</h4>
      <p>Conseguir que las dos respuestas coincidan. No gana quien encuentra la palabra más original, sino quien consigue pensar como su pareja.</p>

      <h4>🧩 Preparación</h4>
      <ul>
        <li>Sentaros formando un círculo o una fila y elegid quién juega con la persona de su izquierda.</li>
        <li>Dejad el <strong>móvil en el centro</strong>, con la carta visible para la pareja. El texto está girado para poder leerlo desde el lado del móvil.</li>
        <li>Si usáis las reglas originales, dejad preparadas las <strong>fichas de vida</strong>. Esta versión móvil no las descuenta automáticamente: retirad una ficha a mano cuando corresponda.</li>
      </ul>

      <h4>⏱ Cómo se juega</h4>
      <ol>
        <li>La pareja activa pulsa el <strong>temporizador</strong> ⏱. La duración queda oculta y se elige al azar entre 25 y 120 segundos.</li>
        <li>Leed la pista de la carta. A la cuenta de <strong>tres</strong>, cada persona dice en voz alta una palabra asociada, <strong>sin copiar a la otra</strong>.</li>
        <li>Si decís la <strong>misma palabra</strong>, tocad la zona verde 🟢. La carta se supera y pasa el turno a la siguiente pareja.</li>
        <li>Si las palabras son distintas, tocad la zona roja 🔴: la carta cambia y pasa el turno (ajustable en ⚙).</li>
        <li>Seguid intentándolo hasta coincidir o hasta que suene la bomba.</li>
      </ol>

      <h4>💣 Si se acaba el tiempo</h4>
      <ul>
        <li>La bomba marca el final de la ronda. La pareja activa pierde <strong>una ficha de vida</strong> y deja paso a la siguiente pareja.</li>
        <li>El confeti es solo una señal visual del móvil; no cambia el resultado.</li>
      </ul>

      <h4>📱 Controles del móvil</h4>
      <ul>
        <li>⏱ <strong>Temporizador</strong>: inicia o detiene una ronda; la cuenta no se muestra.</li>
        <li>🟢 <strong>Verde abajo</strong>: hemos coincidido y pasamos de carta.</li>
        <li>🔴 <strong>Rojo arriba</strong>: no hemos coincidido; la carta cambia y pasa el turno (ajustable en ⚙).</li>
        <li>👤 <strong>Marcador</strong>: puntuación opcional de la casa; las fichas de vida se llevan aparte.</li>
        <li>⚙ <strong>Ajustes</strong>: cambiar de tarjeta al fallar y velocidad del temporizador (rápido, normal, lento o personalizado).</li>
        <li>🔀 <strong>Barajar</strong>: mezcla el mazo. No hay swipe para cambiar de carta.</li>
      </ul>

      <h4>🏁 Fin de la partida</h4>
      <p>Seguid rotando las parejas y retirando fichas cuando suene la bomba. Terminad cuando se acabe el mazo o cuando vuestra mesa decida que una pareja sin fichas queda eliminada.</p>
    `,
    impostor: `
      <p class="meta">3–20 jugadores · social · sin cartas físicas</p>
      <p><strong>El Impostor</strong> (palabra secreta): casi todos reciben la misma palabra. Uno no la ve y tiene que colarse.</p>
      <h4>🎯 Objetivo</h4>
      <ul>
        <li><strong>Jugadores normales</strong>: descubrir quién es el impostor.</li>
        <li><strong>Impostor</strong>: averiguar la palabra sin que lo pillen.</li>
      </ul>
      <h4>🗣️ Cómo se juega (en la mesa)</h4>
      <ol>
        <li>Por turnos, cada persona da <strong>una pista</strong> sobre la palabra: ambigua, ni obvia ni rara de más.</li>
        <li>El impostor escucha y va tanteando sin delatarse.</li>
        <li>Tras una o varias rondas, <strong>votáis</strong> quién creéis que es el impostor.</li>
        <li>Si acertáis, gana el grupo. Si falláis, gana el impostor. Opcional: si lo pillan, puede intentar adivinar la palabra para salvarse.</li>
      </ol>
      <h4>📱 En el móvil</h4>
      <ol>
        <li>Pulsa <strong>Empezar</strong> y elige cuántos jugadores sois.</li>
        <li>Pasad el móvil: cada uno toca su carta, ve la palabra o “IMPOSTOR”, y pulsa listo para pasar al siguiente (sin que miren los demás).</li>
        <li>Cuando todos hayan mirado, dejad el móvil y jugad solo con la voz.</li>
      </ol>
      <p class="meta">Consejo: si das pistas muy claras ayudas al impostor; si son muy raras, pareces tú el impostor.</p>
    `,
    quiensoy: `
      <p class="meta">3+ jugadores · cada uno con su móvil · 10–30 min</p>
      <h4>🤔 Cómo se juega</h4>
      <ol>
        <li>Cada jugador abre esta página en <strong>su</strong> móvil y elige el mismo tema (o el que quiera).</li>
        <li>Sin mirar, se pone el móvil en la frente con la pantalla hacia fuera: todos ven quién es, menos él.</li>
        <li>Por turnos, cada uno hace preguntas de sí o no: “¿Soy una persona real?”, “¿Soy mujer?”, “¿Salgo en la tele?”…</li>
        <li>Si te dicen que sí, sigues preguntando; si es que no, pasa el turno.</li>
        <li>Gana quien adivine primero. Cuando aciertes, toca <strong>Otra</strong> para seguir.</li>
      </ol>
      <h4>📱 En el móvil</h4>
      <ol>
        <li>Elige un tema, <strong>Aleatorio</strong> (marcando qué temas entran) o <strong>Números</strong> (eliges el rango).</li>
        <li>La palabra sale en grande y en horizontal. <strong>🔄 Otra</strong> saca otra sin repetir; <strong>✕</strong> para salir.</li>
      </ol>
    `,
    reves: `
      <p class="meta">1+ jugadores · lo que dure la risa · micrófono</p>
      <h4>🎤 Cómo se juega</h4>
      <ol>
        <li>Alguien graba una frase, un nombre o un trozo de canción.</li>
        <li>Se escucha <strong>al revés</strong>: suena a idioma alienígena.</li>
        <li>Otro jugador intenta <strong>imitar</strong> ese sonido al revés lo mejor que pueda.</li>
        <li>La app da la vuelta a su imitación: si lo ha hecho bien, ¡se oirá la frase original!</li>
        <li>Variante: que el resto adivine qué frase era solo escuchándola al revés.</li>
      </ol>
      <h4>📱 En el móvil</h4>
      <ol>
        <li><strong>Arriba</strong>: pulsa para grabar y otra vez para parar.</li>
        <li><strong>Centro</strong>: reproduce la grabación al revés tantas veces como quieras.</li>
        <li><strong>Abajo</strong>: graba tu imitación; al parar se reproduce dada la vuelta. Vuelve a tocar ▶ para repetirla.</li>
      </ol>
      <p class="meta">Todo se procesa en tu móvil: no se sube ninguna grabación.</p>
    `,
  };

  // ---------- state ----------
  let wavelengthCards = [];
  let currentGameId = null;
  let decks = {};
  let wlLang = "es";
  let wlShowPhoto = false;
  let scorePlayersByGame = { amigos: [], mente: [], wavelength: [], timesup: [], fastfriends: [] };
  let scoreGameId = null;
  let timerHandle = null;
  let timerLeft = 0;
  let timesupSelected = null;
  let timesupSetup = null;
  let timesupTeams = { red: [], blue: [] };
  let fastfriendsFrases = [];
  let fastfriendsLives = 3;
  let ffSettings = { failAdvances: true, speedMode: "normal", customMin: 25, customMax: 90 };
  let timesupDeckSize = 40;
  let timesupHistory = [];
  let cardRotation = { amigos: false, mente: false, timesup: false };
  let impostorWords = [];
  let impostorSession = null; // { phase, playerCount, currentPlayer, word, impostorIndex, flipped }

  // removed sheet
  let removedGameId = null;
  let selectedRemoved = new Set();
  let previewRemovedId = null;

  // gesture
  let touchStart = null;
  let dragging = false;

  // ---------- DOM ----------
  const $ = (sel) => document.querySelector(sel);
  const views = {
    home: $("#view-home"),
    rules: $("#view-rules"),
    play: $("#view-play"),
    wavelength: $("#view-wavelength"),
    fastfriends: $("#view-fastfriends"),
    impostor: $("#view-impostor"),
    reves: $("#view-reves"),
    quiensoy: $("#view-quiensoy"),
  };

  function showView(name) {
    Object.values(views).forEach((v) => v.classList.remove("active"));
    views[name].classList.add("active");
  }

  function toast(msg, ms = 1600) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.hidden = true;
    }, ms);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  // ---------- persistence ----------
  function setCookie(name, value, days = 365) {
    const max = 3500;
    const chunks = [];
    for (let i = 0; i < value.length; i += max) {
      chunks.push(value.slice(i, i + max));
    }
    for (let i = 0; i < 30; i++) {
      document.cookie = `${name}_${i}=; Max-Age=0; path=/; SameSite=Lax`;
    }
    document.cookie = `${name}_n=${chunks.length}; Max-Age=${days * 86400}; path=/; SameSite=Lax`;
    chunks.forEach((chunk, i) => {
      document.cookie = `${name}_${i}=${encodeURIComponent(chunk)}; Max-Age=${days * 86400}; path=/; SameSite=Lax`;
    });
  }

  function getCookieChunks(name) {
    const map = Object.fromEntries(
      document.cookie
        .split(";")
        .map((c) => c.trim())
        .filter(Boolean)
        .map((c) => {
          const i = c.indexOf("=");
          return [c.slice(0, i), c.slice(i + 1)];
        })
    );
    const n = parseInt(map[`${name}_n`] || "0", 10);
    if (!n) return null;
    let out = "";
    for (let i = 0; i < n; i++) {
      const part = map[`${name}_${i}`];
      if (part == null) return null;
      out += decodeURIComponent(part);
    }
    return out;
  }

  function saveState() {
    const payload = {
      decks,
      wlLang,
      wlShowPhoto,
      playersByGame: scorePlayersByGame,
      timesupSelected,
      timesupSetup,
      cardRotation,
      fastfriendsLives,
      ffSettings,
      timesupTeams,
      timesupDeckSize,
      updatedAt: Date.now(),
    };
    const raw = JSON.stringify(payload);
    try {
      localStorage.setItem(STORAGE_KEY, raw);
    } catch (_) {}
    try {
      setCookie(COOKIE_NAME, raw);
    } catch (_) {}
  }

  function loadState() {
    const candidates = [];
    try {
      candidates.push(localStorage.getItem(STORAGE_KEY));
    } catch (_) {}
    try {
      candidates.push(localStorage.getItem("party-games-state-v1"));
    } catch (_) {}
    try {
      candidates.push(getCookieChunks(COOKIE_NAME));
    } catch (_) {}

    const states = candidates
      .filter(Boolean)
      .map((raw) => {
        try {
          return JSON.parse(raw);
        } catch (_) {
          return null;
        }
      })
      .filter(Boolean);

    if (!states.length) return null;
    return states.reduce((latest, state) => {
      if (!latest) return state;
      return (state.updatedAt || 0) >= (latest.updatedAt || 0)
        ? state
        : latest;
    }, null);
  }

  // ---------- deck helpers ----------
  function rangeIds(n) {
    return Array.from({ length: n }, (_, i) => i + 1);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function timesupDeckIds() {
    const teamSet = new Set([...timesupTeams.red, ...timesupTeams.blue]);
    const removedSet = new Set(decks.timesup ? decks.timesup.removed : []);
    let ids =
      timesupSelected && timesupSelected.length
        ? timesupSelected.slice()
        : rangeIds(GAMES.timesup.count);
    return ids.filter((x) => !teamSet.has(x) && !removedSet.has(x));
  }

  function defaultDeck(gameId) {
    const g = GAMES[gameId];
    if (g.noCards || !g.count) {
      return { order: [], index: 0, removed: [] };
    }
    let ids = rangeIds(g.count);
    if (gameId === "timesup" && timesupSelected && timesupSelected.length) {
      ids = timesupSelected;
    }
    if (gameId === "timesup") {
      ids = timesupDeckIds();
    }
    return {
      order: shuffle(ids),
      index: 0,
      removed: [],
    };
  }

  function ensureDecks(saved) {
    for (const id of Object.keys(GAMES)) {
      const g = GAMES[id];
      if (g.noCards || !g.count) {
        decks[id] = { order: [], index: 0, removed: [] };
        continue;
      }
      const s = saved && saved.decks && saved.decks[id];
      const valid = new Set(rangeIds(g.count));

      if (s && Array.isArray(s.order) && typeof s.index === "number") {
        let order = s.order.filter((x) => valid.has(x));
        let removed = Array.isArray(s.removed)
          ? s.removed.filter((x) => valid.has(x))
          : [];

        // no duplicates between order and removed
        const inOrder = new Set(order);
        removed = removed.filter((x) => !inOrder.has(x));

        if (id === "timesup") {
          // Time's Up: the deck is exactly what was saved; team cards are outside
          const teamSet = new Set([...timesupTeams.red, ...timesupTeams.blue]);
          order = order.filter((x) => !teamSet.has(x));
        } else {
          // cards missing from both ? put back in order (migration / repair)
          const known = new Set([...order, ...removed]);
          for (const n of valid) {
            if (!known.has(n)) order.push(n);
          }
        }

        // if order empty but we have data, keep empty order (all removed)
        if (order.length === 0 && removed.length === 0) {
          decks[id] = defaultDeck(id);
        } else {
          decks[id] = {
            order,
            removed,
            index:
              order.length === 0
                ? 0
                : Math.min(Math.max(0, s.index), order.length - 1),
          };
        }
      } else {
        decks[id] = defaultDeck(id);
      }
    }
  }

  function cardUrl(gameId, id) {
    const g = GAMES[gameId];
    const num = String(id).padStart(g.pad, "0");
    return `${CARDS_BASE}/${g.path}/${num}.webp`;
  }

  function currentId(gameId) {
    const d = decks[gameId];
    if (!d || !d.order.length) return null;
    return d.order[d.index];
  }

  function padId(id) {
    return String(id).padStart(3, "0");
  }

  const CARD_PRELOAD = 5;

  function preloadCards(gameId, fromIndex) {
    if (gameId === "fastfriends" || gameId === "impostor") return;
    if (GAMES[gameId] && GAMES[gameId].noCards) return;
    const d = decks[gameId];
    if (!d || !d.order.length) return;
    const start = fromIndex == null ? d.index + 1 : fromIndex;
    const current = currentId(gameId);
    const seen = new Set();
    let loaded = 0;
    for (let i = 0; i < d.order.length && loaded < CARD_PRELOAD; i++) {
      const id = d.order[(start + i) % d.order.length];
      if (id == null || id === current || seen.has(id)) continue;
      seen.add(id);
      loaded++;
      const img = new Image();
      img.src = cardUrl(gameId, id);
    }
  }

  function refreshCurrentView(gameId) {
    if (gameId === "wavelength") renderWavelength();
    else if (gameId === "fastfriends") renderFastFriends();
    else if (gameId === currentGameId) renderPlay();
    preloadCards(gameId);
  }

  function updateRemovedBadges(gameId) {
    const n = (decks[gameId] && decks[gameId].removed
      ? decks[gameId].removed.length
      : 0);
    if (gameId === "wavelength") {
      const el = $("#wl-removed-count");
      if (el) el.textContent = String(n);
    } else {
      const el = $("#removed-count");
      if (el) el.textContent = String(n);
    }
  }

  // ---------- home ----------
  function renderHome() {
    const list = $("#game-list");
    list.innerHTML = "";
    for (const g of Object.values(GAMES)) {
      const btn = document.createElement("button");
      btn.className = `game-card ${g.className}`;
      btn.type = "button";
      btn.innerHTML = `
        <div class="game-icon-wrap"><img src="${g.icon}" alt="" /></div>
        <div class="game-info">
          <h3>${g.name}</h3>
          <p>${g.short}</p>
        </div>
        <span class="game-arrow">›</span>
      `;
      btn.addEventListener("click", () => openRules(g.id));
      list.appendChild(btn);
    }
  }

  function openRules(gameId) {
    currentGameId = gameId;
    const g = GAMES[gameId];
    $("#rules-title").textContent = "Reglas";
    $("#rules-name").textContent = g.name;
    $("#rules-icon").src = g.icon;
    $("#rules-content").innerHTML = RULES[gameId];
    $("#btn-prepare-deck").hidden = gameId !== "timesup";
    $("#btn-deck-size").hidden = gameId !== "timesup";
    $("#btn-deck-size").textContent = String(timesupDeckSize);
    preloadCards(gameId, 0);
    showView("rules");
  }

﻿  // ---------- deck setup (Time's Up) ----------
  function getTimesupPlayerCount() {
    const input = $("#deck-player-count");
    const value = Number(input.value);
    return Math.min(22, Math.max(2, Number.isFinite(value) ? Math.round(value) : 4));
  }

  function updateDeckPlayerInfo() {
    const count = getTimesupPlayerCount();
    const total = timesupDeckSize + count * 2;
    $("#deck-player-count").value = String(count);
    $("#deck-pool-info").textContent = `Se repartirán ${total} cartas: ${timesupDeckSize} para el mazo y 2 por jugador para devolver.`;
  }

  function createTimesupSetup(playerCount) {
    const total = timesupDeckSize + playerCount * 2;
    const pool = shuffle(rangeIds(GAMES.timesup.count)).slice(0, total);
    const base = Math.floor(total / playerCount);
    const extra = total % playerCount;
    const hands = [];
    let cursor = 0;
    for (let i = 0; i < playerCount; i++) {
      const size = base + (i < extra ? 1 : 0);
      hands.push({ cards: pool.slice(cursor, cursor + size), returnIds: [] });
      cursor += size;
    }
    return { playerCount, currentPlayer: 0, hands, completed: false };
  }

  function openDeckSheet() {
    renderDeckSheet();
    $("#deck-sheet").hidden = false;
  }

  function closeDeckSheet() {
    $("#deck-sheet").hidden = true;
  }

  function renderDeckSheet() {
    if (!timesupSetup) renderDeckConfig();
    else if (timesupSetup.completed) renderDeckComplete();
    else renderDeckHand();
  }

  function renderDeckConfig() {
    $("#deck-title").textContent = "Preparar mazo";
    $("#deck-sub").textContent = "Primero repartimos las cartas entre los jugadores.";
    $("#deck-config").hidden = false;
    $("#deck-hand").hidden = true;
    $("#deck-complete").hidden = true;
    $("#btn-confirm-hand").hidden = true;
    updateDeckPlayerInfo();
  }

  function dealTimesup() {
    const playerCount = getTimesupPlayerCount();
    timesupSetup = createTimesupSetup(playerCount);
    timesupSelected = null;
    timesupTeams = { red: [], blue: [] };
    saveState();
    renderDeckSheet();
  }

  function renderDeckHand() {
    const handIndex = timesupSetup.currentPlayer;
    const hand = timesupSetup.hands[handIndex];
    const selected = new Set(hand.returnIds);
    $("#deck-title").textContent = `Jugador ${handIndex + 1} de ${timesupSetup.playerCount}`;
    $("#deck-sub").textContent = `Selecciona exactamente 2 cartas para devolver (${selected.size}/2).`;
    $("#deck-config").hidden = true;
    $("#deck-hand").hidden = false;
    $("#deck-complete").hidden = true;
    $("#btn-confirm-hand").hidden = false;
    $("#btn-back-hand").hidden = timesupSetup.currentPlayer === 0;
    const grid = $("#deck-hand-grid");
    grid.innerHTML = "";
    for (const id of hand.cards) {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "removed-tile timesup-hand-tile";
      if (selected.has(id)) tile.classList.add("selected");
      tile.innerHTML = `
        <img src="${cardUrl("timesup", id)}" alt="Carta ${padId(id)}" />
        <span class="tile-id">#${padId(id)}</span>
        <span class="check">&#10003;</span>
      `;
      tile.addEventListener("click", () => {
        const next = new Set(hand.returnIds);
        if (next.has(id)) next.delete(id);
        else if (next.size < 2) next.add(id);
        hand.returnIds = [...next];
        saveState();
        renderDeckHand();
      });
      grid.appendChild(tile);
    }
    const confirm = $("#btn-confirm-hand");
    confirm.disabled = selected.size !== 2;
    confirm.textContent = selected.size === 2 ? "Devolver 2 y continuar" : `Seleccionadas ${selected.size}/2`;
  }

  function backTimesupHand() {
    if (timesupSetup.currentPlayer === 0) return;
    timesupSetup.currentPlayer -= 1;
    saveState();
    renderDeckHand();
    toast("Volviendo al jugador " + (timesupSetup.currentPlayer + 1));
  }

  function refreshTimesupHand() {
    const handIndex = timesupSetup.currentPlayer;
    const hand = timesupSetup.hands[handIndex];
    const size = hand.cards.length;
    const used = new Set(timesupSetup.hands.flatMap((item) => item.cards));
    const remaining = rangeIds(GAMES.timesup.count).filter((x) => !used.has(x));
    if (remaining.length === 0) {
      toast("No quedan cartas nuevas");
      return;
    }
    const take = Math.min(size, remaining.length);
    hand.cards = shuffle(remaining).slice(0, take);
    hand.returnIds = [];
    saveState();
    renderDeckHand();
    toast(
      take < size
        ? "Mano nueva (solo quedaban " + take + " cartas)"
        : "Mano nueva"
    );
  }

  function confirmTimesupHand() {
    const hand = timesupSetup.hands[timesupSetup.currentPlayer];
    if (hand.returnIds.length !== 2) {
      toast("Selecciona 2 cartas para devolver");
      return;
    }
    if (timesupSetup.currentPlayer < timesupSetup.playerCount - 1) {
      timesupSetup.currentPlayer += 1;
      saveState();
      renderDeckHand();
      return;
    }
    const returned = new Set(timesupSetup.hands.flatMap((item) => item.returnIds));
    timesupSelected = timesupSetup.hands
      .flatMap((item) => item.cards)
      .filter((id) => !returned.has(id));
    timesupSetup.completed = true;
    saveState();
    renderDeckComplete();
  }

  function renderDeckComplete() {
    const deckSize = timesupDeckIds().length;
    const teamN = timesupTeams.red.length + timesupTeams.blue.length;
    $("#deck-title").textContent = "Mazo listo";
    $("#deck-sub").textContent =
      teamN > 0
        ? deckSize + " cartas en el mazo y " + teamN + " asignadas a los equipos."
        : "Hab" + String.fromCharCode(233) + "is elegido " + deckSize + " cartas para jugar.";
    $("#deck-config").hidden = true;
    $("#deck-hand").hidden = true;
    $("#deck-complete").hidden = false;
    $("#btn-confirm-hand").hidden = true;
    $("#deck-final-count").textContent = deckSize + " cartas preparadas";
    $("#btn-deck-play").textContent = "Jugar con " + deckSize + " cartas";
  }

  function startPreparedTimesup() {
    if (!timesupSelected || !timesupSelected.length) return;
    decks.timesup = defaultDeck("timesup");
    saveState();
    closeDeckSheet();
    showView("play");
    renderPlay();
    toast("Mazo preparado con " + timesupDeckIds().length + " cartas");
  }

  function resetTimesupSetup() {
    timesupSetup = null;
    timesupSelected = null;
    saveState();
    renderDeckConfig();
  }

  // ---------- card rotation (amigos / mente / timesup) ----------
  function isCardViewerGame(gameId) {
    return gameId === "amigos" || gameId === "mente" || gameId === "timesup";
  }

  function applyCardRotation() {
    const img = $("#card-image");
    const face = $("#card-face");
    if (!img || !face) return;
    const rotated = isCardViewerGame(currentGameId) && !!cardRotation[currentGameId];
    if (!rotated) {
      face.style.width = "";
      face.style.height = "";
      img.style.width = "";
      img.style.height = "";
      img.style.transform = "";
      img.style.background = "";
      return;
    }
    face.style.width = "";
    face.style.height = "";
    const w = face.clientWidth || 1;
    const h = face.clientHeight || 1;
    img.style.width = "";
    img.style.height = "";
    img.style.transform = "rotate(90deg) scale(" + (h / w) + ")";
    img.style.transformOrigin = "center";
    img.style.background = "transparent";
  }

  function toggleCardRotation() {
    if (!isCardViewerGame(currentGameId)) return;
    cardRotation[currentGameId] = !cardRotation[currentGameId];
    saveState();
    applyCardRotation();
    toast(
      cardRotation[currentGameId]
        ? "Cartas giradas (todo el mazo)"
        : "Cartas en vertical"
    );
  }

  // ---------- end of deck (Time's Up) ----------
  const CONFETTI_COLORS = ["#ff4d6d", "#4d7cff", "#ffd166", "#2dd4bf", "#a78bfa", "#5eead4", "#ff8a5b"];

  function spawnConfetti() {
    const wrap = $("#confetti");
    if (!wrap || wrap.children.length > 0) return;
    for (let i = 0; i < 90; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.animationDelay = Math.random() * 2.5 + "s";
      piece.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      piece.style.animationIterationCount = "1";
      piece.style.width = 6 + Math.random() * 6 + "px";
      piece.style.height = 8 + Math.random() * 8 + "px";
      wrap.appendChild(piece);
    }
    clearTimeout(spawnConfetti._t);
    spawnConfetti._t = setTimeout(() => {
      clearConfetti();
    }, 9500);
  }

  function clearConfetti() {
    clearTimeout(spawnConfetti._t);
    const wrap = $("#confetti");
    if (wrap) wrap.innerHTML = "";
  }

  // ---------- Time's Up teams ----------
  function assignCurrentToTeam(color) {
    if (currentGameId !== "timesup") return;
    const d = decks.timesup;
    if (!d.order.length) return;
    const id = d.order.splice(d.index, 1)[0];
    timesupTeams[color].push(id);
    timesupHistory.push({ color, id });
    if (d.index >= d.order.length) d.index = Math.max(0, d.order.length - 1);
    saveState();
    renderPlay();
    toast("Carta para el equipo " + (color === "red" ? "rojo" : "azul"));
  }

  function undoLastAssignment() {
    if (currentGameId !== "timesup") return;
    const last = timesupHistory.pop();
    if (!last) {
      toast("No hay nada que deshacer");
      return;
    }
    const team = timesupTeams[last.color];
    const idx = team.indexOf(last.id);
    if (idx >= 0) team.splice(idx, 1);
    const d = decks.timesup;
    if (d.order.length === 0) {
      d.order = [last.id];
      d.index = 0;
    } else {
      const insertAt = Math.min(d.index, d.order.length);
      d.order.splice(insertAt, 0, last.id);
      d.index = insertAt;
    }
    saveState();
    renderPlay();
    toast("Deshecho: la carta vuelve a mostrarse");
  }

  function openTeamsSheet() {
    if (currentGameId !== "timesup") return;
    renderTeamsSheet();
    $("#teams-sheet").hidden = false;
  }

  function closeTeamsSheet() {
    $("#teams-sheet").hidden = true;
  }

  function renderTeamsSheet() {
    $("#team-red-total").textContent = timesupTeams.red.length;
    $("#team-blue-total").textContent = timesupTeams.blue.length;
    renderTeamGrid("red");
    renderTeamGrid("blue");
    const btn = $("#btn-teams-restore");
    btn.disabled = timesupTeams.red.length === 0 && timesupTeams.blue.length === 0;
  }

  function renderTeamGrid(color) {
    const grid = $("#team-" + color + "-grid");
    grid.innerHTML = "";
    if (!timesupTeams[color].length) {
      const empty = document.createElement("p");
      empty.className = "removed-empty";
      empty.textContent = "Sin cartas";
      grid.appendChild(empty);
      return;
    }
    timesupTeams[color].forEach((id) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "removed-tile";
      tile.innerHTML = `
        <img src="${cardUrl("timesup", id)}" alt="Carta ${padId(id)}" loading="lazy" />
        <span class="tile-id">#${padId(id)}</span>
      `;
      tile.addEventListener("click", () => openTeamViewer(id));
      grid.appendChild(tile);
    });
  }

  function openTeamViewer(id) {
    $("#team-viewer-img").src = cardUrl("timesup", id);
    $("#team-viewer").hidden = false;
  }

  function closeTeamViewer() {
    $("#team-viewer").hidden = true;
  }

  function returnAllTeamCards() {
    const d = decks.timesup;
    const toRestore = [...timesupTeams.red, ...timesupTeams.blue];
    if (!toRestore.length) return;
    timesupTeams = { red: [], blue: [] };
    if (d.order.length === 0) {
      d.order = toRestore.slice();
      d.index = 0;
    } else {
      const insertAt = Math.min(d.index + 1, d.order.length);
      d.order.splice(insertAt, 0, ...toRestore);
    }
    saveState();
    renderTeamsSheet();
    renderPlay();
    toast(
      toRestore.length === 1
        ? "1 carta devuelta al mazo"
        : toRestore.length + " cartas devueltas al mazo"
    );
  }

  // ---------- fast friends ----------
  function renderPhraseHtml(texto) {
    const partes = String(texto || "").split("____");
    return partes.map((parte, i) => {
      let out = "<span class=\"ff-word\">" + parte + "</span>";
      if (i < partes.length - 1) out += '<span class="ff-blank" aria-hidden="true"></span>';
      return out;
    }).join("");
  }

  function renderFastFriends() {
    const d = decks.fastfriends;
    const totalLeft = d.order.length;
    $("#ff-counter").textContent =
      totalLeft === 0 ? "0 en mazo" : d.index + 1 + " / " + totalLeft;
    $("#btn-ff-score").hidden = false;
    const cardEl = $("#ff-card");
    const back = $("#ff-card-back");
    ffSliding = false;
    const empty = $("#ff-empty");
    if (!totalLeft) {
      $("#ff-left").textContent = "";
      empty.hidden = false;
      back.hidden = true;
      cardEl.style.transform = "translateY(0) scale(1)";
      cardEl.style.opacity = "1";
      cardEl.style.transition = "";
      return;
    }
    empty.hidden = true;
    const id = currentId("fastfriends");
    const frase = fastfriendsFrases[id - 1];
    const texto = frase ? frase.texto : "";
    $("#ff-left").innerHTML = renderPhraseHtml(texto);

    const nextId = d.order[(d.index + 1) % d.order.length];
    if (nextId != null) {
      const nextFrase = fastfriendsFrases[nextId - 1];
      $("#ff-left-back").innerHTML = renderPhraseHtml(
        nextFrase ? nextFrase.texto : ""
      );
      back.hidden = false;
    } else {
      back.hidden = true;
    }

    cardEl.style.transition = "";
    cardEl.style.transform = "";
    cardEl.style.opacity = "";
    requestAnimationFrame(() => {
      fitFastFriendsText();
      fitFastFriendsText($("#ff-card-back"), $("#ff-left-back"));
      requestAnimationFrame(() => {
        fitFastFriendsText();
        fitFastFriendsText($("#ff-card-back"), $("#ff-left-back"));
      });
    });
  }

  function fitFastFriendsText(
    cardEl = $("#ff-card"),
    phraseEl = $("#ff-left")
  ) {
    const card = cardEl;
    const phrase = phraseEl;
    if (!card || !phrase || !phrase.textContent.trim()) return;
    const pad = 36;
    const maxAlong = Math.max(40, card.clientHeight - pad * 2);
    const maxAcross = Math.max(40, card.clientWidth - pad * 2);
    phrase.style.fontSize = "12px";
    let lo = 12;
    let hi = 160;
    let best = 12;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      phrase.style.fontSize = mid + "px";
      const along = phrase.scrollWidth;
      const across = phrase.scrollHeight;
      if (along <= maxAlong && across <= maxAcross) {
        best = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    phrase.style.fontSize = best + "px";
  }
  let ffSliding = false;

  function playCorrectSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      [0, 0.16].forEach((off, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = i === 0 ? 880 : 1318;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + off);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + off + 0.22);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + off);
        osc.stop(ctx.currentTime + off + 0.24);
      });
    } catch (_) {}
  }

  function playWrongSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      [0, 0.2].forEach((off, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.value = i === 0 ? 220 : 150;
        gain.gain.setValueAtTime(0.1, ctx.currentTime + off);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + off + 0.26);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + off);
        osc.stop(ctx.currentTime + off + 0.28);
      });
    } catch (_) {}
  }

  function ffVote(direction) {
    if (ffSliding) return;
    const d = decks.fastfriends;
    if (!d.order.length) return;
    const card = $("#ff-card");

    if (direction === "up") {
      playWrongSound();
      if (ffSettings.failAdvances) {
        ffSliding = true;
        card.style.transition = "transform 0.35s ease, opacity 0.35s ease";
        card.style.transform = "translateY(-120%)";
        card.style.opacity = "0";
        setTimeout(() => {
          goNext("fastfriends");
        }, 380);
      } else {
        card.classList.remove("ff-miss");
        void card.offsetWidth;
        card.classList.add("ff-miss");
        setTimeout(() => card.classList.remove("ff-miss"), 380);
        toast("No coincidís: probad otra vez");
      }
      return;
    }

    ffSliding = true;
    card.style.transition = "transform 0.35s ease, opacity 0.35s ease";
    playCorrectSound();
    card.style.transform = "translateY(120%)";
    card.style.opacity = "0";
    setTimeout(() => {
      goNext("fastfriends");
    }, 380);
  }

  function resetFastFriends() {
    decks.fastfriends = defaultDeck("fastfriends");
    saveState();
    renderFastFriends();
    toast("Mazo restaurado");
  }

  // ---------- scoreboard ----------
  function isScoreGame(gameId) {
    return (
      gameId === "amigos" ||
      gameId === "mente" ||
      gameId === "wavelength" ||
      gameId === "timesup" ||
      gameId === "fastfriends"
    );
  }

  function sanitizePlayers(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter((p) => p && typeof p.name === "string" && p.name.trim())
      .map((p) => ({
        name: p.name.trim().slice(0, 24),
        score: Number.isFinite(p.score) ? p.score : 0,
      }));
  }

  function loadScorePlayers(saved) {
    const savedByGame = saved && saved.playersByGame;
    const legacy = saved && Array.isArray(saved.players) ? saved.players : [];
    return {
      amigos: sanitizePlayers(
        savedByGame && Array.isArray(savedByGame.amigos)
          ? savedByGame.amigos
          : legacy
      ),
      mente: sanitizePlayers(
        savedByGame && Array.isArray(savedByGame.mente)
          ? savedByGame.mente
          : legacy
      ),
      wavelength: sanitizePlayers(
        savedByGame && Array.isArray(savedByGame.wavelength)
          ? savedByGame.wavelength
          : legacy
      ),
      timesup: sanitizePlayers(
        savedByGame && Array.isArray(savedByGame.timesup)
          ? savedByGame.timesup
          : legacy
      ),
      fastfriends: sanitizePlayers(
        savedByGame && Array.isArray(savedByGame.fastfriends)
          ? savedByGame.fastfriends
          : legacy
      ),
    };
  }

  function renderScoreboard(gameId = scoreGameId) {
    if (!isScoreGame(gameId)) return;
    const list = $("#scoreboard-list");
    const empty = $("#scoreboard-empty");
    const currentPlayers = scorePlayersByGame[gameId];
    $("#score-title").textContent = `Marcador - ${GAMES[gameId].name}`;
    $("#score-sub").textContent =
      `${currentPlayers.length} jugador${currentPlayers.length === 1 ? "" : "es"}`;
    list.innerHTML = "";
    empty.hidden = currentPlayers.length > 0;
    currentPlayers.forEach((p, i) => {
      const li = document.createElement("li");
      li.className = "player-row";
      li.innerHTML = `
        <button class="score-btn del" data-i="${i}" aria-label="Eliminar jugador">&times;</button>
        <span class="player-name">${escapeHtml(p.name)}</span>
        <div class="player-controls">
          <button class="score-btn minus" data-i="${i}" aria-label="Restar punto">−</button>
          <span class="player-score">${p.score}</span>
          <button class="score-btn plus" data-i="${i}" aria-label="Sumar punto">+</button>
        </div>
      `;
      list.appendChild(li);
    });
    list.querySelectorAll(".score-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.i);
        const players = scorePlayersByGame[scoreGameId];
        if (!players || !players[i]) return;
        if (btn.classList.contains("minus")) players[i].score -= 1;
        else if (btn.classList.contains("plus")) players[i].score += 1;
        else players.splice(i, 1);
        saveState();
        renderScoreboard(scoreGameId);
      });
    });
  }

  function openFfSettings() {
    const s = ffSettings;
    $("#ff-setting-fail").checked = s.failAdvances;
    document.querySelectorAll('input[name="ff-speed"]').forEach((r) => {
      r.checked = r.value === s.speedMode;
    });
    $("#ff-custom-min").value = s.customMin;
    $("#ff-custom-max").value = s.customMax;
    $("#ff-custom-speed").hidden = s.speedMode !== "custom";
    $("#ff-settings-sheet").hidden = false;
  }

  function closeFfSettings() {
    const s = ffSettings;
    s.failAdvances = $("#ff-setting-fail").checked;
    const checked = document.querySelector('input[name="ff-speed"]:checked');
    if (checked) s.speedMode = checked.value;
    const min = parseInt($("#ff-custom-min").value, 10);
    const max = parseInt($("#ff-custom-max").value, 10);
    if (Number.isFinite(min)) s.customMin = Math.max(1, Math.min(300, min));
    if (Number.isFinite(max)) s.customMax = Math.max(1, Math.min(300, max));
    if (s.customMax < s.customMin) s.customMax = s.customMin;
    $("#ff-settings-sheet").hidden = true;
    saveState();
  }

  function openScoreSheet(gameId = currentGameId) {
    if (!isScoreGame(gameId)) return;
    scoreGameId = gameId;
    renderScoreboard(gameId);
    $("#score-sheet").hidden = false;
  }

  function closeScoreSheet() {
    $("#score-sheet").hidden = true;
    scoreGameId = null;
  }

  function addPlayer() {
    const input = $("#score-input");
    const players = scorePlayersByGame[scoreGameId];
    if (!players) return;
    const name = input.value.trim().slice(0, 24);
    if (!name) {
      toast("Escribe un nombre");
      input.focus();
      return;
    }
    players.push({ name, score: 0 });
    input.value = "";
    saveState();
    renderScoreboard(scoreGameId);
    input.focus();
  }

  // ---------- round timer (Time's Up) ----------
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (_) {}
    }
    return audioCtx;
  }

  function playTick() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (_) {}
  }

  function playSynthBomb() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, t0);
      osc.frequency.exponentialRampToValueAtTime(26, t0 + 0.8);
      gain.gain.setValueAtTime(0.85, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 1);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 1.05);

      const dur = 0.6;
      const buffer = ctx.createBuffer(
        1,
        Math.floor(ctx.sampleRate * dur),
        ctx.sampleRate
      );
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.5, t0);
      nGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2500, t0);
      filter.frequency.exponentialRampToValueAtTime(100, t0 + dur);
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      src.start(t0);
      src.stop(t0 + dur);
    } catch (_) {}
  }

  let bombBuffer = null;

  function loadBombSound() {
    try {
      fetch("fastfriends/bomba_www.mp3")
        .then((res) => res.arrayBuffer())
        .then((buf) => {
          const ctx = getAudioCtx();
          if (!ctx) return;
          return ctx.decodeAudioData(buf);
        })
        .then((decoded) => {
          if (decoded) bombBuffer = decoded;
        })
        .catch(() => {});
    } catch (_) {}
  }

  function playBombSound() {
    const ctx = getAudioCtx();
    if (ctx && bombBuffer) {
      try {
        const src = ctx.createBufferSource();
        src.buffer = bombBuffer;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.9, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(
          0.001,
          ctx.currentTime + Math.max(0.05, bombBuffer.duration - 0.001)
        );
        src.connect(gain).connect(ctx.destination);
        src.start();
        return;
      } catch (_) {}
    }
    playSynthBomb();
  }

  function playBombConfetti() {
    const previous = $(".ff-confetti");
    if (previous) previous.remove();
    const host = document.createElement("div");
    host.className = "ff-confetti";
    host.setAttribute("aria-hidden", "true");
    document.body.appendChild(host);
    const vw = window.innerWidth;
    const duration = 2000;
    const colors = [
      "#ff4a5a",
      "#2fd572",
      "#ffd93d",
      "#ffffff",
      "#ff8a3d",
      "#4aa3ff",
      "#c86bff",
    ];
    for (let i = 0; i < 180; i++) {
      const piece = document.createElement("div");
      piece.className = "ff-confetti-piece";
      const size = 6 + Math.random() * 9;
      const startOffset = 20 + Math.random() * 80;
      piece.style.width = size + "px";
      piece.style.height = size + "px";
      piece.style.left = `calc(100% + ${startOffset}px)`;
      piece.style.top = Math.random() * 100 + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      host.appendChild(piece);
      const dist = vw + startOffset + size + 120;
      const rot = (Math.random() - 0.5) * 900;
      piece.animate(
        [
          { transform: "translate(0px, 0px) rotate(0deg)", opacity: 1 },
          {
            transform: `translateX(${-dist}px) rotate(${rot}deg)`,
            opacity: 0.12,
          },
        ],
        {
          duration,
          easing: "linear",
        }
      );
    }
    setTimeout(() => {
      host.remove();
    }, duration + 50);
  }

  function playEndBeep() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      for (let i = 0; i < 5; i++) {
        const base = i * 0.22;
        [0, 0.11].forEach((offset, j) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = j === 0 ? 1046 : 784;
          gain.gain.setValueAtTime(0.12, ctx.currentTime + base + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + base + offset + 0.07);
          osc.connect(gain).connect(ctx.destination);
          osc.start(ctx.currentTime + base + offset);
          osc.stop(ctx.currentTime + base + offset + 0.08);
        });
      }
    } catch (_) {}
  }


  const ROUND_SECONDS = 30;

  function ffRandomSeconds() {
    const s = ffSettings;
    let min;
    let max;
    if (s.speedMode === "rapido") {
      min = 10;
      max = 60;
    } else if (s.speedMode === "lento") {
      min = 45;
      max = 120;
    } else if (s.speedMode === "custom") {
      min = Math.max(1, Math.min(s.customMin || 10, 300));
      max = Math.max(min, Math.min(s.customMax || 60, 300));
    } else {
      min = 25;
      max = 90;
    }
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function timerEl() {
    return views.fastfriends.classList.contains("active")
      ? $("#btn-ff-timer")
      : $("#btn-timer");
  }

  function renderTimer() {
    const el = timerEl();
    if (views.fastfriends.classList.contains("active")) {
      el.textContent = "⏱";
    } else {
      el.textContent = `⏱ ${timerLeft}s`;
    }
    el.classList.toggle("running", timerHandle != null);
    el.classList.toggle("done", timerLeft === 0);
  }

  function clearTimer() {
    if (timerHandle != null) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    timerLeft = 0;
    const el = timerEl();
    if (el) {
      el.textContent = views.fastfriends.classList.contains("active")
        ? "⏱"
        : `⏱ ${ROUND_SECONDS}s`;
      el.classList.remove("running", "done");
    }
  }

  function toggleTimer() {
    if (timerHandle != null) {
      clearTimer();
      return;
    }
    const ctx = getAudioCtx();
    if (ctx && ctx.state === "suspended") {
      try { ctx.resume(); } catch (_) {}
    }
    if (views.fastfriends.classList.contains("active")) {
      loadBombSound();
    }
    timerLeft = views.fastfriends.classList.contains("active")
      ? ffRandomSeconds()
      : ROUND_SECONDS;
    timerHandle = setInterval(() => {
      timerLeft -= 1;
      if (timerLeft <= 0) {
        timerLeft = 0;
        clearTimer();
        if (views.fastfriends.classList.contains("active")) {
          playBombSound();
          playBombConfetti();
        } else {
          playEndBeep();
        }
        toast("¡Tiempo!");
        return;
      }
      playTick();
      renderTimer();
    }, 1000);
    renderTimer();
  }

  function startGame() {
    if (!currentGameId) return;
    if (currentGameId === "wavelength") {
      showView("wavelength");
      renderWavelength();
    } else if (currentGameId === "fastfriends") {
      showView("fastfriends");
      renderFastFriends();
    } else if (currentGameId === "impostor") {
      openImpostor();
    } else if (currentGameId === "quiensoy") {
      openQuienSoy();
    } else if (currentGameId === "reves") {
      openReves();
    } else {
      showView("play");
      renderPlay();
    }
    preloadCards(currentGameId);
  }

  // ---------- play (amigos / mente) ----------
  function renderPlay() {
    const g = GAMES[currentGameId];
    const d = decks[currentGameId];
    $("#btn-score-toggle").hidden = !isScoreGame(currentGameId) || currentGameId === "timesup";
    $("#btn-teams").hidden = currentGameId !== "timesup";
    $("#btn-timer").hidden = currentGameId !== "timesup";
    $("#btn-rotate-face").hidden = !isCardViewerGame(currentGameId);
    if (currentGameId === "timesup") {
      $("#btn-prev").textContent = "←";
      $("#btn-next").textContent = "→";
      $("#btn-remove").hidden = true;
      $("#btn-team-red").hidden = false;
      $("#btn-team-blue").hidden = false;
      $("#btn-undo").hidden = false;
      $("#btn-removed").hidden = true;
      $("#hint-remove").hidden = true;
    } else {
      $("#btn-prev").textContent = "← Anterior";
      $("#btn-next").textContent = "Siguiente →";
      $("#btn-remove").hidden = false;
      $("#btn-team-red").hidden = true;
      $("#btn-team-blue").hidden = true;
      $("#btn-undo").hidden = true;
      $("#btn-removed").hidden = false;
      $("#hint-remove").hidden = false;
    }
    $("#play-footer").classList.toggle("timesup-footer", currentGameId === "timesup");
    $("#team-red-count").textContent = timesupTeams.red.length;
    $("#team-blue-count").textContent = timesupTeams.blue.length;
    if (currentGameId !== "timesup") clearTimer();
    $("#play-title").textContent = g.name;
    const totalLeft = d.order.length;
    const removedN = d.removed.length;
    $("#play-counter").textContent =
      totalLeft === 0
        ? `0 en mazo · ${removedN} quitadas`
        : `${d.index + 1} / ${totalLeft} · ${removedN} quitadas`;
    updateRemovedBadges(currentGameId);

    const img = $("#card-image");
    const empty = $("#card-empty");
    const face = $("#card-face");
    face.style.transform = "";

    if (!totalLeft) {
      img.hidden = true;
      empty.hidden = false;
      if (currentGameId === "timesup") {
        $("#empty-title").textContent = "¡Fin de la fase!";
        $("#timesup-end").hidden = false;
        spawnConfetti();
      } else {
        $("#empty-title").textContent = "No quedan cartas";
        $("#timesup-end").hidden = true;
        clearConfetti();
      }
      return;
    }
    empty.hidden = true;
    img.hidden = false;
    clearConfetti();
    const id = currentId(currentGameId);
    img.src = cardUrl(currentGameId, id);
    img.alt = `Carta ${id}`;
    applyCardRotation();
  }

  function goNext(gameId = currentGameId) {
    const d = decks[gameId];
    if (!d.order.length) return;
    d.index = (d.index + 1) % d.order.length;
    saveState();
    refreshCurrentView(gameId);
  }

  function goPrev(gameId = currentGameId) {
    const d = decks[gameId];
    if (!d.order.length) return;
    d.index = (d.index - 1 + d.order.length) % d.order.length;
    saveState();
    refreshCurrentView(gameId);
  }

  function removeCurrent(gameId = currentGameId) {
    const d = decks[gameId];
    if (!d.order.length) return;
    const removed = d.order.splice(d.index, 1)[0];
    d.removed.push(removed);
    if (d.index >= d.order.length) d.index = Math.max(0, d.order.length - 1);
    saveState();
    toast(`Carta ${padId(removed)} quitada`);
    refreshCurrentView(gameId);
  }

  function shuffleDeck(gameId = currentGameId) {
    const d = decks[gameId];
    if (d.order.length < 2) {
      toast("Pocas cartas para barajar");
      return;
    }
    d.order = shuffle(d.order);
    d.index = 0;
    saveState();
    toast("Mazo barajado");
    refreshCurrentView(gameId);
  }

  function resetDeck(gameId = currentGameId) {
    if (gameId === "timesup" && decks.timesup && decks.timesup.order.length === 0) {
      // fin de fase: devolver las cartas de los equipos y limpiar el historial
      timesupTeams = { red: [], blue: [] };
      timesupHistory = [];
    }
    decks[gameId] = defaultDeck(gameId);
    saveState();
    toast("Mazo restaurado y barajado");
    refreshCurrentView(gameId);
  }

  // ---------- removed sheet ----------
  function openRemovedSheet(gameId) {
    removedGameId = gameId;
    selectedRemoved = new Set();
    previewRemovedId = null;
    renderRemovedSheet();
    $("#removed-sheet").hidden = false;
  }

  function closeRemovedSheet() {
    $("#removed-sheet").hidden = true;
    removedGameId = null;
    selectedRemoved = new Set();
    previewRemovedId = null;
  }

  function cardLabel(gameId, id) {
    if (gameId !== "wavelength") return "";
    const card = wavelengthCards.find((c) => c.id === id);
    if (!card) return "";
    if (wlLang === "en") {
      return `${capitalizePhrase(card.izquierda)} ← → ${capitalizePhrase(card.derecha)}`;
    }
    return `${capitalizePhrase(card.izquierda_es || card.izquierda)} ← → ${capitalizePhrase(card.derecha_es || card.derecha)}`;
  }

  function renderRemovedSheet() {
    const gameId = removedGameId;
    if (!gameId) return;
    const d = decks[gameId];
    const g = GAMES[gameId];
    const list = d.removed.slice().reverse(); // most recent first

    $("#removed-title").textContent = `Quitadas · ${g.name}`;
    $("#removed-sub").textContent =
      list.length === 0
        ? "Ninguna carta quitada"
        : `${list.length} carta${list.length === 1 ? "" : "s"} · toca para seleccionar (multi) · vista previa arriba`;

    const grid = $("#removed-grid");
    const empty = $("#removed-empty");
    grid.innerHTML = "";

    if (!list.length) {
      empty.hidden = false;
      grid.hidden = true;
      $("#removed-preview").hidden = true;
      $("#btn-restore").disabled = true;
      $("#removed-selected-count").textContent = "0 sel.";
      return;
    }

    empty.hidden = true;
    grid.hidden = false;

    for (const id of list) {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "removed-tile";
      if (selectedRemoved.has(id)) tile.classList.add("selected");
      if (previewRemovedId === id) tile.classList.add("previewing");
      tile.dataset.id = String(id);
      tile.innerHTML = `
        <img src="${cardUrl(gameId, id)}" alt="Carta ${padId(id)}" loading="lazy" />
        <span class="tile-id">#${padId(id)}</span>
        <span class="check">✓</span>
      `;
      tile.addEventListener("click", () => onRemovedTileClick(id));
      grid.appendChild(tile);
    }

    updateRemovedSelectionUI();
  }

  function onRemovedTileClick(id) {
    if (selectedRemoved.has(id)) {
      // segundo toque: deseleccionar
      selectedRemoved.delete(id);
      if (previewRemovedId === id) {
        const rest = [...selectedRemoved];
        previewRemovedId = rest.length ? rest[rest.length - 1] : null;
      }
    } else {
      selectedRemoved.add(id);
      previewRemovedId = id; // vista previa de la última seleccionada
    }
    renderRemovedSheet();
  }

  function updateRemovedSelectionUI() {
    const n = selectedRemoved.size;
    $("#removed-selected-count").textContent = `${n} sel.`;
    $("#btn-restore").disabled = n === 0;
    $("#btn-restore").textContent =
      n === 0 ? "Recuperar" : n === 1 ? "Recuperar 1" : `Recuperar ${n}`;

    const preview = $("#removed-preview");
    if (previewRemovedId != null && removedGameId) {
      preview.hidden = false;
      $("#removed-preview-img").src = cardUrl(removedGameId, previewRemovedId);
      $("#removed-preview-id").textContent = `#${padId(previewRemovedId)}`;
      $("#removed-preview-text").textContent = cardLabel(
        removedGameId,
        previewRemovedId
      );
    } else {
      preview.hidden = true;
    }
  }

  function selectAllRemoved() {
    if (!removedGameId) return;
    selectedRemoved = new Set(decks[removedGameId].removed);
    if (selectedRemoved.size && previewRemovedId == null) {
      previewRemovedId = decks[removedGameId].removed[
        decks[removedGameId].removed.length - 1
      ];
    }
    renderRemovedSheet();
  }

  function selectNoneRemoved() {
    selectedRemoved = new Set();
    previewRemovedId = null;
    renderRemovedSheet();
  }

  function restoreSelected() {
    if (!removedGameId || selectedRemoved.size === 0) return;
    const d = decks[removedGameId];
    const toRestore = [...selectedRemoved];
    const restoreSet = new Set(toRestore);

    d.removed = d.removed.filter((id) => !restoreSet.has(id));
    // insert restored cards after current index (or at start if empty)
    if (d.order.length === 0) {
      d.order = toRestore.slice();
      d.index = 0;
    } else {
      const insertAt = Math.min(d.index + 1, d.order.length);
      d.order.splice(insertAt, 0, ...toRestore);
    }

    saveState();
    toast(
      toRestore.length === 1
        ? `Carta ${padId(toRestore[0])} recuperada`
        : `${toRestore.length} cartas recuperadas`
    );

    selectedRemoved = new Set();
    previewRemovedId = null;
    renderRemovedSheet();
    refreshCurrentView(removedGameId);

    if (d.removed.length === 0) {
      // keep sheet open empty briefly so user sees it's empty, or close
      // close for cleaner UX
      closeRemovedSheet();
    }
  }

  // ---------- wavelength ----------
  function capitalizePhrase(value) {
    const text = String(value || "").trim();
    if (!text) return "—";
    return text.charAt(0).toLocaleUpperCase("es-ES") + text.slice(1);
  }

  function wlText(card) {
    if (!card) return { left: "—", right: "—" };
    if (wlLang === "en") {
      return {
        left: capitalizePhrase(card.izquierda),
        right: capitalizePhrase(card.derecha),
      };
    }
    return {
      left: capitalizePhrase(card.izquierda_es || card.izquierda),
      right: capitalizePhrase(card.derecha_es || card.derecha),
    };
  }

  function renderWavelength() {
    const d = decks.wavelength;
    const totalLeft = d.order.length;
    const removedN = d.removed.length;
    $("#wl-counter").textContent =
      totalLeft === 0
        ? `0 en mazo · ${removedN} quitadas`
        : `${d.index + 1} / ${totalLeft} · ${removedN} quitadas`;
    updateRemovedBadges("wavelength");
    $("#btn-wl-score-toggle").hidden = false;
    $("#btn-wl-lang").textContent = wlLang.toUpperCase();
    $("#btn-wl-photo").classList.toggle("active", wlShowPhoto);

    const spectrum = $("#wl-spectrum");
    const photoWrap = $("#wl-photo-wrap");
    const empty = $("#wl-empty");
    const cardEl = $("#wl-card");
    cardEl.style.transform = "";

    if (!totalLeft) {
      spectrum.style.visibility = "hidden";
      photoWrap.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    spectrum.style.visibility = "visible";

    const id = currentId("wavelength");
    const card = wavelengthCards.find((c) => c.id === id) || {
      id,
      archivo: `${padId(id)}.webp`,
      izquierda: "?",
      derecha: "?",
      izquierda_es: "?",
      derecha_es: "?",
    };
    const t = wlText(card);
    $("#wl-left").textContent = t.left;
    $("#wl-right").textContent = t.right;

    if (wlShowPhoto) {
      photoWrap.hidden = false;
      $("#wl-photo").src = cardUrl("wavelength", id);
    } else {
      photoWrap.hidden = true;
    }
  }

  // ---------- gestures (INVERTED: left = next, right = prev) ----------
  function bindGestures(el, gameIdGetter) {
    const onStart = (x, y) => {
      touchStart = { x, y, t: Date.now() };
      dragging = true;
    };
    const onMove = (x, y, targetEl) => {
      if (!dragging || !touchStart) return;
      const dx = x - touchStart.x;
      const dy = y - touchStart.y;
      const rotate = dx * 0.05;
      targetEl.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotate}deg)`;

      const gameId = gameIdGetter();
      const fb =
        gameId === "wavelength"
          ? $("#wl-swipe-feedback")
          : gameId === "fastfriends"
            ? $("#ff-swipe-feedback")
            : $("#swipe-feedback");
      if (!fb) return;
      if (Math.abs(dy) > Math.abs(dx) && dy < -40 && gameId !== "timesup" && gameId !== "fastfriends") {
        fb.textContent = "QUITAR";
        fb.className = "swipe-feedback show remove";
      } else if (dx < -50) {
        // swipe left → siguiente
        fb.textContent = "SIGUIENTE";
        fb.className = "swipe-feedback show next";
      } else if (dx > 50) {
        // swipe right → anterior
        fb.textContent = "ANTERIOR";
        fb.className = "swipe-feedback show prev";
      } else {
        fb.className = "swipe-feedback";
        fb.textContent = "";
      }
    };
    const onEnd = (x, y, targetEl) => {
      if (!dragging || !touchStart) return;
      dragging = false;
      const dx = x - touchStart.x;
      const dy = y - touchStart.y;
      const gameId = gameIdGetter();
      targetEl.style.transform = "";
      const fb =
        gameId === "wavelength"
          ? $("#wl-swipe-feedback")
          : gameId === "fastfriends"
            ? $("#ff-swipe-feedback")
            : $("#swipe-feedback");
      if (fb) {
        fb.className = "swipe-feedback";
        fb.textContent = "";
      }

      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      const threshold = 70;

      if (absY > absX && dy < -threshold && gameId !== "timesup" && gameId !== "fastfriends") {
        removeCurrent(gameId);
      } else if (absX > threshold) {
        // INVERTED: left = next, right = prev
        if (dx < 0) goNext(gameId);
        else goPrev(gameId);
      }
      touchStart = null;
    };

    el.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        const t = e.touches[0];
        onStart(t.clientX, t.clientY);
      },
      { passive: true }
    );
    el.addEventListener(
      "touchmove",
      (e) => {
        if (!dragging) return;
        e.preventDefault();
        const t = e.touches[0];
        const target =
          gameIdGetter() === "wavelength"
            ? $("#wl-card")
            : gameIdGetter() === "fastfriends"
              ? $("#ff-card")
              : $("#card-face");
        onMove(t.clientX, t.clientY, target);
      },
      { passive: false }
    );
    el.addEventListener(
      "touchend",
      (e) => {
        const t = e.changedTouches[0];
        const target =
          gameIdGetter() === "wavelength"
            ? $("#wl-card")
            : gameIdGetter() === "fastfriends"
              ? $("#ff-card")
              : $("#card-face");
        onEnd(t.clientX, t.clientY, target);
      },
      { passive: true }
    );

    el.addEventListener("mousedown", (e) => {
      onStart(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const target =
        gameIdGetter() === "wavelength"
            ? $("#wl-card")
            : gameIdGetter() === "fastfriends"
              ? $("#ff-card")
              : $("#card-face");
      if (
        !views.play.classList.contains("active") &&
        !views.wavelength.classList.contains("active")
      )
        return;
      onMove(e.clientX, e.clientY, target);
    });
    window.addEventListener("mouseup", (e) => {
      if (!dragging) return;
      const target =
        gameIdGetter() === "wavelength"
            ? $("#wl-card")
            : gameIdGetter() === "fastfriends"
              ? $("#ff-card")
              : $("#card-face");
      onEnd(e.clientX, e.clientY, target);
    });
  }


  // ---------- El Impostor ----------
  function getImpostorPlayerCount() {
    const input = $("#imp-player-count");
    const value = Number(input && input.value);
    return Math.min(20, Math.max(3, Number.isFinite(value) ? Math.round(value) : 5));
  }

  function openImpostor() {
    currentGameId = "impostor";
    impostorSession = {
      phase: "setup",
      playerCount: getImpostorPlayerCount(),
      currentPlayer: 0,
      word: "",
      impostorIndex: 0,
      flipped: false,
      pending: false,
    };
    showView("impostor");
    renderImpostor();
  }

  function renderImpostor() {
    const s = impostorSession;
    const setup = $("#imp-setup");
    const deal = $("#imp-deal");
    const done = $("#imp-done");
    if (!s) {
      setup.hidden = false;
      deal.hidden = true;
      done.hidden = true;
      $("#imp-counter").textContent = "—";
      return;
    }
    setup.hidden = s.phase !== "setup";
    deal.hidden = s.phase !== "deal";
    done.hidden = s.phase !== "done";

    if (s.phase === "setup") {
      $("#imp-player-count").value = String(s.playerCount || getImpostorPlayerCount());
      $("#imp-counter").textContent = "jugadores";
      const info = $("#imp-deck-info");
      info.hidden = false;
      info.textContent = `${impostorWords.length} palabras en el mazo`;
      return;
    }

    if (s.phase === "deal") {
      const n = s.playerCount;
      const i = s.currentPlayer + 1;
      $("#imp-counter").textContent = `${i} / ${n}`;
      $("#imp-deal-title").textContent = `Jugador ${i}`;
      $("#imp-deal-kicker").textContent = s.flipped ? "Míralo solo tú" : "Pasa el móvil";
      $("#imp-deal-hint").textContent = s.flipped
        ? "Memoriza tu rol y pulsa listo antes de pasar el móvil."
        : "Sin que miren los demás, toca la carta.";
      const card = $("#imp-card");
      card.classList.toggle("is-flipped", !!s.flipped);
      card.classList.toggle("imp-unflipping", !!s.pending);
      card.disabled = s.flipped || !!s.pending;
      $("#btn-imp-next").hidden = !s.flipped;
      $("#btn-imp-next").textContent =
        s.currentPlayer >= n - 1 ? "Listo · terminar" : "Listo · pasar al siguiente";

      const isImp = s.currentPlayer === s.impostorIndex;
      const front = $("#imp-card-front");
      front.classList.toggle("is-impostor", isImp);
      if (isImp) {
        $("#imp-role-label").textContent = "Tu rol";
        $("#imp-role-value").textContent = "IMPOSTOR";
        $("#imp-role-note").textContent = "No conoces la palabra. Escucha y finge.";
        $("#imp-front-badge").textContent = "🕵️";
      } else {
        $("#imp-role-label").textContent = "Palabra secreta";
        $("#imp-role-value").textContent = s.word;
        $("#imp-role-note").textContent = "No se la digas a nadie en voz alta.";
        $("#imp-front-badge").textContent = "💬";
      }
      fitImpostorWord();

      // progress dots (seen = ya miró, current = le toca ahora; sin spoilers:
      // el punto rojo solo se marca en la carta del propio impostor)
      const dots = $("#imp-progress");
      dots.innerHTML = "";
      const gap = 6;
      const wrapW = Math.max(120, dots.clientWidth || 300);
      // encoger los puntos si no caben (partidas con muchos jugadores)
      const size = Math.max(5, Math.min(10, Math.floor((wrapW - gap * (n - 1)) / n)));
      for (let p = 0; p < n; p++) {
        const dot = document.createElement("span");
        dot.className = "imp-dot";
        dot.style.width = size + "px";
        dot.style.height = size + "px";
        if (p < s.currentPlayer) dot.classList.add("is-seen");
        // el punto actual sigue iluminado aunque la carta esté girada
        if (p === s.currentPlayer) dot.classList.add("is-current");
        if (p === s.impostorIndex && p === s.currentPlayer && s.flipped) {
          dot.classList.add("is-impostor");
        }
        dots.appendChild(dot);
      }
      return;
    }

    // done
    $("#imp-counter").textContent = "listo";
    $("#imp-word-reveal").hidden = true;
    $("#imp-word-reveal").textContent = "";
    $("#btn-imp-show-word").hidden = false;
  }

  function beginImpostorDeal() {
    if (!impostorWords.length) {
      toast("No hay palabras cargadas");
      return;
    }
    const playerCount = getImpostorPlayerCount();
    const word = impostorWords[Math.floor(Math.random() * impostorWords.length)];
    const impostorIndex = Math.floor(Math.random() * playerCount);
    impostorSession = {
      phase: "deal",
      playerCount,
      currentPlayer: 0,
      word,
      impostorIndex,
      flipped: false,
      pending: false,
    };
    renderImpostor();
  }

  function flipImpostorCard() {
    const s = impostorSession;
    if (!s || s.phase !== "deal" || s.flipped || s.pending) return;
    s.flipped = true;
    renderImpostor();
  }

  function advanceImpostorPlayer() {
    const s = impostorSession;
    if (!s || s.phase !== "deal" || !s.flipped) return;
    if (s.currentPlayer >= s.playerCount - 1) {
      s.phase = "done";
      s.flipped = false;
      s.pending = false;
      renderImpostor();
      return;
    }
    // ocultamos el frente mientras gira: el siguiente rol no se renderiza
    // hasta que la carta esté boca abajo del todo
    const next = s.currentPlayer + 1;
    s.currentPlayer = next;
    s.flipped = false;
    s.pending = true;
    renderImpostor();
    clearTimeout(impostorSession._t);
    impostorSession._t = setTimeout(() => {
      const cur = impostorSession;
      if (cur && cur.phase === "deal" && cur.pending && cur.currentPlayer === next) {
        cur.pending = false;
        renderImpostor();
      }
    }, 680);
  }

  function fitImpostorWord() {
    const el = $("#imp-role-value");
    if (!el) return;
    const len = (el.textContent || "").length;
    let size = "2.4rem";
    if (len > 20) size = "1.15rem";
    else if (len > 16) size = "1.4rem";
    else if (len > 12) size = "1.7rem";
    else if (len > 8) size = "2rem";
    el.style.fontSize = size;
  }

  function revealImpostorWord() {
    const s = impostorSession;
    if (!s || !s.word) return;
    const el = $("#imp-word-reveal");
    el.hidden = false;
    el.classList.remove("show");
    // fuerza reflow para reiniciar la animación
    void el.offsetWidth;
    el.textContent = `«${s.word}»`;
    el.classList.add("show");
    $("#btn-imp-show-word").hidden = true;
  }

  // ---------- wire UI ----------
  // ---------- ¿Quién soy? (cada uno en su móvil) ----------
  const QS_KEY = "pg_quiensoy_v1";
  const qs = { data: null, cfg: null, mode: null, bags: {}, last: null, custom: [], pending: null };
  const QS_CUSTOM_KEY = "pg_quiensoy_custom_v1";
  const QS_PROMPT = (tema) => `Genera una lista de hasta 100 elementos para el juego "¿Quién soy?" (el de ponerse un nombre en la frente y adivinarlo con preguntas de sí o no).

TEMA: ${tema || "[escribe aquí el tema]"}

Requisitos:
- Que sean muy conocidos por gente joven en España.
- Nombres cortos, en español cuando exista traducción.
- Sin repetir y sin explicaciones.
- Devuelve SOLO la lista en una sola línea, separada por comas, sin numerar, sin comillas y sin texto antes ni después.

Ejemplo del formato exacto:
Shrek, Bob Esponja, Harry Potter, Pikachu, Mario, Elsa, Goku`;

  function qsLoadCustom() {
    try { qs.custom = JSON.parse(localStorage.getItem(QS_CUSTOM_KEY) || "[]") || []; } catch (_) { qs.custom = []; }
    if (!Array.isArray(qs.custom)) qs.custom = [];
    qs.custom = qs.custom.filter((c) => c && c.id && Array.isArray(c.words) && c.words.length);
  }
  function qsSaveCustom() {
    try { localStorage.setItem(QS_CUSTOM_KEY, JSON.stringify(qs.custom.slice(0, 30))); } catch (_) {
      toast("No se ha podido guardar (memoria llena)", 2500);
    }
  }
  function qsAll() {
    const all = Object.assign({}, qs.data || {});
    for (const c of qs.custom) all["c_" + c.id] = { name: c.name, icon: "✍️", words: c.words, custom: true };
    return all;
  }
  function qsParseWords(text) {
    const seen = new Set();
    const out = [];
    for (let w of String(text || "").split(/[,\n;\r\t]+/)) {
      w = w.trim().replace(/^(\d+[.)-]|[-*•])\s*/, "").replace(/^["'«“]+|["'»”.]+$/g, "").trim();
      if (!w || w.length > 60) continue;
      const k = w.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(w);
      if (out.length >= 500) break;
    }
    return out;
  }
  function qsAddCustom(name, words, opts = {}) {
    name = (name || "").trim().slice(0, 40) || "Mi lista";
    const sig = words.join("|").toLowerCase();
    let ex = qs.custom.find((c) => c.name === name && c.words.join("|").toLowerCase() === sig);
    if (ex) {
      qs.custom = [ex, ...qs.custom.filter((c) => c !== ex)];
    } else {
      ex = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, words, ts: Date.now() };
      qs.custom.unshift(ex);
    }
    qsSaveCustom();
    return ex;
  }

  // ---- compartir: lista dentro del enlace (#qs=...) ----
  function qsB64u(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function qsUnB64u(str) {
    const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  async function qsPipe(bytes, Stream) {
    const st = new Blob([bytes]).stream().pipeThrough(new Stream("deflate-raw"));
    return new Uint8Array(await new Response(st).arrayBuffer());
  }
  async function qsEncode(c) {
    const raw = new TextEncoder().encode(JSON.stringify({ n: c.name, w: c.words }));
    if (window.CompressionStream) {
      try { return "z" + qsB64u(await qsPipe(raw, CompressionStream)); } catch (_) {}
    }
    return "j" + qsB64u(raw);
  }
  async function qsDecode(token) {
    const kind = token[0];
    let bytes = qsUnB64u(token.slice(1));
    if (kind === "z") bytes = await qsPipe(bytes, DecompressionStream);
    const o = JSON.parse(new TextDecoder().decode(bytes));
    return { name: String(o.n || "Lista compartida"), words: qsParseWords((o.w || []).join(",")) };
  }
  async function qsShareUrl(c) {
    const base = location.origin + location.pathname;
    return `${base}#qs=${await qsEncode(c)}`;
  }
  async function qsShareWhatsApp(c) {
    const url = await qsShareUrl(c);
    const list = c.words.join(", ");
    const text = `¿Quién soy? · Lista «${c.name}» (${c.words.length} palabras):\n\n${list}\n\nÁbrela ya cargada en el juego:\n${url}`;
    try { await navigator.clipboard.writeText(list); toast("Lista copiada (separada por comas)"); } catch (_) {}
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  }
  function qsLoadQrLib() {
    if (window.qrcode) return Promise.resolve();
    return new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = "js/qrcode.js?v=1";
      sc.onload = res;
      sc.onerror = rej;
      document.head.appendChild(sc);
    });
  }
  async function qsShowQr(c) {
    let url;
    try {
      await qsLoadQrLib();
      url = await qsShareUrl(c);
      const q = window.qrcode(0, url.length > 1200 ? "L" : "M");
      q.addData(url, "Byte");
      q.make();
      $("#qs-qr-img").innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    } catch (e) {
      toast("Lista demasiado larga para un QR: usa Compartir", 3000);
      return;
    }
    $("#qs-qr-title").textContent = `«${c.name}» · ${c.words.length} palabras`;
    $("#qs-qr").hidden = false;
    $("#btn-qs-qr-copy").onclick = async () => {
      try { await navigator.clipboard.writeText(url); toast("Enlace copiado"); } catch (_) { toast("No se ha podido copiar"); }
    };
  }
  async function qsCheckHash() {
    const m = location.hash.match(/^#qs=([A-Za-z0-9_-]+)$/);
    if (!m) return;
    try {
      const got = await qsDecode(m[1]);
      if (!got.words.length) throw new Error("vacía");
      history.replaceState(null, "", location.pathname + location.search);
      if (!qs.cfg) qsLoadCfg();
      qsLoadCustom();
      const c = qsAddCustom(got.name, got.words);
      qs.pending = c.id;
      currentGameId = "quiensoy";
      await openQuienSoy();
      toast(`Lista «${c.name}» cargada (${c.words.length})`, 2600);
    } catch (_) {
      toast("El enlace de la lista no es válido", 2500);
    }
  }

  function qsRenderCustom() {
    const box = $("#qs-custom-list");
    box.innerHTML = "";
    $("#qs-custom-empty").hidden = qs.custom.length > 0;
    for (const c of qs.custom) {
      const row = document.createElement("div");
      row.className = "qs-crow" + (qs.pending === c.id ? " is-new" : "");
      row.innerHTML = `
        <button type="button" class="qs-crow-main" data-a="play">
          <span class="qs-crow-name"></span><span class="qs-crow-n">${c.words.length} palabras</span>
        </button>
        <div class="qs-crow-actions">
          <button type="button" class="qs-ibtn" data-a="wa" aria-label="Compartir por WhatsApp">📤</button>
          <button type="button" class="qs-ibtn" data-a="qr" aria-label="Ver QR">🔳</button>
          <button type="button" class="qs-ibtn" data-a="del" aria-label="Borrar">🗑️</button>
        </div>`;
      row.querySelector(".qs-crow-name").textContent = c.name;
      row.addEventListener("click", (e) => {
        const a = e.target.closest("[data-a]");
        if (!a) return;
        const act = a.dataset.a;
        if (act === "play") qsStart({ type: "topic", key: "c_" + c.id });
        else if (act === "wa") qsShareWhatsApp(c);
        else if (act === "qr") qsShowQr(c);
        else if (act === "del") {
          if (!confirm(`¿Borrar la lista «${c.name}»?`)) return;
          qs.custom = qs.custom.filter((x) => x !== c);
          qsSaveCustom();
          qsRenderSetup();
        }
      });
      box.appendChild(row);
    }
  }

  function qsLoadCfg() {
    let c = {};
    try { c = JSON.parse(localStorage.getItem(QS_KEY) || "{}") || {}; } catch (_) {}
    if (!Array.isArray(c.off)) c.off = [];
    if (!Number.isFinite(c.min)) c.min = 1;
    if (!Number.isFinite(c.max)) c.max = 100;
    qs.cfg = c;
  }
  function qsSaveCfg() {
    try { localStorage.setItem(QS_KEY, JSON.stringify(qs.cfg)); } catch (_) {}
  }
  function qsShuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  async function qsEnsureData() {
    if (qs.data) return true;
    try {
      const r = await fetch("assets/quiensoy.json?v=2");
      qs.data = await r.json();
      return true;
    } catch (_) {
      toast("No se han podido cargar las palabras", 2500);
      return false;
    }
  }

  function qsRenderSetup() {
    const list = $("#qs-topics");
    const rnd = $("#qs-random-list");
    list.innerHTML = "";
    rnd.innerHTML = "";
    qsRenderCustom();
    for (const [key, t] of Object.entries(qsAll())) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "qs-topic";
      b.innerHTML = `<span class="qs-topic-icon">${t.icon}</span><span class="qs-topic-name">${t.name}</span><span class="qs-topic-n">${t.words.length}</span>`;
      b.addEventListener("click", () => qsStart({ type: "topic", key }));
      list.appendChild(b);

      const lab = document.createElement("label");
      lab.className = "qs-check";
      const on = !qs.cfg.off.includes(key);
      lab.innerHTML = `<input type="checkbox" ${on ? "checked" : ""} data-key="${key}"/><span>${t.icon} ${t.name}</span>`;
      lab.querySelector("input").addEventListener("change", (e) => {
        const k = e.target.dataset.key;
        qs.cfg.off = qs.cfg.off.filter((x) => x !== k);
        if (!e.target.checked) qs.cfg.off.push(k);
        qsSaveCfg();
        qsRenderRandomCount();
      });
      rnd.appendChild(lab);
    }
    $("#qs-min").value = qs.cfg.min;
    $("#qs-max").value = qs.cfg.max;
    qsRenderRandomCount();
  }
  function qsRandomKeys() {
    const all = qsAll();
    return Object.keys(all).filter((k) => !qs.cfg.off.includes(k));
  }
  function qsRenderRandomCount() {
    const keys = qsRandomKeys();
    const all = qsAll();
    const n = keys.reduce((a, k) => a + all[k].words.length, 0);
    $("#qs-random-count").textContent = `${keys.length} temas · ${n} palabras`;
    $("#btn-qs-random").disabled = keys.length === 0;
  }

  function qsBagId(mode) {
    if (mode.type === "topic") return "t:" + mode.key;
    if (mode.type === "random") return "r:" + qsRandomKeys().join(",");
    return "n:" + mode.min + "-" + mode.max;
  }
  function qsFill(mode) {
    if (mode.type === "numbers") {
      const out = [];
      const span = mode.max - mode.min + 1;
      if (span <= 5000) {
        for (let i = mode.min; i <= mode.max; i++) out.push(String(i));
        return qsShuffle(out);
      }
      return null; // rango enorme: sorteo directo
    }
    const keys = mode.type === "topic" ? [mode.key] : qsRandomKeys();
    const out = [];
    const all = qsAll();
    for (const k of keys) if (all[k]) for (const w of all[k].words) out.push({ w, k });
    return qsShuffle(out);
  }
  function qsNext() {
    const mode = qs.mode;
    if (!mode) return;
    const id = qsBagId(mode);
    let bag = qs.bags[id];
    if (!bag || !bag.length) {
      bag = qsFill(mode);
      // evita repetir justo la última al rebarajar
      if (bag && bag.length > 1 && qs.last) {
        const lw = bag[bag.length - 1];
        if ((lw.w || lw) === qs.last) bag.unshift(bag.pop());
      }
      qs.bags[id] = bag;
    }
    let word, topic = null;
    if (bag === null) {
      word = String(mode.min + Math.floor(Math.random() * (mode.max - mode.min + 1)));
    } else {
      const it = bag.pop();
      if (typeof it === "string") word = it;
      else { word = it.w; topic = it.k; }
    }
    qs.last = word;
    const el = $("#qs-word");
    el.textContent = word;
    const tag = $("#qs-tag");
    if (mode.type === "numbers") tag.textContent = `🔢 ${mode.min}–${mode.max}`;
    else if (topic) { const t = qsAll()[topic]; tag.textContent = t ? `${t.icon} ${t.name}` : ""; }
    else tag.textContent = "";
    qsFit();
  }
  function qsFit() {
    const el = $("#qs-word");
    const box = $("#qs-wordbox");
    if (!el || !box) return;
    let size = 160;
    el.style.fontSize = size + "px";
    const bw = box.clientWidth, bh = box.clientHeight;
    let guard = 0;
    while ((el.scrollWidth > bw || el.scrollHeight > bh) && size > 18 && guard++ < 80) {
      size -= 4;
      el.style.fontSize = size + "px";
    }
  }

  async function qsEnterLandscape() {
    const root = document.documentElement;
    try {
      if (root.requestFullscreen && !document.fullscreenElement) await root.requestFullscreen({ navigationUI: "hide" });
    } catch (_) {}
    try {
      if (screen.orientation && screen.orientation.lock) await screen.orientation.lock("landscape");
    } catch (_) {}
  }
  function qsExitLandscape() {
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (_) {}
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (_) {}
  }

  function qsStart(mode) {
    if (mode.type === "random" && !qsRandomKeys().length) return;
    qs.mode = mode;
    qsEnterLandscape();
    $("#qs-setup").hidden = true;
    $("#qs-play").hidden = false;
    document.body.classList.add("qs-playing");
    qsNext();
    setTimeout(qsFit, 350);
  }
  function qsStop() {
    qs.mode = null;
    qsExitLandscape();
    $("#qs-play").hidden = true;
    $("#qs-setup").hidden = false;
    document.body.classList.remove("qs-playing");
  }

  async function openQuienSoy() {
    if (!qs.cfg) qsLoadCfg();
    qsLoadCustom();
    showView("quiensoy");
    $("#qs-play").hidden = true;
    $("#qs-setup").hidden = false;
    if (await qsEnsureData()) qsRenderSetup();
  }

  function wireQuienSoy() {
    $("#btn-qs-back").addEventListener("click", () => {
      qsStop();
      currentGameId = null;
      showView("home");
    });
    $("#btn-qs-random").addEventListener("click", () => qsStart({ type: "random" }));
    $("#btn-qs-numbers").addEventListener("click", () => {
      let a = parseInt($("#qs-min").value, 10);
      let b = parseInt($("#qs-max").value, 10);
      if (!Number.isFinite(a)) a = 1;
      if (!Number.isFinite(b)) b = 100;
      if (b < a) [a, b] = [b, a];
      a = Math.max(-1000000, a); b = Math.min(1000000, b);
      qs.cfg.min = a; qs.cfg.max = b; qsSaveCfg();
      qsStart({ type: "numbers", min: a, max: b });
    });
    $("#btn-qs-all").addEventListener("click", () => { qs.cfg.off = []; qsSaveCfg(); qsRenderSetup(); });
    $("#btn-qs-none").addEventListener("click", () => { qs.cfg.off = Object.keys(qsAll()); qsSaveCfg(); qsRenderSetup(); });
    $("#btn-qs-next").addEventListener("click", qsNext);
    const promptBox = $("#qs-prompt");
    const syncPrompt = () => { promptBox.value = QS_PROMPT($("#qs-ai-topic").value.trim()); };
    syncPrompt();
    $("#qs-ai-topic").addEventListener("input", () => {
      syncPrompt();
      $("#qs-custom-name").value = $("#qs-ai-topic").value; // arriba → abajo; abajo es editable sin tocar arriba
    });
    $("#btn-qs-copy-prompt").addEventListener("click", async () => {
      syncPrompt();
      try { await navigator.clipboard.writeText(promptBox.value); toast("Prompt copiado · pégalo en tu IA"); }
      catch (_) { promptBox.select(); document.execCommand && document.execCommand("copy"); toast("Prompt copiado"); }
    });
    $("#btn-qs-save-custom").addEventListener("click", () => {
      const words = qsParseWords($("#qs-custom-text").value);
      if (words.length < 3) { toast("Pon al menos 3 palabras separadas por comas", 2500); return; }
      const name = $("#qs-custom-name").value || $("#qs-ai-topic").value;
      const c = qsAddCustom(name, words);
      qs.pending = c.id;
      $("#qs-custom-text").value = "";
      $("#qs-custom-name").value = "";
      qsRenderSetup();
      toast(`Guardada «${c.name}» (${words.length})`);
    });
    $("#qs-custom-text").addEventListener("input", () => {
      const n = qsParseWords($("#qs-custom-text").value).length;
      $("#qs-custom-count").textContent = n ? `${n} palabras detectadas` : "";
    });
    $("#btn-qs-qr-close").addEventListener("click", () => { $("#qs-qr").hidden = true; });
    $("#qs-qr").addEventListener("click", (e) => { if (e.target.id === "qs-qr") $("#qs-qr").hidden = true; });
    $("#btn-qs-exit").addEventListener("click", qsStop);
    window.addEventListener("resize", () => { if (qs.mode) qsFit(); });
    if (screen.orientation && screen.orientation.addEventListener) {
      screen.orientation.addEventListener("change", () => { if (qs.mode) setTimeout(qsFit, 200); });
    }
  }

  // ---------- Al Revés (reverse audio) ----------
  // WAV mudo corto: desbloquea el <audio> dentro del gesto de "parar" (iOS).
  const REVES_SILENCE =
    "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

  const reves = { ctx: null, rec: null, stream: null, recSlot: null, chunks: [],
    buf: { orig: null, imit: null }, playing: null, t0: 0, tick: null,
    audio: null, url: null, left: false, plays: { orig: 0, imit: 0 } };

  function revesCtx() {
    if (!reves.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      reves.ctx = new AC();
    }
    if (reves.ctx.state === "suspended") reves.ctx.resume();
    return reves.ctx;
  }

  // iOS 16.4+: sin esto, tras getUserMedia la ruta se queda en el auricular.
  function revesSession(type) {
    try {
      const session = navigator.audioSession;
      if (session && "type" in session) session.type = type;
    } catch (_) {}
  }

  function revesReleaseMic() {
    const stream = reves.stream;
    reves.stream = null;
    if (!stream) return;
    stream.getTracks().forEach((t) => { try { t.stop(); } catch (_) {} });
  }

  function revesFmt(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function revesEnsureAudio() {
    if (reves.audio) return reves.audio;
    const a = document.createElement("audio");
    a.setAttribute("playsinline", "true");
    a.setAttribute("webkit-playsinline", "true");
    a.playsInline = true;
    a.preload = "auto";
    a.volume = 1;
    a.setAttribute("aria-hidden", "true");
    a.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none";
    document.body.appendChild(a);
    reves.audio = a;
    return a;
  }

  // El <audio>.play() de después de decodificar ya no está en el gesto.
  function revesArm() {
    if (reves.playing) return;
    const audio = revesEnsureAudio();
    try {
      audio.onended = null;
      audio.onerror = null;
      audio.muted = false;
      audio.volume = 1;
      audio.src = REVES_SILENCE;
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  function revesNormalize(buf) {
    let peak = 0;
    const chans = [];
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const data = buf.getChannelData(c);
      chans.push(data);
      for (let i = 0; i < data.length; i++) {
        const a = data[i] < 0 ? -data[i] : data[i];
        if (a > peak) peak = a;
      }
    }
    // Pico ≈ 0.95. Tope x8 para no disparar el ruido de una toma casi muda.
    if (!(peak > 0) || !Number.isFinite(peak)) return;
    const gain = Math.min(8, 0.95 / peak);
    if (gain === 1) return;
    for (let c = 0; c < chans.length; c++) {
      const data = chans[c];
      for (let i = 0; i < data.length; i++) {
        let v = data[i] * gain;
        if (v > 1) v = 1;
        else if (v < -1) v = -1;
        data[i] = v;
      }
    }
  }

  function revesReverse(buf) {
    const ctx = revesCtx();
    const out = ctx.createBuffer(buf.numberOfChannels, buf.length, buf.sampleRate);
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const src = buf.getChannelData(c);
      const dst = out.getChannelData(c);
      for (let i = 0, n = src.length; i < n; i++) dst[i] = src[n - 1 - i];
    }
    revesNormalize(out);
    return out;
  }

  function revesWav(buf) {
    const channels = buf.numberOfChannels;
    const rate = buf.sampleRate;
    const frames = buf.length;
    const block = channels * 2;
    const dataSize = frames * block;
    const ab = new ArrayBuffer(44 + dataSize);
    const view = new DataView(ab);
    const ws = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    ws(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    ws(8, "WAVE");
    ws(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * block, true);
    view.setUint16(32, block, true);
    view.setUint16(34, 16, true);
    ws(36, "data");
    view.setUint32(40, dataSize, true);
    const chans = [];
    for (let c = 0; c < channels; c++) chans.push(buf.getChannelData(c));
    let off = 44;
    for (let i = 0; i < frames; i++) {
      for (let c = 0; c < channels; c++) {
        let s = chans[c][i];
        if (s > 1) s = 1;
        else if (s < -1) s = -1;
        let n = Math.round(s < 0 ? s * 32768 : s * 32767);
        if (n > 32767) n = 32767;
        else if (n < -32768) n = -32768;
        view.setInt16(off, n, true);
        off += 2;
      }
    }
    return new Blob([new Uint8Array(ab)], { type: "audio/wav" });
  }

  function revesRevokeUrl() {
    if (!reves.url) return;
    const url = reves.url;
    reves.url = null;
    try { URL.revokeObjectURL(url); } catch (_) {}
  }

  function revesHaltAudio() {
    const audio = reves.audio;
    if (!audio) return;
    try {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
    } catch (_) {}
  }

  function revesStopPlay() {
    const was = reves.playing;
    reves.playing = null;
    // Si solo estaba el silencio de revesArm, no pausar: ese play() desbloquea iOS.
    if (was) revesHaltAudio();
    revesRevokeUrl();
    revesRender();
  }

  function revesPlay(slot) {
    const buf = reves.buf[slot];
    if (!buf || reves.left) return;
    const wasSame = reves.playing && reves.playing.slot === slot;
    const was = reves.playing;
    reves.playing = null;
    if (was) revesHaltAudio();
    revesRender();
    if (wasSame) {
      revesRevokeUrl();
      return; // toggle off
    }

    // El micro activo deja iOS en modo llamada (auricular, muy bajo).
    revesReleaseMic();
    revesCtx();
    revesSession("playback");

    let url;
    try {
      url = URL.createObjectURL(revesWav(buf));
    } catch (_) {
      toast("No se ha podido reproducir", 2200);
      return;
    }
    const prev = reves.url;
    reves.url = url;
    const token = {};
    let audio;
    try {
      audio = revesEnsureAudio();
      audio.onended = null;
      audio.onerror = null;
      audio.muted = false;
      audio.volume = 1;
      audio.playsInline = true;
      audio.src = url;
    } catch (_) {
      reves.url = prev;
      try { URL.revokeObjectURL(url); } catch (_) {}
      toast("No se ha podido reproducir", 2200);
      return;
    }
    // Revocar el blob anterior cuando el elemento ya no lo usa.
    if (prev && prev !== url) {
      try { URL.revokeObjectURL(prev); } catch (_) {}
    }
    reves.playing = { slot, token };
    const finish = () => {
      if (!reves.playing || reves.playing.token !== token) return;
      revesStopPlay();
    };
    audio.onended = () => {
      if (!reves.playing || reves.playing.token !== token) return;
      // ended del silencio de desbloqueo, si llega con el wav recién puesto
      if (Number.isFinite(audio.duration) && audio.duration > 0.25 && audio.currentTime < 0.05) return;
      finish();
    };
    audio.onerror = finish;
    let p;
    try {
      p = audio.play();
    } catch (_) {
      finish();
      toast("No se ha podido reproducir. Toca otra vez.", 2200);
      return;
    }
    // +1 solo cuando la reproducción arranca. Parar (toggle) sale antes; si play() falla, no suma.
    const countStart = () => {
      if (!reves.playing || reves.playing.token !== token) return;
      reves.plays[slot] += 1;
      revesRender();
    };
    if (p && typeof p.then === "function") p.then(countStart, () => {});
    else countStart();
    if (p && typeof p.catch === "function") {
      p.catch((err) => {
        if (!reves.playing || reves.playing.token !== token) return;
        revesStopPlay();
        if (err && err.name === "AbortError") return;
        toast("No se ha podido reproducir. Toca otra vez.", 2200);
      });
    }
    revesRender();
  }

  async function revesStartRec(slot) {
    revesStopPlay();
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      toast("Tu navegador no permite grabar audio", 2500);
      return;
    }
    revesCtx(); // unlock audio on this tap (iOS)
    revesSession("play-and-record");
    try {
      reves.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true },
      });
    } catch (e) {
      revesReleaseMic();
      revesSession("playback");
      toast("Sin permiso de micrófono. Actívalo en los ajustes del navegador.", 3000);
      return;
    }
    const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg"];
    const mime = types.find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    reves.chunks = [];
    reves.rec = mime ? new MediaRecorder(reves.stream, { mimeType: mime }) : new MediaRecorder(reves.stream);
    reves.recSlot = slot;
    reves.rec.ondataavailable = (e) => { if (e.data && e.data.size) reves.chunks.push(e.data); };
    reves.rec.onstop = () => revesFinishRec(slot);
    reves.rec.start();
    reves.t0 = Date.now();
    clearInterval(reves.tick);
    reves.tick = setInterval(revesRender, 250);
    revesRender();
  }

  function revesStopRec() {
    if (reves.rec && reves.rec.state !== "inactive") reves.rec.stop();
    clearInterval(reves.tick);
  }

  async function revesFinishRec(slot) {
    const rec = reves.rec;
    revesReleaseMic();
    // Salir del modo llamada mientras se decodifica, antes de reproducir.
    revesSession("playback");
    reves.rec = null;
    reves.recSlot = null;
    const blob = new Blob(reves.chunks, { type: (rec && rec.mimeType) || "audio/webm" });
    reves.chunks = [];
    revesRender();
    if (!blob.size) { toast("No se ha grabado nada", 2000); return; }
    try {
      const ab = await blob.arrayBuffer();
      const ctx = revesCtx();
      const decoded = await new Promise((res, rej) => {
        const p = ctx.decodeAudioData(ab, res, rej);
        if (p && p.then) p.then(res, rej);
      });
      reves.buf[slot] = revesReverse(decoded);
      if (slot === "orig") reves.buf.imit = null; // nueva frase → imitación anterior ya no vale
      reves.plays[slot] = 0;
      if (slot === "orig") reves.plays.imit = 0;
      revesRender();
      if (slot === "imit" && !reves.left) revesPlay("imit"); // como la app: al parar, suena dada la vuelta
    } catch (e) {
      toast("No se ha podido procesar el audio", 2500);
    }
  }

  function revesRender() {
    const recSlot = reves.recSlot;
    const secs = recSlot ? (Date.now() - reves.t0) / 1000 : 0;
    const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
    const tog = (id, cls, on) => { const el = $(id); if (el) el.classList.toggle(cls, !!on); };

    // 1 · grabar
    tog("#rv-rec", "is-rec", recSlot === "orig");
    tog("#rv-rec", "is-disabled", recSlot === "imit");
    set("#rv-rec-icon", recSlot === "orig" ? "⏹" : "🎙️");
    set("#rv-rec-label", recSlot === "orig" ? "Parar" : reves.buf.orig ? "Grabar otra vez" : "Grabar");
    set("#rv-rec-sub", recSlot === "orig" ? revesFmt(secs) : "Di una frase, un nombre o canta");

    // 2 · al revés
    const p1 = reves.playing && reves.playing.slot === "orig";
    tog("#rv-play", "is-disabled", !reves.buf.orig || !!recSlot);
    tog("#rv-play", "is-playing", p1);
    set("#rv-play-icon", p1 ? "⏹" : "▶");
    set("#rv-play-label", "Escuchar al revés");
    set("#rv-play-sub", reves.buf.orig ? `${revesFmt(reves.buf.orig.duration)} · toca las veces que quieras` : "Primero graba algo arriba");

    // 3 · imitar
    const p2 = reves.playing && reves.playing.slot === "imit";
    const imitRec = recSlot === "imit";
    tog("#rv-imit", "is-disabled", !reves.buf.orig || recSlot === "orig");
    tog("#rv-imit", "is-rec", imitRec);
    set("#rv-imit-icon", imitRec ? "⏹" : "🦜");
    set("#rv-imit-label", imitRec ? "Parar y dar la vuelta" : reves.buf.imit ? "Imitar otra vez" : "Imitar");
    set("#rv-imit-sub", imitRec ? revesFmt(secs)
      : reves.buf.imit ? "¿Suena como la frase original?" : "Copia lo que oíste al revés");
    const rp = $("#rv-imit-replay");
    if (rp) {
      rp.hidden = !reves.buf.imit || imitRec;
      rp.textContent = p2 ? "⏹" : "▶";
      rp.classList.toggle("is-playing", p2);
    }
    const paintPlays = (id, n) => {
      const el = $(id);
      if (!el) return;
      el.hidden = !(n > 0);
      el.textContent = n > 0 ? `🔁 ×${n}` : "";
    };
    paintPlays("#rv-play-count", reves.plays.orig);
    paintPlays("#rv-imit-count", reves.plays.imit);
  }

  function openReves() {
    reves.left = false;
    showView("reves");
    revesRender();
  }

  function closeReves() {
    reves.left = true;
    revesStopRec();
    revesStopPlay();
    if (reves.audio) {
      try { reves.audio.pause(); } catch (_) {}
    }
    revesReleaseMic();
    revesSession("playback");
    currentGameId = null;
    showView("home");
  }

  function wireReves() {
    $("#btn-rv-back").addEventListener("click", closeReves);
    $("#rv-rec").addEventListener("click", () => {
      if (reves.recSlot === "orig") revesStopRec();
      else if (!reves.recSlot) revesStartRec("orig");
    });
    $("#rv-play").addEventListener("click", () => {
      if (!reves.recSlot && reves.buf.orig) revesPlay("orig");
    });
    $("#rv-imit").addEventListener("click", (e) => {
      if (e.target && e.target.id === "rv-imit-replay") return;
      if (reves.recSlot === "imit") {
        revesStopRec();
        revesArm();
      }
      else if (!reves.recSlot && reves.buf.orig) revesStartRec("imit");
    });
    $("#rv-imit-replay").addEventListener("click", (e) => {
      e.stopPropagation();
      if (!reves.recSlot) revesPlay("imit");
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && reves.recSlot) revesStopRec();
    });
  }

  function wire() {
    $("#btn-rules-back").addEventListener("click", () => showView("home"));
    $("#btn-start").addEventListener("click", startGame);
    $("#btn-prepare-deck").addEventListener("click", openDeckSheet);

    // El Impostor
    $("#btn-imp-back").addEventListener("click", () => {
      clearTimeout(impostorSession && impostorSession._t);
      currentGameId = null;
      impostorSession = null;
      showView("home");
    });
    $("#btn-imp-minus").addEventListener("click", () => {
      const input = $("#imp-player-count");
      input.value = String(Math.max(3, getImpostorPlayerCount() - 1));
    });
    $("#btn-imp-plus").addEventListener("click", () => {
      const input = $("#imp-player-count");
      input.value = String(Math.min(20, getImpostorPlayerCount() + 1));
    });
    $("#imp-player-count").addEventListener("change", () => {
      $("#imp-player-count").value = String(getImpostorPlayerCount());
    });
    $("#btn-imp-deal").addEventListener("click", beginImpostorDeal);
    $("#imp-card").addEventListener("click", flipImpostorCard);
    $("#btn-imp-next").addEventListener("click", advanceImpostorPlayer);
    $("#btn-imp-show-word").addEventListener("click", revealImpostorWord);
    $("#btn-imp-again").addEventListener("click", () => {
      openImpostor();
    });

    $("#btn-play-back").addEventListener("click", () => {
      clearTimer();
      currentGameId = null;
      showView("home");
    });
    $("#btn-shuffle").addEventListener("click", () => shuffleDeck(currentGameId));
    $("#btn-prev").addEventListener("click", () => goPrev(currentGameId));
    $("#btn-next").addEventListener("click", () => goNext(currentGameId));
    $("#btn-remove").addEventListener("click", () => removeCurrent(currentGameId));
    $("#btn-reset-deck").addEventListener("click", () => resetDeck(currentGameId));
    $("#btn-removed").addEventListener("click", () => openRemovedSheet(currentGameId));

    $("#btn-wl-back").addEventListener("click", () => {
      clearTimer();
      currentGameId = null;
      showView("home");
    });
    $("#btn-wl-shuffle").addEventListener("click", () => shuffleDeck("wavelength"));
    $("#btn-wl-prev").addEventListener("click", () => goPrev("wavelength"));
    $("#btn-wl-next").addEventListener("click", () => goNext("wavelength"));
    $("#btn-wl-remove").addEventListener("click", () => removeCurrent("wavelength"));
    $("#btn-wl-reset").addEventListener("click", () => resetDeck("wavelength"));
    $("#btn-wl-removed").addEventListener("click", () => openRemovedSheet("wavelength"));
    $("#btn-wl-lang").addEventListener("click", () => {
      wlLang = wlLang === "es" ? "en" : "es";
      saveState();
      renderWavelength();
      toast(wlLang === "es" ? "Idioma: español" : "Language: English");
    });
    $("#btn-wl-photo").addEventListener("click", () => {
      wlShowPhoto = !wlShowPhoto;
      saveState();
      renderWavelength();
    });

    // removed sheet
    $("#btn-removed-close").addEventListener("click", closeRemovedSheet);
    $("#btn-removed-close-2").addEventListener("click", closeRemovedSheet);
    $("#removed-backdrop").addEventListener("click", closeRemovedSheet);
    $("#btn-select-all").addEventListener("click", selectAllRemoved);
    $("#btn-select-none").addEventListener("click", selectNoneRemoved);
    $("#btn-restore").addEventListener("click", restoreSelected);

    // teams (Time's Up)
    $("#btn-undo").addEventListener("click", undoLastAssignment);
    $("#btn-team-red").addEventListener("click", () => assignCurrentToTeam("red"));
    $("#btn-team-blue").addEventListener("click", () => assignCurrentToTeam("blue"));
    $("#btn-teams").addEventListener("click", openTeamsSheet);
    $("#btn-teams-close").addEventListener("click", closeTeamsSheet);
    $("#btn-teams-close-2").addEventListener("click", closeTeamsSheet);
    $("#teams-backdrop").addEventListener("click", closeTeamsSheet);
    $("#btn-teams-restore").addEventListener("click", returnAllTeamCards);
    $("#team-viewer-close").addEventListener("click", closeTeamViewer);
    $("#team-viewer-backdrop").addEventListener("click", closeTeamViewer);

    // card rotation
    $("#btn-rotate-face").addEventListener("click", toggleCardRotation);
    $("#card-image").addEventListener("load", () => {
      if (isCardViewerGame(currentGameId) && cardRotation[currentGameId]) applyCardRotation();
    });
    window.addEventListener("resize", () => {
      if (isCardViewerGame(currentGameId) && cardRotation[currentGameId]) applyCardRotation();
    });

    // scoreboard
    $("#btn-timer").addEventListener("click", toggleTimer);
    $("#btn-score-toggle").addEventListener("click", () => openScoreSheet(currentGameId));
    $("#btn-wl-score-toggle").addEventListener("click", () => openScoreSheet("wavelength"));
    $("#btn-score-add").addEventListener("click", addPlayer);
    $("#score-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addPlayer();
      }
    });
    $("#btn-score-close").addEventListener("click", closeScoreSheet);
    $("#btn-score-close-2").addEventListener("click", closeScoreSheet);
    $("#score-backdrop").addEventListener("click", closeScoreSheet);

    // deck setup
    $("#btn-deck-close").addEventListener("click", closeDeckSheet);
    $("#deck-backdrop").addEventListener("click", closeDeckSheet);
    $("#deck-player-count").addEventListener("input", updateDeckPlayerInfo);
    $("#btn-deck-size").addEventListener("click", () => {
      timesupDeckSize = timesupDeckSize === 40 ? 20 : 40;
      saveState();
      $("#btn-deck-size").textContent = String(timesupDeckSize);
      toast("Mazo de " + timesupDeckSize + " cartas");
    });
    $("#btn-deck-player-minus").addEventListener("click", () => {
      $("#deck-player-count").value = getTimesupPlayerCount() - 1;
      updateDeckPlayerInfo();
    });
    $("#btn-deck-player-plus").addEventListener("click", () => {
      $("#deck-player-count").value = getTimesupPlayerCount() + 1;
      updateDeckPlayerInfo();
    });
    $("#btn-deal-timesup").addEventListener("click", dealTimesup);
    $("#btn-back-hand").addEventListener("click", backTimesupHand);
    $("#btn-refresh-hand").addEventListener("click", refreshTimesupHand);
    $("#btn-confirm-hand").addEventListener("click", confirmTimesupHand);
    $("#btn-deck-play").addEventListener("click", startPreparedTimesup);
    $("#btn-deck-new").addEventListener("click", resetTimesupSetup);

    // fast friends
    $("#btn-ff-back").addEventListener("click", () => {
      clearTimer();
      currentGameId = null;
      showView("home");
    });
    window.addEventListener("resize", () => {
      if (views.fastfriends.classList.contains("active")) {
        fitFastFriendsText();
        fitFastFriendsText($("#ff-card-back"), $("#ff-left-back"));
      }
    });
    $("#btn-ff-shuffle").addEventListener("click", () => shuffleDeck("fastfriends"));
    $("#btn-ff-reset").addEventListener("click", resetFastFriends);
    $("#btn-ff-timer").addEventListener("click", toggleTimer);
    $("#btn-ff-score").addEventListener("click", () => openScoreSheet("fastfriends"));
    $("#btn-ff-settings").addEventListener("click", openFfSettings);
    $("#btn-ff-settings-close").addEventListener("click", closeFfSettings);
    $("#ff-settings-backdrop").addEventListener("click", closeFfSettings);
    document.querySelectorAll('input[name="ff-speed"]').forEach((r) => {
      r.addEventListener("change", () => {
        $("#ff-custom-speed").hidden = r.value !== "custom";
      });
    });
    $("#ff-red").addEventListener("click", () => ffVote("up"));
    $("#ff-green").addEventListener("click", () => ffVote("down"));

    bindGestures($("#deck-stage"), () => currentGameId);
    bindGestures($("#wl-stage"), () => "wavelength");

    window.addEventListener("keydown", (e) => {
      if (!$("#team-viewer").hidden) {
        if (e.key === "Escape") closeTeamViewer();
        return;
      }
      if (!$("#teams-sheet").hidden) {
        if (e.key === "Escape") closeTeamsSheet();
        return;
      }
      if (!$("#deck-sheet").hidden) {
        if (e.key === "Escape") closeDeckSheet();
        return;
      }
      if (!$("#score-sheet").hidden) {
        if (e.key === "Escape") closeScoreSheet();
        return;
      }
      if (!$("#removed-sheet").hidden) {
        if (e.key === "Escape") closeRemovedSheet();
        return;
      }
      if (!$("#ff-settings-sheet").hidden) {
        if (e.key === "Escape") closeFfSettings();
        return;
      }
      if (views.play.classList.contains("active")) {
        // inverted keyboard to match swipe feel: left = next
        if (e.key === "ArrowLeft") goNext(currentGameId);
        if (e.key === "ArrowRight") goPrev(currentGameId);
        if ((e.key === "ArrowUp" || e.key === "Delete" || e.key === "Backspace") && currentGameId !== "timesup") {
          e.preventDefault();
          removeCurrent(currentGameId);
        }
        if (e.key.toLowerCase() === "s") shuffleDeck(currentGameId);
        if (e.key.toLowerCase() === "r" && currentGameId !== "timesup") openRemovedSheet(currentGameId);
        if (e.key.toLowerCase() === "t") toggleTimer();
      }
      if (views.fastfriends.classList.contains("active")) {
        if (e.key.toLowerCase() === "t") toggleTimer();
        if (e.key.toLowerCase() === "s") shuffleDeck("fastfriends");
      }
      if (views.wavelength.classList.contains("active")) {
        if (e.key === "ArrowLeft") goNext("wavelength");
        if (e.key === "ArrowRight") goPrev("wavelength");
        if (e.key === "ArrowUp" || e.key === "Delete" || e.key === "Backspace") {
          e.preventDefault();
          removeCurrent("wavelength");
        }
        if (e.key.toLowerCase() === "s") shuffleDeck("wavelength");
        if (e.key.toLowerCase() === "r") openRemovedSheet("wavelength");
        if (e.key.toLowerCase() === "l") {
          wlLang = wlLang === "es" ? "en" : "es";
          saveState();
          renderWavelength();
        }
        if (e.key.toLowerCase() === "p") {
          wlShowPhoto = !wlShowPhoto;
          saveState();
          renderWavelength();
        }
      }
    });
  }

  // ---------- boot ----------
  async function boot() {
    renderHome();
    wire();
    wireReves();
    wireQuienSoy();

    const saved = loadState();
    if (saved && Number.isFinite(saved.fastfriendsLives)) {
      fastfriendsLives = saved.fastfriendsLives;
    }
    if (saved && saved.ffSettings && typeof saved.ffSettings === "object") {
      const s = saved.ffSettings;
      if (typeof s.failAdvances === "boolean") ffSettings.failAdvances = s.failAdvances;
      if (["rapido", "normal", "lento", "custom"].includes(s.speedMode)) {
        ffSettings.speedMode = s.speedMode;
      }
      if (Number.isFinite(s.customMin)) {
        ffSettings.customMin = Math.max(1, Math.min(300, s.customMin));
      }
      if (Number.isFinite(s.customMax)) {
        ffSettings.customMax = Math.max(1, Math.min(300, s.customMax));
      }
      if (ffSettings.customMax < ffSettings.customMin) {
        ffSettings.customMax = ffSettings.customMin;
      }
    }
    if (saved && (saved.timesupDeckSize === 40 || saved.timesupDeckSize === 20)) {
      timesupDeckSize = saved.timesupDeckSize;
    }
    if (saved && saved.timesupTeams && Array.isArray(saved.timesupTeams.red) && Array.isArray(saved.timesupTeams.blue)) {
      const valid = new Set(rangeIds(GAMES.timesup.count));
      timesupTeams = {
        red: saved.timesupTeams.red.filter((x) => valid.has(x)),
        blue: saved.timesupTeams.blue.filter((x) => valid.has(x)),
      };
    }
    ensureDecks(saved);
    if (saved) {
      if (saved.wlLang === "en" || saved.wlLang === "es") wlLang = saved.wlLang;
      if (typeof saved.wlShowPhoto === "boolean") wlShowPhoto = saved.wlShowPhoto;
    }
    scorePlayersByGame = loadScorePlayers(saved);
    if (saved && Array.isArray(saved.timesupSelected)) {
      const valid = new Set(rangeIds(GAMES.timesup.count));
      timesupSelected = saved.timesupSelected.filter((x) => valid.has(x));
    }
    if (saved && saved.timesupSetup && Array.isArray(saved.timesupSetup.hands)) {
      timesupSetup = saved.timesupSetup;
    }
    if (saved && saved.cardRotation && typeof saved.cardRotation === "object") {
      for (const key of Object.keys(cardRotation)) {
        if (typeof saved.cardRotation[key] === "boolean") {
          cardRotation[key] = saved.cardRotation[key];
        }
      }
    }
    saveState();

    try {
      const res = await fetch("assets/fast-friends-frases.json");
      fastfriendsFrases = (await res.json()).frases || [];
    } catch (err) {
      console.error(err);
      fastfriendsFrases = [];
    }
    loadBombSound();

    try {
      const res = await fetch("assets/wavelength-parejas.json");
      wavelengthCards = await res.json();
    } catch (err) {
      console.error(err);
      toast("No se pudo cargar el JSON de Wavelength");
      wavelengthCards = [];
    }

    try {
      const res = await fetch("assets/impostor-palabras.json");
      const data = await res.json();
      impostorWords = Array.isArray(data.palabras) ? data.palabras.filter((w) => typeof w === "string" && w.trim()) : [];
    } catch (err) {
      console.error(err);
      impostorWords = [];
    }

    showView("home");
    qsCheckHash();
  }

  boot();
})();
