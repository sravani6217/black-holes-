
"use strict";

// ==========================================
// BLACK HOLE PHYSICS LAB
// NEXT GEN EXPO 2026
// ==========================================

// PHYSICAL CONSTANTS

const G = 6.67430e-11;
const C = 299792458;
const MS = 1.98847e30;
const HB = 1.054571817e-34;
const KB = 1.380649e-23;
const YEAR = 365.25 * 86400;

const CRIT = 3 * Math.sqrt(3) / 2;

let selectedMass = 4.3;

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const $ = id => document.getElementById(id);

const f = (x, n = 4) =>
  Number(x).toLocaleString("en-US", {
    maximumFractionDigits:n
  });

const exp = x => Number(x).toExponential(4);

const massKg = m => m * 1e6 * MS;

const rs = m => 2 * G * massKg(m) / C**2;

function ctx(id) {
  return $(id).getContext("2d");
}

function clear(id) {
  const c = ctx(id);

  c.clearRect(0, 0, 700, 390);

  c.fillStyle = "#080f1c";
  c.fillRect(0, 0, 700, 390);

  return c;
}

function text(c, s, x, y, color = "#edf5ff", size = 14) {
  c.fillStyle = color;
  c.font = size + "px Arial";
  c.fillText(s, x, y);
}

function circle(c, x, y, r, color, fill = false, dash = []) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);

  c.strokeStyle = color;
  c.lineWidth = 2;
  c.setLineDash(dash);

  if (fill) {
    c.fillStyle = color;
    c.fill();
  } else {
    c.stroke();
  }

  c.setLineDash([]);
}

function line(c, x1, y1, x2, y2, color = "#56708e") {
  c.beginPath();

  c.strokeStyle = color;
  c.lineWidth = 2;

  c.moveTo(x1, y1);
  c.lineTo(x2, y2);

  c.stroke();
}

// ==========================================
// NAVIGATION AND DISPLAY MODE
// ==========================================

function showTab(id, button) {
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.remove("active");
  });

  $(id).classList.add("active");

  document.querySelectorAll(".tabs button").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  updateAll();
}

function setMode(mode) {
  const scienceMode = mode === "science";

  document.body.classList.toggle(
    "science-mode",
    scienceMode
  );

  $("exploreBtn").classList.toggle(
    "active",
    !scienceMode
  );

  $("scienceBtn").classList.toggle(
    "active",
    scienceMode
  );
}

// ==========================================
// BLACK-HOLE PRESETS
// ==========================================

function setMass(m, name) {
  selectedMass = m;

  $("mass").value = m;
  $("heatMass").value = m;

  $("presetText").textContent = "Selected: " + name;

  updateAll();
}

// ==========================================
// EXPERIMENT 1
// SCHWARZSCHILD GEOMETRY
// ==========================================

function updateSize() {
  const m = +$("mass").value;
  const x = +$("emitter").value;

  selectedMass = m;

  const radius = rs(m);

  // Gravitational time dilation
  const clock = Math.sqrt(1 - 1 / x);

  // Gravitational redshift
  const z = 1 / clock - 1;

  // Update displayed values
  $("massLabel").textContent =
    f(m, 1) + " million solar masses";

  $("emitterLabel").textContent =
    f(x, 2) + " Schwarzschild radii";

  $("radiusResult").textContent =
    f(radius / 1000, 0) + " km";

  $("redshiftResult").textContent =
    f(z, 6);

  $("frequencyResult").textContent =
    f(clock, 6) + " of emitted frequency";

  $("clockResult").textContent =
    f(clock * 100, 3) + "%";

  $("sizeSimple").textContent =
    "This black hole's event-horizon radius is approximately " +
    f(radius / 1000, 0) +
    " km. At the selected emitter position, a stationary clock " +
    "runs at " + f(clock * 100, 2) +
    "% of the rate of a distant clock. The closer the emitter " +
    "gets to the horizon, the stronger the gravitational redshift.";

  // Draw diagram
  const c = clear("sizeCanvas");

  const cx = 340;
  const cy = 190;
  const s = 13;

  for (let r = 2; r <= 12; r += 2) {
    circle(c, cx, cy, r * s, "#263d58", false, [4, 5]);
  }

  circle(c, cx, cy, s, "#ffbd70", true);

  circle(
    c,
    cx + x * s,
    cy,
    6,
    "#75ddff",
    true
  );

  line(
    c,
    cx + s,
    cy - 20,
    cx + x * s,
    cy - 20,
    "#75ddff"
  );

  text(c, "Event horizon", cx + 20, cy - 15, "#ffbd70");
  text(c, "Light emitter", cx + x * s + 12, cy + 5, "#75ddff");

  text(
    c,
    "Schematic - not to scale",
    20,
    360,
    "#a9bad0",
    12
  );
}

