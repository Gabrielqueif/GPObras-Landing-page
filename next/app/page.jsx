import Effects from "../components/Effects";
import Manifesto from "../components/Manifesto";
import Deliver from "../components/Deliver";
import Tour from "../components/Tour";
import BdiSimulator from "../components/BdiSimulator";
import CopyButton from "../components/CopyButton";
import PlanCta from "../components/PlanCta";
import ContactText from "../components/ContactText";

const TICKER = ["Empreendimentos", "SINAPI", "SEINFRA-CE", "BDI pelo TCU", "Cronograma", "Almoxarifado", "Diário de obra", "Equipe", "Financeiro"];
const PAINS = [
  ["Planilhas soltas", "Fórmulas quebram, versões se multiplicam e ninguém sabe qual é a final."],
  ["Preço caçado à mão", "Buscar composições e insumos nas tabelas oficiais toma horas a cada orçamento."],
  ["BDI sem rastro", "Fica difícil mostrar ao cliente ou ao órgão como se chegou ao percentual."],
  ["Obra no escuro", "Estoque, diário e custos ficam em cadernos e grupos de mensagem, longe do orçado."],
];
const AREAS = [
  ["c", "Comercial", "4 módulos", [
    ["Orçamentos", "Planilha por etapas, com status, aprovação e exportação em PDF."],
    ["Bases de dados", "SINAPI, SEINFRA-CE e bases com os seus preços de fornecedores."],
    ["BDI", "Analítico pela fórmula do TCU ou taxa fixa, com memória de cálculo."],
    ["Cronograma", "Datas por etapa, gráfico de Gantt e prazo calculado."],
  ]],
  ["o", "Operação", "4 módulos", [
    ["Obras", "Do orçamento aprovado à obra, com etapas e progresso."],
    ["Almoxarifado", "Entradas, saídas, locações e estoque mínimo por obra."],
    ["Diário de obra", "Clima, efetivo e serviços executados, com envio e aprovação."],
    ["Equipe", "Acesso ao canteiro por convite e equipe alocada por obra."],
  ]],
  ["g", "Gestão", "1 módulo + painel", [
    ["Financeiro", "Custos por obra e previsto contra realizado."],
    ["Visão geral", "Obras ativas, progresso médio, gasto planejado e os riscos que pedem atenção hoje."],
  ]],
];
const DIFFS = [
  ["SINAPI por estado", "Preço certo da região", "Escolha a UF e o mês de referência; o preço vem da tabela daquele estado."],
  ["SEINFRA para o Ceará", "Incluída no plano", "Liberada quando a obra é no CE, com encargos de 114,15% (T028) ou 84,44% (T028.1)."],
  ["BDI pela fórmula do TCU", "Percentual defensável", "Presets por regime tributário e a faixa de referência do TCU em cada parcela."],
  ["Dados protegidos", "Cada conta, seus números", "Orçamentos e obras só são acessados pela conta dona deles e pela equipe que ela convidar."],
];
const WHO = [
  ["Construtoras", "Várias obras, uma visão só.", "Portfólio de obras, custos por categoria e previsto contra realizado para decidir rápido."],
  ["Escritórios de engenharia", "Orçamentos rápidos e defensáveis.", "Tabelas oficiais, BDI explicado e PDF pronto para clientes públicos e privados."],
  ["Gestores de obra", "O dia a dia sob controle.", "Diário, equipe e almoxarifado no mesmo lugar, ligados ao que foi orçado."],
];
const COMPARE = [
  ["Orçamento com SINAPI", "Sim", "Raramente", "Sim, por estado"],
  ["Outras bases oficiais, como a SEINFRA-CE", "Em alguns, cobradas à parte", "Não", "Incluída em todos os planos"],
  ["Gestão da obra: estoque, diário, equipe", "Vendida como módulo extra", "Sim", "Incluída a partir do Profissional"],
  ["Orçamento e obra no mesmo plano", "Não", "Não", "Sim"],
];
const NO = new Set(["Raramente", "Em alguns, cobradas à parte", "Não", "Vendida como módulo extra"]);
const PLANS = [
  ["Essencial", 89, "Para quem orça.", ["Orçamentos com SINAPI e SEINFRA", "BDI analítico pela fórmula do TCU", "Cronograma das etapas", "Exportação em PDF"]],
  ["Profissional", 179, "Para quem orça e executa.", ["Tudo do Essencial", "Gestão de obras com cronograma das etapas", "Almoxarifado por obra", "Diário de obra"], true],
  ["Completo", 349, "Para quem gere o negócio.", ["Tudo do Profissional", "Financeiro com custos por obra", "Portfólio previsto contra realizado", "Equipes e membros"]],
];
const START = [
  ["Demonstração", "Mostramos a GPObras montando um orçamento real da sua empresa."],
  ["Configuração", "Criamos sua conta e fazemos o primeiro orçamento e a primeira obra com você."],
  ["Acompanhamento", "Suporte direto pela nossa equipe enquanto o time pega o ritmo."],
];
const FAQ = [
  ["Quais tabelas de preço a GPObras usa?", "A SINAPI, para todos os estados, e a SEINFRA, do Ceará. A SEINFRA fica disponível quando a UF do orçamento é CE, nas variantes de encargos T028 (114,15%) e T028.1 (84,44%). Você também pode criar bases com os preços dos seus fornecedores."],
  ["Posso usar mais de uma base no mesmo orçamento?", "Sim. Em obras no Ceará, a planilha combina composições da SINAPI e da SEINFRA, e cada item mostra de qual base veio."],
  ["Como o BDI é calculado?", "No modo analítico, pela fórmula do TCU (Acórdão 2.622/2013), com presets por regime tributário e a faixa de referência em cada parcela. Se preferir, use o modo sintético, com uma taxa fixa."],
  ["O orçamento vira obra automaticamente?", "Sim. Depois de aprovado, o orçamento gera a obra com as etapas, o valor e o prazo do cronograma. A planilha fica bloqueada para não mudar o que foi contratado."],
  ["Em que formato eu exporto o orçamento?", "Em PDF, pronto para enviar ao cliente ou anexar à licitação."],
  ["Preciso instalar alguma coisa?", "Não. A GPObras roda no navegador, no computador e no celular. A equipe de campo acessa a obra por um link de convite."],
  ["Qual plano escolher?", "Se você só orça, o Essencial resolve. Se também executa, o Profissional traz almoxarifado e diário. O Completo soma o financeiro por obra e a gestão de equipes."],
];

