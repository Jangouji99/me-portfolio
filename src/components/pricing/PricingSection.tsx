import { HugeiconsIcon } from "@hugeicons/react"
import SectionHeader from "../SectionHeader"
import { StarIcon } from "@hugeicons/core-free-icons"
import Button from "../Button"

const PricingSection = () => {
    return (
        <section className="relative bg-background pt-32">
            <div className="px-5 md:px-32 mx-auto">
                <div className="flex items-end justify-between gap-10">
                    <SectionHeader
                        as="h2"
                        eyebrow="Plans"
                        title="Pricing" />
                    <p className="text-7xl font-medium font-display ">©25</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-20">
                    <div className="relative bg-secondary w-full rounded-2xl p-1.5">
                        <div className="bg-background rounded-xl p-5">
                            <div className="flex justify-between items-center">
                                <h3 className="font-medium text-base md:text-lg">Basic</h3>
                                <HugeiconsIcon
                                    icon={StarIcon}
                                    size={18}
                                />
                            </div>
                            <div className="pt-3">
                                <p className="text-2xl font-medium font-display">$200 <span className="text-base text-black/50">/month</span></p>
                            </div>
                            <div className="pt-3 max-w-xs">
                                <p className="text-base font-medium text-black/80">
                                    For startups & small businesses seeking consistent design.
                                </p>
                            </div>
                        </div>
                        <div className="pt-10 relative px-5">
                            <p className="text-base font-semibold text-black/50">
                                What&apos;s included:
                            </p>
                            <ul className="list-disc  marker:text-2xl marker:text-primary mt-5 space-y-3 px-5">
                                <li className="text-base font-medium">Custom website design</li>
                                <li className="text-base font-medium">Basic SEO optimization</li>
                                <li className="text-base font-medium">Responsive & mobile-friendly layouts</li>
                                <li className="text-base font-medium">Analytics & reporting</li>
                                <li className="text-base font-medium">2 Revisions per request</li>
                            </ul>
                        </div>
                        <div className="mx-5 mt-8 mb-5">
                            <Button variant="dark" size="lg" className="w-full flex justify-center">
                                Contact Us
                            </Button>
                        </div>

                    </div>
                    <div className="relative bg-secondary w-full rounded-2xl p-1.5">
                        <div className="bg-background rounded-xl p-5">
                            <div className="flex justify-between items-center">
                                <h3 className="font-medium text-base md:text-lg">Standard</h3>
                                <HugeiconsIcon
                                    icon={StarIcon}
                                    size={18}
                                />
                            </div>
                            <div className="pt-3">
                                <p className="text-2xl font-medium font-display">$300 <span className="text-base text-black/50">/month</span></p>
                            </div>
                            <div className="pt-3 max-w-xs">
                                <p className="text-base font-medium text-black/80">
                                    For startups & small businesses seeking consistent design.
                                </p>
                            </div>
                        </div>
                        <div className="pt-10 relative px-5">
                            <p className="text-base font-semibold text-black/50">
                                What&apos;s included:
                            </p>
                            <ul className="list-disc  marker:text-2xl marker:text-primary mt-5 space-y-3 px-5">
                                <li className="text-base font-medium">Branding design</li>
                                <li className="text-base font-medium">Design System Creation</li>
                                <li className="text-base font-medium">Great for websites, branding</li>
                                <li className="text-base font-medium">Responsive & mobile-friendly layouts</li>
                                <li className="text-base font-medium">Stay updated with clear milestones</li>
                            </ul>
                        </div>
                        <div className="mx-5 mt-8 mb-5">
                            <Button variant="dark" size="lg" className="w-full flex justify-center">
                                Contact Us
                            </Button>
                        </div>

                    </div>
                    <div className="relative bg-secondary w-full rounded-2xl p-1.5">
                        <div className="bg-background rounded-xl p-5">
                            <div className="flex justify-between items-center">
                                <h3 className="font-medium text-base md:text-lg">Premium</h3>
                                <HugeiconsIcon
                                    icon={StarIcon}
                                    size={18}
                                />
                            </div>
                            <div className="pt-3">
                                <p className="text-2xl font-medium font-display">$400 <span className="text-base text-black/50">/month</span></p>
                            </div>
                            <div className="pt-3 max-w-xs">
                                <p className="text-base font-medium text-black/80">
                                    For startups & small businesses seeking consistent design.
                                </p>
                            </div>
                        </div>
                        <div className="pt-10 relative px-5">
                            <p className="text-base font-semibold text-black/50">
                                What&apos;s included:
                            </p>
                            <ul className="list-disc  marker:text-2xl marker:text-primary mt-5 space-y-3 px-5">
                                <li className="text-base font-medium">Custom website design</li>
                                <li className="text-base font-medium">Basic SEO optimization</li>
                                <li className="text-base font-medium">Responsive & mobile-friendly layouts</li>
                                <li className="text-base font-medium">Standard brand support</li>
                                <li className="text-base font-medium">Webflow development</li>
                            </ul>
                        </div>
                        <div className="mx-5 mt-8 mb-5">
                            <Button variant="dark" size="lg" className="w-full flex justify-center">
                                Contact Us
                            </Button>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    )
}

export default PricingSection