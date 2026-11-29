
import { appConsole } from "./app-console";

// Typy danych
type DayType = "free" | "morning" | "afternoon" | "bis" | "night" | "unknown";

type TimeMinutes = number;

interface ScheduleTask {
  task: string;
  startTime: TimeMinutes;
  finishTime: TimeMinutes;
  duration: TimeMinutes;
}

interface ScheduleDay {
  number: string;
  dayOfWeek: string;
  dayType: DayType;
  tasks: ScheduleTask[];
}

interface Schedule {
  name: string;
  days: ScheduleDay[];
}

export const scheduleGenerator = {

  // Nazwa pliku z grafikiem
  fileName: "122026",

  // Przetworzony grafik
  scheduleData: null as Schedule | null,

  // Konwersja HH.MM na minuty
  timeToMinutes(value: string): number {
    const [hours, minutes] = value.split(".").map(Number);

    return hours * 60 + minutes;
  },

  minutesToTime(minutes: number): string {
    const normalizedMinutes = minutes % 1440;

    const hours = Math.floor(normalizedMinutes / 60);
    const remainingMinutes = normalizedMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(remainingMinutes).padStart(2, "0")}`;
  },

  // Parsowanie pojedynczego zadania
  parseTask(line: string): ScheduleTask | null {

    // Wiersze rozpoczynające się od "w" oznaczają wolne
    if (/^w(?:\s|$)/i.test(line.trim())) {
      return null;
    }

    // Pierwszy element wiersza to oznaczenie zadania
    const taskMatch = line.trim().match(/^(\S+)/);

    if (!taskMatch) return null;

    // Wyszukiwanie godzin w wierszu
    const times = line.match(/\b\d{1,2}\.\d{2}\b/g);

    // Potrzebujemy minimum trzech godzin:
    // rozpoczęcie, zakończenie, czas trwania
    if (!times || times.length < 3) {
      appConsole.log(`Nie można odczytać zadania: ${line}`);
      return null;
    }

    const startTime = this.timeToMinutes(times[0]);
    let finishTime = this.timeToMinutes(times[1]);
    const duration = this.timeToMinutes(times[2]);

    // Jeżeli zakończenie jest następnego dnia
    if (finishTime < startTime) {
      finishTime += 1440;
    }

    return {
      task: taskMatch[1],
      startTime,
      finishTime,
      duration
    };
  },

  // Określanie rodzaju dnia na podstawie nazw zadań
  getDayType(tasks: ScheduleTask[]): DayType {

    if (tasks.length === 0) {
      return "free";
    }

    const taskTypes = new Set(
      tasks.map(task => {
        const match = task.task.match(/-(a|b|d1|d2|n)$/);
        return match ? match[1] : null;
      })
    );

    // Co najmniej jedno nierozpoznane zadanie
    if (taskTypes.has(null)) {
      return "unknown";
    }

    const hasMorning =
      taskTypes.has("a") || taskTypes.has("d1");

    const hasAfternoon =
      taskTypes.has("b") || taskTypes.has("d2");

    const hasNight = taskTypes.has("n");

    // Różne typy służb
    const typesCount = [
      hasMorning,
      hasAfternoon,
      hasNight
    ].filter(Boolean).length;

    if (typesCount > 1) {
      return "bis";
    }

    if (hasMorning) return "morning";
    if (hasAfternoon) return "afternoon";
    if (hasNight) return "night";

    return "unknown";
  },

  // Parsowanie całego pliku
  parse(rawData: string): Schedule {

    const days: ScheduleDay[] = [];
    const lines = rawData.split(/\r?\n/);

    for (const line of lines) {

      if (!line.trim()) continue;

      // Sprawdzamy, czy wiersz rozpoczyna nowy dzień
      const dayMatch = line.match(/^(\d{2})\s+(\S+)(?:\s+(.*))?$/);

      if (dayMatch) {

        const newDay: ScheduleDay = {
          number: dayMatch[1],
          dayOfWeek: dayMatch[2],
          dayType: "free",
          tasks: []
        };

        // Pierwsze zadanie dnia
        if (dayMatch[3]) {
          const task = this.parseTask(dayMatch[3]);

          if (task) {
            newDay.tasks.push(task);
          }
        }

        days.push(newDay);

      } else {

        // Kolejne zadanie aktualnego dnia
        const currentDay = days[days.length - 1];

        if (currentDay) {
          const task = this.parseTask(line);

          if (task) {
            currentDay.tasks.push(task);
          }
        }
      }
    }

    // Określamy rodzaj każdego dnia
    days.forEach(day => {
      day.dayType = this.getDayType(day.tasks);

      if (day.dayType === "unknown") {
        appConsole.log(
          `Niezidentyfikowany dzień: ${day.number} ${day.dayOfWeek}`
        );
      }
    });

    return {
      name: this.fileName,
      days
    };
  },

  // Pobieranie i generowanie grafiku
  async generate() {

    appConsole.log("Rozpoczynam generowanie grafiku.");

    try {

      const filePath = `/data/${this.fileName}.txt`;

      appConsole.log(`Pobieranie pliku: ${this.fileName}.txt`);

      const response = await fetch(filePath);

      if (!response.ok) {
        throw new Error(`Błąd HTTP: ${response.status}`);
      }

      const rawData = await response.text();

      appConsole.log("Plik pobrany. Rozpoczynam parsowanie.");

      this.scheduleData = this.parse(rawData);

      appConsole.log(
        `Przetworzono ${this.scheduleData.days.length} dni.`
      );

      this.render();

    } catch (error) {

      appConsole.log(
        `BŁĄD: ${error instanceof Error ? error.message : String(error)}`
      );

    }
  },

  // Wyświetlanie danych
  render() {

    const container = document.querySelector("#schedule");

    if (!container || !this.scheduleData) return;

    const fragment = document.createDocumentFragment();

    this.scheduleData.days.forEach((day, index) => {

      const dayElement = document.createElement("div");

      // Informacje o dniu
      const header = document.createElement("div");

      header.textContent =
        `${day.number} ${day.dayOfWeek} | ${day.dayType}`;

      dayElement.appendChild(header);

      // Zadania
      day.tasks.forEach(task => {

        const taskElement = document.createElement("div");

        taskElement.textContent =
          `${task.task} | ` +
          `${this.minutesToTime(task.startTime)} - ` +
          `${this.minutesToTime(task.finishTime)} | ` +
          `${this.minutesToTime(task.duration)}`;

        dayElement.appendChild(taskElement);

      });

      fragment.appendChild(dayElement);

      // Separator między dniami
      if (index < this.scheduleData!.days.length - 1) {
        fragment.appendChild(document.createElement("hr"));
      }

    });

    container.replaceChildren(fragment);

    appConsole.log("Grafik wyświetlony.");
  },

  load() {
    appConsole.log("Wczytywanie danych grafiku.");
  },

  validate() {
    appConsole.log("Walidacja danych grafiku.");
  }

};
