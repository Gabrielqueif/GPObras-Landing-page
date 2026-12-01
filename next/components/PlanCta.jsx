"use client";

// Avisa o ContactText qual plano foi escolhido.
export default function PlanCta({ plano }) {
  return (
    <a className="btn btn-navy" href="#contato" onClick={() => window.dispatchEvent(new CustomEvent("plano", { detail: plano }))}>
      Quero o {plano}
    </a>
  );
}
