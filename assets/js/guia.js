const questions = [
  {
    prompt: "Tienes un titular que dice «El 70 % de la población de Cuba usó Internet». ¿Cuál es tu primer paso como auditor?",
    choices: [
      ["A. Creerlo porque el número suena específico.", false],
      ["B. Buscar la fuente original y comprobar qué mide, para quién y en qué año.", true],
      ["C. Compartirlo para que otras personas decidan si parece correcto.", false]
    ],
    success: "CORRECTO. Primero se identifica la fuente, la definición, la población y el periodo."
  },
  {
    prompt: "La fuente describe un porcentaje nacional agregado para Cuba. ¿Qué puedes concluir sobre el acceso en cada provincia o grupo de población?",
    choices: [
      ["A. Que el porcentaje describe por igual a cada provincia y grupo.", false],
      ["B. Que el agregado nacional no muestra por sí solo cómo se distribuye el uso entre provincias o grupos.", true],
      ["C. Que todas las personas tuvieron la misma experiencia de conexión.", false]
    ],
    success: "CORRECTO. Un total nacional no informa por sí mismo la distribución entre territorios o grupos."
  },
  {
    prompt: "Los valores de trabajo son 69,2 % en 2023 y 70,0 % en 2024. ¿Cuál es la lectura más rigurosa?",
    choices: [
      ["A. El uso aumentó 0,8 % por una política concreta.", false],
      ["B. La diferencia es +0,8 puntos porcentuales; son dos valores de trabajo pendientes de verificación y no prueban una causa ni una tendencia larga.", true],
      ["C. Los valores demuestran que la calidad y la velocidad de Internet mejoraron.", false]
    ],
    success: "CORRECTO. La resta da +0,8 puntos porcentuales. Dos observaciones no prueban causalidad ni una tendencia de largo plazo."
  }
];

const question = document.querySelector("#pregunta-guia");
const options = document.querySelector("#opciones-guia");
const feedback = document.querySelector("#feedback-guia");
const progress = document.querySelector("#progreso-guia");
const nextLink = document.querySelector("#guia-next");
let currentStep = 0;
let advanceTimer;

function renderStep() {
  const step = questions[currentStep];
  progress.textContent = `PASO ${currentStep + 1} DE ${questions.length}`;
  question.textContent = step.prompt;
  options.replaceChildren(...step.choices.map(([label, correct]) => {
    const button = document.createElement("button");
    button.className = "btn-hack";
    button.type = "button";
    button.textContent = label;
    button.dataset.correct = String(correct);
    return button;
  }));
  feedback.textContent = "";
  feedback.classList.remove("is-error", "is-success");
}

function markGuideComplete() {
  try {
    localStorage.setItem("sello_guia", "true");
  } catch (error) {
    // El caso se resuelve aunque el navegador no permita guardar el sello.
  }
}

options.addEventListener("click", event => {
  const button = event.target.closest("button[data-correct]");
  if (!button || !options.contains(button)) return;
  window.clearTimeout(advanceTimer);

  if (button.dataset.correct !== "true") {
    feedback.textContent = "ERROR DE AUDITORÍA. Esa conclusión va más allá de lo que permite la evidencia. Intenta de nuevo.";
    feedback.classList.remove("is-success");
    feedback.classList.add("is-error");
    return;
  }

  feedback.textContent = questions[currentStep].success;
  feedback.classList.remove("is-error");
  feedback.classList.add("is-success");

  if (currentStep === questions.length - 1) {
    progress.textContent = "CASO RESUELTO · 3 DE 3";
    options.replaceChildren();
    nextLink.hidden = false;
    markGuideComplete();
    return;
  }

  advanceTimer = window.setTimeout(() => {
    currentStep += 1;
    renderStep();
    question.focus();
  }, 1100);
});
