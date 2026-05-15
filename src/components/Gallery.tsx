import { useState, useEffect, useRef } from "react";
import { ZoomIn } from "lucide-react";

const filters = [
  { id: "all", label: "Todos" },
  { id: "cozinha", label: "Cozinhas" },
  { id: "quarto", label: "Quartos" },
  { id: "banheiro", label: "Banheiros" },
  { id: "sala", label: "Salas" },
];

const projects = [
  {
    id: 1,
    category: "cozinha",
    title: "Cozinha Contemporânea",
    subtitle: "Estilo Americano",
    img: `${import.meta.env.BASE_URL}img/cozinha.webp`,
  },

  {
    id: 2,
    category: "quarto",
    title: "Suíte Master",
    subtitle: "Closet Integrado",
    img: `${import.meta.env.BASE_URL}img/quarto.webp`,
  },

  {
    id: 3,
    category: "banheiro",
    title: "Banheiro Spa",
    subtitle: "Mármore Thassos",
    img: `${import.meta.env.BASE_URL}img/banheiro-spa.webp`,
  },

  {
    id: 4,
    category: "sala",
    title: "Living Integrado",
    subtitle: "Estante Suspensa sob Medida",
    img: `${import.meta.env.BASE_URL}img/estante.webp`,
  },

  {
    id: 5,
    category: "cozinha",
    title: "Cozinha Industrial",
    subtitle: "Painel Slatted",
    img: `${import.meta.env.BASE_URL}img/cozinha-industrial.webp`,
  },

  {
    id: 6,
    category: "quarto",
    title: "Quarto Infantil",
    subtitle: "Lúdico e Funcional",
    img: `${import.meta.env.BASE_URL}img/quarto-infantil.webp`,
  },

  {
    id: 7,
    category: "banheiro",
    title: "Lavabo de Luxo",
    subtitle: "Restroom",
    img: `${import.meta.env.BASE_URL}img/banheiro.webp`,
  },

  {
    id: 8,
    category: "sala",
    title: "Home Office",
    subtitle: "Productividade com Estilo",
    img: `${import.meta.env.BASE_URL}img/homeoffice.webp`,
  },

  {
    id: 9,
    category: "cozinha",
    title: "Cozinha Clássica",
    subtitle: "Requintado",
    img: `${import.meta.env.BASE_URL}img/cozinha-classica.webp`,
  },

  {
    id: 10,
    category: "quarto",
    title: "Dormitório",
    subtitle: "Camarim",
    img: `${import.meta.env.BASE_URL}img/quarto-camarim.webp`,
  },

  {
    id: 11,
    category: "banheiro",
    title: "Lavavo",
    subtitle: "luxo",
    img: `${import.meta.env.BASE_URL}img/banheiro-hidro.webp`,
  },

  {
    id: 12,
    category: "sala",
    title: "Room",
    subtitle: "Amplo design",
    img: `${import.meta.env.BASE_URL}img/room.webp`,
  },
];

export default function Gallery() {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  console.log(
    "Categoria Ativa:",
    active,
    "Categorias nos Projetos:",
    projects.map((p) => p.category),
  );

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".gallery-item").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0) scale(1)";
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    sectionRef.current?.querySelectorAll(".gallery-item").forEach((el) => {
      (el as HTMLElement).style.opacity = "1";
      (el as HTMLElement).style.transform = "translateY(0) scale(1)";
    });
    return () => observer.disconnect();
  }, [filtered]);

  return (
    <section id="projetos" className="py-32 bg-neutral-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-montserrat text-amber-400 tracking-[0.3em] text-xs uppercase mb-4">
            Portfólio
          </p>
          <h2 className="font-playfair text-5xl font-bold text-white mb-4">
            Nossos Projetos
          </h2>
          <div className="w-16 h-px bg-amber-400 mx-auto mb-6" />
          <p className="font-montserrat text-neutral-400 text-sm max-w-xl mx-auto leading-relaxed">
            Cada espaço conta uma história. Explore nossa coleção de ambientes
            transformados com design exclusivo.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`px-6 py-2 font-montserrat text-xs tracking-widest uppercase transition-all duration-300 ${
                active === f.id
                  ? "bg-amber-400 text-neutral-950 font-semibold"
                  : "border border-neutral-700 text-neutral-400 hover:border-amber-400 hover:text-amber-400"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="gallery-item group relative overflow-hidden cursor-pointer"
              style={{
                opacity: 0,
                transform: "translateY(30px) scale(0.97)",
                transition: `opacity 0.6s ease ${i * 0.05}s, transform 0.6s ease ${i * 0.05}s`,
              }}
              onClick={() => setLightbox(p.img)}
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6">
                <p className="font-playfair text-white text-xl font-bold">
                  {p.title}
                </p>
                <p className="font-montserrat text-amber-400 text-xs tracking-widest uppercase mt-1">
                  {p.subtitle}
                </p>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 bg-amber-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn size={16} className="text-neutral-950" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="Projeto ampliado"
            className="max-w-full max-h-[90vh] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-6 right-6 text-white hover:text-amber-400 transition-colors text-3xl font-light"
            onClick={() => setLightbox(null)}
          >
            &times;
          </button>
        </div>
      )}
    </section>
  );
}
