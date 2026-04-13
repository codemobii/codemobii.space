import { ArrowUpRight } from "lucide-react";

const contacts = [
  {
    platform: "Tiktok",
    handle: "codemobii",
    link: "https://www.tiktok.com/@codemobii",
  },
  {
    platform: "Instagram",
    handle: "codemobii.eth",
    link: "https://www.instagram.com/codemobii.eth",
  },
  {
    platform: "Threads",
    handle: "codemobii.eth",
    link: "https://www.threads.net/@codemobii.eth",
  },
  { platform: "X", handle: "codemobii", link: "https://x.com/codemobii" },
];

export function Contact() {
  return (
    <section className="flex flex-col items-start gap-5 w-full">
      <h2 className="text-grey-1 text-sm font-normal leading-[140%]">
        Contact
      </h2>
      <div className="flex flex-col items-start gap-2.5 w-full">
        {contacts.map((contact, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-start gap-0 w-full"
          >
            <div className="text-grey-3 text-sm font-normal leading-[180%] sm:w-[130px] sm:flex-shrink-0">
              {contact.platform}
            </div>
            <a href={contact.link} target="_blank" rel="noopener noreferrer">
              <div className="inline-flex items-center gap-0.5">
                <span className="text-grey-1 text-sm font-normal leading-[180%]">
                  {contact.handle}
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
