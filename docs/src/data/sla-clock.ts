export type SlaInput = Readonly<{
  responseBy?: string | Date;
  resolutionBy?: string | Date;
  respondedOn?: string | Date;
}>;
export type SlaReading = Readonly<{
  target: 'response' | 'resolution';
  state: 'on-time' | 'due-soon' | 'overdue';
  deadline: Date;
  /** Whole minutes left, or minutes past the deadline when overdue. */
  minutes: number;
}>;

const read = (value: string | Date | undefined) => {
  const date = value ? new Date(value) : undefined;
  return date && !Number.isNaN(date.getTime()) ? date : undefined;
};

/** The deadline that still counts: response until someone answers, resolution afterwards. */
export function readSla(input: SlaInput, now: Date, soonMinutes = 60): SlaReading | null {
  const response = read(input.respondedOn) ? undefined : read(input.responseBy);
  const deadline = response ?? read(input.resolutionBy);
  if (!deadline) return null;
  const left = deadline.getTime() - now.getTime();
  return {
    target: response ? 'response' : 'resolution',
    state: left < 0 ? 'overdue' : left <= soonMinutes * 60_000 ? 'due-soon' : 'on-time',
    deadline,
    minutes: Math.floor(Math.abs(left) / 60_000),
  };
}
