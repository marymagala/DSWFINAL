import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity,StyleSheet,Alert,} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);

const handleLogin = () => {
  if (!email || !password) {
    Alert.alert("Missing fields", "Please enter email and password.");
    return;
  }
  navigation.replace("Explore");
};
  const handleForgot = () => {
    Alert.alert("Forgot Password", "Reset password link would go here.");
  };

  const handleAppleLogin = () => {
    Alert.alert("Apple Login", "This would use Apple authentication.");
  };

  const handleGoogleLogin = () => {
    Alert.alert("Google Login", "This would use Google authentication.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sign in with Email</Text>
      <Text style={styles.subHeader}>Input your account details below</Text>

      
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Type your email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="#888"
        keyboardType="email-address"
      />

      
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Type your password"
          secureTextEntry={hidePassword}
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#888"
        />
        <TouchableOpacity
          onPress={() => setHidePassword(!hidePassword)}
          style={styles.eyeIcon}
        >
          <Ionicons
            name={hidePassword ? "eye-off-outline" : "eye-outline"}
            size={20}
            color="#555"
          />
        </TouchableOpacity>
      </View>


      <TouchableOpacity onPress={handleForgot}>
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>


      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInText}>Sign in Now</Text>
      </TouchableOpacity>

   
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

     
      <TouchableOpacity style={styles.socialButton} onPress={handleAppleLogin}>
        <Ionicons name="logo-apple" size={20} color="#000" />
        <Text style={styles.socialText}>Sign in with Apple</Text>
      </TouchableOpacity>

  
      <TouchableOpacity style={styles.socialButton} onPress={handleGoogleLogin}>
        <Ionicons name="logo-google" size={20} color="#000" />
        <Text style={styles.socialText}>Sign in with Google</Text>
      </TouchableOpacity>

      <Text style={styles.signupText}>
        New user?{" "}
        <Text
          style={styles.signupLink}
          onPress={() => navigation.navigate("SignupScreen")}
        >
          Sign up here
        </Text>
      </Text>

     
      <Text style={styles.footerText}>
        By using our services you agree to our{" "}
        <Text style={{ textDecorationLine: "underline" }}>Terms</Text> and{" "}
        <Text style={{ textDecorationLine: "underline" }}>Privacy Policy</Text>.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
  },
  subHeader: {
    color: "#555",
    marginTop: 4,
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    color: "#000",
    marginTop: 10,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    fontSize: 16,
    color: "#000",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  eyeIcon: {
    position: "absolute",
    right: 0,
    padding: 8,
  },
  forgot: {
    color: "#FF3B30",
    marginTop: 10,
    textAlign: "right",
  },
  signInButton: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },
  signInText: {
    color: "#fff",
    fontWeight: "700",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },
  orText: {
    marginHorizontal: 8,
    color: "#555",
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 8,
    padding: 12,
    marginVertical: 6,
  },
  socialText: {
    marginLeft: 8,
    fontWeight: "600",
    color: "#000",
  },
  signupText: {
    textAlign: "center",
    marginTop: 20,
    color: "#555",
  },
  signupLink: {
    color: "#000",
    fontWeight: "700",
  },
  footerText: {
    fontSize: 12,
    color: "#777",
    textAlign: "center",
    marginTop: 20,
  },
});