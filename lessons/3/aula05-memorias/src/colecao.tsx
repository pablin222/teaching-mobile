import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { MEMORIAS, type Memoria, type CategoriaMemoria } from "./dominio";

type Entrada = { titulo: string; resumo: string; categoria: CategoriaMemoria };
type Colecao = { memorias: Memoria[]; adicionar: (entrada: Entrada) => Memoria };
const Contexto = createContext<Colecao | null>(null);

export function ColecaoProvider({ children }: { children: ReactNode }) {
  const [memorias, setMemorias] = useState(MEMORIAS);
  const proximoId = useRef(Math.max(0, ...MEMORIAS.map(m => m.id)) + 1);
  function adicionar(entrada: Entrada) {
    const memoria: Memoria = { ...entrada, id: proximoId.current++, comunidade: "Registro didático fictício" };
    setMemorias(anteriores => [...anteriores, memoria]);
    return memoria;
  }
  return <Contexto.Provider value={{ memorias, adicionar }}>{children}</Contexto.Provider>;
}
export function useColecao() {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error("ColecaoProvider ausente");
  return contexto;
}
