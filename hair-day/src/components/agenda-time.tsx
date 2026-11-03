import React from "react";
import MorningIcon from "../assets/morning.svg";
import AfternoonIcon from "../assets/afternoon.svg";
import NightIcon from "../assets/night.svg";
import { Text } from "./text";

const agendaPeriods = {
  morning: {
    icon: MorningIcon,
    title: "Manhã",
    time: "09h-12h",
  },
  afternoon: {
    icon: AfternoonIcon,
    title: "Tarde",
    time: "13h-18h",
  },
  night: {
    icon: NightIcon,
    title: "Noite",
    time: "18h-21h",
  },
};

type AgendaTimeProps = {
  period: keyof typeof agendaPeriods;
  children?: React.ReactNode;
};

export function AgendaTime({ period, children }: AgendaTimeProps) {
  const { icon, title, time } = agendaPeriods[period];

  return (
    <div className="border border-gray-600 rounded-lg">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-600">
        <div className="flex gap-3">
          <img src={icon} alt="" />
          <Text variant="subtitle">{title}</Text>
        </div>
        <Text variant="subtitle">{time}</Text>
      </div>

      <div className="flex flex-col gap-2 p-5">{children}</div>
    </div>
  );
}
