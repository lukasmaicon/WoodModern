import { useEffect, useRef } from "react";
import { Award, Clock, Layers, Users } from "lucide-react";

const stats = [
  { icon: Award, value: "15+", label: "Anos de Experiência" },
  { icon: Users, value: "800+", label: "Clientes Satisfeitos" },
  { icon: Layers, value: "1.200+", label: "Projetos Executados" },
  { icon: Clock, value: "100%", label: "Prazo Garantido" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".animate-in").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre" className="py-32 bg-neutral-950" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Images */}
          <div
            className="relative animate-in"
            style={{
              opacity: 0,
              transform: "translateY(40px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <img
              src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
              alt="Cozinha planejada de luxo"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border-2 border-amber-400/30 hidden lg:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-400/10 hidden lg:block" />
            <div className="absolute bottom-8 left-8 bg-neutral-950/90 backdrop-blur-sm px-6 py-4 border-l-2 border-amber-400">
              <p className="font-playfair text-3xl font-bold text-white">15+</p>
              <p className="font-montserrat text-xs text-neutral-400 tracking-widest uppercase mt-1">
                Anos de Excelência
              </p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p
              className="animate-in font-montserrat text-amber-400 tracking-[0.3em] text-xs uppercase mb-4"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
              }}
            >
              Sobre a WoodModern
            </p>
            <h2
              className="animate-in font-playfair text-5xl font-bold text-white mb-6 leading-tight"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
              }}
            >
              Arte e Precisão em Cada Detalhe
            </h2>
            <div
              className="w-16 h-px bg-amber-400 mb-8 animate-in"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
              }}
            />
            <p
              className="animate-in font-montserrat text-neutral-400 leading-relaxed mb-6 text-sm"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s",
              }}
            >
              A WoodModern nasceu da paixão por criar ambientes que refletem a
              personalidade e o estilo de vida de cada cliente. Com mais de 15
              anos de experiência, combinamos técnicas tradicionais de
              marcenaria com tecnologia de ponta.
            </p>
            <p
              className="animate-in font-montserrat text-neutral-400 leading-relaxed mb-10 text-sm"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s",
              }}
            >
              Cada projeto é único — desde o primeiro esboço até a instalação
              final, nossa equipe de designers e marceneiros dedicados garante
              que sua visão se torne realidade com o mais alto padrão de
              qualidade.
            </p>

            <div
              className="animate-in grid grid-cols-2 gap-6"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
              }}
            >
              {stats.map((s) => (
                <div key={s.label} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 border border-amber-400/30 flex items-center justify-center shrink-0 group-hover:bg-amber-400/10 transition-colors duration-300">
                    <s.icon size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="font-playfair text-2xl font-bold text-white">
                      {s.value}
                    </p>
                    <p className="font-montserrat text-xs text-neutral-500 tracking-wide mt-0.5">
                      {s.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
