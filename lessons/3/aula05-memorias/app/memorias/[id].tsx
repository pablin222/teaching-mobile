import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColecao } from "../../src/colecao";
import { criarLegenda } from "../../src/dominio";
export default function Detalhe() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { memorias } = useColecao();
  const memoria = memorias.find(m => String(m.id) === id);
  function voltar() { if (router.canGoBack()) router.back(); else router.replace("/"); }
  return <SafeAreaView style={styles.tela}><View style={styles.card}>
    <Text style={styles.titulo}>{memoria?.titulo ?? "Memória não encontrada"}</Text>
    {memoria ? <><Text>{criarLegenda(memoria)}</Text><Text style={styles.texto}>{memoria.resumo}</Text></> : <Text>Este registro não existe na coleção atual.</Text>}
    <Button title="Voltar à lista" onPress={voltar} color="#166534" />
  </View></SafeAreaView>;
}
const styles = StyleSheet.create({ tela:{ flex:1,backgroundColor:"#f8fafc",padding:20 }, card:{ backgroundColor:"#fff",padding:20,borderRadius:12,gap:16 }, titulo:{ fontSize:26,fontWeight:"700",color:"#166534" }, texto:{ fontSize:17,lineHeight:24 } });
