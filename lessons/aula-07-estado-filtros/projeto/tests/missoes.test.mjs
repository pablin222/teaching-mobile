import test from 'node:test';
import assert from 'node:assert/strict';
import { classificarTela, filtrar, prepararLista, resumir } from '../src/missoes.mjs';
const base = Object.freeze([{id:1,titulo:' Praça ',categoria:'Lugar'},{id:2,titulo:'Praça festiva',categoria:'Celebração'},{id:3,titulo:'Casa',categoria:'Lugar'}].map(Object.freeze));
test('distingue estados',()=>{assert.equal(classificarTela('erro',base,[]),'erro');assert.equal(classificarTela('carregando',[],[]),'carregando');assert.equal(classificarTela('sucesso',[],[]),'vazia');assert.equal(classificarTela('sucesso',base,[]),'semResultado');assert.equal(classificarTela('sucesso',base,base),'conteudo')});
test('filtros combinados sem modificar base',()=>{assert.deepEqual(filtrar(base,' PRAÇA ','Lugar').map(x=>x.id),[1]);assert.deepEqual(filtrar(base,''),base);assert.equal(filtrar(base,'zzzz').length,0);assert.equal(filtrar([{titulo:'Frequência',categoria:'adequado',periodo:'Semana 2'}],'frequência','adequado','Semana 2').length,1)});
test('chaves estáveis',()=>{assert.deepEqual(prepararLista([...base].reverse()).map(x=>x.key),['3','2','1']);assert.deepEqual(prepararLista([]),[])});
test('resumo de memórias',()=>{const r=resumir(base,'memorias');assert.equal(r.total,3);assert.equal(r.segundo,2);assert.deepEqual(r.barras.map(b=>b.largura),[100,50]);assert.deepEqual(resumir([],'memorias'),{total:0,segundo:0,barras:[]})});
test('unidades EDA',()=>{const r=resumir([{titulo:'A',categoria:'atencao',valor:88,unidade:'%'},{titulo:'B',categoria:'adequado',valor:5,unidade:'estudantes'},{titulo:'C',categoria:'atencao',valor:101,unidade:'%'}],'eda');assert.equal(r.total,3);assert.equal(r.segundo,2);assert.equal(r.barras.length,1);assert.equal(r.barras[0].largura,88);assert.match(r.barras[0].texto,/sem período.*88 %/)});
