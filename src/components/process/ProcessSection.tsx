import Button from "../Button"
import SectionHeader from "../SectionHeader"
import ProcessCardMotion from "../ui/ProcessCardMotion"

const ProcessSection = () => {
    return (
        <section className="relative pt-32 bg-background">
            <div className="px-5 md:px-32 mx-auto">
                <div className="flex items-end justify-between gap-10">
                    <SectionHeader
                        as="h2"
                        eyebrow="Process"
                        title="Approach" />
                    <Button variant="dark" size="lg" className="w-[190px] flex justify-center">
                        View All Work
                    </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-24">
                    <ProcessCardMotion
                        step="Step 01"
                        title="Research & Discovery"
                        description="First, we start with discovery; this sets the foundation of the project. Discovery is about developing a clear understanding of your business and your goals and establishing a clear path forward. It's not all research behind a screen, it's about getting hands-on with workshops and interactive discussions to align our direction forward."
                        height={400}
                    />
                   
                    <ProcessCardMotion
                        step="Step 02"
                        title="Strategy & Creative Direction"
                        description="Strategy is the necessary ingredient for exceptional, purposeful work. Using design thinking, we unite and establish an effective strategy that enables positive transformation with a clear direction. It goes hand in hand with creative direction, where we explore bringing the strategy to life visually."
                        height={400}
                    />
                    <ProcessCardMotion
                        step="Step 03"
                        title="Design & Development"
                        description="This is where the magic happens. We've done all the hard work and now it's time to have some fun and bring the ideas to life. This step will vary depending on what your goals are and the services you require. I offer everything from graphic design and identity to web design and development."
                        height={400}
                    />
                     <ProcessCardMotion
                        step="Step 04"
                        title="Quality Assurance"
                        description="I'm here for the long haul, committed to developing long term relationships built on trust. I live by the mantra of measure twice, cut once, so by the time we reach handover, everything should look and feel just right. Rest assured that if anything does pop up, I'm dedicated to offering flexibility and providing assistance during and after the handover."
                        height={400}
                    />
                </div>
            </div>
        </section>
    )
}
export default ProcessSection