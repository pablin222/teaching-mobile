import { useEffect, useRef, useState } from "react";
import { Button, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { CartaoMemoria } from "../components/CartaoMemoria";
import { useColecao } from "../src/colecao";
import { classificarTela, filtrar, resumir, type Filtro, type Status } from "../src/filtros";

const categorias: Filtro[] = ["Todas", "Relato", "Lugar", "Celebração"];
export default function Index() {
  const router = useRouter();
  const { memorias } = useColecao();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<Filtro>("Todas");
  const [status, setStatus] = useState<Status>("sucesso");
  const [simularVazio, setSimularVazio] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function carregar() {
    if (timer.current) clearTimeout(timer.current);
    setStatus("carregando");
    timer.current = setTimeout(() => { setStatus("sucesso"); setSimularVazio(false); }, 500);
  }
  function erro() {
    if (timer.current) clearTimeout(timer.current);
    setStatus("erro");
  }
  const base = simularVazio ? [] : memorias;
  const visiveis = filtrar(base, busca, categoria);
  const tela = classificarTela(status, base, visiveis);
  const resumo = resumir(status === "sucesso" ? visiveis : []);
  const mensagens = { carregando: "Carregando registros…", erro: "Não foi possível carregar. Tente novamente.", vazia: "Nenhuma memória na coleção.", semResultado: "Nenhum registro corresponde aos filtros.", conteudo: "" };
  return <SafeAreaView style={styles.tela}>
    <FlatList style={styles.lista} contentContainerStyle={styles.conteudo}
      data={tela === "conteudo" ? visiveis : []}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => <CartaoMemoria memoria={item} selecionada={false} aoSelecionar={id => router.push({ pathname: "/memorias/[id]", params: { id: String(id) } })} />}
      ListHeaderComponent={<View style={{ gap: 12 }}>
        <View style={styles.cabecalho}><Image source={require("../assets/images/arquivo-didatico.png")} style={styles.imagem} accessible={false} />
        <View style={{ flex: 1 }}><Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text><Text style={styles.titulo}>Memórias Quilombolas</Text><Text>Registros fictícios para fins de aprendizagem.</Text></View></View>
        <Button title="Nova memória" onPress={() => router.push("/memorias/nova")} color="#166534" />
        <Text style={styles.rotulo}>Buscar pelo título</Text>
        <TextInput accessibilityLabel="Buscar pelo título" value={busca} onChangeText={setBusca} placeholder="Ex.: praça" style={styles.input} />
        <View style={styles.linha}>{categorias.map(c => <Pressable key={c} accessibilityRole="button" accessibilityState={{ selected: categoria === c }} onPress={() => setCategoria(c)} style={[styles.filtro, categoria === c && styles.ativo]}><Text style={{ color: categoria === c ? "#fff" : "#166534" }}>{c}</Text></Pressable>)}</View>
        <Button title="Limpar filtros" onPress={() => { setBusca(""); setCategoria("Todas"); }} />
        <Text accessibilityLiveRegion="polite" style={styles.rotulo}>{resumo.total} memórias · {resumo.segundo} categorias</Text>
        {resumo.barras.map(b => <View key={b.nome}><Text>{b.nome}: {b.valor} memórias</Text><View style={styles.trilho}><View style={[styles.barra, { width: (String(b.largura) + "%") as `${number}%` }]} /></View></View>)}
        <View style={styles.linha}><Button title="Recarregar" onPress={carregar} /><Button title="Simular erro" onPress={erro} /><Button title="Base vazia" onPress={() => { if (timer.current) clearTimeout(timer.current); setStatus("sucesso"); setSimularVazio(true); }} /></View>
        <Text accessibilityLiveRegion="polite">{mensagens[tela]}</Text>
        {tela === "erro" && <Button title="Tentar novamente" onPress={carregar} />}
      </View>}
      ListFooterComponent={<Text style={styles.aviso}>DADOS FICTÍCIOS · Nenhum registro descreve uma comunidade real.</Text>}
    />
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  tela:{ flex:1, backgroundColor:"#F8FAFC" }, lista:{ flex:1 }, conteudo:{ padding:20, paddingBottom:36, width:"100%", maxWidth:720, alignSelf:"center", gap:12 },
  cabecalho:{ flexDirection:"row", alignItems:"center", gap:16 }, imagem:{ width:92,height:92,borderRadius:12 }, marca:{ color:"#B91C1C",fontWeight:"700",fontSize:12 }, titulo:{ color:"#166534",fontWeight:"800",fontSize:27 },
  input:{ backgroundColor:"#fff",borderColor:"#64748b",borderWidth:1,padding:12,borderRadius:8,minHeight:48 }, rotulo:{ fontWeight:"700",color:"#166534" }, linha:{ flexDirection:"row",flexWrap:"wrap",gap:8 }, filtro:{ borderWidth:1,borderColor:"#166534",padding:12,minHeight:48,justifyContent:"center",borderRadius:8 }, ativo:{ backgroundColor:"#166534" },
  trilho:{ height:12,backgroundColor:"#dbe7df",borderRadius:6 }, barra:{ height:12,backgroundColor:"#166534",borderRadius:6 }, aviso:{ color:"#475569",textAlign:"center",marginTop:20 }
});
