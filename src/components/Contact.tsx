import { MapPin, Phone, Mail, Clock } from "lucide-react";

const WHATSAPP_NUMBER = "5535999999999";

export default function Contact() {
  return (
    <section id="contato" className="py-32 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-montserrat text-amber-400 tracking-[0.3em] text-xs uppercase mb-4">
            Contato
          </p>
          <h2 className="font-playfair text-5xl font-bold text-white mb-4">
            Fale Conosco
          </h2>
          <div className="w-16 h-px bg-amber-400 mx-auto mb-6" />
          <p className="font-montserrat text-neutral-400 text-sm max-w-xl mx-auto leading-relaxed">
            Estamos prontos para transformar seu espaço. Entre em contato pelos
            canais abaixo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: MapPin,
              title: "Endereço",
              info: "Rua Assis Fiqueredo, 9999\nPoços de Caldas — MG",
            },
            {
              icon: Phone,
              title: "WhatsApp",
              info: "(35) 99999-9999",
              href: `https://wa.me/${WHATSAPP_NUMBER}`,
            },
            {
              icon: Mail,
              title: "E-mail",
              info: "contato@woodmodern.com.br",
              href: "mailto:contato@woodmodern.com.br",
            },
            {
              icon: Clock,
              title: "Horários",
              info: "Seg–Sex: 8h–18h\nSáb: 9h–13h",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-neutral-800 p-8 border border-neutral-700 hover:border-amber-400/40 transition-colors duration-300 group text-center"
            >
              <div className="w-12 h-12 border border-amber-400/30 flex items-center justify-center mx-auto mb-5 group-hover:bg-amber-400/10 transition-colors duration-300">
                <item.icon size={20} className="text-amber-400" />
              </div>
              <p className="font-montserrat text-xs text-neutral-500 tracking-widest uppercase mb-3">
                {item.title}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-montserrat text-neutral-300 text-sm leading-relaxed hover:text-amber-400 transition-colors whitespace-pre-line"
                >
                  {item.info}
                </a>
              ) : (
                <p className="font-montserrat text-neutral-300 text-sm leading-relaxed whitespace-pre-line">
                  {item.info}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-amber-400 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-32 h-32 border-2 border-neutral-950 rotate-12" />
            <div className="absolute bottom-4 right-4 w-24 h-24 border-2 border-neutral-950 -rotate-6" />
          </div>
          <p className="font-montserrat text-neutral-950/60 tracking-[0.3em] text-xs uppercase mb-3 relative">
            Pronto para começar?
          </p>
          <h3 className="font-playfair text-4xl font-bold text-neutral-950 mb-6 relative">
            Solicite seu Orçamento Gratuito
          </h3>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de solicitar um orçamento para móveis planejados.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-neutral-950 text-white px-10 py-4 font-montserrat text-xs tracking-widest uppercase font-semibold hover:bg-neutral-800 transition-colors duration-300 relative"
          >
            <Phone size={16} />
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
