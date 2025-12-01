import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import ThemedText from "../themed-text";

type Props = {
  title: string;
  image: any;
  description?: string;
  section?: "descricao" | "dicas" | "localizacao" | "curiosidades";
  dicas?: string;
  localizacao?: string;
  curiosidades?: string;
};

export default function AttractionCard({
  title,
  image,
  description,
  section = "descricao",
  dicas,
  localizacao,
  curiosidades,
}: Props) {
  function renderBody() {
    switch (section) {
      case "dicas":
        return dicas ?? "Sem dicas disponíveis.";
      case "localizacao":
        return localizacao ?? "Localização não informada.";
      case "curiosidades":
        return curiosidades ?? "Sem curiosidades.";
      case "descricao":
      default:
        return description ?? "";
    }
  }

  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} resizeMode="cover" />
      <ThemedText type="title" style={styles.title}>
        {title}
      </ThemedText>
      <Text style={styles.body}>{renderBody()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    marginBottom: 6,
  },
  body: {
    color: "#284A3A",
    fontSize: 14,
    lineHeight: 20,
  },
});
