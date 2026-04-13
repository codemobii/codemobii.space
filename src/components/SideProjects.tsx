import { ArrowUpRight } from "lucide-react";

const sideProjects = [
  {
    year: "2026",
    title: "StoryPan AI",
    link: "https://storypan-ai.vercel.app/",
  },
  {
    year: "2026",
    title: "Drape AI",
    link: "http://drapeai-tau.vercel.app/",
  },
  { year: "2023", title: "Sparedot", link: "https://getsparedot.com/" },
];

export function SideProjects() {
  return (
    <section className="flex flex-col items-start gap-5 w-full">
      <h2 className="text-grey-1 text-sm font-normal leading-[140%]">
        Side Projects
      </h2>
      <div className="flex flex-col items-start gap-5 w-full">
        {sideProjects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-0 w-full"
          >
            <div className="text-grey-3 text-sm font-normal leading-[180%] sm:w-[130px] sm:flex-shrink-0">
              {project.year}
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <div className="inline-flex items-center gap-0.5">
                <span className="text-grey-1 text-sm font-normal leading-[180%]">
                  {project.title}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-grey-1 flex-shrink-0"
                  strokeWidth={1.5}
                />
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
