import { ROUTES } from "@/utils/route"
import Button from "../Button"
import SectionHeader from "../SectionHeader"

const WhyChooseSection = () => {
    return (
        <section className="relative bg-background pt-32">
            <div className=" w-full px-5 md:px-32 ">
                <div className="flex items-end justify-between w-full gap-10">
                    <SectionHeader
                        as="h2"
                        eyebrow="Education & Work"
                        title={`Why choose me?`} />
                    <div className="max-w-sm">
                        <Button href={ROUTES.CONTACT_US} variant="white" size="lg" className="w-[150px] flex justify-center">
                           Contact Me
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default WhyChooseSection