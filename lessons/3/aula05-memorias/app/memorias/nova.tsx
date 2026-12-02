import { useRef, useState } from "react";
import { useRouter } from "expo-router";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColecao } from "../../src/colecao";
import type { CategoriaMemoria } from "../../src/dominio";
const categorias: CategoriaMemoria[] = ["Relato","Lugar","Celebração"];
export default function Nova() {
  const router = useRouter();
  const { adicionar } = useColecao();
  const [titulo, setTitulo] = useState("");
  const [resumo, setResumo] = useState("");
  const [categoria, setCategoria] = useState<CategoriaMemoria>("Relato");
  const [erros, setErros] = useState({ titulo:"", resumo:"" });
  const salvo = useRef(false);
  function registrar() {
    if (salvo.current) return;
    const t = titulo.trim(), r = resumo.trim();
    const e = { titulo: t.length < 3 ? "Informe um título com pelo menos 3 caracteres." : "", resumo: r.length < 10 ? "Informe um resumo com pelo menos 10 caracteres." : "" };
    setErros(e);
    if (e.titulo || e.resumo) return;
    salvo.current = true;
    const memoria = adicionar({ titulo:t, resumo:r, categoria });
    router.replace({ pathname:"/memorias/[id]", params:{ id:String(memoria.id) } });
  }
  function voltar() { if (router.canGoBack()) router.back(); else router.replace("/"); }
  return <SafeAreaView style={styles.tela}><ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
    <Text style={styles.titulo}>Nova memória</Text><Text>Use apenas dados fictícios.</Text>
    <Text>Título (mínimo 3 caracteres)</Text><TextInput accessibilityLabel="Título" value={titulo} onChangeText={v => {setTitulo(v);setErros(e=>({...e,titulo:""}));}} style={styles.input} />
    {!!erros.titulo && <Text accessibilityRole="alert" style={styles.erro}>{erros.titulo}</Text>}
    <Text>Resumo (mínimo 10 caracteres)</Text><TextInput accessibilityLabel="Resumo" value={resumo} onChangeText={v=>{setResumo(v);setErros(e=>({...e,resumo:""}));}} multiline style={[styles.input,{minHeight:110,textAlignVertical:"top"}]} />
    {!!erros.resumo && <Text accessibilityRole="alert" style={styles.erro}>{erros.resumo}</Text>}
    <Text>Categoria selecionada: {categoria}</Text><View style={{flexDirection:"row",flexWrap:"wrap",gap:8}}>{categorias.map(c=><Button key={c} title={c} onPress={()=>setCategoria(c)} color={categoria===c?"#166534":"#64748b"} />)}</View>
    <Button title="Registrar memória" onPress={registrar} color="#166534" /><Button title="Cancelar" onPress={voltar} />
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({tela:{flex:1,backgroundColor:"#f8fafc"},form:{padding:20,gap:12},titulo:{fontSize:26,fontWeight:"700",color:"#166534"},input:{borderWidth:1,borderColor:"#64748b",borderRadius:8,padding:12,minHeight:48,backgroundColor:"#fff"},erro:{color:"#a11b1b"}});
