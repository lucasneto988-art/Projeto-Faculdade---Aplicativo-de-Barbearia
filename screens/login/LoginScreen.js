import { CommonActions, Link } from "@react-navigation/native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Text, TextInput, Button, View, Pressable, ActivityIndicator, Image, SafeAreaView } from "react-native";
import { auth, db } from "../../firebaseConfig";
import { styles } from "../../src/styles/styles";
import { doc, getDoc } from "firebase/firestore";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function login() {
    setIsLoading(true);
    signInWithEmailAndPassword(auth, email, senha)
      .then(async () => {
        const user = auth.currentUser;
        const docRef = doc(db, "Usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        const userData = docSnap.data();

        if (userData.Admin != false) {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "Admin" }],
            })
          );
        } else {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "Home" }],
            })
          );
        }
      })
      .catch(() => {
        setError("Email ou senha incorreto!");
        setIsLoading(false);
      });
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        {!isLoading ? (
          <>
            <Image
              style={{ width: "100%", height: 200 }}
              source={require("../../src/images/alansouza.jpg")}
            />

            <TextInput
              style={styles.userInput}
              placeholder="Email"
              autoComplete="email"
              value={email}
              onChangeText={setEmail}
              textContentType="emailAddress"
            />

            <TextInput
              style={styles.userInput}
              placeholder="Senha"
              textContentType="password"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={true}
              autoCapitalize="none"
            />

            <Pressable style={styles.button} onPress={login}>
              <Text style={{ fontSize: 20, color: "white" }}>Entrar</Text>
            </Pressable>

            {error ? (
              <Text style={styles.erro}>
                {error}{" "}
                <Link
                  screen="PasswordReset"
                  style={{ color: "#da8f04ff" }}
                >
                  Esqueceu a senha?
                </Link>
              </Text>
            ) : null}

            <Text style={{ textAlign: "center", color: "white" }}>
              Não possui uma conta?{" "}
              <Link screen="Sign" style={{ color: "#da8f04ff" }}>
                Crie uma!
              </Link>
            </Text>
          </>
        ) : (
          <ActivityIndicator size="large" />
        )}
      </View>
    </SafeAreaView>
  );
}
