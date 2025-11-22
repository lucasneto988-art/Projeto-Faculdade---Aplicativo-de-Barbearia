import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "../../src/styles/styles";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export default function PasswordReset({navigation}){
    const [email, setEmail] = useState('')

    async function passwordResetFunction() {
        sendPasswordResetEmail(auth, email)
        .then(() => {
            navigation.goBack();
            alert("Email enviado")
        })
        .catch((error) => {
            alert(error)
        })
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Digite seu Email: </Text>
            <TextInput
            style={styles.userInput}
            placeholder="Email"
            autoComplete="email"
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}></TextInput>

            <Pressable style={styles.button} onPress={() => {
                if (email == ""){
                    alert("Preencha seu email")
                } else {
                    passwordResetFunction();
                }
            }}><Text style={{fontSize: 20, color: "white"}}>Enviar</Text></Pressable>
            
        </View>
    )
}