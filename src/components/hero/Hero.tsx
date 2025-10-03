import Image from "next/image"

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col relative ">
            <div className="absolute inset-0  p-3">
                <div className="relative overflow-hidden w-full h-full rounded-4xl ">
                    <Image
                        src="/images/banners/image-banner-3-three.jpg"
                        alt="Hero Background"
                        className="object-cover w-full h-full object-top select-none pointer-events-none"
                        width={1920}
                        height={1300}
                        quality={100}
                        loading="eager"
                    />
                    <div className="absolute inset-0 bg-black/5" />
                </div>
            </div>
            <div className="relative overflow-hidden flex flex-col justify-between items-start gap-10 pt-44 px-12 pb-20 z-10 h-screen w-full">
                
                <div className="flex flex-col gap-3  max-w-4xl text-start text-white z-10">
                    <p className="text-lg">Hello there I&apos;m a</p>
                    <h1 className="text-8xl font-medium -tracking-wide capitalize leading-22">Freelance <br />Creative Solutions</h1>
                </div>
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 w-full z-10">
                    <div className="flex items-center gap-5 max-w-lg border-l-1 border-white pl-6">
                        <p className="text-white text-lg font-medium leading-tight">
                            I&apos;m currently working as a freelance developer with Cross Technology Cambodia, focusing on web and mobile projects that deliver great user experiences and multilingual support.
                        </p>
                    </div>
                    <ul className="text-white text-lg">
                        <li>Full-Stack Developer</li>
                        <li>UX/UI Designer</li>
                        <li>SEO Specialist</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Hero