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
import { useList } from "../infrastructure/storage";

import { Title, Card, Field, Action } from "./components";
import { isRegistered } from "../domain/attendance";
export default function App() {
  const [list, set] = useList<string>(),
    [name, write] = useState("");
  function add() {
    const next = name.trim();
    if (!next) return;
    if (isRegistered(list, next)) return Alert.alert("Nome já cadastrado");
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
