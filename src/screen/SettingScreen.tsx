import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Settings">;

export default function SettingsScreen({ route, navigation }: Props) {
  const { clearChat, changeBotName } = route.params;
  const [newName, setNewName] = useState("");

  const handleChangeName = () => {
    if (!newName.trim()) {
      Alert.alert("Error", "Please enter a valid name");
      return;
    }
    changeBotName(newName);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings ⚙️</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            clearChat();
            navigation.goBack();
          }}
        >
          <Text style={styles.buttonText}>🗑️ Clear Chat</Text>
        </TouchableOpacity>

        <TextInput
          placeholder="Enter new bot name"
          style={styles.input}
          value={newName}
          onChangeText={setNewName}
        />

        <TouchableOpacity style={styles.button} onPress={handleChangeName}>
          <Text style={styles.buttonText}>🤖 Change Bot Name</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  buttonContainer: { width: "85%", alignItems: "center" },
  button: {
    padding: 12,
    backgroundColor: "#4e73df",
    marginVertical: 10,
    borderRadius: 10,
    width: "100%", // Full width of parent container
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
    width: "100%", // Same as buttons
  },
});
