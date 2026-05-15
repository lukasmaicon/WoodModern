import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Message {
  role: "assistant" | "user";
  text: string;
}

const tips: Record<string, { trigger: RegExp; response: string }[]> = {
  general: [
    {
      trigger:
        /obrigado|obrigada|vlw|valeu|show|agradeço|muito obrigado|muito obrigada|vou fazer isso| vou fazer isso então|oi lucas/i,
      response:
        "Imagina! Eu que agradeço. 😊 Se tiver mais alguma dúvida sobre o seu projeto ou quiser falar sobre algum acabamento específico, estou aqui! Seja bem vindo(a) a WoodModern.",
    },
    {
      trigger: /oi|olá|ola|bom dia|boa tarde|boa noite|boa|blz/i,
      response:
        "Olá! Tudo bem? Que prazer ter você por aqui! Qual ambiente da sua casa você está pensando em transformar hoje?",
    },

    {
      trigger: /cozinha|cozinha planejada/i,
      response:
        'Para cozinhas, a WoodModern trabalha com padrões incríveis como o "Moss" ou "Downtown" da Eucatex. A combinação de tons escuros com iluminação LED embutida é o nosso diferencial. Recomendo tons neutros como branco off-white ou cinza greige. A combinação de MDF laqueado fosco com bancadas de quartzo é tendência em 2026. Quer saber mais sobre cores ou layouts?',
    },
    {
      trigger: /madeira|material|mdf|cor|cores/i,
      response:
        'Nossa paleta atual destaca o "Nogueira Thar" para ambientes quentes e o "Absoluto" para um visual moderno. Todos em MDF premium com selo de sustentabilidade. Posso te encaminhar para um de nossos consultores ?',
    },

    {
      trigger: /quarto|suite|closet/i,
      response:
        "Em suítes e quartos planejados, o segredo está na integração do closet. Portas de correr espelhadas ampliam o espaço visualmente. Cores como nude, caqui e verde sage criam ambientes aconchegantes.Posso te encaminhar para um de nossos consultores ?",
    },
    {
      trigger: /preco|preço|custo|valor|orcamento|orçamento/i,
      response:
        'Os preços variam conforme os materiais. Uma cozinha planejada completa começa em torno de R$ 8.000. Para um orçamento preciso, clique no botão "Solicitar Orçamento"!',
    },

    {
      trigger: /quero sim|por favor|sim|ok/i,
      response:
        "Para informações mais precisas e detalhes técnicos, o ideal é solicitar um orçamento. Um de nossos consultores irá te atender e passar todos os detalhes assim que estiver disponível. Para isso, basta clicar no botão 'Solicitar Orçamento' aqui na página, preencher seus dados e entraremos em contato em breve. Te prometo que não vai demorar, rs!",
    },

    {
      trigger: /banheiro|lavabo/i,
      response:
        "Banheiros e lavabos ganham muito com gabinetes suspensos — além de modernos, facilitam a limpeza. Mármore natural ou porcelanato imitação mármore combinado com madeira teca é o resultado mais luxuoso. Posso te encaminhar para um de nossos consultores ?",
    },
    {
      trigger: /cor|cores?|pintura/i,
      response:
        "As cores mais elegantes para móveis planejados em 2026 são: branco off-white (clássico), cinza grafite (moderno), nogueira (aconchegante) e verde musgo (tendência). Evite cores muito saturadas em grandes superfícies. Posso te encaminhar para um de nossos consultores ?",
    },
    {
      trigger: /preco|preço|custo|valor|orcamento|orçamento/i,
      response:
        'Os preços variam conforme metragem, materiais e acabamento. Uma cozinha planejada completa começa em torno de R$ 8.000. Para um orçamento preciso e gratuito, clique no botão "Solicitar Orçamento"!',
    },
    {
      trigger: /prazo|tempo|entrega/i,
      response:
        "O prazo médio da WoodModern é de 45 a 60 dias após a aprovação do projeto, incluindo fabricação e instalação. Trabalhamos com cronograma detalhado para garantir a entrega dentro do prazo.",
    },

    {
      trigger: /banheiro/i,
      response:
        "Para banheiros, focamos em gabinetes suspensos com MDF resistente à umidade. Uma tendência forte é o uso de ripadinhos em tons de madeira clara combinados com cubas esculpidas. Posso te encaminhar para um de nossos consultores? Eles te explicam tudo que precisar.",
    },

    {
      trigger: /sala/i,
      response:
        "Na sala, o destaque fica para os painéis de TV em grandes formatos. O padrão Nogueira Thar é muito procurado por trazer aconchego, especialmente quando combinado com prateleiras finas e iluminação indireta. Posso te encaminhar para um de nossos consultores? Eles te explicam tudo que precisar.",
    },

    {
      trigger: /churrasqueira|area gourmet|gourme|/i,
      response:
        "reas gourmet pedem materiais robustos e fáceis de limpar. O padrão Downtown da Eucatex, com estilo cimento queimado, fica incrível perto da churrasqueira e traz um ar industrial moderno. Posso te encaminhar para um de nossos consultores? Eles te explicam tudo que precisar..",
    },

    {
      trigger: /lavanderia/i,
      response:
        "Para a lavanderia, priorizamos a organização inteligente com armários profundos para vassouras e nichos para produtos de limpeza. Utilizamos MDFs de alta resistência que suportam o uso diário sem perder a beleza e funcionalidade. Posso te encaminhar para um de nossos consultores? Eles te explicam tudo que precisar.",
    },
  ],
};

