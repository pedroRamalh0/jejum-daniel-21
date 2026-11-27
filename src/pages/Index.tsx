import { useEffect, useMemo, useRef, useState } from "react";
import { CHECKOUT_URL, DATA_ALVO, PRECO } from "@/config";

/* ---------- Ícones ---------- */
const Seta = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M7.5 12.5l3 3 6-6.5" />
  </svg>
);

/* ---------- Link do checkout preservando as UTMs do anúncio ---------- */
function useCheckoutHref() {
  return useMemo(() => {
    const qs = typeof window !== "undefined" ? window.location.search : "";
    if (!qs || !CHECKOUT_URL.startsWith("http")) return CHECKOUT_URL;
    return CHECKOUT_URL + (CHECKOUT_URL.includes("?") ? "&" : "?") + qs.slice(1);
  }, []);
}

/* ---------- Contador regressivo ---------- */
function useContador() {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = DATA_ALVO - agora;
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    d: pad(Math.floor(s / 86400)),
    h: pad(Math.floor((s % 86400) / 3600)),
    m: pad(Math.floor((s % 3600) / 60)),
    s: pad(s % 60),
  };
}

const itens = [
  ["Cardápio completo dos 21 dias", "Café da manhã, almoço e jantar com alimentos permitidos, simples e com ingredientes de mercado comum."],
  ["3 listas de compras semanais", "Você vai ao mercado uma vez por semana e compra só o necessário. Sem desperdício e sem esquecer nada."],
  ["Devocional de 21 dias", "Para cada dia: uma leitura bíblica, uma reflexão curta, uma pergunta para meditar e espaço para escrever a sua oração."],
  ['Guia "Pode / Não pode"', "Uma folha para a porta da geladeira que tira qualquer dúvida em 2 segundos."],
  ["Tracker dos 21 dias", "Marque cada dia vencido e veja o seu progresso até o fim do propósito."],
];

const paraQuem = [
  "Vai fazer o propósito da sua igreja em janeiro.",
  "Está fazendo o Jejum de Daniel pela primeira vez e não sabe por onde começar.",
  "Já tentou antes e desistiu no meio por falta de organização.",
  "Cozinha para a família e precisa de um cardápio prático.",
  "Quer passar menos tempo na cozinha e mais tempo em oração.",
];

const faq = [
  ["Como recebo o material?", "Por e-mail, logo após a confirmação do pagamento. No Pix, a confirmação leva poucos minutos."],
  ["Preciso imprimir?", "Recomendamos, porque o material foi feito para ficar à vista. Mas você também pode usar pelo celular."],
  ["Serve para a data da minha igreja?", "Sim. O material segue a contagem do dia 1 ao dia 21 e não depende de data fixa. Você começa quando o seu propósito começar."],
  ["Os ingredientes são caros ou difíceis de achar?", "Não. Todo o cardápio usa ingredientes de mercado e feira comuns."],
  ["Serve para quem nunca jejuou?", "Sim. Ele foi pensado justamente para quem está começando."],
  ["Posso usar de novo depois?", "Sim. O material é seu e você pode reutilizar sempre que quiser."],
];

