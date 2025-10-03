
import Paragraph from "../Paragraph"
import SectionHeader from "../SectionHeader"
import TechMarquee from "../TechMarquee"

const AboutSection = () => {

    return (
        <section className="relative pt-36 bg-background">
            <div className="grid grid-cols-12 gap-10 px-5 md:px-32 ">
                <div className="col-span-12 md:col-span-5">
                    <SectionHeader eyebrow="About" title="How I Work" />
                </div>
                <div className="col-span-12 md:col-span-7">
                    <div className="flex flex-col gap-10">
                        <Paragraph value={`I help businesses and individuals turn ideas into powerful digital products. Whether you need a modern website, a custom web application, or SEO optimization, I provide end-to-end solutions — from frontend design and smooth user experience to backend systems and performance tuning. \n\n My goal is to build platforms that are fast, user-friendly, multilingual, and optimized for search engines, so your brand can reach the right audience and grow online.`} />

                        <div className="flex items-center gap-24 mt-5">
                            <div className="flex flex-col -space-y-2">
                                <h3 className="text-[3.5rem] font-medium -tracking-wider">30M</h3>
                                <p className="text-base font-medium text-black/70">Clients Revenue</p>
                            </div>
                            <div className="flex flex-col -space-y-2">
                                <h3 className="text-[3.5rem] font-medium -tracking-wider">800+</h3>
                                <p className="text-base font-medium text-black/70">Happy Clients</p>
                            </div>
                            <div className="flex flex-col -space-y-2 ">
                                <h3 className="text-[3.5rem] font-medium -tracking-wider">90K</h3>
                                <p className="text-base font-medium text-black/70">Total Growth</p>
                            </div>

                        </div>
                    </div>
                </div>

            </div>

            <TechMarquee />

        </section>
    )
}

export default AboutSection