const Logo = ({ h }) => (
  <a className="logo" href="#topo" aria-label="GPObras, início">
    <img src="/gpobras-horizontal-negativo.svg" alt="GPObras" height={h} style={{ height: h }} />
  </a>
);

export default function Home() {
  return (
    <>
      <Effects />
      <nav className="nav" aria-label="Principal">
        <div className="wrap">
          <Logo h={30} />
          <ul>
            <li><a href="#quem-somos">Quem somos</a></li>
            <li><a href="#entregamos">O que entregamos</a></li>
            <li><a href="#modulos">Módulos</a></li>
            <li><a href="#tour">Telas</a></li>
            <li><a href="#planos">Planos</a></li>
            <li><a href="#duvidas">Dúvidas</a></li>
          </ul>
          <a className="btn btn-lime" href="#contato">Agendar demonstração</a>
        </div>
      </nav>

      <header className="hero" id="topo">
        <div className="grid-bg" aria-hidden="true"></div>
        <div className="glow" aria-hidden="true"></div>
        <div className="wrap hero-top">
          <span className="pill"><i className="dot"></i>Orçamento e gestão de obras</span>
          <h1>
            <span className="line"><span>Orçamento de obras <span className="hl">preciso.</span></span></span>
            <span className="line"><span>Execução sob controle.</span></span>
          </h1>
          <p className="lead">
            Orce com as tabelas SINAPI e SEINFRA, feche o BDI pela fórmula do TCU e transforme o orçamento aprovado em obra,
            com estoque, diário, equipe e custos no mesmo sistema.
          </p>
          <div className="ctas">
            <a className="btn btn-lime" href="#contato">Agendar demonstração <span className="arr">→</span></a>
            <a className="btn btn-ghost" href="#planos">Ver planos e valores</a>
          </div>
          <div className="trust">
            <span>SINAPI por estado</span><span>SEINFRA-CE incluída</span><span>BDI pela fórmula do TCU</span><span>100% web</span>
          </div>
        </div>
        <div className="showcase">
          <div className="wrap" style={{ position: "relative" }}>
            <div className="frame">
              <div className="fb"><i></i><i></i><i></i><span>gpobras.com.br · Visão geral</span></div>
              <img src="/telas/visao-geral.webp" width="1600" height="999" fetchPriority="high" alt="Tela Visão geral da GPObras: orçamentos em elaboração, obras ativas, progresso médio, gasto planejado, riscos prioritários e gráfico de progresso das obras." />
            </div>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div className="track">
          {[...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <section className="manifesto light" id="quem-somos">
        <div className="wrap">
          <div className="mgrid">
            <div>
              <span className="eyebrow">Quem somos</span>
              <Manifesto />
            </div>
            <div className="purpose rv">
              <small>Nosso propósito</small>
              <strong>Dar precisão a quem constrói.</strong>
              <p>Nascemos no Ceará, perto do canteiro. Por isso a SEINFRA vem incluída, o BDI segue o TCU e o sistema abre no celular de quem está na obra.</p>
            </div>
          </div>
          <div className="pains">
            <h3>Hoje, o orçamento e a obra vivem em lugares diferentes.</h3>
            <div className="pgrid">
              {PAINS.map(([b, p]) => (
                <div className="pain rv" key={b}><span className="x" aria-hidden="true">×</span><b>{b}</b><p>{p}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="dark" id="entregamos">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">O que entregamos</span>
            <h2>Do orçamento à entrega, <span className="hl">sem trocar de sistema.</span></h2>
            <p>Quatro passos, uma base de dados. Cada tela abaixo é do sistema em produção.</p>
          </div>
          <Deliver />
        </div>
      </section>

      <section className="light" id="modulos">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Módulos</span>
            <h2>Nove módulos que <span className="hl">conversam entre si.</span></h2>
            <p>Organizados como o menu do sistema: o que vende a obra, o que toca a obra e o que mostra o resultado.</p>
          </div>
          <div className="areas">
            {AREAS.map(([c, h, n, mods]) => (
              <div className={`area ${c}`} key={c}>
                <div className="area-h"><b>{h}</b><span>{n}</span></div>
                {mods.map(([b, p]) => <div className="mod rv" key={b}><b>{b}</b><p>{p}</p></div>)}
                {c === "g" && (
                  <div className="mod rv" style={{ background: "var(--navy)", color: "#fff", borderColor: "var(--navy)" }}>
                    <b style={{ color: "var(--lime)" }}>Tudo ligado</b>
                    <p style={{ color: "#c9d6e8" }}>A entrada de material no almoxarifado já vira despesa no financeiro. O diário atualiza o avanço da obra.</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Tour />

      <section className="dark" id="diferenciais">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Diferenciais</span>
            <h2>Feito para o jeito que <span className="hl">se orça no Brasil.</span></h2>
          </div>
          <div className="diffs">
            {DIFFS.map(([k, b, p]) => (
              <div className="diff rv" key={k}><span className="k">{k}</span><b>{b}</b><p>{p}</p></div>
            ))}
          </div>
          <div className="sec-head" id="bdi" style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: "clamp(28px,3.4vw,42px)" }}>Teste o BDI do jeito que o sistema calcula.</h2>
            <p>Mexa nas parcelas e veja o resultado contra a faixa de referência do TCU para construção de edifícios.</p>
          </div>
          <BdiSimulator />
        </div>
      </section>

      <section className="light" id="celular">
        <div className="wrap fgrid">
          <div className="rv">
            <span className="eyebrow">No canteiro</span>
            <h2 style={{ fontSize: "clamp(34px,4.6vw,58px)", fontWeight: 800, marginTop: 18 }}>A obra no bolso do engenheiro.</h2>
            <p style={{ fontSize: 18, color: "var(--muted)", marginTop: 18, maxWidth: "52ch" }}>
              O mesmo sistema, adaptado ao celular, com navegação por baixo. Sem instalar nada: abre no navegador.
            </p>
            <ul className="flist">
              <li><div><b>Progresso e riscos na tela inicial</b><span>Obras ativas, verba usada e o que precisa de atenção.</span></div></li>
              <li><div><b>Diário de cada obra</b><span>Com alerta de quem ainda não registrou o dia.</span></div></li>
              <li><div><b>Escritório e campo nos mesmos números</b><span>O diário enviado do canteiro é aprovado no escritório.</span></div></li>
            </ul>
          </div>
          <div className="phones">
            <figure><img src="/telas/cel-inicio.webp" width="480" height="1012" loading="lazy" alt="Tela inicial no celular com progresso médio das obras, obras ativas e riscos." /><figcaption>Início</figcaption></figure>
            <figure><img src="/telas/cel-diario.webp" width="480" height="1012" loading="lazy" alt="Diário de obra no celular com projetos ativos e alertas." /><figcaption>Diário de obra</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="light" style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Para quem</span>
            <h2>Para quem vive de orçar e entregar obra.</h2>
          </div>
          <div className="who-grid">
            {WHO.map(([k, h, p]) => (
              <article className="rv" key={k}><span className="k">{k}</span><h3>{h}</h3><p>{p}</p></article>
            ))}
          </div>
          <div style={{ marginTop: 88 }}>
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <span className="eyebrow">Posicionamento</span>
              <h2 style={{ fontSize: "clamp(28px,3.4vw,42px)" }}>Onde a GPObras se encaixa no mercado.</h2>
            </div>
            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr><th scope="col">O que o cliente precisa</th><th scope="col">Softwares de orçamento</th><th scope="col">Softwares de gestão de obra</th><th scope="col" className="us">GPObras</th></tr>
                </thead>
                <tbody>
                  {COMPARE.map(([a, b, c, d]) => (
                    <tr key={a}>
                      <td>{a}</td>
                      <td className={NO.has(b) ? "no" : undefined}>{b}</td>
                      <td className={NO.has(c) ? "no" : undefined}>{c}</td>
                      <td className="us">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="src">Fonte: levantamento de planos e preços de concorrentes, out/2026.</p>
          </div>
        </div>
      </section>

      <section className="plans light" id="planos">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Planos e valores</span>
            <h2>Um plano para cada <span className="hl">tamanho de operação.</span></h2>
            <p>As bases SINAPI e SEINFRA estão incluídas em todos os planos. Quem orça na GPObras não precisa de outro sistema para tocar a obra.</p>
          </div>
          <div className="pgrid3">
            {PLANS.map(([n, v, f, items, hot]) => (
              <article className={`plan${hot ? " hot" : ""} rv`} key={n}>
                <div className="pn"><b>{n}</b>{hot && <span className="badge">Recomendado</span>}</div>
                <div className="price"><span className="cur">R$</span><span className="v">{v}</span><span className="per">/mês</span></div>
                <span className="for">{f}</span>
                <ul>{items.map((t, i) => <li key={t} className={i === 0 && t.startsWith("Tudo") ? "inh" : undefined}>{t}</li>)}</ul>
                <PlanCta plano={n} />
              </article>
            ))}
          </div>
          <div className="incl">
            <span><b>Em todos:</b> 100% web, sem instalação · sistema adaptado ao celular · bases SINAPI e SEINFRA-CE</span>
            <span>Valores de referência; confirme as condições comerciais vigentes.</span>
          </div>
        </div>
      </section>

      <section className="light" style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Próximos passos</span>
            <h2>Como começamos juntos.</h2>
          </div>
          <div className="start-grid">
            {START.map(([b, p], i) => (
              <div className="sstep rv" key={b}><span className="n">0{i + 1}</span><b>{b}</b><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="light" id="duvidas">
        <div className="wrap faq-grid">
          <div className="sec-head" style={{ margin: 0 }}>
            <span className="eyebrow">Dúvidas</span>
            <h2>Perguntas que sempre recebemos.</h2>
          </div>
          <div>
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="final dark" id="contato">
        <img className="wm" src="/gpobras-simbolo.svg" alt="" aria-hidden="true" />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="eyebrow">Vamos conversar</span>
          <h2 style={{ marginTop: 22 }}>Seu próximo orçamento começa <span className="hl">aqui.</span></h2>
          <div className="row2">
            <div className="contacts">
              <div className="contact"><small>Comercial</small><span className="addr">comercialgpobras@gmail.com</span><CopyButton text="comercialgpobras@gmail.com" /></div>
              <div className="contact"><small>Suporte</small><span className="addr">suporte@gpobras.com.br</span><CopyButton text="suporte@gpobras.com.br" /></div>
              <div className="contact"><small>Instagram</small><a className="addr" href="https://www.instagram.com/gpobras_/" target="_blank" rel="noopener">@gpobras_</a></div>
              <div className="contact"><small>Sistema</small><a className="addr" href="https://www.gpobras.com.br" target="_blank" rel="noopener">www.gpobras.com.br</a></div>
            </div>
            <ContactText />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <Logo h={26} />
          <span>Orçamento e gestão de obras · Ceará, Brasil</span>
          <nav aria-label="Rodapé">
            <a href="#quem-somos">Quem somos</a><a href="#entregamos">O que entregamos</a><a href="#planos">Planos</a><a href="#contato">Contato</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
