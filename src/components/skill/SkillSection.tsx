import SectionHeader from "../SectionHeader";

const SkillSection = () => {
    return (
        <section className="relative px-3 my-20">
            <div className=" min-h-screen w-full bg-black rounded-3xl px-5 md:px-32 py-20">
                <div className="flex items-end justify-between gap-10">
                    <SectionHeader 
                    as="h2" 
                    eyebrow="Skills"
                     title={`My Expertise.`} 
                     classNames={{
                        title: "text-white",
                        eyebrow: "!text-white",
                     }}/>
                     <p className="text-7xl font-medium text-white font-display ">(04)</p>
                </div>
            </div>
        </section>
    )
};
export default SkillSection;