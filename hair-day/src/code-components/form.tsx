import { Calendar } from "../components/calendar";
import { InputText } from "../components/input-text";
import { Text } from "../components/text";
import { TimeSelect } from "../components/time-select";
import { Button } from "../components/button";

type FormProps = {
  date: string;
  minDate: string;
  name: string;
  hours: readonly { hour: string; available: boolean }[];
  selectedHour: string | null;
  onDateChange: (date: string) => void;
  onNameChange: (name: string) => void;
  onHourChange: (hour: string) => void;
  onSubmit: () => void;
};

export function Form({
  date,
  minDate,
  name,
  hours,
  selectedHour,
  onDateChange,
  onNameChange,
  onHourChange,
  onSubmit,
}: FormProps) {
  return (
    <form
      className="flex flex-col gap-3 p-6 sm:p-8 lg:p-12 bg-gray-700 rounded-xl"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <header className="mb-5">
        <Text as="h1" variant="title">
          Agende um atendimento
        </Text>
        <Text variant="subtitle">
          Selecione data, horário e informe o nome do cliente para criar o
          agendamento
        </Text>
      </header>

      <Text as="label" variant="section" className="mt-1">
        Data
      </Text>
      <Calendar value={date} min={minDate} onChange={onDateChange} />

      <Text as="span" variant="section" className="mt-3">
        Horários
      </Text>
      <div className="flex flex-col gap-5" aria-label="Horários disponíveis">
        {[
          { title: "Manhã", range: "09h-12h", hours: hours.slice(0, 4) },
          { title: "Tarde", range: "13h-18h", hours: hours.slice(4, 10) },
          { title: "Noite", range: "19h-21h", hours: hours.slice(10) },
        ].map((period) => (
          <section key={period.title}>
            <div className="mb-2 flex items-center justify-between">
              <Text variant="subtitle">{period.title}</Text>
              <Text variant="subtitle">{period.range}</Text>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {period.hours.map(({ hour, available }) => (
                <TimeSelect
                  key={hour}
                  selected={selectedHour === hour}
                  unavailable={!available}
                  disabled={!available}
                  onClick={() => onHourChange(hour)}
                >
                  {hour}
                </TimeSelect>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Text as="label" variant="section" className="mt-3">
        Cliente
      </Text>
      <InputText value={name} onChange={onNameChange} />
      <Button type="submit" className="mt-3">
        Agendar
      </Button>
    </form>
  );
}
