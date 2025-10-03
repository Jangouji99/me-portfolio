import { services } from "@/data/services";
import SectionHeader from "../SectionHeader";
import Image from "next/image";
import Button from "../Button";
import { ROUTES } from "@/utils/route";

const ServiceSection = () => {
    return (
        <section className="relative px-3 pt-36 bg-background">
            <div className=" min-h-screen w-full bg-black rounded-3xl px-5 md:px-32 py-20">
                <div className="flex items-end justify-between gap-10">
                    <SectionHeader
                        as="h2"
                        eyebrow="My Core Competencies"
                        title={`Skills & Services`}
                        classNames={{
                            title: "text-white",
                            eyebrow: "!text-white",
                        }} />
                    <p className="text-7xl font-medium text-white font-display ">(0{services.length})</p>
                </div>
                <div className="flex flex-col mt-24">
                    {services.map((service) => (
                        <div key={service.id} className="flex items-center justify-between bg-black border-t border-white/50 sticky top-20">
                            <div className="flex flex-col justify-between gap-10 py-14">
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center justify-center size-5 text-white text-[10px] font-medium bg-primary rounded-full">
                                        {service.order}
                                    </div>
                                    <h3 className="text-white text-[1.5rem] -tracking-wide font-medium">{service.title}</h3>
                                </div>
                                <div className="text-white/50 text-base max-w-2xl">
                                    <p>{service.description}</p>
                                </div>
                                <div className="flex flex-wrap gap-2 max-w-sm">
                                    {service.tags.map((tag, index) => (
                                        <span key={index} className="text-sm text-white/90 bg-white/20 px-3 py-2 rounded-full min-w-24 text-center">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="relative overflow-hidden rounded-3xl w-[500px] h-[300px] hidden md:block">
                                <Image
                                    src={service.image}
                                    alt={service.title}

                                    width={1200}
                                    height={400}
                                    quality={100}
                                    loading="lazy"
                                    className="object-cover w-full h-full select-none pointer-events-none"
                                />

                            </div>
                        </div>
                    ))}

                </div>
                <div className="flex justify-center items-center mt-20">
                    <Button href={ROUTES.CONTACT_US} variant="white" size="lg">
                        Let&apos;s talk
                    </Button>
                </div>
            </div>
        </section>
    )
};
export default ServiceSection;