const defaultReplies = [
  "Boa pergunta! Para dar uma recomendação mais precisa, pode me contar mais detalhes sobre o espaço que você deseja planejar?",
  "Interessante! Na WoodModern, cada projeto é único. Que tipo de ambiente você está pensando em renovar?",
  "Posso ajudar com dicas de design, materiais e tendências. O que mais te interessa saber sobre móveis planejados?",
  "Ótimo! Para projetos personalizados, sempre recomendo começar pela paleta de cores do ambiente. Você já tem alguma preferência?",
];

const greetings = [
  "Olá! Sou o Lucas, assistente de Design da WoodModern. Posso te ajudar com dicas de decoração, materiais, tendências e muito mais. O que você gostaria de saber? ",
];

let replyIndex = 0;

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "assistant", text: greetings[0] }]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const getReply = (msg: string): string => {
    for (const item of tips.general) {
      if (item.trigger.test(msg)) return item.response;
    }
    const reply = defaultReplies[replyIndex % defaultReplies.length];
    replyIndex++;
    return reply;
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setTyping(true);
    setTimeout(
      () => {
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: getReply(text) },
        ]);
      },
      1200 + Math.random() * 800,
    );
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-8 right-8 z-50 w-16 h-16 shadow-2xl flex items-center justify-center transition-all duration-300 group ${
          open ? "bg-neutral-800 rotate-0" : "bg-amber-400 hover:scale-110"
        }`}
        aria-label="Chat de Design"
      >
        {open ? (
          <X size={22} className="text-white" />
        ) : (
          <>
            <MessageCircle size={24} className="text-neutral-950" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full" />
          </>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div
          className="fixed bottom-28 right-8 z-50 w-80 sm:w-96 bg-neutral-900 border border-neutral-800 shadow-2xl flex flex-col overflow-hidden"
          style={{ maxHeight: "520px", animation: "slideUp 0.3s ease" }}
        >
          {/* Header */}
          <div className="bg-neutral-950 px-5 py-4 flex items-center gap-3 border-b border-neutral-800">
            <div className="w-10 h-10 bg-amber-400 flex items-center justify-center">
              <Sparkles size={18} className="text-neutral-950" />
            </div>
            <div>
              <p className="font-montserrat text-white text-sm font-semibold">
                Lucas - Assistente de Design
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <p className="font-montserrat text-green-400 text-xs">
                  Online agora
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-5 space-y-4"
            style={{ minHeight: 200, maxHeight: 340 }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 text-xs font-montserrat leading-relaxed ${
                    m.role === "user"
                      ? "bg-amber-400 text-neutral-950 font-medium"
                      : "bg-neutral-800 text-neutral-200"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-neutral-800 px-4 py-3 flex gap-1.5 items-center">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-800 flex gap-2">
            <input
              type="text"
              placeholder="Pergunte sobre design..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              className="flex-1 bg-neutral-800 border border-neutral-700 text-white text-xs font-montserrat px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors placeholder-neutral-600"
            />
            <button
              onClick={handleSend}
              className="w-11 h-11 bg-amber-400 flex items-center justify-center hover:bg-amber-300 transition-colors shrink-0"
            >
              <Send size={15} className="text-neutral-950" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
