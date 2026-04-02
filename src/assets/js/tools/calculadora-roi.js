function calcularROI() {
  const inversion = parseFloat(document.getElementById("inversion").value);
  const ingresos = parseFloat(document.getElementById("ingresos").value);
  const conversiones = parseFloat(document.getElementById("conversiones").value);
  const periodo = parseFloat(document.getElementById("periodo").value) || 1;

  if (!inversion || !ingresos) {
    alert("Por favor, introduce al menos la inversión y los ingresos.");
    return;
  }

  const beneficio = ingresos - inversion;
  const roi = ((beneficio) / inversion) * 100;
  const cpa = conversiones > 0 ? inversion / conversiones : 0;
  const revenuePerConv = conversiones > 0 ? ingresos / conversiones : 0;

  document.getElementById("result-roi").textContent = roi.toFixed(1) + "%";
  document.getElementById("result-beneficio").textContent = beneficio.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
  document.getElementById("result-cpa").textContent = cpa > 0 ? cpa.toLocaleString("es-ES", { style: "currency", currency: "EUR" }) : "—";
  document.getElementById("result-revenue-conv").textContent = revenuePerConv > 0 ? revenuePerConv.toLocaleString("es-ES", { style: "currency", currency: "EUR" }) : "—";

  document.getElementById("roi-results").style.display = "block";
}
