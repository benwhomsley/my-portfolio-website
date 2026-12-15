import Image from "next/image";
import Heading from "../heading";
import { SideProject } from "../../types";

export const ProjectCard = ({ project }: { project: SideProject }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 py-8 border-b border-gray-800 last:border-b-0">
      <div className="relative w-full sm:w-[280px] shrink-0 aspect-[4/3] rounded-lg overflow-hidden">
        <Image
          src={project.image}
          fill
          sizes="(min-width: 640px) 280px, 100vw"
          className="object-cover"
          alt={`Screenshot of the ${project.label} website`}
        />
      </div>
      <div className="flex-1">
        <div className="flex gap-2 items-center text-xs font-medium uppercase tracking-wider mb-2 text-gray-400">
          <Image
            className="h-fit"
            src={project.icon}
            alt=""
            width={16}
            height={16}
          />
          {project.label}
        </div>
        <Heading component="h5">{project.title}</Heading>
        <a
          href={project.url}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-block mt-5 px-4 py-2 rounded-lg border border-yellow-300 text-yellow-300 text-sm font-semibold hover:bg-yellow-300 hover:text-black focus-visible:bg-yellow-300 focus-visible:text-black"
        >
          {project.cta}
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
