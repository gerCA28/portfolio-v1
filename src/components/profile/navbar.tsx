import { FaGithub, FaLinkedin } from "react-icons/fa"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const sections = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
]

const socials = [
  { href: "https://github.com/gerCA28", label: "GitHub", Icon: FaGithub },
  // TODO: reemplazar con tu URL real de LinkedIn
  { href: "https://www.linkedin.com/in/elias-gerson-choque-acero-9a6006229", label: "LinkedIn", Icon: FaLinkedin },
]

const linkStyle = navigationMenuTriggerStyle({
  className:
    "text-xs rounded-none hover:bg-transparent focus:bg-transparent active:bg-transparent data-active:bg-transparent hover:text-emerald-400",
})

export default function Navbar() {
  return (
    <NavigationMenu className="w-full max-w-none fixed z-50 backdrop-blur-md border-b">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-16">
          <a href="#inicio" className="text-base font-semibold">
            Gerson Choque
          </a>
          <NavigationMenuList>
            {sections.map(({ href, label }) => (
              <NavigationMenuItem key={href}>
                <NavigationMenuLink className={linkStyle} render={<a href={href}>{label}</a>} />
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </div>

        <NavigationMenuList className={"justify-end"}>
          {socials.map(({ href, label, Icon }) => (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                className={linkStyle}
                render={
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <Icon className="size-4" />
                  </a>
                }
              />
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </div>
    </NavigationMenu>
  )
}
