import { useRef } from "react";

import CalendarIcon from "../assets/calendar.svg";
import ArrowDownIcon from "../assets/arrow-down.svg";

type CalendarProps = {
  value: string;
  min?: string;
  onChange: (value: string) => void;
};

export function Calendar({ value, min, onChange }: CalendarProps) {
  const dateRef = useRef<HTMLInputElement>(null);

  function openCalendar() {
    dateRef.current?.showPicker();
  }

  return (
    <div
      className={`
        flex h-12 items-center rounded-lg border border-gray-500 px-3
        focus-within:border-yellow-dark
      `}
    >
      <button
        type="button"
        onClick={openCalendar}
        className="mr-2 cursor-pointer"
      >
        <img src={CalendarIcon} alt="Abrir calendário" />
      </button>

      <input
        ref={dateRef}
        type="date"
        value={value}
        min={min}
        onChange={(event) => onChange(event.target.value)}
        className={`
          w-full bg-transparent text-base text-gray-200 outline-none
          [&::-webkit-calendar-picker-indicator]:hidden
        `}
      />

      <button
        type="button"
        onClick={openCalendar}
        className="ml-2 cursor-pointer"
      >
        <img src={ArrowDownIcon} alt="Abrir calendário" />
      </button>
    </div>
  );
}
