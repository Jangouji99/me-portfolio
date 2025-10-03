import { siteConfig } from "@/config/site"
import Link from "next/link"
import Button from "../Button"
import { ROUTES } from "@/utils/route"

const Footer = () => {
    return (
        <footer className="relative bg-background px-3 pb-3 pt-32">
            <div className="bg-black text-white flex flex-col justify-between gap-10 pt-20 pb-10 px-14 min-h-[95vh] rounded-3xl">
                <div className="flex flex-col gap-5">
                    <div className="flex justify-between items-center">
                        <h2 className="text-[11rem] font-semibold -tracking-wide leading-none">Sokha®</h2>
                        <div className="max-w-sm">
                            <div className="flex items-center bg-white rounded-xl p-1">
                                <input type="email" className="text-black text-sm placeholder:text-black/50 px-3 focus:right-0 focus:outline-0" placeholder="Email" />
                                <button className="cursor-pointer text-sm font-medium bg-primary rounded-lg px-3 py-2.5">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                    <hr className="text-white/50 w-full mt-10 mb-16" />
                    <div className="flex justify-between items-start">
                        <div className="max-w-sm space-y-10">
                            <p>Ready to bring your ideas to life? Share your vision with us or just drop a hello — we’re excited to collaborate with you!</p>
                            <Button variant="white" size="lg" className="">
                                Let&apos;s Talk
                            </Button>
                        </div>
                        <div className="flex items-start gap-24">
                            <div className="space-y-5">
                                <h3 className="text-lg font-medium -tracking-wide">Pages</h3>
                                <ul className="flex flex-col gap-3 text-base">
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.HOME}>Home</Link>
                                    </li>
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.ABOUT_US}>About us</Link>
                                    </li>
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.CONTACT_US}>Contact us</Link>
                                    </li>
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.BLOGS}>Blogs</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="space-y-5">
                                <h3 className="text-lg font-medium -tracking-wide">Contact Us</h3>
                                <ul className="flex flex-col gap-3 text-base">
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.HOME}>{siteConfig.contact.phone[0].label}</Link>
                                    </li>
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.ABOUT_US}>{siteConfig.contact.email.label}</Link>
                                    </li>
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.CONTACT_US}>Contact us</Link>
                                    </li>
                                    <li className="hover:text-primary hover:underline -tracking-wide underline-offset-4 transition-all duration-300">
                                        <Link href={ROUTES.BLOGS}>Blogs</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between w-full">
                    <ul className="flex items-center gap-3 text-base">
                        {siteConfig.links.map((item, i) => (
                            <li key={i} className="hover:text-primary hover:underline underline-offset-4 transition-all duration-300">
                                <Link href={item.url}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                    <p className="text-base capitalize">Cambodia ©2025 Sokha All Rights Reserved.</p>
                </div>
            </div>

        </footer>
    )
}

export default Footer