import React from "react";
import { Text, TextProps, StyleSheet } from "react-native";

type ThemedTextProps = TextProps & {
  type?: "title" | "default" | "small" | "defaultSemiBold" | "link";
};

export default function ThemedText({ type = "default", style, children, ...rest }: ThemedTextProps) {
  const combined = [
    styles.base,
    type === "title" && styles.title,
    type === "small" && styles.small,
    type === "defaultSemiBold" && styles.defaultSemiBold,
    type === "link" && styles.link,
    style,
  ];
  return (
    <Text style={combined as any} {...rest}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: "#123B2A",
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  small: {
    fontSize: 13,
  },
  defaultSemiBold: {
    fontWeight: "600",
  },
  link: {
    color: "#007AFF",
  },
});
