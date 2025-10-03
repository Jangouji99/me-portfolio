import { ROUTES } from "@/utils/route";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Lem sokha Porfolio",
  description: "A personal portfolio website to showcase my work and skills.",
  navItems: [
    {
      label: "Home",
      href: ROUTES.HOME,
    },
    {
      label: "About",
      href: ROUTES.ABOUT_US,
    },
    {
      label: "Works",
      href: ROUTES.GALLERY,
    },
    {
      label: "Blogs",
      href: ROUTES.CONTACT_US,
    },
  ],
  links: [
    {
      label: "Instagram",
      url: "https://www.instagram.com/crosscambodia/",
      key: "instagram",
    },
    {
      label: "Facebook",
      url: "https://www.facebook.com/crossxtechnology",
      key: "facebook",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/cross-technology-cambodia",
      key: "linkedin",
    },
  ],
  contact: {
    phone: [
      {
        label: "(+855) 010 30 83 30",
        href: "tel:+855010308330",
      },
      {
        label: "(+855) 010 30 38 30",
        href: "tel:+855010303830",
      },
    ],
    email: {
      label: "info@franceajalimaterials.com",
      href: "mailto:info@franceajalimaterials.com",
    },
  },
};
