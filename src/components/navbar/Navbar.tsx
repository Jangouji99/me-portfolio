import { ROUTES } from "@/utils/route"
import Button from "../Button"
import { siteConfig } from "@/config/site"
import Link from "next/link"

const Navbar = () => {
    return (
        <nav className="w-full flex items-center justify-between py-6 px-12 bg-transparent absolute top-5 left-0 z-20">
            <div className="text-white text-2xl font-medium">Sokha&#174;</div>
            <ul className="flex items-center gap-8 text-white font-medium">
                {siteConfig.navItems.map((item, index) => (
                    <li key={index} className="hover:text-primary cursor-pointer transition-all duration-300">
                        <Link href={item.href}>{item.label}</Link>
                    </li>
                ))}

            </ul>
            <Button href={ROUTES.CONTACT_US} variant="white" size="lg">
                Let&apos;s Talk
            </Button>
        </nav>
    )
}

export default Navbar