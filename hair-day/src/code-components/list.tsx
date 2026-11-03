import { AgendaTime } from "../components/agenda-time";
import { Appointments } from "../components/appointments";
import { Text } from "../components/text";
import type { Schedule } from "../services/schedules";

type ListProps = {
  schedules: Schedule[];
  onCancel: (id: string) => void;
};

const periods = [
  { key: "morning", start: 9, end: 12 },
  { key: "afternoon", start: 13, end: 18 },
  { key: "night", start: 19, end: 21 },
] as const;

function getHour(schedule: Schedule) {
  return new Date(schedule.when).getHours();
}

function formatTime(schedule: Schedule) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(schedule.when));
}

export function List({ schedules, onCancel }: ListProps) {
  return (
    <aside className="p-6 sm:p-8 lg:p-12">
      <header className="mb-8">
        <Text as="h2" variant="title">
          Agendamentos
        </Text>
        <Text variant="subtitle">
          Visualize os agendamentos de acordo com o dia selecionado
        </Text>
      </header>

      <div className="flex flex-col gap-3">
        {periods.map((period) => (
          <AgendaTime key={period.key} period={period.key}>
            {schedules
              .filter((schedule) => {
                const hour = getHour(schedule);
                return hour >= period.start && hour <= period.end;
              })
              .sort(
                (first, second) =>
                  new Date(first.when).getTime() -
                  new Date(second.when).getTime(),
              )
              .map((schedule) => (
                <Appointments
                  key={schedule.id}
                  time={formatTime(schedule)}
                  name={schedule.name}
                  onClick={() => onCancel(schedule.id)}
                />
              ))}
          </AgendaTime>
        ))}
      </div>
    </aside>
  );
}
