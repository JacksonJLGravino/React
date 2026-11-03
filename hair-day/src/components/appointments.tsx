import { Text } from "./text";
import TrashIcon from "../assets/trash.svg";

type AppointmentsProps = {
  time: string;
  name: string;
  onClick: () => void;
};

export function Appointments({ time, name, onClick }: AppointmentsProps) {
  return (
    <>
      <div className="flex flex-1 items-center justify-between">
        <div className="flex gap-5 items-center">
          <Text variant="section">{time}</Text>
          <Text variant="subtitle">{name}</Text>
        </div>
        <button
          type="button"
          className="cursor-pointer hover:opacity-80"
          onClick={onClick}
          aria-label={`Cancelar agendamento de ${name}`}
        >
          <img src={TrashIcon} alt="" />
        </button>
      </div>
    </>
  );
}
