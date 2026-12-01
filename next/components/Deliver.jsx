"use client";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  ["Orce", "Monte a planilha", "Etapas e itens com composições SINAPI e SEINFRA, preço buscado direto da base.",
    ["Itens SINAPI e SEINFRA lado a lado, identificados pela base", "Etapas em até três níveis, reorganizadas arrastando", "Memória de cálculo do quantitativo em cada item"],
    "planilha", "Planilha do orçamento com etapas e itens SINAPI e SEINFRA.", "Empreendimentos · Planilha"],
  ["Feche", "Chegue ao preço final", "BDI pela fórmula do TCU e cronograma das etapas, prontos para exportar em PDF.",
    ["BDI analítico (Acórdão 2.622/2013) ou sintético", "Presets para Lucro Presumido/Real e Simples Nacional", "BDI diferenciado para equipamentos e materiais relevantes"],
    "bdi", "Configuração do BDI pela fórmula do TCU.", "Empreendimentos · BDI"],
  ["Execute", "Transforme em obra", "O orçamento aprovado vira obra com um clique, com etapas, prazo, equipe e almoxarifado.",
    ["Cronograma com o avanço de cada etapa", "Curva S: planejado contra realizado", "Atalhos para almoxarifado, diário e equipe"],
    "obra", "Painel da obra com avanço físico, contrato e cronograma.", "Obra · Visão da obra"],
  ["Controle", "Acompanhe o real", "Diário de obra, custos por categoria e previsto contra realizado.",
    ["Total orçado, realizado e saldo da obra", "Despesas por categoria: materiais, mão de obra, equipamentos", "Entradas do almoxarifado viram despesa automaticamente"],
    "financeiro", "Financeiro da obra com custos por categoria.", "Obra · Financeiro"],
];

export default function Deliver() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.step)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="deliver-grid">
      <div className="steps">
        {STEPS.map(([verb, h, p, items, img, alt], i) => (
          <div key={img} ref={(el) => (refs.current[i] = el)} data-step={i} className={`step${active === i ? " on" : ""}`}>
            <span className="n">0{i + 1}</span>
            <div>
              <span className="verb">{verb}</span>
              <h3>{h}</h3>
              <p>{p}</p>
              <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="shot frame">
                <img src={`/telas/${img}.webp`} width="1600" height="999" loading="lazy" alt={alt} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="stage" aria-hidden="true">
        <div className="frame">
          <div className="fb"><i></i><i></i><i></i><span>{STEPS[active][6]}</span></div>
          <div className="imgs">
            {STEPS.map(([, , , , img], i) => (
              <img key={img} className={active === i ? "on" : undefined} src={`/telas/${img}.webp`} width="1600" height="999" alt="" loading={i ? "lazy" : undefined} />
            ))}
          </div>
        </div>
        <div className="cap">
          <span>0{active + 1} / 04</span>
          <span className="bar"><i style={{ width: (active + 1) * 25 + "%" }}></i></span>
          <span>Tela real</span>
        </div>
      </div>
    </div>
  );
}
