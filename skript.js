// Bytter bilde når en tjeneste åpnes.
const bilder = document.querySelectorAll(".velger img");
const tjenester = [...document.querySelectorAll(".valg details")];

for (const [i, tjeneste] of tjenester.entries()) {
  tjeneste.addEventListener("toggle", () => {
    if (!tjeneste.open) return;
    // Eldre nettlesere støtter ikke <details name>, så resten lukkes her også.
    tjenester.forEach((annen) => annen !== tjeneste && (annen.open = false));
    bilder.forEach((bilde, j) => bilde.classList.toggle("vis", i === j));
  });
}

// Lukker mobilmenyen når en lenke velges.
const mobilmeny = document.querySelector(".mobil details");
mobilmeny?.addEventListener("click", (e) => {
  if (e.target.closest("a")) mobilmeny.open = false;
});

// Skjemaet er en demo: det sender og lagrer ingenting.
const skjema = document.querySelector("form");
const takk = document.querySelector(".takk");

skjema?.addEventListener("submit", (e) => {
  e.preventDefault();
  skjema.hidden = true;
  takk.hidden = false;
  takk.focus();
});
takk?.querySelector("button").addEventListener("click", () => {
  takk.hidden = true;
  skjema.hidden = false;
});
