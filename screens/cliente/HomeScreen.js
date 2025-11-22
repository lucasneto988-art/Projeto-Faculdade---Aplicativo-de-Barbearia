import { useNavigation } from "@react-navigation/native";
import { FlatList, Text, TextInput, StyleSheet, Button, View, Pressable } from "react-native";
import { styles } from "../../src/styles/styles";

const servicos = [
    {id: "1", nome: "Corte de cabelo", preco: 40},
    {id: "2", nome: "Barba", preco: 35},
    {id: "3", nome: "Corte de cabelo + barba (Sombrancelha bônus)", preco: 70},
    {id: "4", nome: "Pezinho", preco:20},
    {id: "5", nome: "Sombrancelha", preco: 15}
]

export default function HomeScreen({navigation}){

    return(
        <View style={styles.container}>
            <FlatList
            data={servicos}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
                <Pressable
                style={styles.servicos}
                onPress={() => {navigation.navigate("Calendar", {servico: item})}}>
                    <Text style={styles.cortes}>{item.nome}</Text>
                    <Text style={styles.preco}>R$ {item.preco} </Text>
                </Pressable>
            )}/>
        </View>
    );
}
