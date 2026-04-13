import { ArrowUpRight } from 'lucide-react';

const workExperiences = [
  {
    period: '2023 — Now',
    title: 'FullStack Engineer at MyAI',
    location: 'Remote',
    images: null,
  },
  {
    period: '2024 — 2026',
    title: 'FullStack Engineer at Muvn',
    location: 'Remote',
    images: null,
  },
  {
    period: '2022 — 2023',
    title: 'Frontend Developer at Aku Fintech',
    location: 'Lagos, Nigeria',
    images: [
      'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=300&h=180&dpr=1',
      'https://images.pexels.com/photos/6771985/pexels-photo-6771985.jpeg?auto=compress&cs=tinysrgb&w=300&h=180&dpr=1',
      'https://images.pexels.com/photos/6963944/pexels-photo-6963944.jpeg?auto=compress&cs=tinysrgb&w=300&h=180&dpr=1',
    ],
  },
  {
    period: '2021 — 2022',
    title: 'Frontend Developer at Lukuku',
    location: 'Remote',
    images: [
      'https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=300&h=180&dpr=1',
      'https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg?auto=compress&cs=tinysrgb&w=300&h=180&dpr=1',
      'https://images.pexels.com/photos/2846814/pexels-photo-2846814.jpeg?auto=compress&cs=tinysrgb&w=300&h=180&dpr=1',
    ],
  },
];

export function WorkExperience() {
  return (
    <section className="flex flex-col items-start gap-6 w-full">
      <h2 className="text-grey-1 text-sm font-normal leading-[140%]">
        Work Experience
      </h2>
      <div className="flex flex-col items-start gap-6 w-full">
        {workExperiences.map((exp, index) => (
          <div key={index} className="flex flex-col items-start w-full gap-3">
            <div className="flex flex-col sm:flex-row sm:items-start w-full gap-1 sm:gap-0">
              <div className="text-grey-3 text-sm font-normal leading-[180%] sm:w-[130px] sm:flex-shrink-0 whitespace-nowrap">
                {exp.period}
              </div>
              <div className="flex flex-col items-start">
                <div className="inline-flex items-center gap-0.5">
                  <span className="text-grey-1 text-sm font-normal leading-[180%]">
                    {exp.title}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-grey-1 flex-shrink-0" strokeWidth={1.5} />
                </div>
                <div className="text-grey-2 text-sm font-normal leading-[180%]">
                  {exp.location}
                </div>
              </div>
            </div>
            {exp.images && (
              <div className="flex items-center gap-2.5 sm:pl-[130px] overflow-x-auto pb-1 w-full">
                {exp.images.map((src, imgIndex) => (
                  <div
                    key={imgIndex}
                    className="flex-shrink-0 w-[150px] h-[90px] rounded-lg border border-neutral-200 overflow-hidden"
                  >
                    <img
                      className="w-full h-full object-cover"
                      alt={`${exp.title} project ${imgIndex + 1}`}
                      src={src}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
