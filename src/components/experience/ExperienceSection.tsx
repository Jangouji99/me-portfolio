import BriefcaseIcon from "../icons/BriefcaseIcon";
import GraduationCapIcon from "../icons/GraduationCapIcon";
import SectionHeader from "../SectionHeader";

const ExperienceSection = () => {
    return (
        <section className="relative bg-background z-10 pt-36">
            <div className=" w-full px-5 md:px-32 ">
                <div className="flex items-end justify-between gap-10">
                    <SectionHeader
                        as="h2"
                        eyebrow="Education & Work"
                        title={`My Academic \n And Professional Journey`} />
                    <p className="text-7xl font-medium font-display ">©25</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-24">
                    <div className="bg-secondary rounded-xl min-h-[500px] p-3">
                        <div className="bg-background flex items-center space-x-5 p-10 rounded-lg">
                            <div className="bg-secondary p-3 lg:p-4 rounded-full">
                               <GraduationCapIcon size={24} className="text-[#000]" title="Graduation cap" />
                            </div>
                            <h3 className="text-2xl lg:text-2xl font-medium -tracking-wide">
                                Education
                            </h3>
                        </div>
                        <div className="flex mt-10 space-x-5 px-10">
                            <span className="border-r-2 border-primary rounded-full"></span>
                            <div className="space-y-1 lg:space-y-2 my-auto">
                                <p className="text-base font-medium text-primary">2019-2020</p>
                                <h4
                                     className="text-xl lg:text-2xl font-medium -tracking-wide"
                                >
                                    Brumol Prom High School
                                </h4>
                                <p className="text-base font-medium"> Finished Grade 12</p>
                            </div>
                        </div>
                        <div className="flex mt-10 space-x-5 px-10">
                            <span className="border-r-2 border-primary rounded-full"></span>
                            <div className="space-y-1 lg:space-y-2 my-auto">
                                <p className="text-base font-medium text-primary">2020-2024</p>
                                <h4
                                     className="text-xl lg:text-2xl font-medium -tracking-wide"
                                >
                                    Build Bright University
                                </h4>
                                <p className="text-base font-medium">Bachelor of Information Technology</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-secondary rounded-xl min-h-[500px] p-3">
                        <div className="bg-background flex items-center space-x-5 p-10 rounded-lg">
                            <div className="bg-secondary p-3 lg:p-4 rounded-full">
                                <BriefcaseIcon size={24} className="text-[#000]" title="Briefcase" />
                            </div>
                            <h3 className="text-2xl lg:text-2xl font-medium -tracking-wide">
                                Work Experience
                            </h3>
                        </div>
                        <div className="flex mt-10 space-x-5 px-10">
                            <span className="border-r-2 border-primary rounded-full"></span>
                            <div className="space-y-1 lg:space-y-2 my-auto">
                                <p className="text-base font-medium text-primary">2021-2022</p>
                                <h4
                                    className="text-xl lg:text-2xl font-medium -tracking-wide"
                                >
                                    Internship IT Support
                                </h4>
                                <p className="text-base font-medium"> At Build Bright University</p>
                            </div>
                        </div>
                        <div className="flex mt-10 space-x-5 px-10">
                            <span className="border-r-2 border-primary rounded-full"></span>
                            <div className="space-y-1 lg:space-y-2 my-auto">
                                <p className="text-base font-medium text-primary">2022-Now</p>
                                <h4
                                     className="text-xl lg:text-2xl font-medium -tracking-wide"
                                >
                                    Software Developer
                                </h4>
                                <p className="text-base font-medium">At Company France AJ Group Co., Ltd</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
};
export default ExperienceSection;