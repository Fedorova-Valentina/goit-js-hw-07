const inputEl = document.querySelector("#name-input");
const outputEl = document.querySelector("#name-output");

inputEl.addEventListener("input", (event) => {
  const currentName = event.currentTarget.value.trim();

  outputEl.textContent = currentName === "" ? "Anonymous" : currentName;
});
