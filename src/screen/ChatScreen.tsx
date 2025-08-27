import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import MessageBubble from "../component/MessageBubble";
import botImg from "../asserts/botImg.png";
import { launchImageLibrary } from "react-native-image-picker";

type Props = NativeStackScreenProps<RootStackParamList, "Chat">;

const botReplies = {
  hi: "Hello! How can I help you?",
  hello: "Hi there 👋",
  hey: "Hey! I'm listening 👂",
  bye: "Goodbye! Take care!",
  goodbye: "See you later, alligator! 🐊",
  help: "I can respond to 'hi', 'hello', 'bye', 'help', 'joke', 'how are you', and more!",
  joke: "Why did the computer show up at work late? It had a hard drive! 😆",
  howareyou: "I'm just a bot, but I'm feeling 100% code-tastic! 💻",
  whatsup: "Just chilling in cyberspace 😎",
  thanks: "You're welcome! 😊",
  thx: "No problem! 😎",
  lol: "Haha! 😂",
  funny: "I would tell you a UDP joke, but you might not get it. 😜",
  sing: "La la la 🎶... Oh wait, I have no voice!",
  dance: "💃 I wish I could dance, but I can only text dance moves!",
  bored: "Bored? Let's play a game! Rock, Paper, Scissors? ✂️🪨📄",
  love: "Aww, I love coding and chatting with you! ❤️",
  meme: "I can't send memes, but I can tell you a joke! 😂",
};


type Message =
  | { id: string; sender: "user" | "bot"; text: string }
 | { id: string; sender: "user"; imageUri: string | undefined };

export default function ChatScreen({ navigation }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "bot", text: "Hi, I'm your chatbot 🤖. Say something!" },
  ]);
  const [input, setInput] = useState("");
  const [botName, setBotName] = useState("Bot");

  // Function to clear chat
  const clearChat = () => setMessages([]);

  // Function to change bot name
  const changeBotName = (name: string) => setBotName(name);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const lower = input.toLowerCase();
      const reply =
        lower in botReplies
          ? botReplies[lower as keyof typeof botReplies]
          : "Sorry, I don’t understand that.";
      const botMsg: Message = {
        id: Date.now().toString(),
        sender: "bot",
        text: `${botName}: ${reply}`,
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 500);

    setInput("");
  };

   // Pick image from device
  const pickImage = async () => {
  try {
    const result = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
    if (result.didCancel) return;
    if (result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      const imgMsg: Message = {
        id: Date.now().toString(),
        sender: 'user',
        imageUri: asset.uri,
      };
      setMessages(prev => [...prev, imgMsg]);
    }
  } catch (error) {
    console.log('ImagePicker Error:', error);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={5}
      >
        
        <View style={styles.header}>
          <Image source={botImg} style={styles.avatar} />
          <Text style={styles.headerText}>{botName} Chat</Text>
          <TouchableOpacity
            style={styles.settingsBtn}
            onPress={() =>
              navigation.navigate("Settings", { clearChat, changeBotName })
            }
          >
            <Text style={{ color: "white", fontSize: 20 }}>⚙️</Text>
          </TouchableOpacity>
        </View>

        
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={styles.chatContainer}
        />

        
        <View style={styles.inputRow}>
          
          <TouchableOpacity
            style={styles.uploadBtn}
            onPress={pickImage}
          >
            <Text style={styles.uploadText}>＋</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Ask anything..."
            placeholderTextColor="#999"
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#f0f5ff',
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 5,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4e73df",
    padding: 12,
    justifyContent: "space-between",
  },
  headerText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
    flex: 1,
  },
  avatar: { width: 35, height: 35, borderRadius: 20, backgroundColor: "white" },
  settingsBtn: { padding: 5 },
  chatContainer: { padding: 10 },
  inputRow: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },
  sendBtn: {
    justifyContent: "center",
    marginLeft: 8,
    paddingHorizontal: 16,
    backgroundColor: "#4e73df",
    borderRadius: 20,
  },
  sendText: { color: "white", fontWeight: "bold" },
  uploadBtn: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#4e73df",
  },
  uploadText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
});
