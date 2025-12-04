import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";
import { supabase } from "./lib/supabase";

export default function JoinMember() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!name || !email || !phone) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    const { data, error } = await supabase
      .from("members")
      .insert([{ name, email, phone, message }]);

    if (error) {
      Alert.alert("Error", error.message);
    } else {
      Alert.alert("Success", "You have joined Hunger Connect!");
      setName(""); setEmail(""); setPhone(""); setMessage("");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <LinearGradient colors={["#0a0a0a", "#1a1a2e", "#16213e"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Join as a Member</Text>
          <Text style={styles.subtitle}>
            Become part of Hunger Connect and help reduce food waste in your community.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#ccc"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#ccc"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor="#ccc"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <TextInput
            style={[styles.input, { height: 100 }]}
            placeholder="Message (Optional)"
            placeholderTextColor="#ccc"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <LinearGradient colors={["#ff006e", "#fb5607"]} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Join Now</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, alignItems: "center" },
  title: { fontSize: 32, fontWeight: "bold", color: "#00d4ff", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#fff", marginBottom: 20, textAlign: "center", opacity: 0.8 },
  input: { width: "100%", backgroundColor: "#1a1a2e", padding: 15, borderRadius: 15, color: "#fff", fontSize: 16, marginVertical: 10 },
  button: { width: "100%", marginTop: 20, borderRadius: 15, overflow: "hidden" },
  buttonGradient: { paddingVertical: 15, alignItems: "center", borderRadius: 15 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
});
