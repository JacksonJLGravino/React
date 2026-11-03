const STORAGE_KEY = "hair-day-schedules";

export type Schedule = {
  id: string;
  name: string;
  when: string;
};

function readSchedules(): Schedule[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return [];
  }

  const schedules: unknown = JSON.parse(stored);
  if (!Array.isArray(schedules)) {
    throw new Error("Invalid schedules stored in localStorage");
  }
  return schedules as Schedule[];
}

export async function fetchSchedules(): Promise<Schedule[]> {
  return readSchedules();
}

export async function createSchedule(schedule: Schedule): Promise<void> {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...readSchedules(), schedule]),
  );
}

export async function deleteSchedule(id: string): Promise<void> {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(readSchedules().filter((schedule) => schedule.id !== id)),
  );
}
