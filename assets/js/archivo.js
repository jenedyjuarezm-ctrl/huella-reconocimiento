const form = document.querySelector("#case-form");
const feedback = document.querySelector("#case-feedback");
const note = document.querySelector("#case-note");

form?.addEventListener("submit", event => {
  event.preventDefault();

  const answer = new FormData(form).get("answer");

  if (!answer) {
    feedback.textContent =
      "Selecciona una afirmación antes de abrir la explicación.";
    return;
  }

  note.hidden = false;

  if (answer === "accurate") {
    feedback.textContent =
      "Esta opción mantiene el alcance del indicador.";
  } else {
    feedback.textContent =
      "Esta opción atribuye al indicador algo que no mide.";
  }

  note.scrollIntoView({ behavior: "smooth", block: "start" });
});