// ==========================================
// EXPERIMENT 2
// GENERAL RELATIVITY AND SPACETIME
// ==========================================

function updateSpace() {
  const x = +$("spaceRadius").value;

  const clock = Math.sqrt(1 - 1 / x);
  const radial = 1 / clock;

  $("spaceLabel").textContent =
    f(x, 2) + " rs";

  $("clockSpace").textContent =
    f(clock * 100, 3) + "%";

  $("radialSpace").textContent =
    f(radial, 5);

  const mode = $("spaceMode").value;

  const c = clear("spaceCanvas");

  // FLAMM'S PARABOLOID ILLUSTRATION

  if (mode === "embedding") {
    const cx = 350;
    const base = 320;
    const sx = 24;
    const sz = 22;

    c.beginPath();
    c.strokeStyle = "#75ddff";
    c.lineWidth = 3;

    for (let r = 1.001; r <= 12; r += 0.05) {
      const px = cx + (r - 1) * sx;
      const py = base - 2 * Math.sqrt(r - 1) * sz;

      if (r === 1.001) {
        c.moveTo(px, py);
      } else {
        c.lineTo(px, py);
      }
    }

    for (let r = 12; r >= 1.001; r -= 0.05) {
      c.lineTo(
        cx - (r - 1) * sx,
        base - 2 * Math.sqrt(r - 1) * sz
      );
    }

    c.stroke();

    const px = cx + (x - 1) * sx;
    const py = base - 2 * Math.sqrt(x - 1) * sz;

    circle(c, px, py, 6, "#ffbd70", true);

    text(c, "Curved spatial slice", 20, 30, "#75ddff", 18);
    text(c, "Horizon throat", cx - 45, 350, "#ffbd70");
    text(c, "Selected position", px + 10, py - 10);
  }

  // SCHWARZSCHILD COORDINATES

  else if (mode === "schwarzschild") {
    line(c, 80, 320, 650, 320);
    line(c, 80, 320, 80, 60);

    for (let i = 0; i < 6; i++) {
      c.beginPath();

      c.strokeStyle = "#75ddff";

      c.moveTo(120 + i * 80, 310);

      c.bezierCurveTo(
        140 + i * 80,
        230,
        160 + i * 80,
        120,
        180 + i * 80,
        70
      );

      c.stroke();
    }

    line(c, 100, 270, 650, 270, "#ffbd70");

    text(c, "Schwarzschild coordinates", 100, 35);
    text(c, "Coordinate horizon", 110, 255, "#ffbd70");
  }

  // EDDINGTON-FINKELSTEIN COORDINATES

  else if (mode === "ef") {
    for (let i = 0; i < 7; i++) {
      line(
        c,
        100 + i * 75,
        65,
        220 + i * 75,
        320,
        "#75ddff"
      );
    }

    line(c, 480, 60, 480, 330, "#9cf0bd");

    text(c, "Ingoing Eddington-Finkelstein", 90, 35);

    text(
      c,
      "Horizon can be crossed smoothly",
      490,
      100,
      "#9cf0bd"
    );
  }

  // KRUSKAL-SZEKERES DIAGRAM

  else {
    c.beginPath();

    c.moveTo(350, 30);
    c.lineTo(650, 190);
    c.lineTo(350, 350);
    c.lineTo(50, 190);
    c.closePath();

    c.strokeStyle = "#75ddff";
    c.stroke();

    line(c, 50, 190, 650, 190, "#ffbd70");
    line(c, 350, 30, 350, 350, "#526b89");

    text(c, "Kruskal-Szekeres diagram", 220, 22);
    text(c, "Horizon", 80, 210, "#ffbd70");
    text(c, "Horizon", 570, 210, "#ffbd70");

    text(
      c,
      "Idealised causal structure",
      230,
      375,
      "#a9bad0"
    );
  }

  const descriptions = {
    embedding:
      "The curved surface is an illustration of a spatial slice of black-hole geometry. It helps us imagine spatial curvature, but it is not a physical hole or tunnel.",

    schwarzschild:
      "Schwarzschild coordinates describe the exterior of the black hole. Their mathematical form becomes singular at the event horizon, but the horizon itself is not a physical curvature singularity.",

    ef:
      "Eddington-Finkelstein coordinates describe the horizon without the Schwarzschild coordinate singularity. An infalling observer can cross the future event horizon.",

    kruskal:
      "The Kruskal-Szekeres diagram shows the causal structure of an ideal Schwarzschild black hole. This is a simplified spacetime illustration, not a photograph."
  };

  $("spaceSimple").textContent =
    descriptions[mode] +
    " At the selected position, the stationary clock rate is " +
    f(clock * 100, 2) +
    "% of the distant clock rate.";
}

