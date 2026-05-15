import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-neutral-950/95 backdrop-blur-sm shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#home");
          }}
          className="flex items-center gap-2"
        >
          <span className="font-playfair text-2xl font-bold tracking-wide text-white">
            Wood<span className="text-amber-400">Modern</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(l.href);
              }}
              className="text-sm font-montserrat tracking-widest uppercase text-neutral-300 hover:text-amber-400 transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#orcamento"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#orcamento");
            }}
            className="px-5 py-2 border border-amber-400 text-amber-400 font-montserrat text-xs tracking-widest uppercase hover:bg-amber-400 hover:text-neutral-950 transition-all duration-300"
          >
            Solicitar Orçamento
          </a>
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-neutral-950/98 backdrop-blur-sm px-6 pb-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(l.href);
              }}
              className="text-sm font-montserrat tracking-widest uppercase text-neutral-300 hover:text-amber-400 transition-colors py-2 border-b border-neutral-800"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
