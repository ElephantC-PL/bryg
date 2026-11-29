import { appConsole } from "./app-console";

export const scheduleGenerator = {
  generate() {
    appConsole.log("Rozpoczynam generowanie grafiku.");

    const container = document.querySelector("#schedule");

    if (!container) {
      appConsole.log("BŁĄD: Nie znaleziono kontenera grafiku.");
      return;
    }

    container.innerHTML = `
      <div class="card bg-base-200 p-4">
        <h2 class="text-xl font-bold">Mój grafik</h2>
        <p>Grafik został wygenerowany!</p>
      </div>
    `;

    appConsole.log("Grafik został wygenerowany pomyślnie.");
  },

  load() {
    appConsole.log("Wczytywanie danych grafiku.");
  },

  validate() {
    appConsole.log("Walidacja danych grafiku.");
  }
};