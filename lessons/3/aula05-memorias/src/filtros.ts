import type { Memoria, CategoriaMemoria } from "./dominio";
export type Filtro = "Todas" | CategoriaMemoria;
export type Status = "carregando" | "erro" | "sucesso";
export function classificarTela(status: Status, base: readonly Memoria[], visiveis: readonly Memoria[]) {
  if (status !== "sucesso") return status;
  if (!base.length) return "vazia";
  return visiveis.length ? "conteudo" : "semResultado";
}
export function filtrar(base: readonly Memoria[], busca: string, categoria: Filtro) {
  const termo = busca.trim().toLowerCase();
  return base.filter(m => m.titulo.trim().toLowerCase().includes(termo) && (categoria === "Todas" || m.categoria === categoria));
}
export function resumir(visiveis: readonly Memoria[]) {
  const categorias = new Map<string, number>();
  for (const m of visiveis) categorias.set(m.categoria, (categorias.get(m.categoria) || 0) + 1);
  const max = Math.max(1, ...categorias.values());
  return { total: visiveis.length, segundo: categorias.size, barras: [...categorias].map(([nome, valor]) => ({ nome, valor, largura: 100 * valor / max })) };
}
