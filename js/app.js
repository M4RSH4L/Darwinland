(() => {
  const A = {};
  const $ = (id) => document.getElementById(id);

  const D = [
    [
      "Creatividad",
      [
        "Se anima a partir de un ejemplo",
        "Le pone cambios propios",
        "Inventa ideas originales",
      ],
      "convertir sus ideas en un proyecto con principio y final",
      "Pídele que te explique por qué eligió ese color o ese personaje.",
    ],
    [
      "Pensamiento lógico",
      [
        "Sigue los pasos con guía",
        "Anticipa qué pasará",
        "Busca su propia solución",
      ],
      "planificar antes de probar",
      "En juegos o en la cocina, pregúntale: «¿qué crees que pasa después?»",
    ],
    [
      "Concentración",
      [
        "Avanza en tramos cortos",
        "Sostiene la actividad",
        "Se sumerge y quiere seguir",
      ],
      "sostener la atención en una meta propia",
      "Propón retos cortos con un final claro y celébrenlo.",
    ],
    [
      "Autonomía",
      [
        "Le gusta que lo acompañen",
        "Prueba y luego consulta",
        "Toma la iniciativa",
      ],
      "decidir con más seguridad",
      "Dale a elegir entre dos caminos y deja que sostenga su decisión.",
    ],
    [
      "Perseverancia",
      [
        "Necesita ánimo ante el error",
        "Vuelve a intentar",
        "Disfruta el desafío",
      ],
      "ver el error como una pista",
      "Cuando algo falle, pregunta: «¿qué probamos distinto?»",
    ],
    [
      "Comunicación",
      [
        "Observa antes de hablar",
        "Cuenta lo que hace",
        "Explica y propone con confianza",
      ],
      "mostrar y defender lo que crea",
      "Háganle espacio para presentar su trabajo en casa.",
    ],
  ];

  // Construye los botones de diagnóstico para el docente
  $("diag").innerHTML = D.map(
    (d, i) =>
      `<p><b>${d[0]}</b></p><div class="q" data-k="d${i}">${d[1]
        .map((o) => `<button type="button">${o}</button>`)
        .join("")}</div>`
  ).join("");

  // Sincroniza el nombre del alumno en toda la página y en el certificado
  $("name").addEventListener("input", (e) => {
    const value = e.target.value.trim();
    document.querySelectorAll(".n").forEach((el) => {
      el.dataset.d ??= el.textContent;
      el.textContent = value || el.dataset.d;
    });
  });

  function xp() {
    const steps = [A.fuerte, A.ruta, A.dia && A.hora && A.profe, A.plan];
    document
      .querySelectorAll("nav a")
      .forEach((a, i) => a.classList.toggle("ok", !!steps[i]));
    $("xp").style.width = `${steps.filter(Boolean).length * 25}%`;
  }

  // Botoneras de selección única vinculadas al estado A
  document.querySelectorAll(".q button").forEach((btn) => {
    const q = btn.parentNode;
    if (!q.dataset.k) return;
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      [...q.children].forEach((other) =>
        other.setAttribute("aria-pressed", String(other === btn))
      );
      A[q.dataset.k] = btn.textContent;
      xp();
    });
  });

  // Generación del informe personalizado de la primera clase
  $("see").addEventListener("click", () => {
    const r = $("res");
    r.hidden = false;
    const values = D.map((d, i) => [d, d[1].indexOf(A[`d${i}`]), A[`d${i}`]]);
    const falta = values.filter((x) => x[1] < 0).length;
    if (falta) {
      r.textContent = `Faltan ${falta} observaciones por marcar.`;
      return;
    }

    values.sort((a, b) => b[1] - a[1]);
    const [a, b] = values;
    const z = values[5];
    const studentName = $("name").value.trim() || "Tu hijo";
    A.fuerte = a[0][0];
    A.crecer = z[0][0];

    r.innerHTML = `<h3>Informe de la primera clase</h3>
      <p class="who"></p>
      <p>Hoy vimos una forma de aprender muy propia. Lo que más se notó:</p>
      <ul>
        <li><b>${a[0][0]}:</b> ${a[2].toLowerCase()}.</li>
        <li><b>${b[0][0]}:</b> ${b[2].toLowerCase()}.</li>
      </ul>
      <p><b>El siguiente paso: ${z[0][0].toLowerCase()}.</b> Hoy observamos esto: ${z[2].toLowerCase()}. Es un buen punto de partida para aprender a ${z[0][2]}.</p>
      <p><b>En casa:</b> ${z[0][3]}</p>
      <p><b>Nuestra recomendación:</b> proyectos propios en grupo reducido, apoyándonos en su ${a[0][0].toLowerCase()} para fortalecer su ${z[0][0].toLowerCase()}. En las primeras semanas, la señal a mirar es simple: que quiera mostrarles lo que hizo.</p>
      <p>¿Reconocen a su hijo en esta descripción?</p>
      <small>Observación de una clase, no es una evaluación psicológica.</small>`;
    r.querySelector(".who").textContent =
      `${studentName}, gracias por animarte a crear.`;
    $("rec").textContent =
      `Buscamos un grupo que aproveche su ${a[0][0].toLowerCase()} y acompañe su ${z[0][0].toLowerCase()}.`;
    xp();
  });

  // Partículas festivas y animaciones del hero
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const words = ["su videojuego", "su mundo 3D", "su héroe anime"];
  let wi = 0;
  const auto = calm
    ? 0
    : setInterval(() => {
        $("w").textContent = words[++wi % 3];
      }, 2200);

  function boom(el) {
    if (calm || !el) return;
    const rect = el.getBoundingClientRect();
    const colors = ["#cff53f", "#ff5fbd", "#007bff"];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("i");
      p.className = "pt";
      p.style.cssText = `left:${rect.x + rect.width / 2}px;top:${rect.y}px;background:${colors[i % 3]}`;
      document.body.append(p);
      p.animate(
        [
          { transform: "none", opacity: 1 },
          {
            transform: `translate(${Math.random() * 180 - 90}px,${Math.random() * 150 - 110}px) rotate(300deg)`,
            opacity: 0,
          },
        ],
        800
      ).onfinish = () => p.remove();
    }
  }

  const pickButtons = [...$("pick").children];
  pickButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      clearInterval(auto);
      $("w").textContent = btn.textContent;
      pickButtons.forEach((other) =>
        other.setAttribute("aria-pressed", String(other === btn))
      );
      boom(btn);
    });
  });

  const monoPhrases = ["¡Hola, creador!", "¿Listo para la misión?", "¡Tu idea cuenta!"];
  let ti = 0;
  $("mono").addEventListener("click", () => {
    $("say").textContent = monoPhrases[ti++ % 3];
    boom($("mono"));
  });

  $("stage").addEventListener("pointermove", (e) => {
    if (calm) return;
    document.querySelectorAll(".fl").forEach((f, i) => {
      f.style.translate = `${(e.clientX / innerWidth - 0.5) * (i + 1) * 14}px ${(e.clientY / innerHeight - 0.5) * (i + 1) * 14}px`;
    });
  });

  // Slider comparador boceto -> color
  const cmp = $("cmp");
  const cmpRange = $("cmp-range");
  if (cmp && cmpRange) {
    cmpRange.addEventListener("input", () => {
      cmp.style.setProperty("--x", `${cmpRange.value}%`);
    });
  }

  // Contadores animados al entrar en pantalla
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || calm) return;
      io.unobserve(entry.target);
      const target = entry.target;
      const end = Number(target.dataset.to);
      let k = 0;
      const id = setInterval(() => {
        k++;
        target.textContent = `${Math.round((end * k) / 30).toLocaleString("es")}+`;
        if (k === 30) clearInterval(id);
      }, 30);
    });
  });
  document.querySelectorAll("[data-to]").forEach((el) => io.observe(el));

  // Selección exclusiva de ruta de curso
  const routeNames = [
    "Scratch (7 a 9 años)",
    "Roblox Studio y modelado 3D (9 a 12 años)",
    "Dibujo digital y anime (9 a 12 años)",
  ];
  const routeButtons = document.querySelectorAll("[data-r]");
  routeButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      A.ruta = btn.dataset.route || routeNames[Number(btn.dataset.r)];
      routeButtons.forEach((other) => {
        const active = other === btn;
        other.setAttribute("aria-pressed", String(active));
        other.textContent = active ? "¡Elegido!" : "Quiero este";
      });
      xp();
      boom(btn);
    });
  });

  // Generación de certificado final en canvas
  const claudeDownloads = window.claude?.use
    ? window.claude.use("downloads")
    : Promise.resolve(null);

  function certificado(box) {
    const w = document.createElement("div");
    w.className = "cert-box";
    box.append(w);

    const n = $("name").value.trim();
    if (!n) {
      w.innerHTML =
        '<p><b>Escribe el nombre del estudiante para su certificado</b></p><input aria-label="Nombre del estudiante" placeholder="Nombre y apellido"> <button type="button" class="go">Crear certificado</button>';
      w.querySelector("button").addEventListener("click", () => {
        const v = w.querySelector("input").value.trim();
        if (!v) return;
        $("name").value = v;
        $("name").dispatchEvent(new Event("input"));
        w.remove();
        certificado(box);
      });
      return;
    }

    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = 850;
    const g = c.getContext("2d");
    const rect = (col, x, y, width, height) => {
      g.fillStyle = col;
      g.fillRect(x, y, width, height);
    };
    const tx = (text, y, font, col) => {
      g.font = font;
      g.fillStyle = col;
      g.textAlign = "center";
      g.fillText(text, 600, y, 980);
    };

    const logo = document.querySelector("header img");
    const mono = document.querySelector("#mono img");

    const draw = () => {
      rect("#eef7ff", 0, 0, 1200, 850);
      rect("#c8fb3a", 0, 0, 28, 850);
      rect("#ff7bf2", 1172, 0, 28, 850);
      rect("#027fff", 28, 822, 1144, 28);

      if (logo && logo.complete && logo.naturalWidth) {
        g.globalCompositeOperation = "multiply";
        g.drawImage(
          logo,
          460,
          45,
          280,
          (280 * logo.naturalHeight) / logo.naturalWidth
        );
        g.globalCompositeOperation = "source-over";
      }

      tx("CERTIFICADO", 220, "800 92px Montserrat,sans-serif", "#027fff");
      tx("DarwinLand reconoce a", 290, "500 30px Montserrat,sans-serif", "#444");
      tx(n, 400, "72px 'Lilita One',Montserrat,sans-serif", "#111");
      rect("#ff7bf2", 300, 425, 600, 6);
      tx(
        "por completar con éxito su primera clase de prueba",
        495,
        "700 32px Montserrat,sans-serif",
        "#222"
      );
      tx(
        "y dar su primer paso creando en el mundo digital.",
        540,
        "500 28px Montserrat,sans-serif",
        "#444"
      );
      tx(
        new Date().toLocaleDateString("es", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        610,
        "500 26px Montserrat,sans-serif",
        "#444"
      );

      const hoy = new Date();
      const id =
        "DL-" +
        hoy.getFullYear() +
        "-" +
        [...(n.toLowerCase() + hoy.toDateString())]
          .reduce(
            (h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0,
            2166136261
          )
          .toString(36)
          .toUpperCase()
          .padStart(7, "0");

      g.font = "700 22px Montserrat,sans-serif";
      g.fillStyle = "#555";
      g.textAlign = "right";
      g.fillText(`ID: ${id}`, 1145, 795);

      if (mono && mono.complete && mono.naturalWidth) {
        g.save();
        g.beginPath();
        g.arc(600, 715, 85, 0, Math.PI * 2);
        g.clip();
        g.drawImage(
          mono,
          515,
          630,
          170,
          (170 * mono.naturalHeight) / mono.naturalWidth
        );
        g.restore();
      }
    };

    w.innerHTML = "<h3>¡Primera clase superada! 🎉</h3>";
    draw();
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", `Certificado de ${n}`);
    w.append(c);

    if (logo && !logo.complete) logo.addEventListener("load", draw, { once: true });
    if (mono && !mono.complete) mono.addEventListener("load", draw, { once: true });
    if (document.fonts?.load) {
      document.fonts.load("72px 'Lilita One'").then(draw, () => {});
    }
    boom(w.firstChild);

    claudeDownloads.then((dl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "go";
      btn.textContent = "Descargar certificado";

      if (dl) {
        btn.addEventListener("click", () => {
          c.toBlob(async (blob) => {
            try {
              await dl.save({
                filename: "certificado-darwinland.png",
                data: blob,
              });
              btn.textContent = "Certificado guardado";
            } catch {
              btn.textContent = "No se guardó. Toca para reintentar";
            }
          });
        });
        w.append(btn);
        return;
      }

      btn.addEventListener("click", () => {
        try {
          c.toBlob((blob) => {
            if (!blob) {
              btn.textContent = "Haz clic derecho sobre el certificado para guardarlo";
              return;
            }
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "certificado-darwinland.png";
            document.body.append(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            btn.textContent = "Certificado descargado";
          });
        } catch {
          const hint = document.createElement("p");
          hint.textContent =
            "Para guardarlo, mantén presionado o haz clic derecho sobre el certificado.";
          btn.replaceWith(hint);
        }
      });
      w.append(btn);
    });
  }

  // Selección de plan, resumen copiable y certificado
  const planButtons = document.querySelectorAll("[data-p]");
  planButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      const studentName = $("name").value.trim() || "Alumno";
      A.plan = btn.dataset.p;
      planButtons.forEach((other) =>
        other.setAttribute("aria-pressed", String(other === btn))
      );
      xp();

      const payUrl = btn.dataset.url || "";
      const txt = [
        `Inscripción de ${studentName}`,
        `Plan: ${btn.dataset.p}`,
        `Ruta: ${A.ruta || "por definir"}`,
        `Meta de la familia: ${A.meta || "por definir"}`,
        `Fortaleza: ${A.fuerte || "por evaluar"} | A entrenar: ${A.crecer || "por evaluar"}`,
        `Grupo: ${A.dia || "día por definir"} ${A.hora || ""} | ${A.profe || "profe por definir"}`,
        ...(payUrl ? [`Link de inscripción: ${payUrl}`] : []),
      ].join("\n");

      const sum = $("sum");
      sum.hidden = false;
      sum.innerHTML =
        '<h3>¡Plan elegido! Tu asesor confirma el cupo y el pago.</h3><p style="white-space:pre-line"></p><div class="q"></div>';
      sum.querySelector("p").textContent = txt;

      const actions = sum.querySelector(".q");
      if (payUrl) {
        const payLink = document.createElement("a");
        payLink.className = "btn";
        payLink.href = payUrl;
        payLink.target = "_blank";
        payLink.rel = "noopener";
        payLink.textContent = "Inscribirme ahora";
        actions.append(payLink);
      }

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "go";
      copyBtn.textContent = "Copiar resumen";
      actions.append(copyBtn);

      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(
            () => {
              copyBtn.textContent = "Resumen copiado";
            },
            () => {
              copyBtn.textContent = "Selecciona el texto y cópialo";
            }
          );
        } else {
          copyBtn.textContent = "Selecciona el texto y cópialo";
        }
      });

      certificado(sum);
      sum.scrollIntoView({ block: "start" });
    });
  });

  // Oculta el botón flotante cuando la sección de precios está visible
  new IntersectionObserver((entries) => {
    $("fab").hidden = entries[0].isIntersecting;
  }).observe($("precios"));
})();
