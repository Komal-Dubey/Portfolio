import { Calendar, type LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  place: string;
  dates: string;
  children?: React.ReactNode;
};

// One card on the line, with its icon sitting on the line
export function TimelineItem({ icon: Icon, title, place, dates, children }: Props) {
  return (
    <li className="relative pb-6 pl-8 sm:pl-12">
      <span aria-hidden className="absolute top-0 bottom-0 left-3.5 w-px bg-line sm:left-4.5" />
      <span
        aria-hidden
        className="glass absolute top-6 left-0 flex size-7 items-center justify-center rounded-full text-blue-text sm:size-9"
      >
        <Icon className="size-3.5 sm:size-4" />
      </span>

      <div className="glass rise rounded-[1.75rem] p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
            <p className="mt-0.5 font-semibold text-blue-text">{place}</p>
          </div>
          {dates && (
            <p className="chip font-mono">
              <Calendar className="size-3.5 text-blue-text" />
              {dates}
            </p>
          )}
        </div>
        {children}
      </div>
    </li>
  );
}
