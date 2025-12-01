import React from "react";
import { TouchableOpacity } from "react-native";
import * as Linking from "expo-linking";

type Props = {
  href: string;
  children: React.ReactNode;
};

export default function ExternalLink({ href, children }: Props) {
  async function open() {
    try {
      await Linking.openURL(href);
    } catch (e) {
      console.warn("Não foi possível abrir o link", e);
    }
  }

  return (
    <TouchableOpacity onPress={open}>
      {children}
    </TouchableOpacity>
  );
}
