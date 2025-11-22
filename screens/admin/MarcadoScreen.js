import { Button, FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "../../src/styles/styles";
import { useEffect, useState } from "react";
import { Calendar } from "react-native-calendars";
import { collection, doc, getDoc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { db } from "../../firebaseConfig";


export default function Marcado(){
    const dia = new Date();
    const diaMinimo = dia.getFullYear() + "-" + (dia.getMonth() + 1) + "-" + (dia.getDate());
    const [daySelected, setDaySelected] = useState(diaMinimo);
    const [horariosMarcados, setHorariosMarcados] = useState();

    async function receberHorarios(){
            try {
                const docRef = doc(db, "Agendamentos", daySelected)
                const docSnap = await getDoc(docRef)

                if ((await docSnap).exists()){
                    setHorariosMarcados(Object.entries(docSnap.data())
        .filter(([hora, info]) => info.Status === "Pendente"));
                } else {
                    setHorariosMarcados([]);
                }

            } catch (error){
                alert(error)
            }
        }
    
    async function apareceu(hour) {
        const docRef = doc(db, "Agendamentos", daySelected) 

        const local = hour + ".Status"

        updateDoc(docRef, {
            [local]: "Confirmado"
        })

        receberHorarios();
    }

    async function naoApareceu(hour) {
        const docRef = doc(db, "Agendamentos", daySelected) 

        const local = hour + ".Status"

        updateDoc(docRef, {
            [local]: "Cancelou"
        })

        receberHorarios();
    }

    useEffect(() => {
        receberHorarios();
    }, [daySelected])

    return(
        <View style={styles.container}>
            <Calendar
            onDayPress={day => {setDaySelected(day.dateString)}}
            markedDates={{
                [daySelected]: {selected: true, disableTouchEvent: true, selectedColor: "orange"}
            }}
            minDate={diaMinimo}></Calendar>     
                <FlatList
                    data={horariosMarcados}
                    keyExtractor={(item) => item}
                    renderItem={({item}) => {
                        const [hora, info] = item;
                        return(
                        <View style={styles.servicos}>
                            <Text style={{fontSize: 18}}>{info.Cliente}</Text>
                            <View style={styles.marcados}>
                                <Text style={{fontSize: 18}}>{hora}</Text>
                                <Text style={{fontSize: 18}}>{info.Servico}</Text>
                                <Button
                                title="Apareceu"
                                color="#1fbb00ff"
                                onPress={() => {apareceu(hora)}}/>
                                <Button
                                title="Cancelou"
                                color="#ac1111ff"
                                onPress={() => {naoApareceu(hora)}}
                                />
                            </View>
                        </View>
                        )
                    }
                    }/>
        </View>
    )
}