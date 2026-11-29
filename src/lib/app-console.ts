export const appConsole = {
  log(message: string) {
    const container = document.querySelector("#app-console");

    if (!container) return;

    const entry = document.createElement("div");

    entry.className = "text-sm font-mono";
    entry.textContent = `[${new Date().toLocaleTimeString("pl-PL")}] ${message}`;

    container.appendChild(entry);
    container.scrollTop = container.scrollHeight;
  },

  clear() {
    const container = document.querySelector("#app-console");

    if (container) {
      container.innerHTML = "";
    }
  }
};