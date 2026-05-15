import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [titleRef.current, subtitleRef.current, ctaRef.current];
    elements.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
      setTimeout(
        () => {
          el.style.transition = "opacity 0.9s ease, transform 0.9s ease";
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        },
        300 + i * 200,
      );
    });
  }, []);

  const scrollToProjects = () => {
    document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToQuote = () => {
    document
      .querySelector("#orcamento")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"
          alt="Móveis Planejados de Alto Padrão"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/50 to-neutral-950/80" />
      </div>

      {/* Decorative line */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-amber-400" />
        <span className="text-amber-400 text-xs tracking-[0.3em] rotate-90 origin-center whitespace-nowrap my-4">
          DESIGN DE INTERIORES
        </span>
        <div className="w-px h-24 bg-gradient-to-b from-amber-400 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          className="font-montserrat text-amber-400 tracking-[0.4em] text-xs uppercase mb-6"
          style={{ opacity: 0 }}
          ref={subtitleRef as React.RefObject<HTMLParagraphElement>}
        >
          Móveis Planejados de Alto Padrão
        </p>
        <h1
          ref={titleRef}
          className="font-playfair text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-none mb-8"
          style={{ opacity: 0 }}
        >
          Wood<span className="text-amber-400">Modern</span>
        </h1>
        <p
          className="font-playfair text-xl md:text-2xl text-neutral-300 italic mb-12 max-w-2xl mx-auto leading-relaxed"
          style={{ opacity: 0 }}
          ref={ctaRef as React.RefObject<HTMLParagraphElement>}
        >
          Transformamos espaços em experiências únicas, com design exclusivo e
          acabamento de luxo.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ opacity: 1 }}
        >
          <button
            onClick={scrollToQuote}
            className="px-10 py-4 bg-amber-400 text-neutral-950 font-montserrat text-xs tracking-widest uppercase font-semibold hover:bg-amber-300 transition-all duration-300 hover:scale-105"
          >
            Solicitar Orçamento
          </button>
          <button
            onClick={scrollToProjects}
            className="px-10 py-4 border border-white/40 text-white font-montserrat text-xs tracking-widest uppercase hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
          >
            Ver Projetos
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToProjects}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-amber-400 animate-bounce"
        aria-label="scroll"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