// ==========================================
// EXPERIMENT 3
// NULL GEODESICS AND LIGHT PATHS
// ==========================================

// Acceleration function for the orbit equation
function accel(u) {
  return -u + 1.5 * u * u;
}

// Fourth-order Runge-Kutta integration
function rk4(u, v, h) {
  const a1 = v;
  const b1 = accel(u);

  const a2 = v + h * b1 / 2;
  const b2 = accel(u + h * a1 / 2);

  const a3 = v + h * b2 / 2;
  const b3 = accel(u + h * a2 / 2);

  const a4 = v + h * b3;
  const b4 = accel(u + h * a3);

  const nextU =
    u + h * (a1 + 2 * a2 + 2 * a3 + a4) / 6;

  const nextV =
    v + h * (b1 + 2 * b2 + 2 * b3 + b4) / 6;

  return [nextU, nextV];
}

function lightPath(b) {
  const start = 25;

  const u0 = 1 / start;

  const q = 1 / (b * b) - u0 * u0 + u0 * u0 * u0;

  if (q <= 0) {
    return {
      points: [],
      outcome: "Invalid starting point",
      deflection: null
    };
  }

  let u = u0;
  let v = Math.sqrt(q);
  let phi = 0;
  let turned = false;

  const points = [];
  const h = 0.002;

  let outcome = "Integration limit reached";

  for (let i = 0; i < 100000; i++) {
    const r = 1 / u;

    points.push({ r, phi });

    // Light reaches the event horizon
    if (u >= 1) {
      outcome = "Captured by the black hole";
      break;
    }

    // Detect closest approach
    if (v <= 0) {
      turned = true;
    }

    // Light has escaped back to starting radius
    if (turned && r > start) {
      outcome = "Escapes after bending";
      break;
    }

    [u, v] = rk4(u, v, h);

    phi += h;

    if (!Number.isFinite(u) || u <= 0) {
      outcome = "Escapes after bending";
      break;
    }
  }

  let deflection = null;

  if (outcome === "Escapes after bending") {
    deflection = Math.max(0, phi - Math.PI);
  }

  if (Math.abs(b - CRIT) < 0.012) {
    outcome = "Near-critical orbit";
  }

  return {
    points,
    outcome,
    deflection
  };
}

