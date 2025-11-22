import { View } from "react-native";
import { Text } from "react-native";
import { styles } from "../../src/styles/styles";
import { addDoc, collection, doc, getDoc, getDocs, query, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { auth } from "../../firebaseConfig";
import Picker from "react-native-picker-select";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { Pressable } from "react-native";
import { horarios } from "../../src/components/horarios";



export default function Hours({route}){ 

    const navigation = useNavigation();

    const { servico } = route.params;
    const { dia } = route.params;

    const [horario, setHorario] = useState("");
    const [horariosDisponiveis, sethorariosDisponiveis] = useState(horarios);
    const [usuario, setUsuario] = useState();

        useEffect(() => {
                async function pegarDados() {
                    const user = auth.currentUser;
                    if (!user) return;
        
                    try {
                        const docRef = doc(db, "Usuarios", user.uid)
                        const docSnap = await getDoc(docRef)
        
                        setUsuario(docSnap.data())
                    } catch (error) {
                        console.log(error)
                    }
                }
        
                pegarDados();
            }, [])

            useEffect(() => {
                async function verificarHorarios(){
                    try {
                        const docRef = doc(db, "Agendamentos", dia)
                        const docSnap = await getDoc(docRef)

                       if (docSnap.exists()) {
                        const ocupados = Object.keys(docSnap.data());

                        const filtrados = horarios.filter(h => 
                            !ocupados.includes(h.value)
                        );

                        sethorariosDisponiveis(filtrados);
                    }

                    } catch (error){
                        alert(error)
                    }
                }

                verificarHorarios();
            }, [])

        async function agendar(){

            if (!horario) {
                alert("Selecione um horario")
                return;
            }

            try{
                await setDoc(doc(db, "Agendamentos", dia), {
                    [horario]:{Cliente: usuario.Nome,
                        Contato: usuario.Celular,
                        Servico: servico.nome,
                        UID: auth.currentUser.uid,
                        Status: "Pendente"}
                }, {merge: true})

                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{name: "Home"}],
                    })
                )

                alert("Agendamento realizado com sucesso")
            } catch (error){
                alert(error)
            }
        }

    return(
        <View style={styles.container}>

            <Text style={styles.title}>Selecione um horário</Text>

            <Picker
            onValueChange={setHorario}
            items={horariosDisponiveis}
            placeholder={{label: "horarios disponiveis"}}
            style={styles.picker}></Picker>

            <Pressable
            style={styles.button}
            onPress={agendar}>
                <Text style={{fontSize: 16, color: "white"}}>Agendar</Text>
            </Pressable>
            
        </View>
    )
}