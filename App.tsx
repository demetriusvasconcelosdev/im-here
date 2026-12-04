import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "./useList";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  const [list, set] = useList<string>(),
    [name, write] = useState("");
  function add() {
    const next = name.trim();
    if (!next) return;
    if (list.some((x) => x.toLowerCase() === next.toLowerCase()))
      return Alert.alert("Nome já cadastrado");
    set([...list, next]);
    write("");
  }

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        I'm Here
      </Text>
      <Title>Presenças • {list.length}</Title>
      <Field
        placeholder="Nome do participante"
        value={name}
        onChangeText={write}
      />
      <Action title="Confirmar presença" onPress={add} />
      {list.map((n) => (
        <Card key={n}>
          <Title>{n}</Title>
          <Action
            title="Remover"
            onPress={() =>
              Alert.alert("Remover presença?", n, [
                { text: "Voltar" },
                {
                  text: "Excluir",
                  onPress: () => set(list.filter((x) => x !== n)),
                },
              ])
            }
          />
        </Card>
      ))}
    </ScrollView>
  );
}
