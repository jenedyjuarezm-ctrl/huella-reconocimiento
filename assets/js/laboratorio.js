const year = document.querySelector("#year");
const modes = [...document.querySelectorAll('input[name="mode"]')];
const resultLabel = document.querySelector("#result-label");
const resultValue = document.querySelector("#result-value");
const resultYear = document.querySelector("#result-year");

// Valores de trabajo: verificar contra la API oficial antes de presentarlos como confirmados.
const values = {
  2023: 69.2,
  2024: 70.0
};

const numberFormat = new Intl.NumberFormat("es-CU", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

function formatPercent(value) {
  return `${numberFormat.format(value)} %`;
}

function render() {
  const selectedMode = document.querySelector('input[name="mode"]:checked')?.value;
  const selectedYear = year.value;

  if (selectedMode === "change") {
    const change = values[2024] - values[2023];
    resultLabel.textContent = "Cambio entre años";
    resultValue.textContent = `+ ${numberFormat.format(change)} puntos porcentuales`;
    resultYear.textContent = "2024 menos 2023";
    return;
  }

  resultLabel.textContent = "Nivel publicado";
  resultValue.textContent = formatPercent(values[selectedYear]);
  resultYear.textContent = `${selectedYear} · instantánea de trabajo`;
}

year.addEventListener("change", render);
modes.forEach(mode => mode.addEventListener("change", render));
render();
