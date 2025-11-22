import { Text, View, StyleSheet, ActivityIndicator, Pressable } from "react-native";
import { auth, db } from "../../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { styles } from "../../src/styles/styles";
import { signOut } from "firebase/auth";
import { CommonActions } from "@react-navigation/native";

export default function ProfileScreen({navigation}){
    const [userData, setUserData] = useState(null);

    function logout(){
        signOut(auth)
        .then(() => {
            navigation.dispatch(
                CommonActions.reset({
                index: 0,
                routes: [{name: "Login"}],
                })
            )
        })
        .catch((error) => {alert(error)})
    }

    useEffect(() => {
        async function pegarDados() {
            const user = auth.currentUser;
            if (!user) return;

            try {
                const docRef = doc(db, "Usuarios", user.uid)
                const docSnap = await getDoc(docRef)

                setUserData(docSnap.data())
            } catch (error) {
                console.log(error)
            }
        }

        pegarDados();
    }, [])


    return(
        <View style={styles.container}>
            <View style={{backgroundColor: "#6b6b6bff", height: "80%", justifyContent: "center"}}>
                {userData ? (
                    <>
                        <Text style={styles.dados}>Nome: {userData.Nome}</Text>
                        <Text style={styles.dados}>Email: {auth.currentUser.email}</Text>
                        <Text style={styles.dados}>Celular: {userData.Celular}</Text>

                        <Pressable style={styles.button} 
                        onPress={logout}>
                        <Text style={{color: "white", fontSize: 18}}>Sair</Text>
                        </Pressable>
                    </>
                    
                ) : <ActivityIndicator size={"large"}></ActivityIndicator>}
            </View>
        </View>
    );
}