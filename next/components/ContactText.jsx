"use client";
import { useEffect, useState } from "react";

const DEFAULT = "Mande um e-mail pedindo a demonstração. A gente monta um orçamento real da sua empresa na conversa.";

export default function ContactText() {
  const [text, setText] = useState(DEFAULT);
  useEffect(() => {
    const on = (e) => setText(`Mande um e-mail dizendo que quer o plano ${e.detail}. A gente mostra o sistema e ativa sua conta.`);
    window.addEventListener("plano", on);
    return () => window.removeEventListener("plano", on);
  }, []);
  return <p style={{ color: "#c9d6e8", maxWidth: "34ch" }}>{text}</p>;
}
