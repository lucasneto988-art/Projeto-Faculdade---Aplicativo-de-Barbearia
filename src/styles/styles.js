import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: '#05040a',
  },
  userInput: {
    backgroundColor: "#a8a8a8ff",
    borderColor: "#c4c4c4ff",
    borderWidth: 2,
    margin: 5,
    borderRadius: 4,
    width: "99%"
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 100,
    color: "white"
  },
  button: {
    backgroundColor: "#da8f04ff",
    width: "50%",
    alignSelf: "center",
    height: 50,
    alignItems: "center",
    borderRadius: 10,
    justifyContent: "center"
  },
  erro: {
    color: "#fa4e4eff",
    textAlign: "center",
    fontSize: 16
  },
  dados: {
    fontSize: 20,
    textAlign: "center",
    padding: 10,
    color: "#fff"
  },
  servicos: {
    justifyContent: "center",
    backgroundColor: "#ddddddff",
    height: 70,
    width: "100%",
    borderColor: "black",
    borderBottomWidth: 1
  },
  preco: {
    textAlign: "right",
    color: "#1e9700ff",
    fontSize: 16
  },
  cortes: {
    fontWeight: "bold",
    fontSize: 15,
    marginLeft: 10
  },
  picker: {inputAndroid: {
                fontSize: 16,
                color: "white",
                textAlign: "center",
                width: "80%",
                backgroundColor: "gray",
                alignSelf: "center"
            },
            inputIOS: {
                fontSize: 16,
                color: "white",
                textAlign: "center",
                width: "80%",
                backgroundColor: "gray",
                alignSelf: "center"
            }},
            marcados: {
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              flexDirection: "row"
            }
})