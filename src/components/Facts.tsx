import { FACTS } from "../data/content";

export function Facts() {
  return (
    <dl className="mt-12 grid grid-cols-2 gap-3 text-left sm:gap-5 lg:grid-cols-4">
      {FACTS.map(({ value, name, text }) => (
        <div key={name} className="glass rise flex flex-col rounded-[1.75rem] p-5 sm:p-7">
          <dt className="order-2 mt-1 border-b border-line pb-3 font-semibold text-blue-text">
            {name}
          </dt>
          <dd className="order-1 text-3xl font-black tracking-tight sm:text-5xl">{value}</dd>
          <dd className="order-3 mt-3 text-sm text-pretty text-soft sm:text-base">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
