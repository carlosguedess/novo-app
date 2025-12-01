import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ThemedText from "../../components/themed-text";
import AttractionCard from "../../components/ui/AttractionCard";
import { attractions } from "../../constants/attractions";
import useCycle from "../../hooks/useCycle";

export default function Index() {
  const { index } = useCycle(attractions.length);
  const [section, setSection] = useState<"descricao" | "dicas" | "localizacao" | "curiosidades">("descricao");

  const current = attractions[index];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <AttractionCard
          title={current.name}
          description={current.description}
          image={current.image}
          dicas={current.dicas}
          localizacao={current.localizacao}
          curiosidades={current.curiosidades}
        />

        <View style={styles.sectionButtons}>
          {(["descricao", "dicas", "localizacao", "curiosidades"] as const).map((sec) => (
            <TouchableOpacity key={sec} onPress={() => setSection(sec)}>
              <Text style={section === sec ? styles.active : styles.inactive}>
                {sec}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ThemedText>{
          section === "descricao"
            ? current.description
            : section === "dicas"
            ? current.dicas
            : section === "localizacao"
            ? current.localizacao
            : current.curiosidades
        }</ThemedText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    padding: 16,
  },
  sectionButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 16,
  },
  active: {
    fontWeight: "bold",
    color: "#007AFF",
  },
  inactive: {
    color: "#555",
  },
});
