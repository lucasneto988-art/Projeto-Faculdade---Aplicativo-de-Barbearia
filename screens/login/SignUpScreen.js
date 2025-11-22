import { Text, TextInput, StyleSheet, View, Pressable, ActivityIndicator } from "react-native";
import { useRef, useState } from "react";
import { auth, db } from "../../firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import PhoneInput from "react-native-phone-number-input";
import { styles } from "../../src/styles/styles";




export default function SignUp({navigation}){
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [celular, setCelular] = useState("");
    const [cofirmarSenha, setConfirmarSenha] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function signUp(){
      try{
        const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
        const user = userCredential.user;
        
        await setDoc(doc(db, "Usuarios", user.uid), {
          Nome: nome,
          Email: email,
          Celular: celular,
          Admin: false,
        });
        setIsLoading(true)
        navigation.goBack();
        alert("usuario criado");
      } catch(error){
        setIsLoading(false)
        alert(error.code)
      }
    }

    return(
        <View style={styles.container} >
            {!isLoading ? <>
            <Text style={styles.title}>Criar uma conta</Text>

            <TextInput 
            style={styles.userInput}
            placeholder="Nome completo"
            autoComplete="name"
            textContentType="name"
            value={nome}
            onChangeText={setNome}>                
            </TextInput>

            <TextInput 
            style={styles.userInput}
            placeholder="Email"
            autoComplete="email"
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}>                
            </TextInput>

            <PhoneInput
            ref = {useRef(null)}
            defaultValue={celular}
            defaultCode="BR"
            value={celular}
            onChangeFormattedText={setCelular}
            containerStyle={{backgroundColor: "#a8a8a8ff",borderColor: "#c4c4c4ff",borderWidth: 2,borderRadius: 4,width: "100%",}}
            textContainerStyle={{backgroundColor: "#a8a8a8ff",borderTopRightRadius: 4,borderBottomRightRadius: 4,}}/>

            <TextInput 
            style={styles.userInput}
            placeholder="Senha"
            textContentType="password"
            secureTextEntry={true}
            autoCapitalize="none"
            value={senha}
            onChangeText={setSenha}>
            </TextInput>

            <TextInput 
            style={styles.userInput}
            placeholder="Confirmar senha"
            textContentType="password"
            secureTextEntry={true}
            autoCapitalize="none"
            onChangeText={setConfirmarSenha}>
            </TextInput>

            <Pressable style={styles.button} onPress={() => {
              if (email == "" || senha == "" || cofirmarSenha == "" || celular == ""){
                alert("Preencha todos os dados");
              } else if (senha != cofirmarSenha){
                alert("senhas não correspondem");
              }
               else {
                signUp();
              }
              }}>
                
              <Text style={{fontSize: 20, color: "white",}}>Criar conta</Text>
            </Pressable></> : <ActivityIndicator size={"large"}></ActivityIndicator>}
        </View>
    );
}