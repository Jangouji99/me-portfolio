import SectionHeader from "../SectionHeader"
import Accordion from "../ui/Accordion";

const faqs = [
    {
        question: 'What services do you offer?',
        answer:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem.',
    },
    {
        question: 'How long does a typical project take?',
        answer:
             'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem.',
    },
    {
        question: 'Do you offer support after project completion?',
        answer:
             'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem.',
    },
    {
        question: 'Can you work with startups and small businesses?',
        answer:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem.',
    },
    {
        question: 'How do you price your services?',
        answer:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem.',
    },
];

const QuestionSection = () => {
    return (
        <section className="relative pt-32 px-3 bg-background">
            <div className="px-5 md:px-32 mx-auto">
                <div className="grid grid-cols-12 gap-5">
                    <div className="col-span-12 md:col-span-5 flex flex-col gap-8 max-w-sm">
                        <SectionHeader
                            as="h2"
                            eyebrow="FAQ"
                            title={`Asked \n  Questions`} />
                        <p className="text-base font-medium text-black/80">We know every project is unique, and you might have some questions before getting started.</p>
                    </div>
                    <div className="col-span-12 md:col-span-7">
                        <Accordion items={faqs} defaultOpen={[0]} allowMultiple={true}/>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default QuestionSection