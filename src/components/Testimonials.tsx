import { useEffect, useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Souza",
    role: "Arquiteta de Interiores",
    text: "A WoodModern superou todas as expectativas. A cozinha planejada ficou impecável — cada detalhe foi executado com precisão e o resultado é simplesmente deslumbrante.",
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
  },
  {
    name: "Roberto Almeida",
    role: "Empresário",
    text: "Reformei todo o meu apartamento com a WoodModern. O atendimento personalizado, o prazo cumprido e a qualidade dos materiais fizeram toda a diferença. Recomendo sem hesitar.",
    img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
  },
  {
    name: "Carla Mendes",
    role: "Designer de Moda",
    text: "Meu closet planejado é um sonho realizado! A equipe entendeu exatamente o que eu queria e entregou um projeto funcional e extremamente elegante.",
    img: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".card-animate").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-32 bg-neutral-950 relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 border border-amber-400 rotate-12" />
        <div className="absolute bottom-20 right-10 w-48 h-48 border border-amber-400 -rotate-6" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-montserrat text-amber-400 tracking-[0.3em] text-xs uppercase mb-4">
            Depoimentos
          </p>
          <h2 className="font-playfair text-5xl font-bold text-white mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <div className="w-16 h-px bg-amber-400 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="card-animate bg-neutral-900 p-8 border border-neutral-800 hover:border-amber-400/30 transition-all duration-500 group"
              style={{
                opacity: 0,
                transform: "translateY(40px)",
                transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s, border-color 0.5s ease`,
              }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="font-playfair text-neutral-300 text-base italic leading-relaxed mb-8">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 object-cover rounded-full border-2 border-amber-400/30"
                />
                <div>
                  <p className="font-montserrat text-white text-sm font-semibold">
                    {t.name}
                  </p>
                  <p className="font-montserrat text-amber-400 text-xs tracking-wide mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
