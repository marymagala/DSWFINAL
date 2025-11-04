import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function SignupScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup Screen</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("Explore")}
      >
        <Text style={styles.text}>Sign Up (skip to app)</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={{ color: "#006CA8", marginTop: 10 }}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, color: "#0B4F73", fontWeight: "700" },
  button: {
    backgroundColor: "#6ECFF6",
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  text: { color: "#fff", fontWeight: "700" },
});
