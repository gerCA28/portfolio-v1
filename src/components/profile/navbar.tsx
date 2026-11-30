import { FaFlickr, FaGithub, FaLinkedin } from "react-icons/fa"
import { MenuIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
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
  { href: "https://www.flickr.com/people/gersonchoque/", label: "Flickr", Icon: FaFlickr },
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
          <NavigationMenuList className="hidden md:flex">
            {sections.map(({ href, label }) => (
              <NavigationMenuItem key={href}>
                <NavigationMenuLink className={linkStyle} render={<a href={href}>{label}</a>} />
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </div>

        <NavigationMenuList className="hidden md:flex justify-end">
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

        {/* Menú móvil */}
        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menú" />}
          >
            <MenuIcon className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-64">
            <SheetHeader>
              <SheetTitle>Gerson Choque</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col px-4">
              {sections.map(({ href, label }) => (
                <SheetClose
                  key={href}
                  render={<a href={href} />}
                  className="border-b py-3 text-sm hover:text-emerald-400"
                >
                  {label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto flex gap-4 p-4">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="hover:text-emerald-400"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </NavigationMenu>
  )
}
