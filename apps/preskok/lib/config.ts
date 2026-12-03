export const siteConfig = {
  name: "preskok/ui",
  url: "https://preskok-ui.vercel.app",
  ogImage: "/opengraph-image.png",
  description: "A set of well-designed, accessible react-aria components",
  links: {
    github: "https://github.com/GregorGabric/ui",
    registry: "/r/index.json",
  },
  cli: {
    installCommand: "npx shadcn@latest init @preskok/default",
    name: "shadcn",
  },
  navItems: [
    {
      href: "/installation",
      label: "Docs / Components",
    },
    {
      href: "/theme",
      label: "Theme",
    },
  ],
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}