function updateLight() {
  const b = +$("impact").value;

  $("impactLabel").textContent =
    f(b, 3) + " rs";

  const result = lightPath(b);

  $("lightOutcome").textContent =
    result.outcome;

  $("deflection").textContent =
    result.deflection === null
      ? "Not available"
      : f(result.deflection, 4) + " radians";

  $("lightSimple").textContent =
    "The light ray starts at 25 Schwarzschild radii. Its impact " +
    "parameter is " + f(b, 3) +
    " Schwarzschild radii. " + result.outcome +
    ". The critical value for a ray arriving from infinity is " +
    "approximately 2.598 Schwarzschild radii. Near this value, " +
    "light can travel around the black hole before escaping.";

  const c = clear("lightCanvas");

  const cx = 350;
  const cy = 190;
  const s = 6;

  circle(c, cx, cy, s, "#ffbd70", true);

  circle(
    c,
    cx,
    cy,
    1.5 * s,
    "#c18cff",
    false,
    [5, 5]
  );

  c.beginPath();
  c.strokeStyle = "#75ddff";
  c.lineWidth = 3;

  result.points.forEach((p, i) => {
    const px = cx + p.r * s * Math.cos(p.phi);
    const py = cy + p.r * s * Math.sin(p.phi);

    if (i === 0) {
      c.moveTo(px, py);
    } else {
      c.lineTo(px, py);
    }
  });

  c.stroke();

  text(c, "Event horizon", 20, 30, "#ffbd70");
  text(c, "Photon sphere", 20, 55, "#c18cff");
  text(c, "Calculated light path", 20, 80, "#75ddff");
}

// ==========================================
// EXPERIMENT 4
// TIMELIKE GEODESICS AND PARTICLE ORBITS
// ==========================================

function updateOrbit() {
  const x = +$("orbitRadius").value;
  const m = +$("mass").value;

  $("orbitLabel").textContent =
    f(x, 2) + " rs";

  let status;

  if (x >= 3) {
    status = "Stable circular orbit";
  } else if (x > 1.5) {
    status = "Unstable circular orbit";
  } else {
    status = "No circular massive-particle orbit";
  }

  $("orbitStatus").textContent = status;

  if (x > 1.5) {
    const v = Math.sqrt(1 / (2 * x - 1));

    const r = x * rs(m);
    const M = massKg(m);

    // Schwarzschild coordinate orbital period
    const period =
      2 * Math.PI * Math.sqrt(r ** 3 / (G * M));

    $("orbitSpeed").textContent =
      f(v * 100, 2) + "% of light speed";

    $("orbitPeriod").textContent =
      period / YEAR >= 0.01
        ? f(period / YEAR, 5) + " years"
        : f(period / 86400, 4) + " days";

  } else {
    $("orbitSpeed").textContent = "Not available";
    $("orbitPeriod").textContent = "Not available";
  }

  if (x >= 3) {
    $("orbitSimple").textContent =
      "At this distance, a circular orbit is stable in the Schwarzschild model. The innermost stable circular orbit is at 3 Schwarzschild radii.";

  } else if (x > 1.5) {
    $("orbitSimple").textContent =
      "A circular orbit is possible here, but it is unstable. A small disturbance can send the object inward or outward.";

  } else {
    $("orbitSimple").textContent =
      "A massive object cannot maintain a circular geodesic orbit this close to the black hole.";
  }

  const c = clear("orbitCanvas");

  const cx = 350;
  const cy = 190;
  const s = 18;

  circle(c, cx, cy, s, "#ffbd70", true);

  circle(
    c,
    cx,
    cy,
    1.5 * s,
    "#c18cff",
    false,
    [5, 5]
  );

  circle(
    c,
    cx,
    cy,
    3 * s,
    "#ffbd70",
    false,
    [5, 5]
  );

  circle(
    c,
    cx,
    cy,
    x * s,
    x >= 3 ? "#9cf0bd" : "#ff8888"
  );

  circle(
    c,
    cx + x * s * Math.cos(-0.7),
    cy + x * s * Math.sin(-0.7),
    6,
    "#75ddff",
    true
  );

  text(c, "Photon sphere: 1.5 rs", 20, 30, "#c18cff");
  text(c, "ISCO: 3 rs", 20, 55, "#ffbd70");

  text(
    c,
    "Selected orbit",
    20,
    80,
    x >= 3 ? "#9cf0bd" : "#ff8888"
  );
}

