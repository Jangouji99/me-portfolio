import { Project } from "@/types/project";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface Props{
    data: Project | undefined
}

const ProjectCard: FC<Props> = ({data}) => {
    const {title,description, image, slug, technologies, link, date } = data || {};
    return (
        <div className="relative overflow-hidden rounded-xl w-full h-[500px] xl:h-[600px] 2xl:h-[700px] group">
            <Image
                src={image || ''}
                alt={title ?? 'Project Image'}
                height={2000}
                width={2000}
                quality={100}
                loading="lazy"
                className="object-cover w-full h-full group-hover:scale-105 transition-all duration-500"
            />
             {/* <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"/> */}
            <div className="absolute bottom-5 inset-x-0 flex justify-between items-end px-5">
                <div className="flex flex-col">
                    <h3 className="text-base font-medium text-white">{title}</h3>
                    <p className="text-white/90 ">{date}</p>
                </div>
                <Link href="" className="text-sm font-medium text-white">View Work</Link>
            </div>
           
        </div>
    )
}
export default ProjectCard;