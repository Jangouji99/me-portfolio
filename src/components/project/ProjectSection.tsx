import { projects } from "@/data/projects";
import Button from "../Button";
import SectionHeader from "../SectionHeader";
import ProjectCard from "../card/ProjectCard";

const ProjectSection = () => {
    return (
        <section id="projects" className="relative flex flex-col pt-36 px-5 md:px-11 bg-background z-10">
            <div className="flex items-end justify-between gap-10">
                <SectionHeader eyebrow="Projects" title={`Selected \n Work.`} />
                <p className="text-7xl font-medium font-display ">©25</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-24">
                {projects.map((project) => (
                    <ProjectCard key={project.id} data={project} />
                ))}
            </div>
            <div className="flex justify-center items-center mt-20">
                <Button variant="dark" size="lg">
                    View All Work
                </Button>

            </div>
        </section>

    )
}
export default ProjectSection;