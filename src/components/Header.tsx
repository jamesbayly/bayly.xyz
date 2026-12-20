import { ArrowRight, Menu, X } from "lucide-react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"

const container =
  "mx-auto w-[min(1180px,calc(100%-36px))] md:w-[min(1180px,calc(100%-48px))]"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className="absolute inset-x-0 top-0 z-20"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu()
          toggleRef.current?.focus()
        }
      }}
    >
      <div
        className={`${container} flex h-[74px] items-center justify-between md:h-[90px]`}
      >
        <a
          href="/"
          onClick={closeMenu}
          className="flex flex-col font-heading text-[1.2rem] leading-[0.94] font-extrabold tracking-[0.11em] no-underline"
        >
          <span>JAMES BAYLY</span>
        </a>
        <button
          type="button"
          ref={toggleRef}
          className="z-30 inline-grid size-11 place-items-center lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
        <nav
          id="site-navigation"
          aria-label="Primary"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-90px)] flex-col gap-1 overflow-y-auto border-t border-brand-line bg-brand-aqua-soft px-5 py-4 shadow-xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-8 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {(["Services", "Selected work", "About"] as const).map((item) => (
            <a
              key={item}
              href={`/#${item === "Selected work" ? "work" : item.toLowerCase()}`}
              onClick={closeMenu}
              className="flex min-h-11 items-center text-sm font-semibold no-underline transition-colors hover:text-brand-deep"
            >
              {item}
            </a>
          ))}
          <a
            href="/blog"
            onClick={closeMenu}
            className="flex min-h-11 items-center text-sm font-semibold no-underline transition-colors hover:text-brand-deep"
          >
            Blog
          </a>
          <Button render={<a href="/#contact" onClick={closeMenu} />}>
            Let&apos;s talk <ArrowRight />
          </Button>
        </nav>
      </div>
    </header>
  )
}