const Index = () => {
  const href = useCheckoutHref();
  const contador = useContador();
  const heroRef = useRef<HTMLElement>(null);
  const [mostrarFixo, setMostrarFixo] = useState(false);

  useEffect(() => {
    if (!heroRef.current || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(([e]) => setMostrarFixo(!e.isIntersecting));
    obs.observe(heroRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div className="faixa-topo">
        Para quem vai fazer o <b>propósito de janeiro</b> · Acesso imediato no e-mail
      </div>

      {/* ============ HERO ============ */}
      <header className="hero" ref={heroRef}>
        <div className="wrap">
          <div>
            <span className="eyebrow">Jejum de Daniel · 21 dias</span>
            <h1>
              Seu jejum de 21 dias <em>pronto</em>: é só imprimir e começar
            </h1>
            <p className="sub">
              Cardápio dos 21 dias, listas de compras e devocional diário. Tudo organizado para você{" "}
              <b>não passar o jejum perguntando "o que eu vou comer hoje?"</b> e se concentrar no seu propósito com Deus.
            </p>
            <a className="btn" href={href}>
              QUERO MEU JEJUM PRONTO <Seta />
            </a>
            <p className="btn-nota">
              Por <b>R${PRECO}</b> · Comece no dia que sua igreja começar
            </p>
          </div>

          <div
            className="mesa"
            role="img"
            aria-label="Folhas impressas do material: cardápio da semana 1, devocional do dia 1 e guia de geladeira"
          >
            <div className="folha folha-devo" aria-hidden="true">
              <div className="cab">
                <strong>Devocional</strong>
                <span>Dia 1</span>
              </div>
              <small style={{ fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--tinta-2)" }}>
                Leitura · Daniel 1
              </small>
              <p className="devo-verso">"Daniel, porém, resolveu não se contaminar…"</p>
              <small style={{ fontWeight: 700 }}>Para meditar</small>
              <p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--tinta-2)" }}>
                O que você está decidindo no seu coração para estes 21 dias?
              </p>
              <small style={{ fontWeight: 700, display: "block", marginTop: 12 }}>Minha oração</small>
              <div className="linhas">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="folha folha-card" aria-hidden="true">
              <div className="cab">
                <strong>Cardápio</strong>
                <span>Semana 1</span>
              </div>
              <div className="dia">
                <b><span className="check on" />Dia 1</b>Aveia com banana e canela
                <small>Arroz integral, feijão e legumes · Sopa de lentilha</small>
              </div>
              <div className="dia">
                <b><span className="check on" />Dia 2</b>Frutas com castanhas
                <small>Grão-de-bico ensopado · Abóbora assada com ervas</small>
              </div>
              <div className="dia">
                <b><span className="check" />Dia 3</b>Tapioca com coco
                <small>Arroz, lentilha e salada · Caldo de legumes</small>
              </div>
              <div className="dia dia-extra" style={{ border: 0 }}>
                <b><span className="check" />Dia 4</b>Mingau de aveia
                <small>Feijão-fradinho com couve · Batata-doce e brócolis</small>
              </div>
            </div>

            <div className="folha folha-geladeira gel" aria-hidden="true">
              <span className="ima" />
              <b>Pode / Não pode</b>
              <ul>
                <li>Frutas e legumes</li>
                <li>Grãos integrais</li>
                <li className="nao">Pão com fermento</li>
                <li className="nao">Café e açúcar</li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      {/* ============ DOR ============ */}
      <section className="dor">
        <div className="wrap">
          <h2>Você já decidiu jejuar. O problema começa no dia seguinte.</h2>
          <div className="texto">
            <p>Você abre a geladeira e não sabe o que pode.</p>
            <div className="perguntas" aria-label="Dúvidas comuns">
              <span className="pq">Pão integral? <s>tem fermento</s></span>
              <span className="pq">Café? <s>não</s></span>
              <span className="pq">Tempero pronto? <s>também não</s></span>
            </div>
            <p>
              Aí você passa o dia pesquisando receita, vai ao mercado sem lista, improvisa e come a mesma coisa três dias
              seguidos. No quinto dia, cansada, você pensa em desistir.
            </p>
            <p>
              O pior é que a sua cabeça fica tão ocupada com a comida que sobra pouco espaço para a oração, que é o motivo
              do jejum.
            </p>
            <p className="destaque">
              O jejum não deveria ser uma batalha na cozinha. Deveria ser um tempo de <em>intimidade com Deus.</em>
            </p>
          </div>
        </div>
      </section>

      {/* ============ SOLUÇÃO ============ */}
      <section>
        <div className="wrap">
          <div className="solucao-intro">
            <span className="eyebrow">O que você recebe</span>
            <h2>Jejum de Daniel 21 Dias, pronto para imprimir</h2>
            <p>
              Um guia completo e organizado dia a dia para você só seguir. Sem pesquisar, sem montar cardápio e sem
              adivinhar o que é permitido.
            </p>
          </div>
          <div className="itens">
            {itens.map(([titulo, texto], i) => (
              <div className="item" key={titulo}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTE DA MÃO ============ */}
      <section className="mao">
        <div className="wrap">
          {/* TROQUE este bloco por uma foto ou vídeo das mãos folheando o material impresso */}
          <div className="foto-slot">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="12" cy="12" r="3.5" />
              <path d="M8 5l1.5-2h5L16 5" />
            </svg>
            Foto ou vídeo: mãos folheando o material impresso num fichário (proporção 4:5)
          </div>
          <div>
            <span className="eyebrow">Feito para a mesa, não para a gaveta</span>
            <h2>Feito para imprimir e usar de verdade</h2>
            <p>Não é um e-book para ler e esquecer. É um material para pôr na mesa, na geladeira e dentro da Bíblia.</p>
            <p>
              E ele é seu para sempre: você reaproveita no próximo propósito, no ano que vem ou quando sentir que precisa
              jejuar de novo.
            </p>
          </div>
        </div>
      </section>

      {/* ============ PARA QUEM ============ */}
      <section className="quem">
        <div className="wrap">
          <div>
            <span className="eyebrow">Para quem é</span>
            <h2 style={{ marginTop: 16 }}>Este material é para você que…</h2>
          </div>
          <ul className="lista-check">
            {paraQuem.map((t) => (
              <li key={t}>
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section className="passos-sec">
        <div className="wrap">
          <span className="eyebrow">Como funciona</span>
          <h2 style={{ marginTop: 16 }}>Três passos e você está pronta</h2>
          <div className="passos">
            <div className="passo"><div className="num">PASSO 1</div><h3>Compre agora</h3><p>Você recebe o acesso no seu e-mail na hora.</p></div>
            <div className="passo"><div className="num">PASSO 2</div><h3>Imprima</h3><p>O cardápio, a lista da semana 1 e a folha da geladeira.</p></div>
            <div className="passo"><div className="num">PASSO 3</div><h3>Comece</h3><p>No dia em que o seu propósito começar, e siga dia a dia.</p></div>
          </div>
        </div>
      </section>

      {/* ============ URGÊNCIA ============ */}
      <section className="urgencia" aria-live="polite">
        <div className="wrap">
          {contador ? (
            <>
              <span className="eyebrow">Faltam para janeiro</span>
              <div className="contador">
                <div><b>{contador.d}</b><span>dias</span></div>
                <div><b>{contador.h}</b><span>horas</span></div>
                <div><b>{contador.m}</b><span>min</span></div>
                <div><b>{contador.s}</b><span>seg</span></div>
              </div>
              <p>
                O propósito de janeiro está chegando. Quem se organiza antes começa o jejum em paz, com a geladeira
                abastecida e o coração preparado. Não deixe para descobrir no primeiro dia que não tem nada em casa que você
                possa comer.
              </p>
            </>
          ) : (
            <>
              <span className="eyebrow">O propósito já começou</span>
              <p style={{ marginTop: 16 }}>
                Ainda dá tempo. O material segue a contagem do dia 1 ao dia 21: compre agora e comece hoje mesmo.
              </p>
            </>
          )}
        </div>
      </section>

      {/* ============ PREÇO ============ */}
      <section className="preco" id="oferta">
        <div className="wrap">
          <div>
            <span className="eyebrow">Oferta</span>
            <h2>Tudo isso por menos do que um lanche na rua</h2>
            <p style={{ fontSize: 19, color: "var(--tinta-2)" }}>
              Pagamento único. O material é seu para sempre e serve para todos os próximos propósitos.
            </p>
          </div>
          <div className="cartao">
            <ul>
              {itens.map(([titulo]) => (
                <li key={titulo}>
                  <span>{titulo.replace("completo ", "")}</span>
                  <span>Incluso</span>
                </li>
              ))}
            </ul>
            <div className="valor">
              <small>Tudo por apenas</small>
              <strong><sup>R$</sup>{PRECO}</strong>
              <small>à vista no Pix ou no cartão</small>
            </div>
            <a className="btn" href={href}>QUERO COMEÇAR MEU JEJUM PREPARADA</a>
            <div className="seguro">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 018 0v4" />
                </svg>
                Pagamento seguro
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
                Acesso imediato
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ GARANTIA ============ */}
      <section className="garantia">
        <div className="wrap">
          <svg className="selo" viewBox="0 0 160 160" role="img" aria-label="Selo de garantia de 7 dias">
            <circle cx="80" cy="80" r="76" fill="none" stroke="#33482F" strokeWidth={3} />
            <circle cx="80" cy="80" r="64" fill="#33482F" />
            <text x="80" y="88" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight={800} fontSize={54} fill="#F6F0E6">7</text>
            <text x="80" y="112" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight={700} fontSize={12} letterSpacing={2.5} fill="#E9C77B">DIAS</text>
            <text x="80" y="54" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight={700} fontSize={10} letterSpacing={2} fill="#E9C77B">GARANTIA</text>
          </svg>
          <div>
            <h2>Garantia incondicional de 7 dias</h2>
            <p>
              Se por qualquer motivo você sentir que o material não é para você, é só pedir o reembolso em até 7 dias.
              Você recebe 100% do valor de volta, sem perguntas.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="faq">
        <div className="wrap">
          <div>
            <span className="eyebrow">Dúvidas</span>
            <h2 style={{ marginTop: 16 }}>Perguntas frequentes</h2>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FECHAMENTO ============ */}
      <section className="fecho" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <blockquote>"Daniel, porém, resolveu firmemente não se contaminar."</blockquote>
          <cite>Daniel 1:8</cite>
          <p>
            Deus honrou o propósito dele. O seu também começa com uma decisão. Deixe a organização com a gente e entregue o
            seu coração a Deus.
          </p>
          <a className="btn" href={href}>QUERO MEU JEJUM DE DANIEL PRONTO</a>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <p className="aviso">
            Este material tem finalidade devocional e informativa e não substitui orientação médica ou nutricional.
            Gestantes, lactantes, diabéticos, pessoas com qualquer condição de saúde ou que usam medicação contínua devem
            consultar um médico antes de mudar a alimentação.
          </p>
          <nav aria-label="Links legais">
            <a href="#">Termos de uso</a>
            <a href="#">Política de privacidade</a>
            <a href="#">Contato</a>
          </nav>
        </div>
      </footer>

      {/* CTA fixo (celular) */}
      <div className={`cta-fixo${mostrarFixo ? " show" : ""}`}>
        <div className="p">
          R${PRECO}
          <small>acesso imediato</small>
        </div>
        <a className="btn" href={href}>QUERO O MEU</a>
      </div>
    </>
  );
};

export default Index;
