export function classificarTela(status, base, visiveis) {
  if (status === 'carregando' || status === 'erro') return status;
  if (!base.length) return 'vazia';
  return visiveis.length ? 'conteudo' : 'semResultado';
}
export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = busca.trim().toLowerCase();
  return registros.filter(r => r.titulo.trim().toLowerCase().includes(termo) &&
    (categoria === 'Todas' || r.categoria === categoria) &&
    (periodo === 'Todos' || r.periodo === periodo));
}
export function prepararLista(visiveis) {
  return visiveis.map(item => ({ key: String(item.id), item }));
}
function barra(nome, valor, unidade, largura) {
  return { nome, valor, unidade, largura, texto: nome + ': ' + valor + ' ' + unidade };
}
export function resumir(visiveis, trilha) {
  if (trilha === 'eda') {
    const barras = visiveis.filter(r => r.unidade === '%' && Number.isFinite(r.valor) && r.valor >= 0 && r.valor <= 100)
      .map(r => barra(r.titulo + ' · ' + (r.periodo || 'sem período'), r.valor, '%', r.valor));
    return { total: visiveis.length, segundo: visiveis.filter(r => r.categoria === 'atencao').length, barras };
  }
  const contagem = new Map();
  for (const r of visiveis) contagem.set(r.categoria, (contagem.get(r.categoria) || 0) + 1);
  const max = Math.max(1, ...contagem.values());
  const barras = [...contagem].map(([nome, valor]) => barra(nome, valor, 'memórias', 100 * valor / max));
  return { total: visiveis.length, segundo: contagem.size, barras };
}