// ==========================================
// EXPERIMENT 5
// BLACK-HOLE THERMODYNAMICS
// ==========================================

function updateHeat() {
  const m = +$("heatMass").value;
  const M = massKg(m);

  const radius = 2 * G * M / C ** 2;

  const area = 4 * Math.PI * radius ** 2;

  const temp =
    HB * C ** 3 / (8 * Math.PI * G * M * KB);

  const entropy =
    KB * C ** 3 * area / (4 * G * HB);

  const surface =
    C ** 4 / (4 * G * M);

  $("heatMassLabel").textContent =
    f(m, 1) + " million solar masses";

  $("temperature").textContent =
    exp(temp) + " K";

  $("area").textContent =
    exp(area) + " m²";

  $("entropy").textContent =
    exp(entropy) + " J/K";

  $("surface").textContent =
    exp(surface) + " m/s²";

  $("heatSimple").textContent =
    "The theoretical Hawking temperature of this black hole is " +
    exp(temp) +
    " kelvin. If the mass increases, the temperature decreases. " +
    "This is a theoretical prediction; Hawking radiation has not " +
    "been directly detected from astrophysical black holes.";

  // Conceptual graph
  const c = clear("heatCanvas");

  const left = 70;
  const right = 650;
  const top = 65;
  const bottom = 320;

  line(c, left, bottom, right, bottom);
  line(c, left, bottom, left, top);

  // Temperature decreases as mass increases
  c.beginPath();
  c.strokeStyle = "#ffbd70";
  c.lineWidth = 3;

  for (let i = 0; i <= 100; i++) {
    const x = i / 100;

    const px = left + x * (right - left);
    const py = top + x * (bottom - top);

    if (i === 0) {
      c.moveTo(px, py);
    } else {
      c.lineTo(px, py);
    }
  }

  c.stroke();

  // Entropy increases as mass increases
  c.beginPath();
  c.strokeStyle = "#75ddff";
  c.lineWidth = 3;

  for (let i = 0; i <= 100; i++) {
    const x = i / 100;

    const px = left + x * (right - left);
    const py = bottom - x * (bottom - top);

    if (i === 0) {
      c.moveTo(px, py);
    } else {
      c.lineTo(px, py);
    }
  }

  c.stroke();

  text(
    c,
    "How black-hole mass changes its properties",
    75,
    30
  );

  text(
    c,
    "Temperature decreases as mass increases",
    80,
    95,
    "#ffbd70"
  );

  text(
    c,
    "Entropy increases as mass increases",
    80,
    125,
    "#75ddff"
  );

  text(c, "Increasing mass →", 400, 365);
}

// ==========================================
// UPDATE ALL EXPERIMENTS
// ==========================================

function updateAll() {
  updateSize();
  updateSpace();
  updateLight();
  updateOrbit();
  updateHeat();
}

// ==========================================
// EVENT LISTENERS
// ==========================================

// Mass and emitter distance
$("mass").addEventListener("input", () => {
  $("presetText").textContent = "Selected: Custom black hole";
  updateSize();
  updateOrbit();
});

$("emitter").addEventListener("input", updateSize);

// Spacetime experiment
$("spaceRadius").addEventListener("input", updateSpace);
$("spaceMode").addEventListener("change", updateSpace);

// Light experiment
$("impact").addEventListener("input", updateLight);

// Particle orbit experiment
$("orbitRadius").addEventListener("input", updateOrbit);

// Thermodynamics experiment
$("heatMass").addEventListener("input", updateHeat);

// ==========================================
// INITIALISE SIMULATION
// ==========================================

updateAll();
