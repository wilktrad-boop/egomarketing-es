function calcularCPC() {
  const presupuesto = parseFloat(document.getElementById("presupuesto").value);
  const cpcMedio = parseFloat(document.getElementById("cpc-medio").value);
  const tasaConversion = parseFloat(document.getElementById("tasa-conversion").value);
  const valorConversion = parseFloat(document.getElementById("valor-conversion").value);

  if (!presupuesto || !cpcMedio) {
    alert("Por favor, introduce al menos el presupuesto y el CPC medio.");
    return;
  }

  const clics = Math.floor(presupuesto / cpcMedio);
  const conversiones = Math.floor(clics * (tasaConversion / 100));
  const cpa = conversiones > 0 ? presupuesto / conversiones : 0;
  const ingresosEstimados = conversiones * (valorConversion || 0);
  const roas = presupuesto > 0 && valorConversion > 0 ? (ingresosEstimados / presupuesto).toFixed(2) : 0;

  document.getElementById("result-clicks").textContent = clics.toLocaleString("es-ES");
  document.getElementById("result-conversiones").textContent = conversiones.toLocaleString("es-ES");
  document.getElementById("result-cpa-val").textContent = cpa > 0 ? cpa.toLocaleString("es-ES", { style: "currency", currency: "EUR" }) : "—";
  document.getElementById("result-roas").textContent = roas > 0 ? roas + "x" : "—";

  document.getElementById("cpc-results").style.display = "block";
}
