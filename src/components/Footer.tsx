import { Instagram, Facebook, Youtube } from "lucide-react";

const nav = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "Contato", href: "#contato" },
];

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <span className="font-playfair text-2xl font-bold text-white">
              Wood<span className="text-amber-400">Modern</span>
            </span>
            <p className="font-montserrat text-neutral-500 text-sm leading-relaxed mt-4 max-w-xs">
              Móveis planejados de alto padrão que transformam ambientes em
              experiências únicas de design e conforto.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 border border-neutral-800 flex items-center justify-center text-neutral-500 hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-montserrat text-xs text-neutral-500 tracking-widest uppercase mb-6">
              Navegação
            </p>
            <ul className="space-y-3">
              {nav.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="font-montserrat text-sm text-neutral-400 hover:text-amber-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-montserrat text-xs text-neutral-500 tracking-widest uppercase mb-6">
              Newsletter
            </p>
            <p className="font-montserrat text-neutral-500 text-sm leading-relaxed mb-4">
              Receba tendências e dicas de design exclusivas.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="seu@email.com"
                className="flex-1 bg-neutral-900 border border-neutral-800 text-white text-xs font-montserrat px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors placeholder-neutral-700"
              />
              <button className="bg-amber-400 text-neutral-950 px-5 font-montserrat text-xs font-semibold hover:bg-amber-300 transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col items-center">
          <p className="font-montserrat text-xs text-neutral-100">
            © {new Date().getFullYear()} Desenvolvedor Lucas Maicon &lt;/&gt;
          </p>
        </div>
      </div>
    </footer>
  );
}
