function contarSilabas(palabra) {
  palabra = palabra.toLowerCase().replace(/[^a-záéíóúüñ]/g, "");
  if (palabra.length <= 2) return 1;

  const vocales = "aeiouáéíóúü";
  let silabas = 0;
  let prevVocal = false;

  for (let i = 0; i < palabra.length; i++) {
    const esVocal = vocales.includes(palabra[i]);
    if (esVocal && !prevVocal) {
      silabas++;
    }
    prevVocal = esVocal;
  }

  return Math.max(silabas, 1);
}

function analizarLegibilidad() {
  const texto = document.getElementById("texto-analizar").value.trim();

  if (!texto) {
    alert("Por favor, introduce un texto para analizar.");
    return;
  }

  const frases = texto.split(/[.!?]+/).filter((f) => f.trim().length > 0);
  const palabras = texto.split(/\s+/).filter((p) => p.replace(/[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ]/g, "").length > 0);
  const totalPalabras = palabras.length;
  const totalFrases = frases.length;
  let totalSilabas = 0;

  palabras.forEach((p) => {
    totalSilabas += contarSilabas(p);
  });

  // Flesch-Szigriszt (adapted for Spanish)
  const promPalabrasPorFrase = totalPalabras / totalFrases;
  const promSilabasPorPalabra = totalSilabas / totalPalabras;
  const score = 206.835 - 62.3 * (totalSilabas / totalPalabras) - 1.02 * (totalPalabras / totalFrases);
  const scoreClamped = Math.max(0, Math.min(100, score));

  let nivel, meterClass, advice;
  if (scoreClamped >= 80) {
    nivel = "Muy fácil";
    meterClass = "readability-meter__fill--easy";
    advice = "Tu texto es muy fácil de leer. Perfecto para audiencias amplias.";
  } else if (scoreClamped >= 60) {
    nivel = "Fácil";
    meterClass = "readability-meter__fill--easy";
    advice = "Tu texto es fácil de leer. Ideal para blogs y contenido web.";
  } else if (scoreClamped >= 40) {
    nivel = "Normal";
    meterClass = "readability-meter__fill--medium";
    advice = "Legibilidad aceptable. Considera acortar algunas frases para mejorar la fluidez.";
  } else if (scoreClamped >= 20) {
    nivel = "Difícil";
    meterClass = "readability-meter__fill--hard";
    advice = "Tu texto es difícil de leer. Intenta usar frases más cortas y palabras más simples.";
  } else {
    nivel = "Muy difícil";
    meterClass = "readability-meter__fill--hard";
    advice = "Tu texto es muy difícil de leer. Simplifica las frases y evita tecnicismos innecesarios.";
  }

  document.getElementById("result-score").textContent = scoreClamped.toFixed(1);
  document.getElementById("result-level").textContent = nivel;
  document.getElementById("result-words").textContent = totalPalabras;
  document.getElementById("result-sentences").textContent = totalFrases;

  const meter = document.getElementById("result-meter");
  meter.style.width = scoreClamped + "%";
  meter.className = "readability-meter__fill " + meterClass;

  document.getElementById("result-advice").textContent = advice;
  document.getElementById("readability-results").style.display = "block";
}
