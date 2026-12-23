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

  // Selección de plan y resumen copiable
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

      const txt = [
        `Inscripción de ${studentName}`,
        `Plan: ${btn.dataset.p}`,
        `Ruta: ${A.ruta || "por definir"}`,
        `Meta de la familia: ${A.meta || "por definir"}`,
        `Fortaleza: ${A.fuerte || "por evaluar"} | A entrenar: ${A.crecer || "por evaluar"}`,
        `Grupo: ${A.dia || "día por definir"} ${A.hora || ""} | ${A.profe || "profe por definir"}`,
      ].join("\n");

      const sum = $("sum");
      sum.hidden = false;
      sum.innerHTML =
        '<h3>¡Plan elegido! Tu asesor confirma el cupo y el pago.</h3><p style="white-space:pre-line"></p><button type="button" class="go">Copiar resumen</button>';
      sum.querySelector("p").textContent = txt;

      const copyBtn = sum.querySelector("button");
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
      sum.scrollIntoView({ block: "center" });
    });
  });

  // Animación del hero y partículas festivas
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const words = ["su videojuego", "su mundo 3D", "su héroe anime"];
  let wi = 0;
  const auto = calm
    ? 0
    : setInterval(() => {
        $("w").textContent = words[++wi % 3];
      }, 2200);

  function boom(el) {
    if (calm) return;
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
  const routeButtons = document.querySelectorAll("[data-r]");
  routeButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      A.ruta = ["Roblox Studio y modelado 3D", "Dibujo digital"][Number(btn.dataset.r)];
      routeButtons.forEach((other) => {
        const active = other === btn;
        other.setAttribute("aria-pressed", String(active));
        other.textContent = active ? "¡Elegido!" : "Quiero este";
      });
      xp();
      boom(btn);
    });
  });

  // Oculta el botón flotante cuando la sección de precios está visible
  new IntersectionObserver((entries) => {
    $("fab").hidden = entries[0].isIntersecting;
  }).observe($("precios"));
})();
