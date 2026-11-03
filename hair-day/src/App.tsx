import { useCallback, useEffect, useState } from "react";
import LogoIcon from "./assets/logo.svg";
import { Form } from "./code-components/form";
import { List } from "./code-components/list";
import {
  createSchedule,
  deleteSchedule,
  fetchSchedules,
  type Schedule,
} from "./services/schedules";
import { openingHours } from "./utils/opening-hours";

function getToday() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

function toScheduleDate(date: string, hour: string) {
  return `${date}T${hour}:00`;
}

function isSameDay(when: string, date: string) {
  const scheduleDate = new Date(when);
  return (
    scheduleDate.getFullYear() === Number(date.slice(0, 4)) &&
    scheduleDate.getMonth() + 1 === Number(date.slice(5, 7)) &&
    scheduleDate.getDate() === Number(date.slice(8, 10))
  );
}

export default function App() {
  const [today] = useState(getToday);
  const [now] = useState(Date.now);
  const [date, setDate] = useState(today);
  const [name, setName] = useState("");
  const [selectedHour, setSelectedHour] = useState<string | null>(null);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const loadSchedules = useCallback(async () => {
    try {
      const allSchedules = await fetchSchedules();
      setSchedules(
        allSchedules.filter((schedule) => isSameDay(schedule.when, date)),
      );
    } catch {
      console.error("Não foi possível carregar os agendamentos salvos.");
    }
  }, [date]);

  useEffect(() => {
    void loadSchedules();
  }, [loadSchedules]);

  const unavailableHours = new Set(
    schedules.map((schedule) =>
      new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(schedule.when)),
    ),
  );

  const hours = openingHours.map((hour) => {
    const isPast =
      date === today && new Date(toScheduleDate(date, hour)).getTime() < now;
    return {
      hour,
      available: !unavailableHours.has(hour) && !isPast,
    };
  });

  async function handleSubmit() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      window.alert("Informe o nome do cliente!");
      return;
    }
    if (!selectedHour) {
      window.alert("Selecione um horário!");
      return;
    }

    try {
      await createSchedule({
        id: Date.now().toString(),
        name: trimmedName,
        when: toScheduleDate(date, selectedHour),
      });
      setName("");
      setSelectedHour(null);
      window.alert("Agendamento realizado com sucesso!");
      await loadSchedules();
    } catch {
      console.error("Não foi possível carregar os agendamentos salvos.");
    }
  }

  async function handleCancel(id: string) {
    if (!window.confirm("Tem certeza que deseja cancelar o agendamento?")) {
      return;
    }
    try {
      await deleteSchedule(id);
      window.alert("Agendamento cancelado com sucesso!");
      await loadSchedules();
    } catch {
      console.error("Não foi possível carregar os agendamentos salvos.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-800 text-gray-100">
      <img
        src={LogoIcon}
        alt="Hair Day"
        className="absolute left-0 top-0 h-14 w-[8.7rem] rounded-br-xl bg-gray-600 px-5 py-3"
      />
      <main className="mx-auto pt-8  grid min-h-screen max-w-360 grid-cols-1 lg:grid-cols-[minmax(20rem,0.8fr)_minmax(32rem,1.2fr)]">
        <Form
          date={date}
          minDate={today}
          name={name}
          hours={hours}
          selectedHour={selectedHour}
          onDateChange={(newDate) => {
            setDate(newDate);
            setSelectedHour(null);
          }}
          onNameChange={setName}
          onHourChange={setSelectedHour}
          onSubmit={() => void handleSubmit()}
        />
        <List schedules={schedules} onCancel={(id) => void handleCancel(id)} />
      </main>
    </div>
  );
}
