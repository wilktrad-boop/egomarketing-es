document.addEventListener("DOMContentLoaded", function () {
  const titleInput = document.getElementById("meta-title");
  const urlInput = document.getElementById("meta-url");
  const descInput = document.getElementById("meta-desc");
  const titleCounter = document.getElementById("title-counter");
  const descCounter = document.getElementById("desc-counter");
  const previewTitle = document.getElementById("preview-title");
  const previewUrl = document.getElementById("preview-url");
  const previewDesc = document.getElementById("preview-desc");

  function updateCounterClass(counter, length, max) {
    counter.classList.remove("char-counter--warning", "char-counter--danger");
    if (length > max) {
      counter.classList.add("char-counter--danger");
    } else if (length > max * 0.85) {
      counter.classList.add("char-counter--warning");
    }
  }

  titleInput.addEventListener("input", function () {
    const len = this.value.length;
    titleCounter.textContent = len + " / 60 caracteres";
    updateCounterClass(titleCounter, len, 60);
    previewTitle.textContent = this.value || "Tu meta título aparecerá aquí";
  });

  urlInput.addEventListener("input", function () {
    previewUrl.textContent = this.value || "https://tudominio.es";
  });

  descInput.addEventListener("input", function () {
    const len = this.value.length;
    descCounter.textContent = len + " / 155 caracteres";
    updateCounterClass(descCounter, len, 155);
    previewDesc.textContent = this.value || "Tu meta descripción aparecerá aquí.";
  });
});
