import { Building2, GraduationCap } from "lucide-react";
import { JOBS, STUDIES } from "../data/content";
import { TimelineItem } from "./Timeline";
import { WorkDetails } from "./WorkDetails";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 pt-28 sm:px-6">
      <h2 className="section-title text-center">Experience and education</h2>

      <ol className="mt-10">
        {JOBS.map(({ company, role, dates, work }) => (
          <TimelineItem key={company} icon={Building2} title={company} place={role} dates={dates}>
            {work.map((item) => (
              <WorkDetails key={item.name} work={item} />
            ))}
          </TimelineItem>
        ))}
        {STUDIES.map(({ name, place, dates }) => (
          <TimelineItem key={name} icon={GraduationCap} title={name} place={place} dates={dates} />
        ))}
      </ol>
    </section>
  );
}
