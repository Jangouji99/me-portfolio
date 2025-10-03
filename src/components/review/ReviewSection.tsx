import Marquee from "react-fast-marquee"
import Button from "../Button"
import SectionHeader from "../SectionHeader"
import Image from "next/image"

const ReviewSection = () => {
    return (
        <section className="relative pt-32 px-3 bg-background">
            <div className="bg-black rounded-3xl px-10 py-20">
                <div className="flex items-end justify-between gap-10">
                    <SectionHeader
                        as="h2"
                        eyebrow="Client"
                        title="Reviews"
                        classNames={{
                            eyebrow: "text-white",
                            title: "text-white"
                        }} />
                    <Button variant="white" size="lg" className="w-[140px] flex justify-center">
                        Let&apos;s talk
                    </Button>
                </div>
                <div className="mt-24 mb-10">
                    <Marquee className="relative">
                        {Array.from({ length: 12 }).map((_, idx) => (
                            <div
                                key={idx}
                                className="border-[6px] border-white/10 bg-black text-white/80 rounded-2xl p-5 w-[450px] mx-2"
                            >
                                <p className="text-lg font-medium leading-tight">
                                    The best thing about this company is the team. They&apos;re quick, thorough, and really friendly. It feels great to know that the people you&apos;re working with have your best interests at heart.
                                </p>
                                <hr className="my-10 text-white/30" />
                                <div className="flex items-center justify-between gap-5">
                                    <div className="flex items-center gap-3">
                                        <div className="relative overflow-hidden rounded-full size-12">
                                            <Image
                                                src="/images/avatar.jpg"
                                                alt="Avatar"
                                                width={300}
                                                height={300}
                                                quality={100}
                                                className="w-full h-full object-cover select-none"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="-space-y-1">
                                            <p className="text-base font-medium font-display">Lem Sokha</p>
                                            <p className="text-sm text-white/50">Software Developer</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-0">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                className="w-5 h-5 text-primary"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.393c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.966z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Marquee>
                    <Marquee className="relative mt-4" direction="right">
                        {Array.from({ length: 12 }).map((_, idx) => (
                            <div
                                key={idx}
                                className="border-[6px] border-white/10 bg-black text-white/80 rounded-2xl p-5 w-[450px] mx-2"
                            >
                                <p className="text-lg font-medium leading-tight">
                                    The best thing about this company is the team. They&apos;re quick, thorough, and really friendly. It feels great to know that the people you&apos;re working with have your best interests at heart.
                                </p>
                                <hr className="my-10 text-white/30" />
                                <div className="flex items-center justify-between gap-5">
                                    <div className="flex items-center gap-3">
                                        <div className="relative overflow-hidden rounded-full size-12">
                                            <Image
                                                src="/images/avatar.jpg"
                                                alt="Avatar"
                                                width={300}
                                                height={300}
                                                quality={100}
                                                className="w-full h-full object-cover select-none"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="-space-y-1">
                                            <p className="text-base font-medium font-display">Lem Sokha</p>
                                            <p className="text-sm text-white/50">Software Developer</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-0">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                className="w-5 h-5 text-primary"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.393c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.966z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Marquee>
                </div>
            </div>
        </section>
    )
}

export default ReviewSection