import { Pressable, Text, View } from "react-native";
import { styles } from "../../src/styles/styles";
import { Calendar} from "react-native-calendars";
import { useState } from "react";

export default function Calendars({route, navigation}){
    const { servico } = route.params;

    const dia = new Date();
    const diaMinimo = dia.getFullYear() + "-" + (dia.getMonth() + 1) + "-" + (dia.getDate() + 1);

    const [daySelected, setDaySelected] = useState("");

    return(
        <View style={styles.container}>
            <Text style={styles.title}>{servico.nome}</Text>

            <Calendar
            onDayPress={day => {setDaySelected(day.dateString)}}
            markedDates={{
                [daySelected]: {selected: true, disableTouchEvent: true, selectedColor: "orange"}
            }}
            minDate={diaMinimo}></Calendar>

            <Pressable style={styles.button}
            onPress={() => {
                navigation.navigate("Hours", {servico: servico, dia: daySelected})
            }}>
                <Text style={{fontSize: 16, color: "white"}}>Continuar</Text>
            </Pressable>
            
        </View>
    );
}