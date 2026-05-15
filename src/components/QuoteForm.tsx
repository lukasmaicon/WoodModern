import { useState, useRef, useEffect } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { saveLead } from "../lib/supabase";

const environments = [
  "Cozinha",
  "Quarto/Suíte",
  "Banheiro/Lavabo",
  "Sala de Estar",
  "Home Office",
  "Closet",
  "Área Gourmet",
  "Quarto Infantil",
  "Outro",
];

const WHATSAPP_NUMBER = "5511999999999";

interface FormState {
  name: string;
  phone: string;
  environment: string;
  description: string;
}

export default function QuoteForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    environment: "",
    description: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".form-animate").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 11)
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    return val;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.environment || !form.description)
      return;

    setStatus("loading");

    const saved = await saveLead({
      name: form.name,
      phone: form.phone,
      environment: form.environment,
      description: form.description,
    });

    if (saved) {
      setStatus("success");
      const msg = encodeURIComponent(
        `Olá! Vim pelo site WoodModern e gostaria de um orçamento.\n\n` +
          `*Nome:* ${form.name}\n` +
          `*Telefone:* ${form.phone}\n` +
          `*Ambiente:* ${form.environment}\n` +
          `*Descrição do projeto:*\n${form.description}`,
      );
      setTimeout(() => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
        setForm({ name: "", phone: "", environment: "", description: "" });
        setStatus("idle");
      }, 1500);
    } else {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const inputBase =
    "w-full bg-neutral-800 border border-neutral-700 text-white font-montserrat text-sm px-5 py-4 focus:outline-none focus:border-amber-400 transition-colors duration-300 placeholder-neutral-600";

  return (
    <section
      id="orcamento"
      className="py-32 bg-neutral-950 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-400/3 hidden lg:block" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <div>
            <p
              className="form-animate font-montserrat text-amber-400 tracking-[0.3em] text-xs uppercase mb-4"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              Orçamento Gratuito
            </p>
            <h2
              className="form-animate font-playfair text-5xl font-bold text-white mb-6 leading-tight"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
              }}
            >
              Vamos Criar Seu Espaço Ideal
            </h2>
            <div
              className="w-16 h-px bg-amber-400 mb-8 form-animate"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
              }}
            />
            <p
              className="form-animate font-montserrat text-neutral-400 text-sm leading-relaxed mb-10"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
              }}
            >
              Preencha o formulário ao lado e entraremos em contato pelo
              WhatsApp em até 24 horas. Nosso atendimento é personalizado e
              gratuito.
            </p>

            <div
              className="form-animate space-y-6"
              style={{
                opacity: 0,
                transform: "translateY(30px)",
                transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s",
              }}
            >
              {[
                {
                  step: "01",
                  title: "Preencha o Formulário",
                  desc: "Informe seus dados e descreva seu projeto",
                },
                {
                  step: "02",
                  title: "Receba o Orçamento",
                  desc: "Nossa equipe analisa e envia proposta personalizada",
                },
                {
                  step: "03",
                  title: "Aprove e Realize",
                  desc: "Confirmado o projeto, iniciamos a execução",
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-5">
                  <div className="w-10 h-10 border border-amber-400/40 flex items-center justify-center shrink-0">
                    <span className="font-playfair text-amber-400 text-sm font-bold">
                      {item.step}
                    </span>
                  </div>
                  <div>
                    <p className="font-montserrat text-white text-sm font-semibold tracking-wide">
                      {item.title}
                    </p>
                    <p className="font-montserrat text-neutral-500 text-xs mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="form-animate bg-neutral-900 p-10 border border-neutral-800"
            style={{
              opacity: 0,
              transform: "translateY(40px)",
              transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
            }}
          >
            <div className="space-y-5">
              <div>
                <label className="font-montserrat text-xs text-neutral-400 tracking-widest uppercase mb-2 block">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  className={inputBase}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="font-montserrat text-xs text-neutral-400 tracking-widest uppercase mb-2 block">
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(35) 99999-9999"
                  className={inputBase}
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: formatPhone(e.target.value) })
                  }
                />
              </div>

              <div>
                <label className="font-montserrat text-xs text-neutral-400 tracking-widest uppercase mb-2 block">
                  Tipo de Ambiente *
                </label>
                <select
                  required
                  className={`${inputBase} cursor-pointer`}
                  value={form.environment}
                  onChange={(e) =>
                    setForm({ ...form, environment: e.target.value })
                  }
                >
                  <option value="" disabled>
                    Selecione o ambiente
                  </option>
                  {environments.map((env) => (
                    <option key={env} value={env}>
                      {env}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-montserrat text-xs text-neutral-400 tracking-widest uppercase mb-2 block">
                  Descrição do Projeto *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Descreva seu projeto: metragem, estilo desejado, cores, referências..."
                  className={`${inputBase} resize-none`}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`w-full py-4 font-montserrat text-xs tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${
                  status === "success"
                    ? "bg-green-600 text-white cursor-default"
                    : status === "error"
                      ? "bg-red-600 text-white"
                      : "bg-amber-400 text-neutral-950 hover:bg-amber-300 hover:scale-[1.02]"
                }`}
              >
                {status === "loading" && (
                  <span className="w-4 h-4 border-2 border-neutral-950/30 border-t-neutral-950 rounded-full animate-spin" />
                )}
                {status === "success" && <CheckCircle size={16} />}
                {status === "error" && <AlertCircle size={16} />}
                {status === "idle" && <Send size={16} />}
                {status === "idle" && "Enviar pelo WhatsApp"}
                {status === "loading" && "Salvando..."}
                {status === "success" && "Redirecionando para WhatsApp..."}
                {status === "error" && "Erro ao enviar. Tente novamente."}
              </button>

              <p className="font-montserrat text-xs text-neutral-600 text-center leading-relaxed">
                Ao enviar, você sera redirecionado para o WhatsApp com sua
                mensagem formatada.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
