"use client";
import { useEffect, useRef, useState } from "react";

const SLIDES = [
  ["empreendimentos", "Comercial", "Empreendimentos", "Lista de empreendimentos com totais e filtros por situação.", "Todos os orçamentos e obras num só lugar, com total orçado, taxa de aprovação e prazo médio. Filtro por situação e busca por nome ou cliente."],
  ["orcamento", "Comercial", "O orçamento", "Tela do orçamento com custo direto, BDI e prazo.", "Total com BDI, custo direto e prazo de execução sempre à vista. Exportar PDF, editar, duplicar e acompanhar a obra."],
  ["bases", "Comercial", "Bases de dados", "Bases de dados SINAPI e SEINFRA-CE e bases próprias.", "SINAPI com e sem desoneração, SEINFRA-CE com encargos T028 e T028.1 e as suas bases com preços de fornecedores."],
  ["cronograma", "Comercial", "Cronograma", "Cronograma das etapas com gráfico de Gantt.", "Início e fim de cada etapa e o Gantt montado na hora. Os dias de execução do orçamento saem daqui."],
  ["almoxarifado", "Operação", "Almoxarifado", "Almoxarifado da obra com saldo e estoque mínimo.", "Saldo, mínimo e nível de cada insumo, entradas e saídas, e equipamentos locados com fornecedor e devolução."],
  ["diario", "Operação", "Diário de obra", "Diário de obra com registros e status de aprovação.", "O registro do dia com clima, equipe e serviços, e um fluxo de envio e aprovação pelo escritório."],
  ["equipe", "Operação", "Equipe do canteiro", "Equipe do canteiro com convite de acesso e equipe designada.", "Convite por link para o mestre de obras ou supervisor, equipe designada por função e alocação entre obras."],
];

export default function Tour() {
  const rail = useRef(null);
  const slides = useRef([]);
  const [cur, setCur] = useState(0);

  const nearest = () => {
    const r = rail.current;
    const left = r.getBoundingClientRect().left + parseFloat(getComputedStyle(r).paddingLeft);
    let best = 0, bd = Infinity;
    slides.current.forEach((s, i) => {
      const d = Math.abs(s.getBoundingClientRect().left - left);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  };
  const go = (d) => {
    const c = Math.max(0, Math.min(SLIDES.length - 1, nearest() + d));
    rail.current.scrollTo({
      left: slides.current[c].offsetLeft - slides.current[0].offsetLeft,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };
  useEffect(() => {
    const r = rail.current;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setCur(nearest())); };
    r.addEventListener("scroll", on, { passive: true });
    return () => { r.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="tour" id="tour" aria-roledescription="carrossel" aria-label="Telas do sistema">
      <div className="wrap tour-head">
        <div className="sec-head">
          <span className="eyebrow">Tour do produto</span>
          <h2>Conheça a GPObras <span className="hl">tela por tela.</span></h2>
        </div>
        <div className="navbtns">
          <button type="button" aria-label="Tela anterior" onClick={() => go(-1)}>←</button>
          <button type="button" aria-label="Próxima tela" onClick={() => go(1)}>→</button>
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}
      >
        {SLIDES.map(([img, area, h, alt, p], i) => (
          <article className="slide" key={img} ref={(el) => (slides.current[i] = el)}>
            <div className="frame"><img src={`/telas/${img}.webp`} width="1600" height="999" loading="lazy" alt={alt} /></div>
            <div className="meta"><span className="area-t">{area}</span><h3>{h}</h3></div>
            <p>{p}</p>
          </article>
        ))}
      </div>
      <div className="dots" aria-hidden="true">
        {SLIDES.map((s, i) => <i key={s[0]} className={i === cur ? "on" : undefined}></i>)}
      </div>
    </section>
  );
}
