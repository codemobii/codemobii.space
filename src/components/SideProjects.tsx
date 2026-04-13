import { ArrowUpRight } from 'lucide-react';

const sideProjects = [
  { year: '2025', title: 'StoryPan AI' },
  { year: '2023', title: 'Sparedot' },
];

export function SideProjects() {
  return (
    <section className="flex flex-col items-start gap-5 w-full">
      <h2 className="text-grey-1 text-sm font-normal leading-[140%]">
        Side Projects
      </h2>
      <div className="flex flex-col items-start gap-5 w-full">
        {sideProjects.map((project, index) => (
          <div key={index} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-0 w-full">
            <div className="text-grey-3 text-sm font-normal leading-[180%] sm:w-[130px] sm:flex-shrink-0">
              {project.year}
            </div>
            <div className="inline-flex items-center gap-0.5">
              <span className="text-grey-1 text-sm font-normal leading-[180%]">
                {project.title}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-grey-1 flex-shrink-0" strokeWidth={1.5} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
